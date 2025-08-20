"use client";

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

import React from "react";
import { cn } from "@/lib/utils";

export interface GlassIconsItem {
  icon: React.ReactElement;
  bgClassName: string;
  label: string;
  customClass?: string;
}

export interface GlassIconsProps {
  items: GlassIconsItem[];
  className?: string;
}

const GlassIcons: React.FC<GlassIconsProps> = ({ items, className }) => {
  return (
    <div
      className={cn("grid grid-cols-2 gap-[5em] overflow-visible py-[3em] md:grid-cols-3", className)}
    >
      {items.map((item, index) => (
        <button
          key={index}
          type="button"
          aria-label={item.label}
          className={cn(
            "group relative h-[4.5em] w-[4.5em] bg-transparent outline-none [transform-style:preserve-3d] [perspective:24em] [-webkit-tap-highlight-color:transparent]",
            item.customClass
          )}
        >
          <span
            className={cn(
              "absolute left-0 top-0 block h-full w-full origin-[100%_100%] rounded-[1.25em] shadow-xl transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.83,0,0.17,1)] group-hover:[transform:rotate(25deg)_translate3d(-0.5em,-0.5em,0.5em)]",
              item.bgClassName
            )}
          ></span>

          <span className="absolute left-0 top-0 flex h-full w-full origin-[80%_50%] rounded-[1.25em] bg-foreground/10 ring-1 ring-inset ring-foreground/20 backdrop-blur-[0.75em] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.83,0,0.17,1)] group-hover:[transform:translateZ(2em)] [-webkit-backdrop-filter:blur(0.75em)]">
            <span className="m-auto flex h-[1.5em] w-[1.5em] items-center justify-center" aria-hidden="true">
              {item.icon}
            </span>
          </span>

          <span className="absolute left-0 right-0 top-full whitespace-nowrap text-center text-base leading-[2] text-foreground opacity-0 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.83,0,0.17,1)] group-hover:translate-y-[20%] group-hover:opacity-100">
            {item.label}
          </span>
        </button>
      ))}
    </div>
  );
};

export default GlassIcons;
