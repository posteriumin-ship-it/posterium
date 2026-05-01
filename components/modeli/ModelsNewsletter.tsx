"use client";

import { useState } from "react";
import { cn } from "@/lib/utils/cn";

export function ModelsNewsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    // TODO: connect to email service
    setSubmitted(true);
  }

  return (
    <section className="relative overflow-hidden border-t border-border/50 bg-carbon">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_110%,rgb(19_43_53_/_0.5),transparent)]"
      />
      <div className="relative mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-[520px] text-center">
          <h2 className="font-serif text-[clamp(24px,3.5vw,38px)] leading-tight text-ivory">
            Prijavi se e-mail adresom
          </h2>
          <p className="mt-4 font-serif text-[15px] leading-[1.65] text-muted">
            Novi modeli, dostupnost i collector uvidi — direktno u inbox.
          </p>

          {submitted ? (
            <div className="mt-8 rounded-[16px] border border-border bg-surface/60 px-6 py-5">
              <p className="font-serif text-[16px] text-ivory/80">
                Hvala! Javiće se čim stignu novosti.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8">
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Adresa e-pošte"
                  required
                  className={cn(
                    "min-h-[52px] flex-1 rounded-full border border-border bg-surface/50 px-5",
                    "font-serif text-[15px] text-ivory placeholder:text-muted",
                    "outline-none transition-[border-color] duration-[120ms] focus:border-cyan/50",
                  )}
                />
                <button
                  type="submit"
                  className={cn(
                    "inline-flex min-h-[52px] items-center justify-center rounded-full px-7",
                    "caption text-[12px] tracking-[0.2em] text-paper-warm",
                    "bg-accent transition-[background-color,transform] duration-[280ms] [transition-timing-function:var(--ease-expo)]",
                    "hover:-translate-y-0.5 hover:bg-accent-soft",
                  )}
                >
                  Prijavi se
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
