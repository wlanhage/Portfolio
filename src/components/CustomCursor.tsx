import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from "framer-motion";

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], .cursor-pointer, input, textarea, label, select';

/**
 * A lightweight custom cursor: a small dot that tracks the pointer precisely
 * and a larger ring that lags behind with a spring. Uses motion values so the
 * pointer position never triggers a React re-render (smooth, no jank).
 */
export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [hovering, setHovering] = useState(false);

  // Raw pointer position (no re-render on change).
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  // Ring follows with a soft spring; dot follows almost instantly.
  const ringX = useSpring(x, { stiffness: 350, damping: 28, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 350, damping: 28, mass: 0.4 });
  const dotX = useSpring(x, { stiffness: 1200, damping: 50, mass: 0.2 });
  const dotY = useSpring(y, { stiffness: 1200, damping: 50, mass: 0.2 });

  // Decide whether to render the custom cursor at all.
  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnabled(finePointer && !isTouch && !reducedMotion);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    document.body.style.cursor = 'none';

    const styleEl = document.createElement('style');
    styleEl.textContent = `${INTERACTIVE_SELECTOR} { cursor: none !important; }`;
    document.head.appendChild(styleEl);

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onDown = () => setClicked(true);
    const onUp = () => setClicked(false);
    const onOver = (e: MouseEvent) => {
      if ((e.target as Element)?.closest?.(INTERACTIVE_SELECTOR)) setHovering(true);
    };
    const onOut = (e: MouseEvent) => {
      if ((e.target as Element)?.closest?.(INTERACTIVE_SELECTOR)) setHovering(false);
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('mouseup', onUp);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);

    return () => {
      document.body.style.cursor = '';
      document.head.removeChild(styleEl);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const ringSize = hovering ? 52 : clicked ? 28 : 36;
  const dotSize = hovering ? 6 : clicked ? 14 : 8;

  return (
    <>
      {/* Outer ring */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          borderRadius: '9999px',
          pointerEvents: 'none',
          zIndex: 9998,
          border: '1.5px solid hsl(var(--primary))',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? (hovering ? 0.9 : 0.6) : 0,
          backgroundColor: hovering ? 'hsl(var(--primary) / 0.12)' : 'hsl(var(--primary) / 0)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      />
      {/* Inner dot */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          borderRadius: '9999px',
          pointerEvents: 'none',
          zIndex: 9999,
          backgroundColor: 'hsl(var(--primary))',
        }}
        animate={{
          width: dotSize,
          height: dotSize,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      />
    </>
  );
};

// Kept for backwards compatibility; the lagging ring now provides the trail.
export const CursorTrail: React.FC = () => null;

export const Cursor: React.FC = () => <CustomCursor />;

export default Cursor;
