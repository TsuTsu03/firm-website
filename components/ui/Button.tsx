import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Variant = "amber" | "outline" | "outline-dark" | "ghost";
type Size = "md" | "lg";

const base =
  "group inline-flex cursor-pointer items-center justify-center gap-2 font-heading font-semibold uppercase tracking-wider transition-[transform,background-color,border-color,box-shadow,color] duration-200 ease-out select-none active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safety focus-visible:ring-offset-2";

const sizes: Record<Size, string> = {
  md: "text-sm px-5 py-3",
  lg: "text-[0.95rem] px-7 py-4",
};

const variants: Record<Variant, string> = {
  amber:
    "bg-safety text-ink hover:bg-safety-600 shadow-[0_10px_24px_-10px_rgba(242,160,61,0.8)] hover:shadow-[0_14px_30px_-10px_rgba(242,160,61,0.95)]",
  outline:
    "border border-charcoal/25 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-white",
  "outline-dark":
    "border border-white/40 text-white hover:bg-white hover:text-ink",
  ghost: "text-charcoal hover:text-safety-700",
};

type Props = {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  className?: string;
  type?: "button" | "submit";
};

export function Button({
  href,
  children,
  variant = "amber",
  size = "md",
  withArrow = false,
  className = "",
  type = "button",
}: Props) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {withArrow && (
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </>
  );

  if (href) {
    const external = href.startsWith("http");
    if (external) {
      return (
        <a href={href} target="_blank" rel="noreferrer" className={cls}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} className={cls}>
      {inner}
    </button>
  );
}
