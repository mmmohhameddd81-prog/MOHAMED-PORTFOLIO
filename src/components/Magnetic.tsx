import { useRef, type ReactNode } from "react";
import { motion, useSpring } from "framer-motion";
import { useFinePointer, usePrefersReducedMotion } from "../hooks/useMediaQuery";

type MagneticProps = {
  children: ReactNode;
  strength?: number;
  className?: string;
};

/** Wraps content and pulls it gently toward the cursor (desktop, motion-safe). */
export default function Magnetic({ children, strength = 0.32, className }: MagneticProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const x = useSpring(0, { stiffness: 220, damping: 18, mass: 0.2 });
  const y = useSpring(0, { stiffness: 220, damping: 18, mass: 0.2 });

  const enabled = fine && !reduced;

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={enabled ? { x, y } : undefined}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.div>
  );
}
