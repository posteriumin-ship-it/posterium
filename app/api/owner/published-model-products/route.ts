import { NextResponse } from "next/server";
import {
  createPublishedModelProductFromDraft,
  PublishedModelProductCreateError,
  type PublishedModelProductRecord,
} from "@/lib/owner/published-model-products";

type CreatePublishedModelProductRequestBody = {
  draftId?: unknown;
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
      body: (await request.json()) as CreatePublishedModelProductRequestBody,
      status: null,
    };
  } catch {
    return { error: "Invalid JSON request body.", body: null, status: 400 };
  }
}

function getOverlayCreateErrorStatus(error: PublishedModelProductCreateError) {
  switch (error.code) {
    case "draft_not_found":
      return 404;
    case "draft_not_ready":
    case "publish_validation_failed":
      return 400;
  }
}

function getOverlaySummary(overlay: PublishedModelProductRecord) {
  return {
    id: overlay.id,
    sourceDraftId: overlay.sourceDraftId,
    publicStatus: overlay.publicStatus,
    title: overlay.title,
    category: overlay.category,
    slug: overlay.slug,
    vehicleBrand: overlay.vehicleBrand,
    vehicleModel: overlay.vehicleModel,
    scale: overlay.scale,
    createdAt: overlay.createdAt,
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

    if (typeof parsedBody.body.draftId !== "string") {
      return jsonError("draftId is required.", 400);
    }

    const draftId = parsedBody.body.draftId.trim();
    if (!draftId || draftId.length > 256) {
      return jsonError("Invalid owner product draft id.", 400);
    }

    const result = await createPublishedModelProductFromDraft(
      draftId,
      auth.username,
    );

    return NextResponse.json({
      ok: true,
      created: result.created,
      overlayId: result.overlay.id,
      overlay: getOverlaySummary(result.overlay),
    });
  } catch (error) {
    if (error instanceof PublishedModelProductCreateError) {
      return jsonError(error.message, getOverlayCreateErrorStatus(error));
    }

    const message =
      error instanceof Error
        ? error.message
        : "Unable to create published model overlay.";

    return jsonError(message, 500);
  }
}
