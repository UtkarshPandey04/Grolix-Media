"use client";
import { useEffect, useRef } from "react";

export default function Cursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const dot  = dotRef.current!;
    const rng  = ringRef.current!;

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      dot.style.left = e.clientX + "px";
      dot.style.top  = e.clientY + "px";
    };

    let raf: number;
    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.12;
      ring.current.y += (pos.current.y - ring.current.y) * 0.12;
      rng.style.left = ring.current.x + "px";
      rng.style.top  = ring.current.y + "px";
      raf = requestAnimationFrame(animate);
    };
    animate();

    document.addEventListener("mousemove", onMove);

    // Hover detection
    const hoverTargets = "a,button,.tilt-card,.service-card,.stat-card";
    const onOver = (e: MouseEvent) => {
      const el = (e.target as Element).closest(hoverTargets);
      if (el) { dot.classList.add("hovered"); rng.classList.add("hovered"); }
    };
    const onOut = (e: MouseEvent) => {
      const el = (e.target as Element).closest(hoverTargets);
      if (el) { dot.classList.remove("hovered"); rng.classList.remove("hovered"); }
    };
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout",  onOut);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout",  onOut);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={dotRef}  className="cursor-dot"  />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
