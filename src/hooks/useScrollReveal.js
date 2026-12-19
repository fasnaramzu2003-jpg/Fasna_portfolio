import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Plays every time the element enters the screen, from above or below.
// When it leaves, it resets so it can play again.
function replay(trigger, targets, from, to, start = "top 88%") {
  const play = () => {
    gsap.killTweensOf(targets);
    gsap.fromTo(targets, from, { ...to, clearProps: "transform,opacity" });
  };
  const hide = () => {
    gsap.killTweensOf(targets);
    gsap.set(targets, from);
  };

  gsap.set(targets, from); // start hidden, so there is no flash
  ScrollTrigger.create({
    trigger,
    start,
    end: "bottom top",
    onEnter: play,
    onEnterBack: play,
    onLeave: hide,
    onLeaveBack: hide,
  });
}

export default function useScrollReveal(key) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // One element fades up
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        replay(el, el, { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" });
      });

      // Children of a group appear one after another
      gsap.utils.toArray("[data-stagger]").forEach((group) => {
        replay(
          group,
          group.children,
          { opacity: 0, y: 32 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.12 }
        );
      });

      // Project cards appear one by one
      gsap.utils.toArray("[data-card]").forEach((el, i) => {
        replay(
          el,
          el,
          { opacity: 0, y: 60, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            delay: (i % 2) * 0.25,
            ease: "power3.out",
            onStart: () => { el.style.transition = "none"; },
            onComplete: () => { el.style.transition = ""; },
          },
          "top 90%"
        );
      });

      // Headings slide up from behind a line
      gsap.utils.toArray("[data-heading]").forEach((el) => {
        replay(el, el, { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: "power3.out" }, "top 92%");
      });
    });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t = setTimeout(refresh, 800);
    return () => {
      window.removeEventListener("load", refresh);
      clearTimeout(t);
      mm.revert();
    };
    
  }, [key]);
}