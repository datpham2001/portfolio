import { useEffect, useRef } from 'react';

export function useMagnetic(strength = 0.3) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function move(e: MouseEvent) {
      const r = el!.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      el!.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    }
    function leave() { el!.style.transform = ''; }

    el.addEventListener('mousemove', move);
    el.addEventListener('mouseleave', leave);
    return () => {
      el.removeEventListener('mousemove', move);
      el.removeEventListener('mouseleave', leave);
    };
  }, [strength]);

  return ref;
}
