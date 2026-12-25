---
layout: null
permalink: /copy-bibtex.js
---
const ja = document.documentElement.lang === "ja";
const button = document.querySelector("[data-copy]");
const citation = document.getElementById(button.dataset.copy);
const label = button.querySelector("span");
button.hidden = false;
button.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(citation.textContent);
    label.textContent = ja ? "コピーしました" : "Copied";
  } catch {
    window.getSelection().selectAllChildren(citation);
    label.textContent = ja ? "選びました。コピーしてください" : "Selected — copy manually";
  }
  setTimeout(() => { label.textContent = ja ? "BibTeX をコピー" : "Copy BibTeX"; }, 2500);
});
