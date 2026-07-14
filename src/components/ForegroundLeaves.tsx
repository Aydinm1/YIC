import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import useReducedMotion from "./useReducedMotion";

function ForegroundLeaves() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduceMotion = useReducedMotion();

    const context = gsap.context(() => {
      if (reduceMotion) {
        gsap.set("[data-leaf-frond]", { rotate: 0 });
        return;
      }

      gsap.fromTo(rootRef.current, { opacity: 0 }, { opacity: 1, duration: 0.9, delay: 0.6 });
      gsap.to("[data-leaf-frond]", {
        rotate: "random(-4, 5)",
        x: "random(-2, 2)",
        duration: "random(2.4, 4.2)",
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.12,
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef} className="foreground-leaves" data-shot-layer aria-hidden="true">
      <svg className="leaf-cluster leaf-cluster-left" viewBox="0 0 170 190" role="presentation" focusable="false">
        <g data-leaf-frond>
          <path d="M76 182 C58 136 52 88 72 36" />
          <path d="M70 92 C42 82 22 64 11 38 C40 40 64 58 77 86 Z" />
          <path d="M79 118 C48 122 26 114 7 94 C34 84 62 88 83 109 Z" />
          <path d="M84 143 C54 154 31 154 8 140 C32 124 62 123 88 135 Z" />
          <path d="M74 76 C98 58 121 50 151 56 C132 79 108 91 78 86 Z" />
        </g>
      </svg>
      <svg className="leaf-cluster leaf-cluster-right" viewBox="0 0 150 170" role="presentation" focusable="false">
        <g data-leaf-frond>
          <path d="M72 160 C70 111 82 68 116 20" />
          <path d="M82 94 C111 87 132 69 142 41 C112 43 91 59 78 86 Z" />
          <path d="M77 119 C105 127 127 123 146 106 C121 95 96 98 74 111 Z" />
          <path d="M70 136 C46 123 31 103 26 76 C54 84 71 102 76 129 Z" />
        </g>
      </svg>
    </div>
  );
}

export default ForegroundLeaves;
