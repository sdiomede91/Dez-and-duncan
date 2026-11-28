import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] gutter ${className}`}>{children}</div>;
}

export function ButtonLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-3 bg-leash px-6 py-4 text-[1.0625rem] font-semibold text-paper transition-colors duration-200 hover:bg-leash-dark ${className}`}
    >
      {children}
      <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
    </a>
  );
}

export function SectionHead({
  label,
  title,
  children,
  className = "md:col-span-4",
}: {
  label: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-5 ${className}`} data-reveal>
      <span className="label text-cocoa">{label}</span>
      <h2 className="font-display text-[2.125rem] leading-[1.05] md:text-[2.75rem]">{title}</h2>
      {children}
    </div>
  );
}
