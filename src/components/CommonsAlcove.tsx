import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import useReducedMotion from "./useReducedMotion";

type CommonsAlcoveProps = {
  side: "left" | "right";
  variant: "books" | "pottery";
  label: string;
};

function CommonsAlcove({ side, variant, label }: CommonsAlcoveProps) {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const reduceMotion = useReducedMotion();
    const direction = side === "left" ? -1 : 1;

    const context = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(rootRef.current, { opacity: 1, x: 0 });
        return;
      }

      gsap
        .timeline({ delay: side === "left" ? 0.55 : 0.68 })
        .fromTo(rootRef.current, { opacity: 0, x: direction * 34 }, { opacity: 1, x: 0, duration: 0.9, ease: "power3.out" })
        .fromTo("[data-alcove-depth]", { opacity: 0, scaleY: 0.74 }, { opacity: 1, scaleY: 1, duration: 0.7, ease: "power2.out" }, "-=0.4");
    }, rootRef);

    return () => context.revert();
  }, [side]);

  return (
    <aside ref={rootRef} className={`alcove alcove-${side} alcove-${variant}`} aria-label={label}>
      <div className="alcove-arch" data-alcove-depth />
      <div className="alcove-back" data-alcove-depth />
      {variant === "books" ? (
        <div className="alcove-program books-mass" data-alcove-depth>
          <span />
          <span />
          <span />
        </div>
      ) : (
        <div className="alcove-program pottery-mass" data-alcove-depth>
          <span />
          <span />
        </div>
      )}
      <div className="alcove-floor" data-alcove-depth />
    </aside>
  );
}

export default CommonsAlcove;
