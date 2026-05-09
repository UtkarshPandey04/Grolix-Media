"use client";
import { useEffect, useRef } from "react";

export default function Cursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mx = 0, my = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = mx + "px";
        dotRef.current.style.top = my + "px";
      }
      if (ringRef.current) {
        ringRef.current.style.left = mx + "px";
        ringRef.current.style.top = my + "px";
      }
    };

    const animate = () => {
      if (ringRef.current) {
        ringRef.current.style.left = mx + "px";
        ringRef.current.style.top = my + "px";
      }
      raf = requestAnimationFrame(animate);
    };
    animate();

    const onEnter = () => { dotRef.current?.classList.add("hovered"); ringRef.current?.classList.add("hovered"); };
    const onLeave = () => { dotRef.current?.classList.remove("hovered"); ringRef.current?.classList.remove("hovered"); };

    document.addEventListener("mousemove", onMove);
    document.querySelectorAll("a,button,.card-hover").forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={dotRef}  className="cursor-dot hidden md:block" />
      <div ref={ringRef} className="cursor-ring hidden md:block" />
    </>
  );
}
