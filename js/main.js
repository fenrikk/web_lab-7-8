/**
 * Головний скрипт мінісайту: ініціалізація модулів після завантаження DOM.
 */

const STORAGE_THEME = "siteTheme";
const STORAGE_CONTACT_DRAFT = "contactDraft";

document.addEventListener("DOMContentLoaded", init);

function init() {
  initActiveNav();
  initMenuToggle();
  initThemeToggle();
  initBackToTop();
  initFooterYear();
  initAccordion();
  initFilters();
  initModal();
  initContactForm();
}

/** Визначає ключ поточної сторінки для data-nav. */
function getCurrentNavKey() {
  const path = window.location.pathname.replace(/\\/g, "/");
  if (path.includes("contact.html")) return "contact";
  if (path.includes("about.html")) return "about";
  return "index";
}

function initActiveNav() {
  const key = getCurrentNavKey();
  document.querySelectorAll(".site-nav__link[data-nav]").forEach((link) => {
    if (link.getAttribute("data-nav") === key) {
      link.classList.add("is-active");
    }
  });
}

function initMenuToggle() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-navigation");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  nav.querySelectorAll(".site-nav__link").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.matchMedia("(max-width: 720px)").matches) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  });
}

function initThemeToggle() {
  const btn = document.querySelector(".theme-toggle");
  if (!btn) return;

  const saved = localStorage.getItem(STORAGE_THEME);
  if (saved === "dark") {
    document.body.classList.add("theme-dark");
  } else if (saved === "light") {
    document.body.classList.remove("theme-dark");
  }

  btn.addEventListener("click", () => {
    document.body.classList.toggle("theme-dark");
    const mode = document.body.classList.contains("theme-dark") ? "dark" : "light";
    localStorage.setItem(STORAGE_THEME, mode);
  });
}

function initBackToTop() {
  const btn = document.querySelector(".back-to-top");
  if (!btn) return;

  const onScroll = () => {
    const show = window.scrollY > 320;
    btn.hidden = !show;
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initFooterYear() {
  const el = document.getElementById("footer-year");
  if (el) {
    el.textContent = String(new Date().getFullYear());
  }
}

function initAccordion() {
  document.querySelectorAll("[data-accordion]").forEach((root) => {
    const items = root.querySelectorAll(".accordion__item");
    items.forEach((item) => {
      const trigger = item.querySelector(".accordion__trigger");
      const panel = item.querySelector(".accordion__panel");
      if (!trigger || !panel) return;

      trigger.addEventListener("click", () => {
        const expanded = trigger.getAttribute("aria-expanded") === "true";
        items.forEach((other) => {
          const t = other.querySelector(".accordion__trigger");
          const p = other.querySelector(".accordion__panel");
          if (!t || !p) return;
          t.setAttribute("aria-expanded", "false");
          p.hidden = true;
        });
        if (!expanded) {
          trigger.setAttribute("aria-expanded", "true");
          panel.hidden = false;
        }
      });
    });
  });
}

function initFilters() {
  const bar = document.querySelector(".filter-bar");
  if (!bar) return;

  const buttons = bar.querySelectorAll(".filter-btn[data-filter]");
  const cards = document.querySelectorAll(".card[data-category]");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.getAttribute("data-filter") || "all";
      buttons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      cards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        const match = category === "all" || cat === category;
        card.hidden = !match;
      });
    });
  });
}

const MODAL_CONTENT = {
  learn1: {
    title: "Курс з веб-технологій",
    body: "Практичні завдання з верстки та інтерактиву. Підходить для початківців з базовим досвідом користування ПК.",
    image: "https://picsum.photos/seed/learn1/800/500",
  },
  proj1: {
    title: "Лендинг для події",
    body: "Дизайн-система з двома темами, форма заявки з валідацією та інтеграція з календарем.",
    image: "https://picsum.photos/seed/proj1/800/500",
  },
  media1: {
    title: "Відеоролик про продукт",
    body: "Зйомка, озвучення та титри. Фінальний ролик до 90 секунд для соцмереж.",
    image: "https://picsum.photos/seed/media1/800/500",
  },
  learn2: {
    title: "Доступність інтерфейсів",
    body: "Чекліст WCAG для типових компонентів: форми, модальні вікна, навігація з клавіатури.",
    image: "https://picsum.photos/seed/learn2/800/500",
  },
};

