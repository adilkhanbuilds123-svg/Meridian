"use client";

import { useEffect } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

interface RollingNumberProps {
  value: number;
}

export function RollingNumber({ value }: RollingNumberProps) {
  // We use useSpring for a very snappy, jitter-free numerical interpolation.
  // The stiff spring ensures it interpolates lightning fast (< 150ms perceived).
  const springValue = useSpring(0, {
    stiffness: 800,
    damping: 60,
    mass: 0.5,
  });

  useEffect(() => {
    springValue.set(value);
  }, [value, springValue]);

  // Transform the spring value to a currency-formatted string.
  const display = useTransform(springValue, (latest) => {
    return latest.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  });

  return <motion.span>{display}</motion.span>;
}
