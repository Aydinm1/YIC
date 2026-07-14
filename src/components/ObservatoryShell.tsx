import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import useReducedMotion from "./useReducedMotion";

function ObservatoryShell() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduceMotion = useReducedMotion();

    const context = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(rootRef.current, { opacity: 1, y: 0 });
        return;
      }

      gsap
        .timeline()
        .fromTo(rootRef.current, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" })
        .fromTo("[data-wall-bay]", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.75, stagger: 0.08, ease: "power2.out" }, "-=0.45");
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef} className="observatory-shell" aria-hidden="true">
      <div className="back-wall">
        <div className="wall-bay archway archway-left" data-wall-bay />
        <div className="wall-bay archway archway-center" data-wall-bay />
        <div className="wall-bay archway archway-right" data-wall-bay />
      </div>
      <div className="dome-shadow" data-wall-bay />
      <div className="upper-balcony" data-wall-bay />
      <div className="lower-balcony" data-wall-bay />
    </div>
  );
}

export default ObservatoryShell;
