import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import buildPlate from "../../docs/build-static-clean.png";
import DustParticles from "./DustParticles";
import DroneAccent from "./DroneAccent";
import ForegroundLeaves from "./ForegroundLeaves";
import PotteryWheelStation from "./PotteryWheelStation";
import RoboticArmMoment from "./RoboticArmMoment";
import useReducedMotion from "./useReducedMotion";

function BuildFrameScene() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const reduceMotion = useReducedMotion();

    const context = gsap.context(() => {
      if (reduceMotion) {
        gsap.set("[data-shot-layer]", { opacity: 1, scale: 1, y: 0 });
        return;
      }

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo("[data-environment-plate]", { opacity: 0, scale: 1.035 }, { opacity: 1, scale: 1, duration: 0.9 })
        .fromTo("[data-door-depth]", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.75 }, "-=0.46")
        .fromTo("[data-atmosphere]", { opacity: 0 }, { opacity: 1, duration: 1.15, ease: "power2.out" }, "-=0.44");
    }, rootRef);

    return () => context.revert();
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
          <span className="sun-column sun-column-left" />
          <span className="sun-column sun-column-center" />
          <span className="sun-column sun-column-right" />
          <span className="floor-bounce" />
        </div>

        <DustParticles />
        <DroneAccent />
        <RoboticArmMoment />
        <PotteryWheelStation />
        <ForegroundLeaves />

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
