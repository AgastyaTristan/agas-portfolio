const styles = {
  primary: "border-mango bg-mango text-night hover:border-bone hover:bg-bone",
  outline: "border-bone text-bone hover:bg-bone hover:text-night",
} as const;

type ButtonLinkProps = {
  href: string;
  variant?: keyof typeof styles;
  children: React.ReactNode;
};

export function ButtonLink({ href, variant = "primary", children }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`inline-block border-2 px-5 py-3 text-label font-semibold whitespace-nowrap transition-colors duration-150 active:translate-y-0.5 ${styles[variant]}`}
    >
      {children}
    </a>
  );
}
