import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import useReducedMotion from "../useReducedMotion";

function TurntableStation() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduceMotion = useReducedMotion();

    const context = gsap.context(() => {
      if (reduceMotion) {
        gsap.set("[data-turntable-platter]", { rotate: 0 });
        return;
      }

      gsap.to("[data-turntable-platter]", {
        rotate: 360,
        duration: 6.5,
        ease: "none",
        repeat: -1,
      });

      gsap.to("[data-turntable-needle]", {
        rotate: 0.8,
        duration: 1.8,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef} className="turntable-station" aria-hidden="true">
      <div className="speaker speaker-left">
        <span />
        <span />
      </div>
      <div className="speaker speaker-right">
        <span />
        <span />
      </div>
      <div className="station-case">
        <div className="mixer">
          {Array.from({ length: 12 }, (_, index) => (
            <span key={index} />
          ))}
        </div>
        <div className="turntable">
          <span className="turntable-platter" data-turntable-platter />
          <span className="turntable-label" />
          <span className="turntable-needle" data-turntable-needle />
          <span className="clay-pot" />
        </div>
      </div>
      <div className="storage-slats">
        {Array.from({ length: 8 }, (_, index) => (
          <span key={index} />
        ))}
      </div>
    </div>
  );
}

export default TurntableStation;
