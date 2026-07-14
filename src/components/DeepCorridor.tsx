import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import useReducedMotion from "./useReducedMotion";

type DeepCorridorProps = {
  position: "left" | "center" | "right";
};

function DeepCorridor({ position }: DeepCorridorProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduceMotion = useReducedMotion();

    const context = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(rootRef.current, { opacity: 1, y: 0 });
        return;
      }

      gsap
        .timeline({ delay: position === "center" ? 0.3 : 0.86 })
        .fromTo(rootRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.95, ease: "power2.out" })
        .fromTo("[data-corridor-line]", { scaleY: 0 }, { scaleY: 1, duration: 0.8, stagger: 0.06, ease: "power2.out" }, "-=0.5");
    }, rootRef);

    return () => context.revert();
  }, [position]);

  return (
    <div ref={rootRef} className={`deep-corridor corridor-${position}`} aria-hidden="true">
      <div className="corridor-mouth" />
      <div className="corridor-line corridor-line-left" data-corridor-line />
      <div className="corridor-line corridor-line-right" data-corridor-line />
      <div className="corridor-depth" />
    </div>
  );
}

export default DeepCorridor;
