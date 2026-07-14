import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import useReducedMotion from "./useReducedMotion";

function CentralRotunda() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduceMotion = useReducedMotion();

    const context = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(rootRef.current, { opacity: 1, y: 0, scale: 1 });
        return;
      }

      gsap
        .timeline({ delay: 0.15 })
        .fromTo(rootRef.current, { opacity: 0, y: 36, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power3.out" })
        .fromTo("[data-floor-ring]", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.8, stagger: 0.08, ease: "power2.out" }, "-=0.55");
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef} className="central-rotunda" aria-hidden="true">
      <div className="floor-plane floor-stone" data-floor-ring />
      <div className="floor-wear floor-wear-main" data-floor-ring />
      <div className="floor-wear floor-wear-left" data-floor-ring />
      <div className="floor-wear floor-wear-right" data-floor-ring />
      <div className="floor-detail floor-compass" data-floor-ring />
      <div className="floor-detail floor-drain" data-floor-ring />
    </div>
  );
}

export default CentralRotunda;
