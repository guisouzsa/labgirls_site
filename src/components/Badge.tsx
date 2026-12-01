const styles = {
  labgirls: "bg-velvet-orchid text-paper",
  partner: "bg-amethyst-smoke text-paper",
  outline: "border border-velvet-orchid text-velvet-orchid",
  outlineOnDark: "border border-paper/40 text-paper",
};

export function Badge({
  children,
  variant = "labgirls",
  className = "",
}: {
  children: React.ReactNode;
  variant?: keyof typeof styles;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm px-3.5 py-1.5 text-xs font-semibold tracking-wide uppercase ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
