import { NextResponse } from "next/server";
import {
  isPublishedModelProductStatus,
  updatePublishedModelProductStatus,
} from "@/lib/owner/published-model-products";

type UpdatePublishedModelProductRequestBody = {
  publicStatus?: unknown;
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
    };
  }

  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Basic ")) {
    return { response: unauthorizedResponse() };
  }

  try {
    const encoded = authorization.slice("Basic ".length);
    const decoded = atob(encoded);
    const [candidateUser, ...rest] = decoded.split(":");
    const candidatePassword = rest.join(":");

    if (candidateUser === username && candidatePassword === password) {
      return { response: null };
    }
  } catch {
    return { response: unauthorizedResponse() };
  }

  return { response: unauthorizedResponse() };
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
      body: (await request.json()) as UpdatePublishedModelProductRequestBody,
      status: null,
    };
  } catch {
    return { error: "Invalid JSON request body.", body: null, status: 400 };
  }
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
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = getOwnerAuth(request);
  if (auth.response) return auth.response;

  try {
    const { id } = await params;
    const overlayId = id.trim();
    if (!overlayId || overlayId.length > 256) {
      return jsonError("Invalid published model overlay id.", 400);
    }

    const parsedBody = await parseRequestBody(request);
    if (parsedBody.error || !parsedBody.body) {
      return jsonError(parsedBody.error ?? "Invalid request body.", 400);
    }

    if (typeof parsedBody.body.publicStatus !== "string") {
      return jsonError("publicStatus is required.", 400);
    }

    const publicStatus = parsedBody.body.publicStatus.trim();
    if (!isPublishedModelProductStatus(publicStatus)) {
      return jsonError("Unsupported public status.", 400);
    }

    const overlay = await updatePublishedModelProductStatus(
      overlayId,
      publicStatus,
    );

    if (!overlay) {
      return jsonError("Published model overlay was not found.", 404);
    }

    return NextResponse.json({
      ok: true,
      overlay,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to update published model overlay.";

    return jsonError(message, 500);
  }
}
