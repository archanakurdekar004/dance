import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "quiet";
  className?: string;
}

/**
 * Primary button uses darkened accessible Lotus Pink (#B52754) with #FFFFFF text
 * to guarantee WCAG AA contrast (>= 5.7:1).
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  const base =
    "inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-[6px] text-[15px] font-medium transition-all duration-300 ease-classical";

  if (variant === "primary") {
    return (
      <Link
        href={href}
        className={`${base} bg-[#B52754] text-white hover:bg-[#991D44] active:translate-y-px ${className}`}
      >
        {children}
      </Link>
    );
  }

  if (variant === "secondary") {
    return (
      <Link
        href={href}
        className={`${base} border border-[#2D262B]/30 bg-transparent text-[#2D262B] hover:border-[#B52754] hover:text-[#B52754] hover:bg-[#FFF2F5] ${className}`}
      >
        {children}
      </Link>
    );
  }

  return (
    <Link href={href} className={`bkn-link-arrow ${className}`}>
      <span>{children}</span>
      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
    </Link>
  );
}

interface EditorialSectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function EditorialSectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: EditorialSectionHeaderProps) {
  const alignClasses =
    align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl";

  return (
    <div className={`${alignClasses} ${className}`}>
      {eyebrow && <p className="bkn-label mb-3">{eyebrow}</p>}
      <h2 className="bkn-section-title font-serif text-[#2D262B]">{title}</h2>
      {description && (
        <p className="mt-4 text-[#574C54] leading-relaxed">{description}</p>
      )}
    </div>
  );
}
