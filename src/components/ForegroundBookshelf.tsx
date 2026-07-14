import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import useReducedMotion from "./useReducedMotion";

function ForegroundBookshelf() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduceMotion = useReducedMotion();

    const context = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(rootRef.current, { opacity: 1, x: 0 });
        return;
      }

      gsap
        .timeline({ delay: 0.22 })
        .fromTo(rootRef.current, { opacity: 0, x: -44 }, { opacity: 1, x: 0, duration: 1.05, ease: "power3.out" })
        .fromTo("[data-foreground-shelf]", { opacity: 0, x: -18 }, { opacity: 1, x: 0, duration: 0.72, stagger: 0.06, ease: "power2.out" }, "-=0.62");
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef} className="foreground-bookshelf" aria-hidden="true">
      <div className="shelf-side" />
      <div className="shelf-stack shelf-stack-upper" data-foreground-shelf />
      <div className="shelf-stack shelf-stack-middle" data-foreground-shelf />
      <div className="shelf-stack shelf-stack-lower" data-foreground-shelf />
      <div className="shelf-shadow" />
    </div>
  );
}

export default ForegroundBookshelf;
