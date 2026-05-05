"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type DraftCreateSuccess = {
  ok: true;
  created: boolean;
  draftId: string;
  draft: {
    id: string;
    title: string | null;
    draftStatus: string;
  };
};

type DraftCreateFailure = {
  ok: false;
  error: string;
};

type DraftCreateResponse = DraftCreateSuccess | DraftCreateFailure;

export function ProductDraftCreateButton({
  candidateId,
}: {
  candidateId: string;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function createDraft() {
    setPending(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const response = await fetch("/api/owner/product-drafts", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ candidateId }),
      });
      const data = (await response.json()) as DraftCreateResponse;

      if (!response.ok || !data.ok) {
        setError(data.ok ? "Draft creation nije uspeo." : data.error);
        return;
      }

      setSuccessMessage(
        data.created
          ? "Draft product created."
          : "Draft product je već postojao za ovog kandidata.",
      );
      router.refresh();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Draft creation request nije uspeo.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={createDraft}
        disabled={pending}
        className="inline-flex min-h-11 items-center justify-center rounded-full bg-ivory px-5 text-carbon transition-[transform,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-[#e7dcc0] disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span className="caption text-[12px] tracking-[0.22em]">
          {pending ? "Creating" : "Create internal draft product"}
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
  );
}
