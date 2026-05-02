import { NextResponse } from "next/server";
import {
  isSupplierImportRowReviewStatus,
  updateSupplierImportRowsReviewStatus,
} from "@/lib/owner/supplier-imports";

const MAX_BULK_REVIEW_ROWS = 500;

type BulkReviewRequestBody = {
  rowIds?: unknown;
  status?: unknown;
  note?: unknown;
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
      body: (await request.json()) as BulkReviewRequestBody,
      status: null,
    };
  } catch {
    return { error: "Invalid JSON request body.", body: null, status: 400 };
  }
}

function normalizeRowIds(value: unknown) {
  if (!Array.isArray(value)) {
    return { error: "rowIds must be an array.", rowIds: null, status: 400 };
  }

  if (value.length === 0) {
    return { error: "rowIds must not be empty.", rowIds: null, status: 400 };
  }

  if (value.length > MAX_BULK_REVIEW_ROWS) {
    return {
      error: `rowIds is limited to ${MAX_BULK_REVIEW_ROWS} items.`,
      rowIds: null,
      status: 413,
    };
  }

  const rowIds: string[] = [];
  for (const [index, rowId] of value.entries()) {
    if (typeof rowId !== "string") {
      return {
        error: `rowIds[${index}] must be a string.`,
        rowIds: null,
        status: 400,
      };
    }

    const trimmed = rowId.trim();
    if (!trimmed || trimmed.length > 256) {
      return {
        error: `rowIds[${index}] is not a valid row id.`,
        rowIds: null,
        status: 400,
      };
    }

    rowIds.push(trimmed);
  }

  return { error: null, rowIds: Array.from(new Set(rowIds)), status: null };
}

function normalizeNote(value: unknown) {
  if (value === undefined || value === null) return null;
  if (typeof value !== "string") return undefined;
  return value;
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

    const parsedRowIds = normalizeRowIds(parsedBody.body.rowIds);
    if (parsedRowIds.error || !parsedRowIds.rowIds) {
      return jsonError(
        parsedRowIds.error ?? "Invalid rowIds.",
        parsedRowIds.status ?? 400,
      );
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

    const reviews = await updateSupplierImportRowsReviewStatus({
      rowIds: parsedRowIds.rowIds,
      status: parsedBody.body.status,
      note,
      reviewedBy: auth.username,
    });

    return NextResponse.json({
      ok: true,
      requestedCount: parsedRowIds.rowIds.length,
      updatedCount: reviews.length,
      status: parsedBody.body.status,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to update row reviews.";

    return jsonError(message, 500);
  }
}
