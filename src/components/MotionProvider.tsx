"use client";

import { LazyMotion, domAnimation } from "framer-motion";

/** Loads only the DOM animation + gesture features of Framer Motion (components use `m`, not `motion`). */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
