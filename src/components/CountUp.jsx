import { useEffect, useRef, useState } from "react";

const prefersReduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function CountUp({ to, decimals = 0, duration = 1400 }) {
  const ref = useRef(null);
  const [val, setVal] = useState(() => (prefersReduced() ? to : 0));

  useEffect(() => {
    if (prefersReduced()) return;
    let raf;

    const io = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf);

        if (!entry.isIntersecting) {
          setVal(0); // reset so it can count again next time
          return;
        }

        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          setVal(to * (1 - Math.pow(1 - p, 3)));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );

    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);

  return <span ref={ref}>{val.toFixed(decimals)}</span>;
}