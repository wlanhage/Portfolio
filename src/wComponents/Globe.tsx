import { useEffect, useRef } from "react";
// NOTE: pinned to cobe 0.6.x — the 2.x line does not render the land-dot map
// here (only a flat sphere + glow), so the dotted earth never shows.
import createGlobe from "cobe";
import { useMotionValue, useSpring } from "framer-motion";

/**
 * A lightweight WebGL globe (cobe, ~5kB) with a glowing marker on Gothenburg.
 * Auto-rotates and can be dragged to spin.
 */
const Globe = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerMovement = useRef(0);
  // Smoothed manual rotation offset added on top of the auto-spin.
  const r = useMotionValue(0);
  const rs = useSpring(r, { stiffness: 60, damping: 20, mass: 1 });

  useEffect(() => {
    let phi = 0;
    let width = 0;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const onResize = () => {
      width = canvas.offsetWidth;
    };
    window.addEventListener("resize", onResize);
    onResize();

    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 0,
      theta: 0.25,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [0.3, 0.3, 0.34],
      markerColor: [0.99, 0.55, 0.18], // primary orange
      glowColor: [1, 0.8, 0.6],
      markers: [{ location: [57.7089, 11.9746], size: 0.1 }], // Gothenburg
      onRender: (state) => {
        if (pointerInteracting.current === null) phi += 0.004;
        state.phi = phi + rs.get();
        state.width = width * 2;
        state.height = width * 2;
      },
    });

    // fade in
    requestAnimationFrame(() => {
      if (canvas) canvas.style.opacity = "1";
    });

    return () => {
      globe.destroy();
      window.removeEventListener("resize", onResize);
    };
  }, [rs]);

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={(e) => {
        pointerInteracting.current = e.clientX - pointerMovement.current;
        if (canvasRef.current) canvasRef.current.style.cursor = "grabbing";
      }}
      onPointerUp={() => {
        pointerInteracting.current = null;
        if (canvasRef.current) canvasRef.current.style.cursor = "grab";
      }}
      onPointerOut={() => {
        pointerInteracting.current = null;
        if (canvasRef.current) canvasRef.current.style.cursor = "grab";
      }}
      onPointerMove={(e) => {
        if (pointerInteracting.current !== null) {
          const delta = e.clientX - pointerInteracting.current;
          pointerMovement.current = delta;
          r.set(delta / 200);
        }
      }}
      style={{
        width: "100%",
        aspectRatio: "1",
        cursor: "grab",
        contain: "layout paint size",
        opacity: 0,
        transition: "opacity 1s ease",
      }}
      aria-label="Interactive globe highlighting Gothenburg, Sweden"
    />
  );
};

export default Globe;
