import type { ReactNode } from "react";
import { Link } from "react-router";

type ButtonLinkProps = { to: string; children: ReactNode; outline?: boolean };

export const ButtonLink = ({
  to,
  children,
  outline = false,
}: ButtonLinkProps) => (
  <Link
    to={to}
    className={`inline-flex min-h-12 items-center justify-center rounded-control px-7 text-sm font-semibold transition-colors ${outline ? "border border-navy text-navy hover:bg-tint-1" : "bg-deep-gold text-white hover:bg-primary-hover"}`}
  >
    {children}
  </Link>
);
