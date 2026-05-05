"use client";

import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { useState } from "react";
import type {
  OwnerProductDraftRecord,
  OwnerProductDraftStatus,
} from "@/lib/owner/product-drafts";

const DRAFT_STATUSES = [
  "draft",
  "needs_review",
  "ready_for_publish",
  "rejected",
  "archived",
] as const satisfies readonly OwnerProductDraftStatus[];

type DraftFormState = {
  draftStatus: OwnerProductDraftStatus;
  productFamily: string;
  productType: string;
  title: string;
  slug: string;
  sku: string;
  originalSupplierSku: string;
  modelManufacturer: string;
  vehicleBrand: string;
  vehicleModel: string;
  vehicleType: string;
  scale: string;
  year: string;
  color: string;
  price: string;
  currency: string;
  seoTitle: string;
  seoDescription: string;
};

type DraftUpdateSuccess = {
  ok: true;
  draft: OwnerProductDraftRecord;
};

type DraftUpdateFailure = {
  ok: false;
  error: string;
};

type DraftUpdateResponse = DraftUpdateSuccess | DraftUpdateFailure;

const TEXT_FIELDS = [
  ["productFamily", "Product family"],
  ["productType", "Product type"],
  ["sku", "SKU"],
  ["originalSupplierSku", "Original supplier SKU"],
  ["modelManufacturer", "Model manufacturer"],
  ["vehicleBrand", "Vehicle brand"],
  ["vehicleModel", "Vehicle model"],
  ["vehicleType", "Vehicle type"],
  ["scale", "Scale"],
  ["color", "Color"],
  ["currency", "Currency"],
] as const satisfies readonly [keyof DraftFormState, string][];

function stringValue(value: string | number | null) {
  return value === null ? "" : String(value);
}

function getInitialFormState(draft: OwnerProductDraftRecord): DraftFormState {
  return {
    draftStatus: draft.draftStatus,
    productFamily: stringValue(draft.productFamily),
    productType: stringValue(draft.productType),
    title: stringValue(draft.title),
    slug: stringValue(draft.slug),
    sku: stringValue(draft.sku),
    originalSupplierSku: stringValue(draft.originalSupplierSku),
    modelManufacturer: stringValue(draft.modelManufacturer),
    vehicleBrand: stringValue(draft.vehicleBrand),
    vehicleModel: stringValue(draft.vehicleModel),
    vehicleType: stringValue(draft.vehicleType),
    scale: stringValue(draft.scale),
    year: stringValue(draft.year),
    color: stringValue(draft.color),
    price: stringValue(draft.price),
    currency: stringValue(draft.currency),
    seoTitle: stringValue(draft.seoTitle),
    seoDescription: stringValue(draft.seoDescription),
  };
}

function nullableText(value: string) {
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}

function requiredText(value: string) {
  const trimmed = value.trim().replace(/\s+/g, " ");
  return trimmed ? trimmed : null;
}

function nullableInteger(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return null;

  const parsed = Number(trimmed);
  return Number.isInteger(parsed) ? parsed : undefined;
}

function nullablePrice(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return null;

  const parsed = Number(trimmed.replace(",", "."));
  return Number.isFinite(parsed) ? parsed : undefined;
}

