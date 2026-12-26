const brain = document.querySelector(".brain");

const core = document.querySelector(".core");

let pulse = 0;

setInterval(() => {
  pulse++;

  if (core) {
    core.style.transform =
      `scale(${1 + Math.sin(pulse * 0.08) * 0.06})`;
  }
}, 50);

// Dashboard module interaction
document.querySelectorAll(".modules article")
  .forEach((module) => {

    module.style.cursor = "pointer";

    module.addEventListener("click", () => {
      const title = module.querySelector("h2").textContent;

      alert(
        title + "\n\nModule interface is under development."
      );
    });

  });

console.log("NEXORA DEFENSE BRAIN initialized.");
