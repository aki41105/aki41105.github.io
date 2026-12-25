---
layout: null
permalink: /film.js
---
/* 再生を押すまで操作バーを出さず、表紙の絵をそのまま見せる。 */
for (const video of document.querySelectorAll(".film video")) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "play";
  button.setAttribute("aria-label", video.dataset.play);
  video.controls = false;
  video.after(button);
  button.addEventListener("click", () => {
    button.remove();
    video.controls = true;
    video.focus();
    video.play();
  });
}
