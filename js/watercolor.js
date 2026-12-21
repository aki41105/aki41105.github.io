---
layout: null
permalink: /watercolor.js
---
// にじみをページ上の位置に残し、乾いたら取り除く。
const paper = document.createElement("div");
paper.className = "pigments";
paper.setAttribute("aria-hidden", "true");
document.body.prepend(paper);
const quiet = matchMedia("(prefers-reduced-motion: reduce)");
let last = scrollY, ink = 0;

addEventListener("scroll", () => {
  if (quiet.matches) return;
  const y = Math.max(0, Math.min(scrollY, paper.offsetHeight - innerHeight));
  if (Math.abs(y - last) < (paper.childElementCount ? innerHeight * .27 : 20)) return;
  const drop = document.createElement("span");
  drop.className = "bloom";
  drop.dataset.ink = ink++ % 4;
  drop.style.top = y + innerHeight * (y > last ? .72 : .32) + "px";
  if (paper.childElementCount >= 6) paper.firstElementChild.remove();
  paper.append(drop);
  last = y;
}, { passive: true });
paper.addEventListener("animationend", e => { if (e.animationName === "dry") e.target.remove(); });
quiet.addEventListener("change", () => { paper.replaceChildren(); last = scrollY; });
