import { useEffect, useRef, useState } from 'react';

export default function Reveal({ children, className = '' }) {
  const ref = useRef(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Only animate content that starts below the first screen
    if (calm || el.getBoundingClientRect().top < innerHeight) return;
    setHidden(true);
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setHidden(false); io.disconnect(); }
    }, { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`transition duration-700 ${hidden ? 'translate-y-4 opacity-0' : ''} ${className}`}>
      {children}
    </div>
  );
}
