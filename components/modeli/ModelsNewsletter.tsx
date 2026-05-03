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
    <section className="relative overflow-hidden border-t border-line bg-graphite">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_110%,var(--color-steel-glow),transparent)]"
      />
      <div className="relative mx-auto max-w-[1360px] px-4 py-14 min-[901px]:px-8 min-[901px]:py-16">
        <div className="mx-auto max-w-[520px] text-center">
          <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.18em] text-steel">
            Novi dolasci
          </p>
          <h2 className="font-serif text-[28px] leading-tight text-chalk md:text-[36px]">
            Prati komade koji ulaze u kolekciju.
          </h2>
          <p className="mt-4 font-serif text-[15px] leading-[1.65] text-chalk-mid">
            Novi modeli, dostupnost i collector uvidi — direktno u inbox.
          </p>

          {submitted ? (
            <div className="mt-8 rounded-[3px] border border-line bg-graphite-soft px-6 py-5">
              <p className="font-serif text-[16px] text-chalk-mid">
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
                    "min-h-[48px] flex-1 rounded-[2px] border border-line bg-graphite-soft px-4",
                    "font-serif text-[15px] text-chalk placeholder:text-chalk-dim",
                    "outline-none transition-[border-color] duration-[120ms] focus:border-steel/50",
                  )}
                />
                <button
                  type="submit"
                  className={cn(
                    "inline-flex min-h-[48px] items-center justify-center rounded-[2px] bg-chalk px-7",
                    "font-mono text-[9px] uppercase tracking-[0.18em] text-graphite",
                    "transition-[opacity,transform] duration-[280ms] [transition-timing-function:var(--ease-expo)]",
                    "hover:-translate-y-0.5 hover:opacity-85",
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
