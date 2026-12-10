import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header>
      {eyebrow ? <p className="eyebrow mb-3 text-gold/70">{eyebrow}</p> : null}
      <h1 className="font-serif text-[32px] tracking-[-0.01em] text-cream sm:text-[38px]">
        {title}
      </h1>
      {children ? (
        <div className="mt-3 max-w-[56ch] font-sans text-[15px] leading-relaxed text-cream/55">
          {children}
        </div>
      ) : null}
    </header>
  );
}
