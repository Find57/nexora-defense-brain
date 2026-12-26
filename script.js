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
// NEXORA THREAT DETECTION ENGINE

const eventBox = document.getElementById("security-events");

const simulatedEvents = [
  {
    name: "NORMAL LOGIN",
    failedLogins: 0,
    unusualLocation: false,
    unusualTransfer: false
  },
  {
    name: "SUSPICIOUS LOGIN",
    failedLogins: 5,
    unusualLocation: true,
    unusualTransfer: false
  },
  {
    name: "UNUSUAL TRANSFER",
    failedLogins: 0,
    unusualLocation: false,
    unusualTransfer: true
  },
  {
    name: "HIGH RISK ACTIVITY",
    failedLogins: 8,
    unusualLocation: true,
    unusualTransfer: true
  }
];

function calculateRisk(event) {
  let score = 0;

  score += Math.min(event.failedLogins * 5, 40);

  if (event.unusualLocation) score += 30;
  if (event.unusualTransfer) score += 30;

  return Math.min(score, 100);
}

function runDetection() {
  if (!eventBox) return;

  const event = simulatedEvents[
    Math.floor(Math.random() * simulatedEvents.length)
  ];

  const risk = calculateRisk(event);

  // UPDATE RISK DASHBOARD

  const scoreDisplay = document.getElementById("risk-score");
  const riskFill = document.getElementById("risk-fill");
  const riskLabel = document.getElementById("risk-label");

  if (scoreDisplay) {
    scoreDisplay.textContent = risk;
  }

  if (riskFill) {
    riskFill.style.width = risk + "%";
    riskFill.style.background =
      risk >= 70 ? "#ff526b" :
      risk >= 30 ? "#ffbf55" :
      "#35dfff";
  }

  if (riskLabel) {
    riskLabel.textContent =
      risk >= 70 ? "HIGH RISK DETECTED" :
      risk >= 30 ? "SUSPICIOUS ACTIVITY — REVIEW" :
      "LOW RISK — NORMAL ACTIVITY";

    riskLabel.style.color =
      risk >= 70 ? "#ff526b" :
      risk >= 30 ? "#ffbf55" :
      "#38e8b0";
  }

  let status = "NORMAL";
  let statusClass = "event-safe";

  if (risk >= 70) {
    status = "HIGH RISK";
    statusClass = "event-danger";
  } else if (risk >= 30) {
    status = "REVIEW";
    statusClass = "event-warning";
  }

  // NEXORA EARLY WARNING SYSTEM

  const warningText = document.getElementById("warning-text");
  const warningMessage = document.getElementById("warning-message");

  if (warningText && warningMessage) {
    if (risk >= 70) {
      warningText.textContent =
        "HIGH RISK: Immediate security review recommended.";

      warningMessage.style.borderColor = "#ff526b";
      warningMessage.style.color = "#ff526b";

    } else if (risk >= 30) {
      warningText.textContent =
        "WARNING: Suspicious activity requires investigation.";

      warningMessage.style.borderColor = "#ffbf55";
      warningMessage.style.color = "#ffbf55";

    } else {
      warningText.textContent =
        "NO HIGH-RISK ACTIVITY IN CURRENT SIMULATION.";

      warningMessage.style.borderColor = "#38e8b0";
      warningMessage.style.color = "#38e8b0";
    }
  }

  const row = document.createElement("div");
  row.className = "event";

  const name = document.createElement("span");
  name.textContent = event.name;

  const result = document.createElement("span");
  result.className = statusClass;
  result.textContent = status + " | RISK " + risk;

  row.append(name, result);
  eventBox.prepend(row);

  while (eventBox.children.length > 8) {
    eventBox.lastElementChild.remove();
  }

  console.log("NEXORA Risk Score:", risk);
}

runDetection();
setInterval(runDetection, 5000);
// NEXORA BANK INTERACTION

document.querySelectorAll(".bank-node")
  .forEach((bank, index) => {

    bank.addEventListener("click", () => {

      const title = document.getElementById("selected-bank");
      const info = document.getElementById("bank-information");

      if (title && info) {
        title.textContent = "BANK " + (index + 1);

        info.textContent =
          "Simulated bank selected. Security monitoring is currently in demonstration mode.";
      }

    });

  });
