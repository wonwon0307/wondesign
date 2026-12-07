"use client";

import Link from "next/link";
import { Hyperlink as HLink } from "@wondesign/ui/Hyperlink";

export interface LinkProps {
  children: React.ReactNode;
  href: string;
}

export function Hyperlink(props: Readonly<LinkProps>) {
  return <HLink {...props} as={Link} appearance="primary" />;
}
