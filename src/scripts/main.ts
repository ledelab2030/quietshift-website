const LANG_KEY = "qs-lang";

function syncLangButtons(lang: string): void {
  document.querySelectorAll<HTMLElement>("[data-lang-btn]").forEach((btn) => {
    const active = btn.dataset.langBtn === lang;
    btn.setAttribute("aria-pressed", String(active));
    btn.classList.toggle("is-active", active);
  });
}

function setLang(lang: "en" | "es"): void {
  document.documentElement.setAttribute("data-lang", lang);
  document.documentElement.setAttribute("lang", lang);
  syncLangButtons(lang);
  document.querySelectorAll<HTMLInputElement>("[data-lang-field]").forEach((field) => {
    field.value = lang;
  });
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    /* storage unavailable — toggle still works for this page view */
  }
}

function initLang(): void {
  const current = document.documentElement.getAttribute("data-lang") === "es" ? "es" : "en";
  syncLangButtons(current);
  document.addEventListener("click", (event) => {
    const target =
      event.target instanceof Element ? event.target.closest<HTMLElement>("[data-lang-btn]") : null;
    if (!target) return;
    setLang(target.dataset.langBtn === "es" ? "es" : "en");
  });
}

function initMobileNav(): void {
  const toggle = document.querySelector<HTMLElement>("[data-nav-toggle]");
  const menu = document.querySelector<HTMLElement>("[data-nav-menu]");
  if (!toggle || !menu) return;
  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("mobile-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  menu.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      menu.classList.remove("mobile-open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

function initBookToggle(): void {
  const root = document.querySelector<HTMLElement>("[data-book]");
  if (!root) return;
  const buttons = root.querySelectorAll<HTMLElement>("[data-book-view]");
  const images = root.querySelectorAll<HTMLElement>("[data-book-image]");

  function apply(view: string): void {
    images.forEach((img) => img.classList.toggle("hidden", img.dataset.bookImage !== view));
    buttons.forEach((btn) => btn.classList.toggle("is-active", btn.dataset.bookView === view));
  }

  buttons.forEach((btn) => btn.addEventListener("click", () => apply(btn.dataset.bookView || "cover")));
  apply("cover");
}

function initWaitlistForm(): void {
  const form = document.querySelector<HTMLFormElement>("[data-waitlist-form]");
  if (!form) return;
  const status = form.querySelector<HTMLElement>("[data-waitlist-status]");
  const endpoint = form.dataset.endpoint || "";

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!status) return;
    const lang = document.documentElement.getAttribute("data-lang") === "es" ? "es" : "en";
    const messageKey = lang === "es" ? "Es" : "En";

    if (!endpoint) {
      status.textContent = status.dataset[`disabled${messageKey}`] || "";
      status.hidden = false;
      return;
    }

    const emailInput = form.querySelector<HTMLInputElement>('input[type="email"]');
    const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (submitButton) submitButton.disabled = true;

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailInput?.value ?? "", language: lang }),
      });
      if (!response.ok) throw new Error("waitlist request failed");
      status.textContent = status.dataset[`confirm${messageKey}`] || "";
      status.hidden = false;
      form.reset();
    } catch {
      status.textContent = status.dataset[`error${messageKey}`] || "";
      status.hidden = false;
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });
}

function initReveal(): void {
  const items = document.querySelectorAll<HTMLElement>(".reveal");
  if (items.length === 0) return;
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((el) => observer.observe(el));
}

initLang();
initMobileNav();
initBookToggle();
initWaitlistForm();
initReveal();
