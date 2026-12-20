---
layout: null
permalink: /copy-bibtex.js
---
const button = document.querySelector("[data-copy]");
const citation = document.getElementById(button.dataset.copy);
const label = button.querySelector("span");
button.hidden = false;
button.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(citation.textContent);
    label.textContent = "Copied";
  } catch {
    window.getSelection().selectAllChildren(citation);
    label.textContent = "Selected — copy manually";
  }
  setTimeout(() => { label.textContent = "Copy BibTeX"; }, 2500);
});
