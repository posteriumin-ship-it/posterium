import { NextResponse } from "next/server";
import {
  createProductCandidateFromImportRow,
  ProductCandidateCreateError,
} from "@/lib/owner/product-candidates";

type CreateProductCandidateRequestBody = {
  rowId?: unknown;
};

function jsonError(error: string, status: number) {
  return NextResponse.json({ ok: false, error }, { status });
}

function methodNotAllowed() {
  return jsonError("Method not allowed. Use POST.", 405);
}

function unauthorizedResponse() {
  return NextResponse.json(
    { ok: false, error: "Authorization required." },
    {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="Posterium Owner"',
      },
    },
  );
}

function getOwnerAuth(request: Request) {
  const username = process.env.OWNER_BASIC_AUTH_USER?.trim();
  const password = process.env.OWNER_BASIC_AUTH_PASSWORD?.trim();

  if (!username || !password) {
    return {
      response: NextResponse.json(
        { ok: false, error: "Owner auth is not configured." },
        { status: 503 },
      ),
      username: null,
    };
  }

  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Basic ")) {
    return { response: unauthorizedResponse(), username: null };
  }

  try {
    const encoded = authorization.slice("Basic ".length);
    const decoded = atob(encoded);
    const [candidateUser, ...rest] = decoded.split(":");
    const candidatePassword = rest.join(":");

    if (candidateUser === username && candidatePassword === password) {
      return { response: null, username };
    }
  } catch {
    return { response: unauthorizedResponse(), username: null };
  }

  return { response: unauthorizedResponse(), username: null };
}

async function parseRequestBody(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return {
      error: "Expected application/json request body.",
      body: null,
      status: 400,
    };
  }

  try {
    return {
      error: null,
      body: (await request.json()) as CreateProductCandidateRequestBody,
      status: null,
    };
  } catch {
    return { error: "Invalid JSON request body.", body: null, status: 400 };
  }
}

function getCandidateErrorStatus(error: ProductCandidateCreateError) {
  switch (error.code) {
    case "row_not_found":
      return 404;
    case "row_not_approved":
    case "missing_product_snapshot":
      return 400;
  }
}

export function GET() {
  return methodNotAllowed();
}

export function PATCH() {
  return methodNotAllowed();
}

export function PUT() {
  return methodNotAllowed();
}

export function DELETE() {
  return methodNotAllowed();
}

export async function POST(request: Request) {
  const auth = getOwnerAuth(request);
  if (auth.response) return auth.response;

  try {
    const parsedBody = await parseRequestBody(request);
    if (parsedBody.error || !parsedBody.body) {
      return jsonError(parsedBody.error ?? "Invalid request body.", 400);
    }

    if (typeof parsedBody.body.rowId !== "string") {
      return jsonError("rowId is required.", 400);
    }

    const rowId = parsedBody.body.rowId.trim();
    if (!rowId || rowId.length > 256) {
      return jsonError("Invalid supplier import row id.", 400);
    }

    const result = await createProductCandidateFromImportRow(
      rowId,
      auth.username,
    );

    return NextResponse.json({
      ok: true,
      candidateId: result.candidate.id,
      created: result.created,
      candidate: result.candidate,
    });
  } catch (error) {
    if (error instanceof ProductCandidateCreateError) {
      return jsonError(error.message, getCandidateErrorStatus(error));
    }

    const message =
      error instanceof Error
        ? error.message
        : "Unable to create product candidate.";

    return jsonError(message, 500);
  }
}
