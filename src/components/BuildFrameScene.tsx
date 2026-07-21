import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import buildPlate from "../../docs/AI Image Upscaler (1).png";
import RobotArmCatchMoment from "./RobotArmCatchMoment";
import useReducedMotion from "./useReducedMotion";

const dustMotes = Array.from({ length: 34 }, (_, index) => ({
  id: index,
  left: 33 + ((index * 13) % 36),
  top: 10 + ((index * 17) % 54),
  size: 1 + (index % 4) * 0.35,
}));

function BuildFrameScene() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const reduceMotion = useReducedMotion();

    const context = gsap.context(() => {
      if (reduceMotion) {
        gsap.set("[data-shot-layer]", { opacity: 1, scale: 1, y: 0 });
        gsap.set("[data-dust-mote]", { opacity: 0.2 });
        return;
      }

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo("[data-environment-plate]", { opacity: 0, scale: 1.025 }, { opacity: 1, scale: 1, duration: 1.05 })
        .fromTo("[data-door-depth]", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.75 }, "-=0.46")
        .fromTo("[data-atmosphere]", { opacity: 0 }, { opacity: 1, duration: 1.15, ease: "power2.out" }, "-=0.44");

      gsap.to("[data-dust-mote]", {
        y: "random(-22, -10)",
        x: "random(-5, 6)",
        opacity: "random(0.14, 0.42)",
        duration: "random(4, 7)",
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.09,
      });
    }, rootRef);

    if (reduceMotion) {
      return () => context.revert();
    }

    const setMouseX = gsap.quickTo(rootRef.current, "--mouse-x", {
      duration: 0.8,
      ease: "power3.out",
    });
    const setMouseY = gsap.quickTo(rootRef.current, "--mouse-y", {
      duration: 0.8,
      ease: "power3.out",
    });

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = rootRef.current?.getBoundingClientRect();

      if (!bounds) {
        return;
      }

      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;

      setMouseX(x);
      setMouseY(y);
    };

    const handlePointerLeave = () => {
      setMouseX(0);
      setMouseY(0);
    };

    rootRef.current?.addEventListener("pointermove", handlePointerMove);
    rootRef.current?.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      rootRef.current?.removeEventListener("pointermove", handlePointerMove);
      rootRef.current?.removeEventListener("pointerleave", handlePointerLeave);
      context.revert();
    };
  }, []);

  return (
    <section ref={rootRef} className="build-frame-scene" aria-label="YIC build sanctuary cinematic frame">
      <div className="shot-canvas">
        <img
          className="environment-plate"
          data-shot-layer
          data-environment-plate
          src={buildPlate}
          alt=""
          aria-hidden="true"
        />

        <div className="atmosphere-layer" data-shot-layer data-atmosphere aria-hidden="true">
          <span className="skylight-bloom" />
          <span className="god-rays god-rays-left" />
          <span className="god-rays god-rays-center" />
          <span className="god-rays god-rays-right" />
          <span className="sun-column sun-column-left" />
          <span className="sun-column sun-column-center" />
          <span className="sun-column sun-column-right" />
          <span className="floor-bounce" />
        </div>

        <div className="dust-layer" data-shot-layer aria-hidden="true">
          {dustMotes.map((mote) => (
            <span
              key={mote.id}
              data-dust-mote
              style={{
                left: `${mote.left}%`,
                top: `${mote.top}%`,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
              }}
            />
          ))}
        </div>

        <div className="motion-layer-slots" aria-hidden="true">
          <div className="motion-slot motion-slot-drone" data-future-layer="drone" />
          <RobotArmCatchMoment />
          <div className="motion-slot motion-slot-turntable" data-future-layer="turntable" />
          <div
            className="robot-arm-foreground-mask"
            data-shot-layer
            aria-hidden="true"
            style={{ backgroundImage: `url(${buildPlate})` }}
          />
        </div>

        <div className="foreground-door-depth" data-shot-layer data-door-depth aria-hidden="true">
          <span className="door-depth door-depth-left" />
          <span className="door-depth door-depth-right" />
          <span className="door-depth door-depth-bottom" />
        </div>
      </div>
    </section>
  );
}

export default BuildFrameScene;
