import { NextResponse } from "next/server";
import {
  createSupplierImportPreview,
  type SupplierImportColumnField,
  type SupplierImportColumnMapping,
  type SupplierImportRawRow,
  type SupplierImportRowValue,
} from "@/lib/suppliers/import-preview";

const MAX_IMPORT_PREVIEW_ROWS = 500;

const SUPPLIER_IMPORT_COLUMN_FIELDS = [
  "supplierProductId",
  "title",
  "description",
  "sku",
  "originalSku",
  "modelManufacturer",
  "vehicleBrand",
  "vehicleModel",
  "vehicleType",
  "productFamily",
  "productType",
  "scale",
  "year",
  "color",
  "themes",
  "price",
  "compareAtPrice",
  "currency",
  "availability",
  "status",
  "stockStatus",
  "supplierUrl",
  "imageUrls",
] as const satisfies readonly SupplierImportColumnField[];

type SupplierImportPreviewRequestBody = {
  supplierName?: unknown;
  sourceName?: unknown;
  rows?: unknown;
  columnMapping?: unknown;
  productFamily?: unknown;
  productType?: unknown;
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

function assertOwnerAuthorized(request: Request) {
  const username = process.env.OWNER_BASIC_AUTH_USER?.trim();
  const password = process.env.OWNER_BASIC_AUTH_PASSWORD?.trim();

  if (!username || !password) {
    return NextResponse.json(
      { ok: false, error: "Owner auth is not configured." },
      { status: 503 },
    );
  }

  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Basic ")) {
    return unauthorizedResponse();
  }

  try {
    const encoded = authorization.slice("Basic ".length);
    const decoded = atob(encoded);
    const [candidateUser, ...rest] = decoded.split(":");
    const candidatePassword = rest.join(":");

    if (candidateUser === username && candidatePassword === password) {
      return null;
    }
  } catch {
    return unauthorizedResponse();
  }

  return unauthorizedResponse();
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isRowValue(value: unknown): value is SupplierImportRowValue {
  return (
    typeof value === "string" ||
    typeof value === "number" ||
    value === null ||
    value === undefined
  );
}

function normalizeOptionalText(value: unknown, fallback: string) {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function normalizeOptionalDefault(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function slugify(value: string) {
  return (
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "developer-preview"
  );
}

function parseRows(value: unknown) {
  if (!Array.isArray(value)) {
    return { error: "rows must be an array.", rows: null };
  }

  if (value.length === 0) {
    return { error: "rows must not be empty.", rows: null };
  }

  if (value.length > MAX_IMPORT_PREVIEW_ROWS) {
    return {
      error: `rows is limited to ${MAX_IMPORT_PREVIEW_ROWS} items.`,
      rows: null,
      status: 413,
    };
  }

  const rows: SupplierImportRawRow[] = [];

  for (const [index, row] of value.entries()) {
    if (!isRecord(row)) {
      return { error: `rows[${index}] must be an object.`, rows: null };
    }

    const normalizedRow: SupplierImportRawRow = {};
    for (const [key, cellValue] of Object.entries(row)) {
      if (!isRowValue(cellValue)) {
        return {
          error: `rows[${index}].${key} must be a string, number, null, or undefined.`,
          rows: null,
        };
      }

      normalizedRow[key] = cellValue;
    }

    rows.push(normalizedRow);
  }

  return { error: null, rows };
}

function isSupplierImportColumnField(
  value: string,
): value is SupplierImportColumnField {
  return SUPPLIER_IMPORT_COLUMN_FIELDS.some((field) => field === value);
}

function parseColumnMapping(value: unknown) {
  if (value === undefined || value === null) {
    return { error: null, columnMapping: undefined };
  }

  if (!isRecord(value)) {
    return { error: "columnMapping must be an object.", columnMapping: null };
  }

  const columnMapping: SupplierImportColumnMapping = {};

  for (const [field, column] of Object.entries(value)) {
    if (!isSupplierImportColumnField(field)) {
      return {
        error: `columnMapping.${field} is not a supported import field.`,
        columnMapping: null,
      };
    }

    if (typeof column === "string") {
      columnMapping[field] = column;
      continue;
    }

    if (
      Array.isArray(column) &&
      column.every((item) => typeof item === "string")
    ) {
      columnMapping[field] = column;
      continue;
    }

    return {
      error: `columnMapping.${field} must be a string or string array.`,
      columnMapping: null,
    };
  }

  return { error: null, columnMapping };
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
      body: (await request.json()) as SupplierImportPreviewRequestBody,
    };
  } catch {
    return { error: "Invalid JSON request body.", body: null, status: 400 };
  }
}

export function GET() {
  return jsonError("Method not allowed. Use POST.", 405);
}

export async function POST(request: Request) {
  const authResponse = assertOwnerAuthorized(request);
  if (authResponse) return authResponse;

  try {
    const parsedBody = await parseRequestBody(request);
    if (parsedBody.error || !parsedBody.body) {
      return jsonError(parsedBody.error ?? "Invalid request body.", 400);
    }

    const parsedRows = parseRows(parsedBody.body.rows);
    if (parsedRows.error || !parsedRows.rows) {
      return jsonError(parsedRows.error ?? "Invalid rows.", parsedRows.status ?? 400);
    }

    const parsedColumnMapping = parseColumnMapping(
      parsedBody.body.columnMapping,
    );
    if (parsedColumnMapping.error) {
      return jsonError(parsedColumnMapping.error, 400);
    }

    const supplierName = normalizeOptionalText(
      parsedBody.body.supplierName,
      "Developer preview supplier",
    );
    const sourceName = normalizeOptionalText(
      parsedBody.body.sourceName,
      "JSON import preview",
    );

    const preview = createSupplierImportPreview({
      supplierId: slugify(supplierName),
      importSourceId: slugify(sourceName),
      importBatchId: "developer-json-preview",
      rows: parsedRows.rows,
      columnMapping: parsedColumnMapping.columnMapping ?? undefined,
      defaultProductFamily: normalizeOptionalDefault(
        parsedBody.body.productFamily,
      ),
      defaultProductType: normalizeOptionalDefault(parsedBody.body.productType),
    });

    return NextResponse.json({
      ok: true,
      supplierName,
      sourceName,
      preview,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to create import preview.";

    return jsonError(message, 500);
  }
}
