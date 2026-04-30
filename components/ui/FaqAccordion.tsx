import Link from "next/link";
import { cn } from "@/lib/utils/cn";

export interface FaqAction {
  label: string;
  href: string;
  external?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string | readonly string[];
  note?: string;
  actions?: readonly FaqAction[];
}

export interface FaqGroup {
  id: string;
  title: string;
  items: readonly FaqItem[];
}

interface FaqAccordionProps {
  title?: string;
  intro?: string;
  items?: readonly FaqItem[];
  groups?: readonly FaqGroup[];
  variant?: "light" | "dark" | "compact";
  className?: string;
}

export function FaqAccordion({
  title,
  intro,
  items,
  groups,
  variant = "light",
  className,
}: FaqAccordionProps) {
  const isDark = variant === "dark";

  const allGroups: readonly FaqGroup[] =
    groups ?? (items ? [{ id: "__flat", title: "", items }] : []);

  return (
    <div className={cn("w-full", className)}>
      {title && (
        <h2
          className={cn(
            "font-serif text-[clamp(28px,4vw,44px)] leading-[1.12]",
            isDark ? "text-paper-warm" : "text-ink-soft",
          )}
        >
          {title}
        </h2>
      )}
      {intro && (
        <p
          className={cn(
            "mt-5 font-serif text-[17px] leading-[1.62]",
            isDark ? "text-paper-warm/76" : "text-ink-soft/76",
          )}
        >
          {intro}
        </p>
      )}

      {allGroups.map((group, gi) => (
        <div key={group.id} className={cn(gi > 0 && "mt-10")}>
          {group.title && (
            <p
              className={cn(
                "mb-1 border-b pb-4 font-mono text-[11px] uppercase tracking-[0.16em]",
                isDark
                  ? "border-paper-warm/12 text-paper-warm/46"
                  : "border-ink-soft/10 text-ink-soft/45",
              )}
            >
              {group.title}
            </p>
          )}

          <dl>
            {group.items.map((item) => (
              <FaqRow key={item.question} item={item} variant={variant} />
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}

function FaqRow({
  item,
  variant,
}: {
  item: FaqItem;
  variant: "light" | "dark" | "compact";
}) {
  const isDark = variant === "dark";
  const isCompact = variant === "compact";
  const answers =
    typeof item.answer === "string" ? [item.answer] : Array.from(item.answer);

  return (
    <details
      className={cn(
        "group border-b first:border-t",
        isDark ? "border-paper-warm/10" : "border-ink-soft/10",
      )}
    >
      <summary
        className={cn(
          "flex cursor-pointer list-none items-start justify-between gap-6",
          isCompact ? "py-4" : "py-5 md:py-6",
        )}
      >
        <div className="min-w-0 flex-1">
          {item.note && (
            <p
              className={cn(
                "caption mb-3",
                isDark ? "text-accent-soft" : "text-accent",
              )}
            >
              {item.note}
            </p>
          )}
          <dt
            className={cn(
              "font-serif leading-[1.2]",
              isCompact ? "text-[18px]" : "text-[20px] md:text-[22px]",
              isDark ? "text-paper-warm" : "text-ink-soft",
            )}
          >
            {item.question}
          </dt>
        </div>

        <span
          aria-hidden="true"
          className={cn(
            "mt-[2px] inline-flex shrink-0 items-center justify-center rounded-full border font-mono",
            "transition-transform duration-[280ms] motion-reduce:transition-none [transition-timing-function:var(--ease-expo)]",
            "group-open:rotate-45",
            isCompact ? "h-7 w-7 text-[14px]" : "h-8 w-8 text-[16px]",
            isDark
              ? "border-paper-warm/14 text-paper-warm/52"
              : "border-ink-soft/12 text-ink-soft/52",
          )}
        >
          +
        </span>
      </summary>

      <div
        className={cn(
          "grid grid-rows-[0fr] transition-[grid-template-rows] duration-[280ms] motion-reduce:transition-none group-open:grid-rows-[1fr]",
          "[transition-timing-function:var(--ease-expo)]",
        )}
      >
        <div className="overflow-hidden">
          <dd className={cn("space-y-3", isCompact ? "pb-4" : "pb-6")}>
            {answers.map((paragraph, i) => (
              <p
                key={i}
                className={cn(
                  "font-serif text-[16px] leading-[1.65]",
                  isDark ? "text-paper-warm/76" : "text-ink-soft/76",
                )}
              >
                {paragraph}
              </p>
            ))}

            {item.actions && item.actions.length > 0 && (
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                {item.actions.map((action) =>
                  action.external ? (
                    <a
                      key={action.label}
                      href={action.href}
                      target={
                        action.href.startsWith("mailto:") ||
                        action.href.startsWith("tel:")
                          ? undefined
                          : "_blank"
                      }
                      rel={
                        action.href.startsWith("mailto:") ||
                        action.href.startsWith("tel:")
                          ? undefined
                          : "noreferrer"
                      }
                      className={cn(
                        "inline-flex min-h-10 items-center justify-center rounded-full px-5",
                        "caption text-[12px] tracking-[0.22em]",
                        "border transition-[transform,border-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5",
                        isDark
                          ? "border-paper-warm/14 text-paper-warm hover:border-paper-warm/26"
                          : "border-ink-soft/14 text-ink-soft hover:border-ink-soft/28",
                      )}
                    >
                      {action.label}
                      <span
                        aria-hidden="true"
                        className="ml-2 text-[12px] leading-none"
                      >
                        ↗
                      </span>
                    </a>
                  ) : (
                    <Link
                      key={action.label}
                      href={action.href}
                      className={cn(
                        "inline-flex min-h-10 items-center justify-center rounded-full px-5",
                        "caption text-[12px] tracking-[0.22em]",
                        "border transition-[transform,border-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5",
                        isDark
                          ? "border-paper-warm/14 text-paper-warm hover:border-paper-warm/26"
                          : "border-ink-soft/14 text-ink-soft hover:border-ink-soft/28",
                      )}
                    >
                      {action.label}
                      <span
                        aria-hidden="true"
                        className="ml-2 text-[12px] leading-none"
                      >
                        →
                      </span>
                    </Link>
                  ),
                )}
              </div>
            )}
          </dd>
        </div>
      </div>
    </details>
  );
}
