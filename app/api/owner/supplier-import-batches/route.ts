import { NextResponse } from "next/server";
import { saveSupplierImportPreview } from "@/lib/owner/supplier-imports";
import type { SupplierImportPreviewResult } from "@/lib/suppliers/import-preview";

type SaveSupplierImportBatchRequestBody = {
  supplierName?: unknown;
  sourceName?: unknown;
  preview?: unknown;
};

function jsonError(error: string, status: number) {
  return NextResponse.json({ ok: false, error }, { status });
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

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function normalizeOptionalText(value: unknown, fallback: string) {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function isPreviewSummary(value: unknown) {
  if (!isRecord(value)) return false;

  return [
    "totalRows",
    "normalizedRows",
    "invalidRows",
    "highConfidenceMatches",
    "mediumConfidenceMatches",
    "lowConfidenceMatches",
    "manualReviewRequired",
    "newProductCandidates",
  ].every((key) => typeof value[key] === "number");
}

function isPreviewResult(value: unknown): value is SupplierImportPreviewResult {
  return (
    isRecord(value) &&
    typeof value.supplierId === "string" &&
    (typeof value.importSourceId === "string" || value.importSourceId === null) &&
    (typeof value.importBatchId === "string" || value.importBatchId === null) &&
    isPreviewSummary(value.summary) &&
    Array.isArray(value.rows)
  );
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
      body: (await request.json()) as SaveSupplierImportBatchRequestBody,
      status: null,
    };
  } catch {
    return { error: "Invalid JSON request body.", body: null, status: 400 };
  }
}

export function GET() {
  return jsonError("Method not allowed. Use POST.", 405);
}

export async function POST(request: Request) {
  const auth = getOwnerAuth(request);
  if (auth.response) return auth.response;

  try {
    const parsedBody = await parseRequestBody(request);
    if (parsedBody.error || !parsedBody.body) {
      return jsonError(parsedBody.error ?? "Invalid request body.", 400);
    }

    if (!isPreviewResult(parsedBody.body.preview)) {
      return jsonError("Invalid supplier import preview payload.", 400);
    }

    const batch = await saveSupplierImportPreview({
      supplierName: normalizeOptionalText(
        parsedBody.body.supplierName,
        "Developer preview supplier",
      ),
      sourceName: normalizeOptionalText(
        parsedBody.body.sourceName,
        "Import preview",
      ),
      preview: parsedBody.body.preview,
      createdBy: auth.username,
    });

    return NextResponse.json({
      ok: true,
      batchId: batch.id,
      batch,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to save import batch.";

    return jsonError(message, 500);
  }
}
