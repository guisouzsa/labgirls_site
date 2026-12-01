import Link from "next/link";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md px-7 py-3.5 font-body font-semibold text-[15px] tracking-wide transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

const variants = {
  primary: `${base} bg-velvet-orchid text-paper hover:bg-velvet-orchid-press focus-visible:ring-velvet-orchid`,
  secondary: `${base} border border-velvet-orchid text-velvet-orchid hover:bg-velvet-orchid/5 focus-visible:ring-velvet-orchid`,
  ghost:
    "inline-flex items-center gap-2 font-body font-semibold text-[15px] text-ink hover:text-velvet-orchid transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-velvet-orchid rounded-sm",
};

type Variant = keyof typeof variants;

export function Button({
  children,
  href,
  variant = "primary",
  className = "",
}: {
  children: React.ReactNode;
  href: string;
  variant?: Variant;
  className?: string;
}) {
  const isExternal = href.startsWith("http");
  const classes = `${variants[variant]} ${className}`;
  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
