import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import useReducedMotion from "./useReducedMotion";

function PotteryWheelStation() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduceMotion = useReducedMotion();

    const context = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(rootRef.current, { opacity: 0.92 });
        return;
      }

      gsap.fromTo(rootRef.current, { opacity: 0, y: 12 }, { opacity: 0.92, y: 0, duration: 0.9, ease: "power3.out", delay: 0.62 });
      gsap.to("[data-wheel-disc]", {
        rotate: 360,
        duration: 7,
        ease: "none",
        repeat: -1,
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef} className="pottery-wheel-station" data-shot-layer aria-hidden="true">
      <div className="pottery-table">
        <span className="table-top" />
        <span className="table-leg table-leg-left" />
        <span className="table-leg table-leg-right" />
      </div>
      <div className="pottery-wheel">
        <span className="wheel-disc" data-wheel-disc />
        <span className="clay-form" />
      </div>
      <div className="pottery-tools">
        <span />
        <span />
      </div>
    </div>
  );
}

export default PotteryWheelStation;
