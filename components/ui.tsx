import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export function SectionHeading({
  label,
  title,
  title2,
  dark = false,
  align = "left",
  as: Tag = "h2",
  children,
}: {
  label?: string;
  title: string;
  title2?: string;
  dark?: boolean;
  align?: "left" | "center";
  as?: "h1" | "h2";
  children?: ReactNode;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {label && (
        <p className={`eyebrow flex items-center gap-4 ${align === "center" ? "justify-center" : ""}`}>
          <span className="h-px w-10 bg-copper" aria-hidden />
          {label}
        </p>
      )}
      <Tag className={`mt-5 text-4xl font-semibold leading-[1.05] md:text-6xl ${dark ? "text-white" : "text-obsidian"}`}>
        {title}
        {title2 && (
          <>
            <br />
            <span className={dark ? "text-stone/70" : "text-slate/60"}>{title2}</span>
          </>
        )}
      </Tag>
      {children && <div className={`mt-6 text-lg leading-relaxed ${dark ? "text-white/70" : "text-slate"}`}>{children}</div>}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "outline-dark" | "text";
  external?: boolean;
  className?: string;
}) {
  const styles = {
    primary: "bg-copper text-white hover:bg-copper-light px-7 py-4",
    outline: "border border-white/40 text-white hover:border-copper hover:text-copper-light px-7 py-4",
    "outline-dark": "border border-obsidian/30 text-obsidian hover:border-copper hover:text-copper px-7 py-4",
    text: "text-copper hover:text-obsidian",
  }[variant];
  const cls = `group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] transition-colors ${styles} ${className}`;
  const inner = (
    <>
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
    </>
  );
  if (external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function CopperRule({ className = "" }: { className?: string }) {
  return <div className={`h-px bg-gradient-to-r from-copper via-copper/40 to-transparent ${className}`} aria-hidden />;
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
