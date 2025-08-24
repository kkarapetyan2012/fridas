"use client";

import { usePathname } from "next/navigation";

/**
 * Reusable hook to check if current pathname starts with a given prefix.
 * @param prefix Path prefix to check, e.g. "/product-list"
 * @returns boolean
 */
export function useCheckPath(prefix: string): boolean {
  const pathname = usePathname();
  return pathname?.startsWith(prefix) ?? false;
}
