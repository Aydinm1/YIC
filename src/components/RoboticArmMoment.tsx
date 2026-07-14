import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import useReducedMotion from "./useReducedMotion";

function RoboticArmMoment() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduceMotion = useReducedMotion();

    const context = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(rootRef.current, { opacity: 0.92 });
        gsap.set("[data-arm-forearm]", { rotate: 0 });
        return;
      }

      const timeline = gsap.timeline({ delay: 1.0, repeat: -1, repeatDelay: 2.4, defaults: { ease: "power2.inOut" } });

      gsap.fromTo(rootRef.current, { opacity: 0, y: 10 }, { opacity: 0.92, y: 0, duration: 0.9, ease: "power3.out", delay: 0.48 });

      timeline
        .to("[data-falling-book]", { opacity: 1, y: 50, rotate: -12, duration: 0.7, ease: "power2.in" })
        .to("[data-arm-forearm]", { rotate: -24, duration: 0.55 }, "-=0.36")
        .to("[data-arm-claw]", { rotate: 8, duration: 0.22 }, "-=0.18")
        .to("[data-falling-book]", { x: -10, y: 70, rotate: -20, duration: 0.35 }, "-=0.1")
        .to("[data-arm-forearm]", { rotate: 10, duration: 0.55 })
        .to("[data-arm-claw]", { rotate: -12, duration: 0.24 }, "-=0.34")
        .to("[data-falling-book]", { opacity: 0, x: -34, y: 82, duration: 0.38 }, "-=0.32")
        .to("[data-arm-claw]", { rotate: 13, duration: 0.18, yoyo: true, repeat: 3 })
        .to("[data-arm-forearm]", { rotate: 0, duration: 0.46 }, "-=0.1");
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef} className="robotic-arm-moment" data-shot-layer aria-hidden="true">
      <svg className="robotic-arm-svg" viewBox="0 0 280 260" role="presentation" focusable="false">
        <g className="falling-book" data-falling-book>
          <path d="M177 38 L217 45 L211 84 L171 76 Z" />
          <path d="M194 41 L188 79" />
        </g>
        <g className="arm-base">
          <path d="M34 216 L90 210 L98 240 L41 247 Z" />
          <circle cx="91" cy="209" r="20" />
        </g>
        <g className="arm-upper">
          <path d="M91 204 C111 168 130 134 154 102" />
          <path d="M108 213 C128 174 148 139 172 110" />
          <circle cx="164" cy="104" r="20" />
        </g>
        <g className="arm-forearm" data-arm-forearm>
          <path d="M165 104 C183 86 202 71 228 60" />
          <path d="M178 119 C198 101 217 85 240 74" />
          <circle cx="237" cy="68" r="15" />
          <g className="arm-claw" data-arm-claw>
            <path d="M246 64 L270 50" />
            <path d="M247 69 L274 70" />
            <path d="M245 74 L267 90" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export default RoboticArmMoment;
