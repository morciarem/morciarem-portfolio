import type { PropsWithChildren } from "react";

type CardProps = PropsWithChildren<{
  href?: string;
  className?: string;
}>;

export default function Card({ children, className = "", href }: CardProps) {
  const classes = `card ${href ? "card--interactive" : ""} ${className}`.trim();

  if (href) {
    return (
      <a className={classes} href={href}>
        {children}
      </a>
    );
  }

  return <article className={classes}>{children}</article>;
}
