import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";

export default function PageTransition() {
  const ref = useRef(null);
  const { pathname } = useLocation();
  const prev = useRef(pathname);

  useLayoutEffect(() => {
    if (prev.current === pathname) return; // same page, or first load
    prev.current = pathname;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = ref.current;
    gsap.killTweensOf(el);
    gsap.set(el, { yPercent: 0, display: "flex" });

    const tl = gsap.timeline();
    tl.to(el, { yPercent: -100, duration: 0.75, delay: 0.2, ease: "power3.inOut" })
      .set(el, { display: "none" });

    return () => tl.kill();
  }, [pathname]);

  return (
    <div ref={ref} className="transition" aria-hidden="true">
      Fasna Fathima
    </div>
  );
}