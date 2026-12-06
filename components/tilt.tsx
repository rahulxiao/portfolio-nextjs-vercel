"use client";

import { useRef, type ReactNode } from "react";

// Real CSS 3D: the element rotates toward the pointer inside a perspective box.
// Touch and reduced-motion users get the plain element.
export function Tilt({
  children,
  max = 10,
  scale = 1.02,
  className = "",
}: {
  children: ReactNode;
  max?: number;
  scale?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.transition = "transform 80ms linear";
      el.style.transform = `rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) scale(${scale})`;
    });
  };

  const leave = () => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    el.style.transition = "transform 500ms cubic-bezier(.2,.8,.2,1)";
    el.style.transform = "";
  };

  return (
    <div className={`tilt-scene ${className}`} onPointerMove={move} onPointerLeave={leave}>
      <div ref={ref} className="tilt-body">
        {children}
      </div>
    </div>
  );
}
