"use client";
import { usePathname } from "next/navigation";

export default function RequestedPath() {
  return <>{usePathname()}</>;
}
