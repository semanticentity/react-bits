"use client";

// You need to add the following to your tailwind.config.js:
// theme: {
//   extend: {
//     animation: {
//       'star-movement-bottom': 'star-movement-bottom linear infinite alternate',
//       'star-movement-top': 'star-movement-top linear infinite alternate',
//     },
//     keyframes: {
//       'star-movement-bottom': {
//         '0%': { transform: 'translate(0%, 0%)', opacity: '1' },
//         '100%': { transform: 'translate(-100%, 0%)', opacity: '0' },
//       },
//       'star-movement-top': {
//         '0%': { transform: 'translate(0%, 0%)', opacity: '1' },
//         '100%': { transform: 'translate(100%, 0%)', opacity: '0' },
//       },
//     },
//   },
// }

import React from "react";
import { cn } from "@/lib/utils";

type StarBorderProps<T extends React.ElementType> =
  React.ComponentPropsWithoutRef<T> & {
    as?: T;
    className?: string;
    children?: React.ReactNode;
    speed?: React.CSSProperties["animationDuration"];
    thickness?: number;
  };

const StarBorder = <T extends React.ElementType = "button">({
  as,
  className = "",
  speed = "6s",
  thickness = 1,
  children,
  ...rest
}: StarBorderProps<T>) => {
  const Component = as || "button";

  return (
    <Component
      className={cn(
        "relative inline-block overflow-hidden rounded-2xl",
        className
      )}
      {...(rest as any)}
      style={{
        padding: `${thickness}px 0`,
        ...(rest as any).style,
      }}
    >
      <div
        className="absolute w-[300%] h-[50%] opacity-70 bottom-[-11px] right-[-250%] rounded-full animate-star-movement-bottom z-0"
        style={{
          background: `radial-gradient(circle, hsl(var(--primary)), transparent 10%)`,
          animationDuration: speed,
        }}
      ></div>
      <div
        className="absolute w-[300%] h-[50%] opacity-70 top-[-10px] left-[-250%] rounded-full animate-star-movement-top z-0"
        style={{
          background: `radial-gradient(circle, hsl(var(--primary)), transparent 10%)`,
          animationDuration: speed,
        }}
      ></div>
      <div className="relative z-1 bg-background text-foreground text-center text-base py-4 px-6 rounded-2xl">
        {children}
      </div>
    </Component>
  );
};

export default StarBorder;