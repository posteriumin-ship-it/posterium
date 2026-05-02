import { NextResponse } from "next/server";
import {
  isSupplierImportRowReviewStatus,
  updateSupplierImportRowReviewStatus,
} from "@/lib/owner/supplier-imports";

type UpdateSupplierImportRowReviewRequestBody = {
  status?: unknown;
  note?: unknown;
};

function jsonError(error: string, status: number) {
  return NextResponse.json({ ok: false, error }, { status });
}

function methodNotAllowed() {
  return jsonError("Method not allowed. Use PATCH.", 405);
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
      body: (await request.json()) as UpdateSupplierImportRowReviewRequestBody,
      status: null,
    };
  } catch {
    return { error: "Invalid JSON request body.", body: null, status: 400 };
  }
}

function normalizeNote(value: unknown) {
  if (value === undefined || value === null) return null;
  if (typeof value !== "string") return undefined;
  return value;
}

export function GET() {
  return methodNotAllowed();
}

export function POST() {
  return methodNotAllowed();
}

export function PUT() {
  return methodNotAllowed();
}

export function DELETE() {
  return methodNotAllowed();
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ rowId: string }> },
) {
  const auth = getOwnerAuth(request);
  if (auth.response) return auth.response;

  try {
    const { rowId } = await params;
    const normalizedRowId = rowId.trim();
    if (!normalizedRowId || normalizedRowId.length > 256) {
      return jsonError("Invalid supplier import row id.", 400);
    }

    const parsedBody = await parseRequestBody(request);
    if (parsedBody.error || !parsedBody.body) {
      return jsonError(parsedBody.error ?? "Invalid request body.", 400);
    }

    if (typeof parsedBody.body.status !== "string") {
      return jsonError("status is required.", 400);
    }

    if (!isSupplierImportRowReviewStatus(parsedBody.body.status)) {
      return jsonError("Unsupported review status.", 400);
    }

    const note = normalizeNote(parsedBody.body.note);
    if (note === undefined) {
      return jsonError("note must be a string when provided.", 400);
    }

    const review = await updateSupplierImportRowReviewStatus({
      rowId: normalizedRowId,
      status: parsedBody.body.status,
      note,
      reviewedBy: auth.username,
    });

    if (!review) {
      return jsonError("Supplier import row was not found.", 404);
    }

    return NextResponse.json({
      ok: true,
      review,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to update row review.";

    return jsonError(message, 500);
  }
}
