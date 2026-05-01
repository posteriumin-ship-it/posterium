export function SectionHeader({
  title,
  subtitle,
  className,
}: {
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <h2 className="font-serif text-[clamp(26px,3.6vw,44px)] leading-tight text-ivory">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 font-serif text-[16px] leading-[1.6] text-ivory/58">
          {subtitle}
        </p>
      )}
    </div>
  );
}
