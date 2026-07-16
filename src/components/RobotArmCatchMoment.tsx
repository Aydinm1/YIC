import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import transparentArm from "../../docs/transparentArm.png";
import useReducedMotion from "./useReducedMotion";

const POSE_DEBUG: false | "rest" | "bookA" | "bookB" | "catch" | "absorb" = false;

const REST_POSE = {
  arm: { x: 0, y: 0, rotate: 96, scale: 0.92 },
  book: { autoAlpha: 0, x: -208, y: -292, rotate: -22, scale: 0.76 },
};

const BOOK_KEYFRAME_A = {
  book: { autoAlpha: 1, x: -102, y: -254, rotate: 18, scale: 0.86 },
};

const BOOK_KEYFRAME_B = {
  book: { autoAlpha: 1, x: -10, y: -70, rotate: 66, scale: 0.94 },
};

const CATCH_POSE = {
  arm: { x: 40, y: -154, rotate: 12, scale: 1 },
  book: { autoAlpha: 1, x: 46, y: 94, rotate: 42, scale: 1 },
};

const ABSORB_POSE = {
  arm: { x: 34, y: -142, rotate: 17, scale: 0.99 },
  book: { autoAlpha: 1, x: 42, y: 106, rotate: 38, scale: 0.98 },
};

const RETURN_POSE = {
  arm: { x: 6, y: -12, rotate: 88, scale: 0.93 },
  book: { autoAlpha: 1, x: -8, y: 34, rotate: 12, scale: 0.88 },
};

function RobotArmCatchMoment() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduceMotion = useReducedMotion();

    const context = gsap.context(() => {
      gsap.set(rootRef.current, { autoAlpha: 1 });
      gsap.set("[data-arm-full]", { transformOrigin: "11.5% 34%" });
      gsap.set("[data-book]", { transformOrigin: "50% 55%" });
      gsap.set("[data-arm-full]", REST_POSE.arm);
      gsap.set("[data-book]", REST_POSE.book);

      if (POSE_DEBUG) {
        if (POSE_DEBUG === "catch") {
          gsap.set("[data-arm-full]", CATCH_POSE.arm);
          gsap.set("[data-book]", CATCH_POSE.book);
        } else if (POSE_DEBUG === "absorb") {
          gsap.set("[data-arm-full]", ABSORB_POSE.arm);
          gsap.set("[data-book]", ABSORB_POSE.book);
        } else if (POSE_DEBUG === "bookA") {
          gsap.set("[data-book]", BOOK_KEYFRAME_A.book);
        } else if (POSE_DEBUG === "bookB") {
          gsap.set("[data-book]", BOOK_KEYFRAME_B.book);
        }
        return;
      }

      if (reduceMotion) {
        gsap.set("[data-book]", { autoAlpha: 0 });
        return;
      }

      gsap.to("[data-arm-full]", {
        y: "+=4",
        rotate: "-=1.6",
        duration: 2.8,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      const timeline = gsap.timeline({
        delay: 0.85,
        repeat: -1,
        repeatDelay: 2.7,
        defaults: { ease: "power3.inOut" },
      });

      timeline
        .set("[data-arm-full]", REST_POSE.arm, 0)
        .set("[data-book]", REST_POSE.book, 0)
        .to("[data-book]", { ...BOOK_KEYFRAME_A.book, duration: 0.24, ease: "power2.out" }, 0.55)
        .to("[data-book]", { ...BOOK_KEYFRAME_B.book, duration: 0.28, ease: "power2.in" }, 0.78)
        .to("[data-arm-full]", { ...CATCH_POSE.arm, duration: 0.42, ease: "power3.out" }, 0.7)
        .to("[data-book]", { ...CATCH_POSE.book, duration: 0.24, ease: "power4.out" }, 1.02)
        .to("[data-arm-full]", { ...ABSORB_POSE.arm, duration: 0.2, ease: "sine.out" }, 1.14)
        .to("[data-book]", { ...ABSORB_POSE.book, duration: 0.2, ease: "sine.out" }, 1.14)
        .to("[data-arm-full]", { ...RETURN_POSE.arm, duration: 0.58, ease: "power2.inOut" }, 1.55)
        .to("[data-book]", { ...RETURN_POSE.book, duration: 0.58, ease: "power2.inOut" }, 1.55)
        .to("[data-book]", { autoAlpha: 0, duration: 0.16, ease: "power2.out" }, 2.18)
        .to("[data-arm-full]", { ...REST_POSE.arm, duration: 0.42, ease: "power2.inOut" }, 2.18);
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef} className="robot-arm-catch-moment" data-shot-layer aria-hidden="true">
      <div className="robot-arm-shadow" />
      <img className="robot-arm-full" data-arm-full src={transparentArm} alt="" draggable="false" />
      <div className="caught-book" data-book>
        <span className="caught-book-cover" />
        <span className="caught-book-spine" />
        <span className="caught-book-pages" />
      </div>
      <div className="robot-arm-pillar-occlusion" />
    </div>
  );
}

export default RobotArmCatchMoment;
