import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import useReducedMotion from "./useReducedMotion";

function DroneAccent() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduceMotion = useReducedMotion();

    const context = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(rootRef.current, { opacity: "var(--drone-opacity)", x: 0, y: 0 });
        gsap.set("[data-drone-led]", { opacity: 0.78, scale: 1 });
        return;
      }

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(rootRef.current, { opacity: 0, y: 5, scale: 0.96 }, { opacity: "var(--drone-opacity)", y: 0, scale: 1, duration: 0.64 });

      gsap.to(rootRef.current, {
        x: 1,
        y: -2,
        duration: 2.8,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      gsap.to("[data-drone-led]", {
        opacity: 1,
        scale: 1.16,
        duration: 1.35,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef} className="drone-accent" data-shot-layer data-drone-beat aria-hidden="true">
      <svg className="drone-svg" viewBox="0 0 160 72" role="presentation" focusable="false">
        <g className="drone-rotors">
          <ellipse cx="30" cy="22" rx="23" ry="11" />
          <ellipse cx="130" cy="22" rx="23" ry="11" />
          <ellipse cx="38" cy="54" rx="20" ry="9" />
          <ellipse cx="122" cy="54" rx="20" ry="9" />
        </g>
        <g className="drone-frame">
          <path d="M46 29 L74 36 L36 49" />
          <path d="M114 29 L86 36 L124 49" />
          <path d="M75 34 L85 34" />
          <path d="M67 40 L93 40" />
        </g>
        <g className="drone-core">
          <path d="M66 31 C72 25 88 25 94 31 L89 45 C83 50 76 50 70 45 Z" />
          <circle cx="80" cy="34" r="4.2" data-drone-led />
        </g>
      </svg>
    </div>
  );
}

export default DroneAccent;
