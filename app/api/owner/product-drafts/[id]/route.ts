import { NextResponse } from "next/server";
import {
  isOwnerProductDraftStatus,
  updateOwnerProductDraft,
  type UpdateOwnerProductDraftInput,
} from "@/lib/owner/product-drafts";

const EDITABLE_NULLABLE_STRING_FIELDS = [
  "productFamily",
  "productType",
  "sku",
  "originalSupplierSku",
  "modelManufacturer",
  "vehicleBrand",
  "vehicleModel",
  "vehicleType",
  "scale",
  "color",
  "currency",
  "seoTitle",
  "seoDescription",
] as const;

type EditableNullableStringField =
  (typeof EDITABLE_NULLABLE_STRING_FIELDS)[number];

type UpdateOwnerProductDraftRequestBody = Partial<
  Record<EditableNullableStringField, unknown>
> & {
  draftStatus?: unknown;
  title?: unknown;
  slug?: unknown;
  year?: unknown;
  price?: unknown;
};

const SERBIAN_LATIN_CHARACTER_MAP: Record<string, string> = {
  č: "c",
  ć: "c",
  đ: "dj",
  š: "s",
  ž: "z",
  Č: "c",
  Ć: "c",
  Đ: "dj",
  Š: "s",
  Ž: "z",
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
      body: (await request.json()) as UpdateOwnerProductDraftRequestBody,
      status: null,
    };
  } catch {
    return { error: "Invalid JSON request body.", body: null, status: 400 };
  }
}

function hasOwnValue(
  body: UpdateOwnerProductDraftRequestBody,
  key: keyof UpdateOwnerProductDraftRequestBody,
) {
  return Object.prototype.hasOwnProperty.call(body, key);
}

function normalizeNullableString(value: unknown) {
  if (value === null) return null;
  if (typeof value !== "string") return undefined;

  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}

function normalizeRequiredString(value: unknown) {
  if (typeof value !== "string") return undefined;

  const trimmed = value.trim().replace(/\s+/g, " ");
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

function normalizeSlug(value: unknown) {
  if (value === null) return null;
  if (typeof value !== "string") return undefined;

  const trimmed = value.trim();
  if (!trimmed) return null;

  const transliterated = trimmed
    .replace(/[čćđšžČĆĐŠŽ]/g, (character) => {
      return SERBIAN_LATIN_CHARACTER_MAP[character] ?? "";
    })
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  const slug = transliterated
    .toLowerCase()
    .replace(/&/g, " i ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");

  return slug || null;
}

function getUpdateInput(body: UpdateOwnerProductDraftRequestBody) {
  const input: UpdateOwnerProductDraftInput = {};

  if (hasOwnValue(body, "draftStatus")) {
    if (typeof body.draftStatus !== "string") {
      return { error: "draftStatus must be a string.", input: null };
    }

    const status = body.draftStatus.trim();
    if (!isOwnerProductDraftStatus(status)) {
      return { error: "Unsupported draft status.", input: null };
    }

    input.draftStatus = status;
  }

  if (hasOwnValue(body, "title")) {
    const title = normalizeRequiredString(body.title);
    if (title === undefined) {
      return { error: "title must be a string.", input: null };
    }
    if (title === null) {
      return { error: "title cannot be blank.", input: null };
    }

    input.title = title;
  }

  if (hasOwnValue(body, "slug")) {
    const slug = normalizeSlug(body.slug);
    if (slug === undefined) {
      return { error: "slug must be a string or null.", input: null };
    }

    input.slug = slug;
  }

  for (const field of EDITABLE_NULLABLE_STRING_FIELDS) {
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
    return { error: "No editable draft fields were provided.", input: null };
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
    const draftId = id.trim();
    if (!draftId || draftId.length > 256) {
      return jsonError("Invalid owner product draft id.", 400);
    }

    const parsedBody = await parseRequestBody(request);
    if (parsedBody.error || !parsedBody.body) {
      return jsonError(parsedBody.error ?? "Invalid request body.", 400);
    }

    const parsedInput = getUpdateInput(parsedBody.body);
    if (parsedInput.error || !parsedInput.input) {
      return jsonError(parsedInput.error ?? "Invalid draft payload.", 400);
    }

    const draft = await updateOwnerProductDraft(draftId, parsedInput.input);

    if (!draft) {
      return jsonError("Owner product draft was not found.", 404);
    }

    return NextResponse.json({
      ok: true,
      draft,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to update owner product draft.";

    return jsonError(message, 500);
  }
}
