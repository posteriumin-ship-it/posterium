"use client";

import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { useState } from "react";
import type { OwnerProductCandidateRecord } from "@/lib/owner/product-candidates";

const CANDIDATE_STATUSES = [
  "draft",
  "needs_review",
  "rejected",
  "ready_for_product",
  "archived",
] as const;

type ProductCandidateStatus = (typeof CANDIDATE_STATUSES)[number];

type CandidateFormState = {
  candidateStatus: ProductCandidateStatus;
  title: string;
  sku: string;
  originalSupplierSku: string;
  productFamily: string;
  productType: string;
  modelManufacturer: string;
  vehicleBrand: string;
  vehicleModel: string;
  vehicleType: string;
  scale: string;
  year: string;
  color: string;
  price: string;
  currency: string;
};

type CandidateUpdateSuccess = {
  ok: true;
  candidate: OwnerProductCandidateRecord;
};

type CandidateUpdateFailure = {
  ok: false;
  error: string;
};

type CandidateUpdateResponse = CandidateUpdateSuccess | CandidateUpdateFailure;

const TEXT_FIELDS = [
  ["title", "Title"],
  ["sku", "SKU"],
  ["originalSupplierSku", "Original supplier SKU"],
  ["productFamily", "Product family"],
  ["productType", "Product type"],
  ["modelManufacturer", "Model manufacturer"],
  ["vehicleBrand", "Vehicle brand"],
  ["vehicleModel", "Vehicle model"],
  ["vehicleType", "Vehicle type"],
  ["scale", "Scale"],
  ["color", "Color"],
  ["currency", "Currency"],
] as const satisfies readonly [keyof CandidateFormState, string][];

function stringValue(value: string | number | null) {
  return value === null ? "" : String(value);
}

function getInitialFormState(
  candidate: OwnerProductCandidateRecord,
): CandidateFormState {
  return {
    candidateStatus: candidate.candidateStatus,
    title: stringValue(candidate.title),
    sku: stringValue(candidate.sku),
    originalSupplierSku: stringValue(candidate.originalSupplierSku),
    productFamily: stringValue(candidate.productFamily),
    productType: stringValue(candidate.productType),
    modelManufacturer: stringValue(candidate.modelManufacturer),
    vehicleBrand: stringValue(candidate.vehicleBrand),
    vehicleModel: stringValue(candidate.vehicleModel),
    vehicleType: stringValue(candidate.vehicleType),
    scale: stringValue(candidate.scale),
    year: stringValue(candidate.year),
    color: stringValue(candidate.color),
    price: stringValue(candidate.price),
    currency: stringValue(candidate.currency),
  };
}

function nullableText(value: string) {
  const trimmed = value.trim();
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

export function ProductCandidateEditForm({
  candidate,
}: {
  candidate: OwnerProductCandidateRecord;
}) {
  const router = useRouter();
  const [formState, setFormState] = useState(() =>
    getInitialFormState(candidate),
  );
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  function updateField(field: keyof CandidateFormState, value: string) {
    setFormState((current) => ({ ...current, [field]: value }));
  }

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccessMessage(null);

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
        `/api/owner/product-candidates/${encodeURIComponent(candidate.id)}`,
        {
          method: "PATCH",
          credentials: "same-origin",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            candidateStatus: formState.candidateStatus,
            title: nullableText(formState.title),
            sku: nullableText(formState.sku),
            originalSupplierSku: nullableText(formState.originalSupplierSku),
            productFamily: nullableText(formState.productFamily),
            productType: nullableText(formState.productType),
            modelManufacturer: nullableText(formState.modelManufacturer),
            vehicleBrand: nullableText(formState.vehicleBrand),
            vehicleModel: nullableText(formState.vehicleModel),
            vehicleType: nullableText(formState.vehicleType),
            scale: nullableText(formState.scale),
            year,
            color: nullableText(formState.color),
            price,
            currency: nullableText(formState.currency),
          }),
        },
      );
      const data = (await response.json()) as CandidateUpdateResponse;

      if (!response.ok || !data.ok) {
        setError(data.ok ? "Candidate update nije uspeo." : data.error);
        return;
      }

      setSuccessMessage("Candidate je sačuvan kao interni draft zapis.");
      setFormState(getInitialFormState(data.candidate));
      router.refresh();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Candidate update request nije uspeo.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submitForm} className="space-y-5">
      <div className="rounded-[3px] border border-ivory/10 bg-carbon p-5">
        <label>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
            Candidate status
          </span>
          <select
            value={formState.candidateStatus}
            onChange={(event) =>
              updateField(
                "candidateStatus",
                event.target.value as ProductCandidateStatus,
              )
            }
            className="mt-3 w-full rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-3 font-serif text-[15px] text-ivory outline-none transition-colors duration-[120ms] focus:border-ivory/30"
          >
            {CANDIDATE_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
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

      <div className="rounded-[3px] border border-ivory/10 bg-carbon p-5">
        <p className="font-serif text-[14px] leading-[1.56] text-ivory/58">
          Saving updates only `supplier_product_candidates`. It does not create
          or update a live catalog product.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={pending}
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-ivory px-5 text-carbon transition-[transform,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-[#e7dcc0] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span className="caption text-[12px] tracking-[0.22em]">
              {pending ? "Saving" : "Sačuvaj candidate"}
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
