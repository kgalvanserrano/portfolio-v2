import { type ClassValue, clsx } from "clsx";

// Lightweight cn() — only uses clsx since Tailwind v4 handles merge natively
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
