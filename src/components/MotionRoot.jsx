"use client";

import { MotionConfig } from "motion/react";

export function MotionRoot({ children }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ type: "spring", stiffness: 360, damping: 30 }}
    >
      {children}
    </MotionConfig>
  );
}
