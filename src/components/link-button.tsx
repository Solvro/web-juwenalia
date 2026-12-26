"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

import { Button } from "@/components/button";

/** Server components can't pass `Link` to `Button` themselves, because it is a function. */
export function LinkButton(
  props: Omit<ComponentProps<typeof Button<typeof Link>>, "as">,
) {
  return <Button as={Link} {...props} />;
}