function initModal() {
  const modal = document.getElementById("detail-modal");
  if (!modal) return;

  const titleEl = modal.querySelector(".modal__title");
  const bodyEl = modal.querySelector(".modal__body");
  const imgEl = modal.querySelector(".modal__image");

  function openModal(id) {
    const data = MODAL_CONTENT[id];
    if (!data || !titleEl || !bodyEl) return;

    titleEl.textContent = data.title;
    bodyEl.textContent = data.body;
    if (imgEl && data.image) {
      imgEl.src = data.image;
      imgEl.alt = data.title;
      imgEl.hidden = false;
    } else if (imgEl) {
      imgEl.hidden = true;
      imgEl.removeAttribute("src");
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-modal-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-modal-open");
      if (id) openModal(id);
    });
  });

  modal.querySelectorAll("[data-modal-close]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

function isValidEmail(value) {
  const v = value.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const messageInput = document.getElementById("contact-message");
  const errName = document.getElementById("error-name");
  const errEmail = document.getElementById("error-email");
  const errMessage = document.getElementById("error-message");
  const counter = document.getElementById("char-counter");
  const successBox = document.getElementById("form-success");
  const successData = document.getElementById("form-success-data");
  const clearBtn = document.getElementById("clear-draft-btn");
  const confirmModal = document.getElementById("confirm-clear-modal");
  const confirmOk = document.getElementById("confirm-clear-ok");

  const maxLen = messageInput ? Number(messageInput.getAttribute("maxlength")) || 500 : 500;

  function showError(el, message) {
    if (!el) return;
    if (message) {
      el.textContent = message;
      el.hidden = false;
    } else {
      el.textContent = "";
      el.hidden = true;
    }
  }

  function validate() {
    let ok = true;

    const name = nameInput ? nameInput.value.trim() : "";
    if (name.length < 2) {
      showError(errName, "Імʼя має містити щонайменше 2 символи.");
      ok = false;
    } else {
      showError(errName, "");
    }

    const email = emailInput ? emailInput.value.trim() : "";
    if (!email || !isValidEmail(email)) {
      showError(errEmail, "Введіть коректну адресу електронної пошти.");
      ok = false;
    } else {
      showError(errEmail, "");
    }

    const msg = messageInput ? messageInput.value.trim() : "";
    if (!msg) {
      showError(errMessage, "Повідомлення не може бути порожнім.");
      ok = false;
    } else {
      showError(errMessage, "");
    }

    return ok;
  }

  function updateCounter() {
    if (!counter || !messageInput) return;
    const used = messageInput.value.length;
    const left = maxLen - used;
    counter.textContent = `Введено символів: ${used}. Залишилось: ${left}.`;
  }

  function readDraft() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_CONTACT_DRAFT) || "{}");
    } catch {
      return {};
    }
  }

  function writeDraft() {
    const data = {
      name: nameInput ? nameInput.value : "",
      email: emailInput ? emailInput.value : "",
      message: messageInput ? messageInput.value : "",
    };
    localStorage.setItem(STORAGE_CONTACT_DRAFT, JSON.stringify(data));
  }

  function applyDraft() {
    const d = readDraft();
    if (nameInput && typeof d.name === "string") nameInput.value = d.name;
    if (emailInput && typeof d.email === "string") emailInput.value = d.email;
    if (messageInput && typeof d.message === "string") messageInput.value = d.message;
    updateCounter();
  }

  applyDraft();

  ["input", "change"].forEach((evt) => {
    form.addEventListener(evt, writeDraft);
  });

  if (messageInput) {
    messageInput.addEventListener("input", updateCounter);
    updateCounter();
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validate()) return;

    const fd = new FormData(form);
    const entries = Array.from(fd.entries());

    if (successData) {
      successData.innerHTML = "";
      entries.forEach(([key, value]) => {
        const dt = document.createElement("dt");
        dt.textContent = key;
        const dd = document.createElement("dd");
        dd.textContent = String(value);
        successData.append(dt, dd);
      });
    }

    localStorage.removeItem(STORAGE_CONTACT_DRAFT);
    form.reset();
    updateCounter();
    if (successBox) {
      successBox.hidden = false;
      successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });

  function openClearConfirm() {
    if (!confirmModal) return;
    confirmModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeClearConfirm() {
    if (!confirmModal) return;
    confirmModal.hidden = true;
    document.body.style.overflow = "";
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", openClearConfirm);
  }

  if (confirmModal) {
    confirmModal.querySelectorAll("[data-confirm-modal-close]").forEach((el) => {
      el.addEventListener("click", closeClearConfirm);
    });
  }

  if (confirmOk) {
    confirmOk.addEventListener("click", () => {
      localStorage.removeItem(STORAGE_CONTACT_DRAFT);
      form.reset();
      updateCounter();
      showError(errName, "");
      showError(errEmail, "");
      showError(errMessage, "");
      if (successBox) successBox.hidden = true;
      closeClearConfirm();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && confirmModal && !confirmModal.hidden) {
      closeClearConfirm();
    }
  });
}
