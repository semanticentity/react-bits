"use client";

// Dependency: `motion`
//
// Path: `@/lib/utils`
//
// You need to install `clsx` and `tailwind-merge`:
//
// npm i clsx tailwind-merge
//
// Then, create a `lib/utils.ts` file with the following content:
//
// import { type ClassValue, clsx } from "clsx"
// import { twMerge } from "tailwind-merge"
//
// export function cn(...inputs: ClassValue[]) {
//   return twMerge(clsx(inputs))
// }

import { MotionValue, motion, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";

import { cn } from "@/lib/utils";

interface NumberProps {
  mv: MotionValue<number>;
  number: number;
  height: number;
}

function Number({ mv, number, height }: NumberProps) {
  const y = useTransform(mv, (latest) => {
    const placeValue = latest % 10;
    const offset = (10 + number - placeValue) % 10;
    let memo = offset * height;
    if (offset > 5) {
      memo -= 10 * height;
    }
    return memo;
  });

  return (
    <motion.span className="absolute inset-0 flex items-center justify-center" style={{ y }}>
      {number}
    </motion.span>
  );
}

interface DigitProps {
  place: number;
  value: number;
  height: number;
}

function Digit({ place, value, height }: DigitProps) {
  const valueRoundedToPlace = Math.floor(value / place);
  const animatedValue = useSpring(valueRoundedToPlace, {
    damping: 20,
    stiffness: 200,
  });

  useEffect(() => {
    animatedValue.set(valueRoundedToPlace);
  }, [animatedValue, valueRoundedToPlace]);

  return (
    <div style={{ height }} className="relative w-[1ch] [font-variant-numeric:tabular-nums]">
      {Array.from({ length: 10 }, (_, i) => (
        <Number key={i} mv={animatedValue} number={i} height={height} />
      ))}
    </div>
  );
}

interface CounterProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  fontSize?: number;
  places?: number[];
  counterClassName?: string;
}

export default function Counter({
  value,
  fontSize = 100,
  places,
  className,
  counterClassName,
}: CounterProps) {
  const height = fontSize;

  const finalPlaces =
    places ??
    [
      ...Array(String(Math.floor(value)).length)
        .fill(0)
        .map((_, i, arr) => Math.pow(10, arr.length - 1 - i)),
    ];

  if (finalPlaces.length === 0) {
    finalPlaces.push(1);
  }

  return (
    <div className={cn("relative inline-block", className)}>
      <div
        className={cn(
          "flex overflow-hidden rounded-lg border border-border bg-card p-2 text-card-foreground",
          counterClassName
        )}
        style={{
          fontSize,
          lineHeight: 1,
        }}
      >
        {finalPlaces.map((place) => (
          <Digit key={place} place={place} value={value} height={height} />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0">
        <div className="h-1/3 bg-gradient-to-b from-card to-transparent" />
        <div className="absolute bottom-0 h-1/3 w-full bg-gradient-to-t from-card to-transparent" />
      </div>
    </div>
  );
}
