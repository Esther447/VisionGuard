"use client";
import { MotionConfig } from "framer-motion";

/** Turns off movement for visitors whose device asks for reduced motion. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