export function ProductDraftEditForm({
  draft,
}: {
  draft: OwnerProductDraftRecord;
}) {
  const router = useRouter();
  const [formState, setFormState] = useState(() => getInitialFormState(draft));
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  function updateField(field: keyof DraftFormState, value: string) {
    setFormState((current) => ({ ...current, [field]: value }));
  }

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccessMessage(null);

    const title = requiredText(formState.title);
    if (!title) {
      setError("Title je obavezno polje.");
      return;
    }

    const year = nullableInteger(formState.year);
    if (year === undefined) {
      setError("Year mora biti ceo broj ili prazno polje.");
      return;
    }

    const price = nullablePrice(formState.price);
    if (price === undefined) {
      setError("Price mora biti broj ili prazno polje.");
      return;
    }

    setPending(true);

    try {
      const response = await fetch(
        `/api/owner/product-drafts/${encodeURIComponent(draft.id)}`,
        {
          method: "PATCH",
          credentials: "same-origin",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            draftStatus: formState.draftStatus,
            productFamily: nullableText(formState.productFamily),
            productType: nullableText(formState.productType),
            title,
            slug: nullableText(formState.slug),
            sku: nullableText(formState.sku),
            originalSupplierSku: nullableText(formState.originalSupplierSku),
            modelManufacturer: nullableText(formState.modelManufacturer),
            vehicleBrand: nullableText(formState.vehicleBrand),
            vehicleModel: nullableText(formState.vehicleModel),
            vehicleType: nullableText(formState.vehicleType),
            scale: nullableText(formState.scale),
            year,
            color: nullableText(formState.color),
            price,
            currency: nullableText(formState.currency),
            seoTitle: nullableText(formState.seoTitle),
            seoDescription: nullableText(formState.seoDescription),
          }),
        },
      );
      const data = (await response.json()) as DraftUpdateResponse;

      if (!response.ok || !data.ok) {
        setError(data.ok ? "Draft update nije uspeo." : data.error);
        return;
      }

      setSuccessMessage("Draft product je sačuvan.");
      setFormState(getInitialFormState(data.draft));
      router.refresh();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Draft update request nije uspeo.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submitForm} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <label className="rounded-[3px] border border-ivory/10 bg-carbon p-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
            Draft status
          </span>
          <select
            value={formState.draftStatus}
            onChange={(event) =>
              updateField(
                "draftStatus",
                event.target.value as OwnerProductDraftStatus,
              )
            }
            className="mt-3 w-full rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-3 font-serif text-[15px] text-ivory outline-none transition-colors duration-[120ms] focus:border-ivory/30"
          >
            {DRAFT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>

        <label className="rounded-[3px] border border-ivory/10 bg-carbon p-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
            Title
          </span>
          <input
            value={formState.title}
            onChange={(event) => updateField("title", event.target.value)}
            className="mt-3 w-full rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-3 font-serif text-[15px] text-ivory outline-none transition-colors duration-[120ms] focus:border-ivory/30"
          />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <label>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
            Slug
          </span>
          <input
            value={formState.slug}
            onChange={(event) => updateField("slug", event.target.value)}
            className="mt-3 w-full rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-3 font-serif text-[15px] text-ivory outline-none transition-colors duration-[120ms] focus:border-ivory/30"
          />
        </label>

        {TEXT_FIELDS.map(([field, label]) => (
          <label key={field}>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
              {label}
            </span>
            <input
              value={formState[field]}
              onChange={(event) => updateField(field, event.target.value)}
              className="mt-3 w-full rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-3 font-serif text-[15px] text-ivory outline-none transition-colors duration-[120ms] focus:border-ivory/30"
            />
          </label>
        ))}

        <label>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
            Year
          </span>
          <input
            value={formState.year}
            inputMode="numeric"
            onChange={(event) => updateField("year", event.target.value)}
            className="mt-3 w-full rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-3 font-serif text-[15px] text-ivory outline-none transition-colors duration-[120ms] focus:border-ivory/30"
          />
        </label>

        <label>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
            Price
          </span>
          <input
            value={formState.price}
            inputMode="decimal"
            onChange={(event) => updateField("price", event.target.value)}
            className="mt-3 w-full rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-3 font-serif text-[15px] text-ivory outline-none transition-colors duration-[120ms] focus:border-ivory/30"
          />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
            SEO title
          </span>
          <input
            value={formState.seoTitle}
            onChange={(event) => updateField("seoTitle", event.target.value)}
            className="mt-3 w-full rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-3 font-serif text-[15px] text-ivory outline-none transition-colors duration-[120ms] focus:border-ivory/30"
          />
        </label>

        <label>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
            SEO description
          </span>
          <textarea
            value={formState.seoDescription}
            onChange={(event) =>
              updateField("seoDescription", event.target.value)
            }
            rows={4}
            className="mt-3 w-full resize-y rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-3 font-serif text-[15px] leading-[1.5] text-ivory outline-none transition-colors duration-[120ms] focus:border-ivory/30"
          />
        </label>
      </div>

      <div className="rounded-[3px] border border-ivory/10 bg-carbon p-5">
        <p className="font-serif text-[14px] leading-[1.56] text-ivory/58">
          Saving updates only `owner_product_drafts`. It does not publish,
          mutate the public catalog, or change supplier import records.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={pending}
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-ivory px-5 text-carbon transition-[transform,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-[#e7dcc0] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span className="caption text-[12px] tracking-[0.22em]">
              {pending ? "Saving" : "Sačuvaj draft"}
            </span>
          </button>
          {successMessage ? (
            <p className="font-mono text-[12px] leading-[1.5] text-emerald-100/82">
              {successMessage}
            </p>
          ) : null}
          {error ? (
            <p className="font-serif text-[14px] leading-[1.5] text-amber-100">
              {error}
            </p>
          ) : null}
        </div>
      </div>
    </form>
  );
}
