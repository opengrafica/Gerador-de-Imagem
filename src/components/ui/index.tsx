import { Link } from "react-router-dom";
import type {
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  TextareaHTMLAttributes,
} from "react";

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function Button({
  className,
  variant = "primary",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "cta";
}) {
  const styles = {
    primary: "bg-brand text-white hover:bg-brand-dark",
    cta: "bg-cta text-white hover:bg-cta-dark shadow-lg shadow-orange-500/20",
    secondary: "bg-surface border border-line text-ink hover:bg-paper",
    ghost: "bg-transparent text-ink hover:bg-surface",
  } as const;

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition disabled:opacity-50",
        styles[variant],
        className,
      )}
      {...props}
    />
  );
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "w-full rounded-2xl border border-line bg-surface px-3.5 py-2.5 text-sm text-ink outline-none ring-brand placeholder:text-muted focus:ring-2",
        props.className,
      )}
    />
  );
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cn(
        "w-full rounded-2xl border border-line bg-surface px-3.5 py-2.5 text-sm text-ink outline-none ring-brand placeholder:text-muted focus:ring-2",
        props.className,
      )}
    />
  );
}

export function Label({ children }: { children: ReactNode }) {
  return <label className="mb-1.5 block text-sm font-medium text-ink">{children}</label>;
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-3xl border border-line bg-surface/90 p-5 shadow-sm backdrop-blur", className)}>
      {children}
    </div>
  );
}

export function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-6">
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-ink md:text-3xl">
        {title}
      </h2>
      {subtitle ? <p className="mt-2 text-muted">{subtitle}</p> : null}
    </div>
  );
}

export function BrandLink() {
  return (
    <Link to="/" className="font-[family-name:var(--font-display)] text-xl font-bold text-brand">
      CurrículoJá
    </Link>
  );
}
