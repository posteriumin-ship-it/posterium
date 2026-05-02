"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

type ProductCandidateApiSuccess = {
  ok: true;
  candidateId: string;
  created: boolean;
};

type ProductCandidateApiFailure = {
  ok: false;
  error: string;
};

type ProductCandidateApiResponse =
  | ProductCandidateApiSuccess
  | ProductCandidateApiFailure;

export function ProductCandidateCreateButton({
  rowId,
  candidateId,
  candidateStatus,
}: {
  rowId: string;
  candidateId: string | null;
  candidateStatus: string | null;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdCandidateId, setCreatedCandidateId] = useState(candidateId);
  const activeCandidateId = createdCandidateId ?? candidateId;

  async function createCandidate() {
    setError(null);
    setPending(true);

    try {
      const response = await fetch("/api/owner/product-candidates", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ rowId }),
      });
      const data = (await response.json()) as ProductCandidateApiResponse;

      if (!response.ok || !data.ok) {
        setError(data.ok ? "Candidate create nije uspeo." : data.error);
        return;
      }

      setCreatedCandidateId(data.candidateId);
      router.refresh();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Candidate create request nije uspeo.",
      );
    } finally {
      setPending(false);
    }
  }

  if (activeCandidateId) {
    return (
      <div className="rounded-[3px] border border-emerald-100/14 bg-emerald-100/[0.05] p-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-100/70">
          Candidate created
        </p>
        <p className="mt-2 break-all font-mono text-[11px] leading-[1.5] text-ivory/58">
          {activeCandidateId}
        </p>
        {candidateStatus ? (
          <p className="mt-2 font-serif text-[13px] leading-[1.45] text-ivory/62">
            Status: {candidateStatus}
          </p>
        ) : null}
        <Link
          href={`/owner/dobavljaci/kandidati/${activeCandidateId}`}
          className="mt-3 inline-flex font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
        >
          Otvori candidate detail
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={createCandidate}
        disabled={pending}
        className="inline-flex min-h-8 items-center justify-center rounded-full border border-ivory/14 px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/72 transition-[transform,background-color,border-color,color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-ivory/26 hover:bg-ivory/[0.04] hover:text-ivory disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Creating..." : "Create product candidate"}
      </button>
      <p className="font-serif text-[12px] leading-[1.45] text-ivory/46">
        Creates an internal draft only; no live product is published or changed.
      </p>
      {error ? (
        <p className="font-serif text-[13px] leading-[1.45] text-amber-100">
          {error}
        </p>
      ) : null}
    </div>
  );
}
