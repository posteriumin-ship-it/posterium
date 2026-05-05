import { NextResponse } from "next/server";
import {
  createOwnerProductDraftFromCandidate,
  OwnerProductDraftCreateError,
  type OwnerProductDraftRecord,
} from "@/lib/owner/product-drafts";

type CreateOwnerProductDraftRequestBody = {
  candidateId?: unknown;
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
      body: (await request.json()) as CreateOwnerProductDraftRequestBody,
      status: null,
    };
  } catch {
    return { error: "Invalid JSON request body.", body: null, status: 400 };
  }
}

function getDraftCreateErrorStatus(error: OwnerProductDraftCreateError) {
  switch (error.code) {
    case "candidate_not_found":
      return 404;
    case "candidate_not_ready":
    case "draft_validation_failed":
      return 400;
  }
}

function getDraftSummary(draft: OwnerProductDraftRecord) {
  return {
    id: draft.id,
    sourceCandidateId: draft.sourceCandidateId,
    draftStatus: draft.draftStatus,
    title: draft.title,
    slug: draft.slug,
    sku: draft.sku,
    vehicleBrand: draft.vehicleBrand,
    vehicleModel: draft.vehicleModel,
    scale: draft.scale,
    createdAt: draft.createdAt,
  };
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

    if (typeof parsedBody.body.candidateId !== "string") {
      return jsonError("candidateId is required.", 400);
    }

    const candidateId = parsedBody.body.candidateId.trim();
    if (!candidateId || candidateId.length > 256) {
      return jsonError("Invalid product candidate id.", 400);
    }

    const result = await createOwnerProductDraftFromCandidate(
      candidateId,
      auth.username,
    );

    return NextResponse.json({
      ok: true,
      created: result.created,
      draftId: result.draft.id,
      draft: getDraftSummary(result.draft),
    });
  } catch (error) {
    if (error instanceof OwnerProductDraftCreateError) {
      return jsonError(error.message, getDraftCreateErrorStatus(error));
    }

    const message =
      error instanceof Error
        ? error.message
        : "Unable to create owner product draft.";

    return jsonError(message, 500);
  }
}
