import type { AnchorHTMLAttributes } from "react";

type TextLinkProps = AnchorHTMLAttributes<HTMLAnchorElement>;

export default function TextLink({
  children,
  className = "",
  ...props
}: TextLinkProps) {
  return (
    <a className={`text-link ${className}`.trim()} {...props}>
      {children}
    </a>
  );
}
