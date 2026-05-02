import { NextResponse } from "next/server";
import {
  isProductCandidateStatus,
  updateProductCandidate,
  type UpdateProductCandidateInput,
} from "@/lib/owner/product-candidates";

const EDITABLE_STRING_FIELDS = [
  "title",
  "sku",
  "originalSupplierSku",
  "productFamily",
  "productType",
  "modelManufacturer",
  "vehicleBrand",
  "vehicleModel",
  "vehicleType",
  "scale",
  "color",
  "currency",
] as const;

type EditableStringField = (typeof EDITABLE_STRING_FIELDS)[number];

type UpdateProductCandidateRequestBody = Partial<
  Record<EditableStringField, unknown>
> & {
  candidateStatus?: unknown;
  year?: unknown;
  price?: unknown;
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
      body: (await request.json()) as UpdateProductCandidateRequestBody,
      status: null,
    };
  } catch {
    return { error: "Invalid JSON request body.", body: null, status: 400 };
  }
}

function normalizeNullableString(value: unknown) {
  if (value === null) return null;
  if (typeof value !== "string") return undefined;

  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}

function normalizeNullableInteger(value: unknown) {
  if (value === null) return null;
  if (typeof value === "string" && value.trim() === "") return null;
  if (typeof value === "number" && Number.isInteger(value)) return value;
  if (typeof value === "string") {
    const parsed = Number(value.trim());
    return Number.isInteger(parsed) ? parsed : undefined;
  }

  return undefined;
}

function normalizeNullablePrice(value: unknown) {
  if (value === null) return null;
  if (typeof value === "string" && value.trim() === "") return null;
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const parsed = Number(value.trim().replace(",", "."));
    return Number.isFinite(parsed) ? parsed : undefined;
  }

  return undefined;
}

function hasOwnValue(
  body: UpdateProductCandidateRequestBody,
  key: keyof UpdateProductCandidateRequestBody,
) {
  return Object.prototype.hasOwnProperty.call(body, key);
}

function getUpdateInput(body: UpdateProductCandidateRequestBody) {
  const input: UpdateProductCandidateInput = {};

  if (hasOwnValue(body, "candidateStatus")) {
    if (typeof body.candidateStatus !== "string") {
      return { error: "candidateStatus must be a string.", input: null };
    }

    const status = body.candidateStatus.trim();
    if (!isProductCandidateStatus(status)) {
      return { error: "Unsupported candidate status.", input: null };
    }

    input.candidateStatus = status;
  }

  for (const field of EDITABLE_STRING_FIELDS) {
    if (!hasOwnValue(body, field)) continue;

    const normalized = normalizeNullableString(body[field]);
    if (normalized === undefined) {
      return { error: `${field} must be a string or null.`, input: null };
    }

    input[field] = normalized;
  }

  if (hasOwnValue(body, "year")) {
    const year = normalizeNullableInteger(body.year);
    if (year === undefined) {
      return { error: "year must be an integer or blank/null.", input: null };
    }

    input.year = year;
  }

  if (hasOwnValue(body, "price")) {
    const price = normalizeNullablePrice(body.price);
    if (price === undefined) {
      return { error: "price must be a number or blank/null.", input: null };
    }

    input.price = price;
  }

  if (Object.keys(input).length === 0) {
    return { error: "No editable candidate fields were provided.", input: null };
  }

  return { error: null, input };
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
    const candidateId = id.trim();
    if (!candidateId || candidateId.length > 256) {
      return jsonError("Invalid product candidate id.", 400);
    }

    const parsedBody = await parseRequestBody(request);
    if (parsedBody.error || !parsedBody.body) {
      return jsonError(parsedBody.error ?? "Invalid request body.", 400);
    }

    const parsedInput = getUpdateInput(parsedBody.body);
    if (parsedInput.error || !parsedInput.input) {
      return jsonError(parsedInput.error ?? "Invalid candidate payload.", 400);
    }

    const candidate = await updateProductCandidate(
      candidateId,
      parsedInput.input,
    );

    if (!candidate) {
      return jsonError("Product candidate was not found.", 404);
    }

    return NextResponse.json({
      ok: true,
      candidate,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to update product candidate.";

    return jsonError(message, 500);
  }
}
