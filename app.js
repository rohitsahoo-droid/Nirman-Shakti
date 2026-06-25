const routes = ["home", "workers", "customers", "about", "dashboard"];
const tierCopy = {
  Bronze: "Bronze workers are verified and ready for nearby entry-level jobs.",
  Silver: "Silver workers have strong completion history and earn priority visibility.",
  Gold: "Gold workers unlock higher-value work through ratings, attendance, and no-dispute streaks.",
  Platinum: "Platinum workers are premium trusted kaarigars for repeat customers and urgent jobs."
};
const skillRates = {
  plumber: 900,
  electrician: 1050,
  carpenter: 1200,
  painter: 900,
  maid: 520,
  mechanic: 1100
};

function formatRs(value) {
  return `Rs ${Math.round(value).toLocaleString("en-IN")}`;
}

function setRoute(route) {
  if (!routes.includes(route)) return;
  document.querySelectorAll("[data-page]").forEach((page) => {
    page.classList.toggle("is-active", page.dataset.page === route);
  });
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.route === route);
  });
  if (window.location.hash !== `#${route}`) {
    window.history.replaceState(null, "", `#${route}`);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initWebsiteNav() {
  document.querySelectorAll("[data-route]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const route = trigger.dataset.route;
      if (!route) return;
      event.preventDefault();
      setRoute(route);
    });
  });

  const initialRoute = window.location.hash.replace("#", "");
  if (routes.includes(initialRoute)) setRoute(initialRoute);
}

function initLanguageToggle() {
  document.querySelectorAll(".lang-option").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".lang-option").forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      document.body.dataset.language = button.dataset.lang;
    });
  });
}

function initTicker() {
  const ticker = document.getElementById("workerTicker");
  if (!ticker) return;
  let count = 24862;
  window.setInterval(() => {
    count += Math.floor(Math.random() * 4) + 1;
    ticker.textContent = count.toLocaleString("en-IN");
  }, 2200);
}

function initTierControl() {
  const description = document.getElementById("tierDescription");
  if (!description) return;

  document.querySelectorAll(".tier-button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".tier-button").forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      description.textContent = tierCopy[button.dataset.tier] || tierCopy.Bronze;
    });
  });
}

function initIncomeCalculator() {
  const skillInput = document.getElementById("skillInput");
  const jobsInput = document.getElementById("jobsInput");
  const jobsOutput = document.getElementById("jobsOutput");
  const earningOutput = document.getElementById("earningOutput");
  if (!skillInput || !jobsInput || !jobsOutput || !earningOutput) return;

  const update = () => {
    const jobs = Number(jobsInput.value);
    const rate = skillRates[skillInput.value] || skillRates.plumber;
    jobsOutput.textContent = `${jobs} jobs`;
    earningOutput.textContent = formatRs(jobs * rate);
  };

  skillInput.addEventListener("change", update);
  jobsInput.addEventListener("input", update);
  update();
}

function initSignupForm() {
  const form = document.getElementById("workerSignup");
  const note = document.getElementById("signupNote");
  if (!form || !note) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "Worker").trim() || "Worker";
    note.textContent = `${name}'s verification draft is ready for Aadhaar and DigiLocker linking.`;
  });
}

function initDashboardTabs() {
  document.querySelectorAll("[data-dashboard]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.dashboard;
      document.querySelectorAll("[data-dashboard]").forEach((item) => {
        item.classList.toggle("is-active", item.dataset.dashboard === target);
      });
      document.querySelectorAll("[data-dashboard-panel]").forEach((panel) => {
        panel.classList.toggle("is-active", panel.dataset.dashboardPanel === target);
      });
    });
  });
}

function initMobileScreens() {
  const buttons = document.querySelectorAll("[data-screen]");
  const screens = document.querySelectorAll("[data-app-screen]");
  if (!buttons.length || !screens.length) return;

  const setScreen = (screenName) => {
    buttons.forEach((button) => {
      button.classList.toggle("is-active", button.dataset.screen === screenName);
    });
    screens.forEach((screen) => {
      screen.classList.toggle("is-active", screen.dataset.appScreen === screenName);
    });
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => setScreen(button.dataset.screen));
  });

  document.querySelectorAll(".mobile-bottom-nav button").forEach((button, index) => {
    button.addEventListener("click", () => {
      const current = document.querySelector(".app-screen.is-active")?.dataset.appScreen || "";
      const isCustomer = current.startsWith("customer");
      const workerTargets = ["worker-dashboard", "worker-feed", "worker-rank", "worker-wallet"];
      const customerTargets = ["customer-home", "customer-discovery", "customer-tracking", "customer-booking"];
      setScreen((isCustomer ? customerTargets : workerTargets)[index]);
    });
  });
}

function initChoiceButtons() {
  document.querySelectorAll(".language-choice, .payment-options").forEach((group) => {
    group.querySelectorAll("button").forEach((button) => {
      button.addEventListener("click", () => {
        group.querySelectorAll("button").forEach((item) => item.classList.remove("is-active"));
        button.classList.add("is-active");
      });
    });
  });
}

function initStarRating() {
  const stars = document.querySelectorAll(".star-rating button");
  if (!stars.length) return;

  stars.forEach((star, index) => {
    star.classList.add("is-active");
    star.addEventListener("click", () => {
      stars.forEach((item, itemIndex) => {
        item.classList.toggle("is-active", itemIndex <= index);
        item.style.opacity = itemIndex <= index ? "1" : "0.36";
      });
    });
  });
}

initWebsiteNav();
initLanguageToggle();
initTicker();
initTierControl();
initIncomeCalculator();
initSignupForm();
initDashboardTabs();
initMobileScreens();
initChoiceButtons();
initStarRating();
