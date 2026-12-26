
// NEXORA DEFENSE BRAIN
// CORE ANIMATION

const core = document.querySelector(".core");

let pulse = 0;

setInterval(() => {
  pulse++;

  if (core) {
    core.style.transform =
      `scale(${1 + Math.sin(pulse * 0.08) * 0.06})`;
  }
}, 50);

// MODULE INTERACTION

document.querySelectorAll(".modules article")
  .forEach((module) => {
    module.style.cursor = "pointer";

    module.addEventListener("click", () => {
      const title = module.querySelector("h2").textContent;
      alert(title + "\n\nModule interface is under development.");
    });
  });

// BANK INTELLIGENCE PROFILES

const bankProfiles = [
  {
    name: "BANK 01",
    status: "NORMAL ACTIVITY",
    risk: 5,
    details: "No unusual activity detected."
  },
  {
    name: "BANK 02",
    status: "SUSPICIOUS LOGIN",
    risk: 55,
    details: "Multiple failed logins and unusual location."
  },
  {
    name: "BANK 03",
    status: "UNUSUAL TRANSFER",
    risk: 30,
    details: "Unusual simulated transfer pattern."
  },
  {
    name: "BANK 04",
    status: "NETWORK SCAN",
    risk: 45,
    details: "Unusual network scanning activity."
  },
  {
    name: "BANK 05",
    status: "HIGH RISK ACTIVITY",
    risk: 100,
    details: "Multiple suspicious indicators detected."
  }
];

let selectedBank = null;

// RISK DASHBOARD

function updateRisk(risk, status) {
  const score = document.getElementById("risk-score");
  const fill = document.getElementById("risk-fill");
  const label = document.getElementById("risk-label");

  const color =
    risk >= 70 ? "#ff526b" :
    risk >= 30 ? "#ffbf55" :
    "#35dfff";

  if (score) score.textContent = risk;

  if (fill) {
    fill.style.width = risk + "%";
    fill.style.background = color;
  }

  if (label) {
    label.textContent = status;
    label.style.color = color;
  }
}

// BANK SELECTION

document.querySelectorAll(".bank-node")
  .forEach((bank, index) => {
    bank.addEventListener("click", () => {
      const profile = bankProfiles[index];
      if (!profile) return;

      selectedBank = profile;

      const title = document.getElementById("selected-bank");
      const info = document.getElementById("bank-information");

      if (title) title.textContent = profile.name;

      if (info) {
        info.textContent =
          profile.details + " Risk: " + profile.risk + "/100";
      }

      updateRisk(profile.risk, profile.status);

      const warning = document.getElementById("warning-text");

      if (warning) {
        warning.textContent =
          profile.risk >= 70
            ? "HIGH RISK: Immediate review recommended."
            : profile.risk >= 30
            ? "WARNING: Investigation recommended."
            : "NO HIGH-RISK ACTIVITY IN THIS SIMULATION.";
      }
    });
  });

// SIMULATED THREAT DETECTION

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

  const status =
    risk >= 70 ? "HIGH RISK" :
    risk >= 30 ? "REVIEW" :
    "NORMAL";

  const statusClass =
    risk >= 70 ? "event-danger" :
    risk >= 30 ? "event-warning" :
    "event-safe";

  // Do not overwrite a selected bank's dashboard.

  if (!selectedBank) {
    updateRisk(risk, status);
  }

  const warning = document.getElementById("warning-text");

  if (!selectedBank && warning) {
    warning.textContent =
      risk >= 70
        ? "HIGH RISK: Immediate review recommended."
        : risk >= 30
        ? "WARNING: Suspicious activity requires investigation."
        : "NO HIGH-RISK ACTIVITY IN CURRENT SIMULATION.";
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

  console.log("NEXORA simulated risk:", risk);
}

runDetection();
setInterval(runDetection, 5000);

console.log("NEXORA DEFENSE BRAIN initialized.");
