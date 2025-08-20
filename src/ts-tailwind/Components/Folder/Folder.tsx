"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface FolderProps {
  size?: number;
  items?: React.ReactNode[];
  className?: string;
}

const Folder: React.FC<FolderProps> = ({ size = 1, items = [], className = "" }) => {
  const maxItems = 3;
  const papers = items.slice(0, maxItems);
  while (papers.length < maxItems) {
    papers.push(null);
  }

  const [open, setOpen] = useState(false);
  const [paperOffsets, setPaperOffsets] = useState<{ x: number; y: number }[]>(
    Array.from({ length: maxItems }, () => ({ x: 0, y: 0 }))
  );

  const handleClick = () => {
    setOpen((prev) => !prev);
    if (open) {
      setPaperOffsets(Array.from({ length: maxItems }, () => ({ x: 0, y: 0 })));
    }
  };

  const handlePaperMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>, index: number) => {
    if (!open) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const offsetX = (e.clientX - centerX) * 0.15;
    const offsetY = (e.clientY - centerY) * 0.15;
    setPaperOffsets((prev) => {
      const newOffsets = [...prev];
      newOffsets[index] = { x: offsetX, y: offsetY };
      return newOffsets;
    });
  };

  const handlePaperMouseLeave = (index: number) => {
    setPaperOffsets((prev) => {
      const newOffsets = [...prev];
      newOffsets[index] = { x: 0, y: 0 };
      return newOffsets;
    });
  };

  const getOpenTransform = (index: number) => {
    if (index === 0) return "translate(-120%, -70%) rotate(-15deg)";
    if (index === 1) return "translate(10%, -70%) rotate(15deg)";
    if (index === 2) return "translate(-50%, -100%) rotate(5deg)";
    return "";
  };

  return (
    <div style={{ transform: `scale(${size})` }} className={className}>
      <div
        className={cn(
          "group relative cursor-pointer transition-all duration-200 ease-in",
          !open ? "hover:-translate-y-2" : "!-translate-y-2"
        )}
        onClick={handleClick}
      >
        <div className="relative h-[80px] w-[100px] rounded-br-[10px] rounded-bl-[10px] rounded-tr-[10px] rounded-tl-0 bg-primary brightness-90">
          <span className="absolute bottom-[98%] left-0 z-0 h-[10px] w-[30px] rounded-t-[5px] bg-primary brightness-90"></span>
          {papers.map((item, i) => {
            const sizeClasses =
              i === 0
                ? "w-[70%] h-[80%]"
                : i === 1
                  ? "w-[80%] h-[70%]"
                  : "w-[90%] h-[60%]";

            const openSizeClasses =
              i === 0
                ? "w-[70%] h-[80%]"
                : i === 1
                  ? "w-[80%] h-[80%]"
                  : "w-[90%] h-[80%]";

            const transformStyle = open
              ? `${getOpenTransform(i)} translate(${paperOffsets[i].x}px, ${paperOffsets[i].y}px)`
              : undefined;

            const paperBg =
              i === 0 ? "bg-card" : i === 1 ? "bg-card/90" : "bg-card/80";

            return (
              <div
                key={i}
                onMouseMove={(e) => handlePaperMouseMove(e, i)}
                onMouseLeave={() => handlePaperMouseLeave(i)}
                className={cn(
                  "absolute bottom-[10%] left-1/2 z-20 rounded-[10px] transition-all duration-300 ease-in-out",
                  !open &&
                    "translate-y-[10%] -translate-x-1/2 transition-all duration-300 ease-in-out group-hover:translate-y-0",
                  open ? openSizeClasses : sizeClasses,
                  open && "hover:scale-110"
                )}
                style={{
                  transform: open ? transformStyle : "translateX(-50%) translateY(10%)",
                  backgroundColor: paperBg,
                }}
              >
                {item}
              </div>
            );
          })}
          <div
            className={cn(
              "absolute z-30 h-full w-full origin-bottom rounded-br-[10px] rounded-bl-[10px] rounded-tr-[10px] rounded-tl-[5px] bg-primary transition-all duration-300 ease-in-out",
              !open ? "group-hover:[transform:skew(15deg)_scaleY(0.6)]" : "[transform:skew(15deg)_scaleY(0.6)]"
            )}
          ></div>
          <div
            className={cn(
              "absolute z-30 h-full w-full origin-bottom rounded-br-[10px] rounded-bl-[10px] rounded-tr-[10px] rounded-tl-[5px] bg-primary transition-all duration-300 ease-in-out",
              !open ? "group-hover:[transform:skew(-15deg)_scaleY(0.6)]" : "[transform:skew(-15deg)_scaleY(0.6)]"
            )}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Folder;
