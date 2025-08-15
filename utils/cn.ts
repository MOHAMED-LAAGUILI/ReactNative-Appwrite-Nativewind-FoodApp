// utils/cn.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines Tailwind CSS classes conditionally
 * and merges them intelligently to prevent conflicts.
 *
 * @param inputs - Any valid clsx input (strings, objects, arrays)
 * @returns A single merged class string
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
