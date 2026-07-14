import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import useReducedMotion from "./useReducedMotion";

function CentralLight() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduceMotion = useReducedMotion();

    const context = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(rootRef.current, { opacity: 1 });
        return;
      }

      gsap
        .timeline({ delay: 0.35 })
        .fromTo(rootRef.current, { opacity: 0, scaleY: 0.84 }, { opacity: 1, scaleY: 1, duration: 1.4, ease: "power2.out" });
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef} className="central-light" aria-hidden="true">
      <span className="light-beam beam-left" />
      <span className="light-beam beam-center" />
      <span className="light-beam beam-right" />
      <span className="light-haze haze-upper" />
      <span className="light-haze haze-floor" />
    </div>
  );
}

export default CentralLight;
