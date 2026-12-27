// Replay the Generator with public examples only.
(() => {
  "use strict";

  const stage = document.querySelector("[data-passmin]");
  const tools = window.MinTools;
  if (!stage || !tools || tools.reduceMotion) { return; }

  const button = stage.querySelector(".ps-again");
  const phrase = stage.querySelector(".ps-phrase");
  const length = stage.querySelector("[data-length]");
  const examples = ["acorn ferry tulip atlas breeze olive", "harbor ember lilac otter drift cedar", phrase.textContent];

  // Keep the selected separator and the displayed length in sync with each example.
  tools.loop(async () => {
    for (const example of examples) {
      await tools.wait(3600);
      await tools.whenVisible();
      button.classList.add("pressed");
      await tools.wait(180);
      button.classList.remove("pressed");
      phrase.textContent = example;
      length.textContent = example.length + " characters";
    }
  });
})();
