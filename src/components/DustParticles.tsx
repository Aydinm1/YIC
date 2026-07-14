import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import useReducedMotion from "./useReducedMotion";

const particles = Array.from({ length: 26 }, (_, index) => ({
  id: index,
  x: 36 + ((index * 11) % 33),
  y: 13 + ((index * 7) % 48),
  size: 1 + (index % 3) * 0.45,
}));

function DustParticles() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduceMotion = useReducedMotion();

    const context = gsap.context(() => {
      if (reduceMotion) {
        gsap.set("[data-dust]", { opacity: 0.28 });
        return;
      }

      gsap.fromTo(rootRef.current, { opacity: 0 }, { opacity: 1, duration: 1.4, ease: "power2.out", delay: 0.45 });
      gsap.to("[data-dust]", {
        x: "random(-6, 7)",
        y: "random(-12, 8)",
        opacity: "random(0.18, 0.48)",
        duration: "random(3.2, 5.6)",
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.08,
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef} className="dust-particles" data-shot-layer aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={particle.id}
          data-dust
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
          }}
        />
      ))}
    </div>
  );
}

export default DustParticles;
