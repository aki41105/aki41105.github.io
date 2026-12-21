---
layout: null
permalink: /watercolor.js
---
// CSS でスクロールと同期できないブラウザだけ、1秒分の水彩の動きから表示位置を選ぶ。
if (!CSS.supports("animation-timeline: scroll(root block)")) {
  const page = document.documentElement;
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const paint = () => {
    if (!motion.matches) return;
    const range = page.scrollHeight - page.clientHeight;
    const progress = range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0;
    document.body.style.setProperty("--wash-delay", -progress + "s");
  };
  for (const event of ["scroll", "resize", "pageshow"]) addEventListener(event, paint, { passive: true });
  motion.addEventListener("change", paint);
  paint();
}
