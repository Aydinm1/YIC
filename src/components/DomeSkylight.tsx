import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import useReducedMotion from "./useReducedMotion";

function DomeSkylight() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduceMotion = useReducedMotion();

    const context = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(rootRef.current, { opacity: 1, y: 0, scale: 1 });
        return;
      }

      gsap
        .timeline({ delay: 0.18 })
        .fromTo(rootRef.current, { opacity: 0, y: -22, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 1.15, ease: "power3.out" })
        .fromTo("[data-dome-rib]", { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.75, stagger: 0.06, ease: "power2.out" }, "-=0.55");
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef} className="dome-skylight" aria-hidden="true">
      <div className="dome-cap" />
      <div className="dome-aperture">
        <span className="dome-rib rib-left" data-dome-rib />
        <span className="dome-rib rib-mid-left" data-dome-rib />
        <span className="dome-rib rib-center" data-dome-rib />
        <span className="dome-rib rib-mid-right" data-dome-rib />
        <span className="dome-rib rib-right" data-dome-rib />
      </div>
      <div className="dome-lip dome-lip-front" />
      <div className="dome-lip dome-lip-back" />
    </div>
  );
}

export default DomeSkylight;
