const styles = {
  primary: "border-mango bg-mango text-night hover:border-bone hover:bg-bone",
  outline: "border-bone text-bone hover:bg-bone hover:text-night",
} as const;

type ButtonLinkProps = {
  href: string;
  variant?: keyof typeof styles;
  /** Opens in a new tab, so the portfolio stays where it was. */
  external?: boolean;
  children: React.ReactNode;
};

export function ButtonLink({ href, variant = "primary", external = false, children }: ButtonLinkProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener" : undefined}
      className={`inline-block border-2 px-5 py-3 text-label font-semibold whitespace-nowrap transition-colors duration-150 active:translate-y-0.5 ${styles[variant]}`}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
