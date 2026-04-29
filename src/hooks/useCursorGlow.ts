import { useEffect } from 'react';

export function useCursorGlow() {
  useEffect(() => {
    const el = document.createElement('div');
    el.className = 'cursor-glow';
    el.style.opacity = '0';
    document.body.appendChild(el);

    let raf: number | null = null;
    let tx = 0, ty = 0, cx = 0, cy = 0;

    function onMove(e: MouseEvent) {
      tx = e.clientX; ty = e.clientY;
      el.style.opacity = '1';
      if (!raf) raf = requestAnimationFrame(tick);
    }
    function tick() {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      el.style.left = cx + 'px';
      el.style.top  = cy + 'px';
      if (Math.abs(tx - cx) > 0.5 || Math.abs(ty - cy) > 0.5) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = null;
      }
    }
    function onLeave() { el.style.opacity = '0'; }

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      el.remove();
    };
  }, []);
}
