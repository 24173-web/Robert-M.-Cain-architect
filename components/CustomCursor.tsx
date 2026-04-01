/**
 * CustomCursor — Simple elegant dot cursor
 * Pure CSS transitions. No RAF, no GSAP, no JS animation loop.
 * Just a tiny dot that follows the mouse with CSS transition delay.
 */
'use client';

import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(true); // default hidden

  useEffect(() => {
    // Detect touch
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      setIsTouchDevice(true);
      return;
    }
    setIsTouchDevice(false);
  }, []);

  useEffect(() => {
    if (isTouchDevice) return;
    const dot = dotRef.current;
    if (!dot) return;

    const onMouseMove = (e: MouseEvent) => {
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
    };

    const onMouseDown = () => {
      dot.style.transform = 'translate(-50%, -50%) scale(0.6)';
    };

    const onMouseUp = () => {
      dot.style.transform = 'translate(-50%, -50%) scale(1)';
    };

    const onMouseLeave = () => {
      dot.style.opacity = '0';
    };

    const onMouseEnter = () => {
      dot.style.opacity = '1';
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', onMouseLeave);
    document.documentElement.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      document.documentElement.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [isTouchDevice]);

  if (isTouchDevice) return null;

  return (
    <div
      ref={dotRef}
      className="custom-cursor-dot"
    />
  );
}
