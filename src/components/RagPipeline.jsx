import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function RagPipeline({ steps }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    const el = root.current;
    const mm = gsap.matchMedia();

    mm.add(
      {
        desk: "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
        mob: "(max-width: 899px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { desk } = context.conditions;
        const items = el.querySelectorAll(".pipe__step");
        const fills = el.querySelectorAll(".pipe__fill");

        gsap.set(items, { opacity: 0.35 });
        gsap.set(fills, desk
          ? { scaleX: 0, transformOrigin: "left center" }
          : { scaleY: 0, transformOrigin: "center top" });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        });

        items.forEach((item, i) => {
          tl.to(item, {
            opacity: 1,
            borderColor: "#e0a030",
            backgroundColor: "rgba(224, 160, 48, 0.14)",
            duration: 1,
          });
          if (fills[i]) {
            tl.to(fills[i], desk ? { scaleX: 1, duration: 1 } : { scaleY: 1, duration: 1 });
          }
        });
      },
      el
    );

    return () => mm.revert();
  }, [steps]);

  return (
    <ol className="pipe" ref={root}>
      {steps.map(([n, t, s], i) => (
        <li key={n} className="pipe__step">
          <span className="label">{n}</span>
          <h3>{t}</h3>
          <p>{s}</p>
          {i < steps.length - 1 && (
            <span className="pipe__link" aria-hidden="true">
              <span className="pipe__fill" />
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}