"use client";

import { useEffect } from "react";
import { iniciarMovimento } from "@/lib/movimento";

/** Liga o movimento da página. Único JavaScript de interface do site. */
export function Movimento() {
  useEffect(() => iniciarMovimento(), []);
  return null;
}
