import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import useReducedMotion from "./useReducedMotion";

function ForegroundThreshold() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduceMotion = useReducedMotion();

    const context = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(rootRef.current, { opacity: 1 });
        return;
      }

      gsap
        .timeline({ delay: 0.08 })
        .fromTo(rootRef.current, { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "power2.out" })
        .fromTo("[data-threshold-piece]", { y: 22 }, { y: 0, duration: 0.95, stagger: 0.05, ease: "power3.out" }, "-=0.65");
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef} className="foreground-threshold" aria-hidden="true">
      <div className="threshold-post threshold-post-left" data-threshold-piece />
      <div className="threshold-post threshold-post-right" data-threshold-piece />
      <div className="threshold-lintel" data-threshold-piece />
      <div className="threshold-floor-edge" data-threshold-piece />
    </div>
  );
}

export default ForegroundThreshold;
