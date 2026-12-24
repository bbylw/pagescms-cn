/* Landing-page interactions. Everything here is progressive: without JS the
   page still reads, the forms still hold values, and every section is visible
   once the reduced-motion rule applies. */

const reduceMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function initThemeToggle() {
  const root = document.documentElement;
  const buttons = document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]");
  const sync = () => {
    const dark = root.getAttribute("data-mode") === "dark";
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(dark));
      button.setAttribute("aria-label", dark ? "切换浅色模式" : "切换深色模式");
    });
  };
  sync();
  buttons.forEach((button) => {
    if (button.dataset.bound === "true") return;
    button.dataset.bound = "true";
    button.addEventListener("click", () => {
      const next = root.getAttribute("data-mode") === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("ui-mode", next);
      } catch {
        /* storage refused: the switch still holds for this page */
      }
      if (next === "dark") root.setAttribute("data-mode", "dark");
      else root.removeAttribute("data-mode");
      root.style.colorScheme = next;
      sync();
    });
  });
}

function initMobileMenu() {
  const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
  const menu = document.querySelector<HTMLElement>("[data-mobile-menu]");
  if (!toggle || !menu) return;
  // initAll() runs at module load and again on astro:page-load; without this
  // guard a single click would toggle twice and leave the sheet closed.
  if (toggle.dataset.bound === "true") return;
  toggle.dataset.bound = "true";

  const setOpen = (open: boolean) => {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
  };

  toggle.addEventListener("click", () => setOpen(!menu.classList.contains("is-open")));
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

function initReveal() {
  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
  if (!items.length) return;
  if (reduceMotion() || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-in"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        (entry.target as HTMLElement).classList.add("is-in");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );
  items.forEach((item) => observer.observe(item));
}

function initProgress() {
  const bar = document.querySelector<HTMLElement>("[data-progress]");
  const fill = document.querySelector<HTMLElement>("[data-rail-fill]");
  if (!bar && !fill) return;

  const update = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (bar) bar.style.transform = `scaleX(${ratio})`;
    if (fill) {
      const rail = fill.parentElement;
      const height = rail ? rail.getBoundingClientRect().height - 12 : 0;
      fill.style.height = `${Math.round(ratio * height)}px`;
    }
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

function initRail() {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-rail-link]"));
  if (!links.length || !("IntersectionObserver" in window)) return;
  const sections = links
    .map((link) => document.getElementById(link.dataset.railLink || ""))
    .filter((section): section is HTMLElement => section !== null);

  const setActive = (id: string) => {
    links.forEach((link) => link.classList.toggle("is-active", link.dataset.railLink === id));
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
  );
  sections.forEach((section) => observer.observe(section));
  if (sections[0]) setActive(sections[0].id);
}

function initEditor() {
  const editor = document.querySelector<HTMLElement>("[data-editor]");
  if (!editor) return;

  const tabs = Array.from(editor.querySelectorAll<HTMLButtonElement>("[data-editor-tab]"));
  const panels = Array.from(editor.querySelectorAll<HTMLElement>("[data-editor-panel]"));
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = tab.dataset.editorTab;
      tabs.forEach((item) => item.setAttribute("aria-selected", String(item === tab)));
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.editorPanel !== id;
      });
    });
  });

  const save = editor.querySelector<HTMLButtonElement>("[data-save]");
  const status = editor.querySelector<HTMLElement>("[data-editor-status]");
  const hashEl = editor.querySelector<HTMLElement>("[data-commit-hash]");
  const titleEl = editor.querySelector<HTMLElement>("[data-commit-title]");
  const titleInput = editor.querySelector<HTMLInputElement>("[data-editor-title]");

  let commits = 0;
  save?.addEventListener("click", () => {
    const hash = Array.from({ length: 7 }, () =>
      "0123456789abcdef"[Math.floor(Math.random() * 16)],
    ).join("");
    commits += 1;
    if (hashEl) hashEl.textContent = hash;
    if (titleEl && titleInput) titleEl.textContent = titleInput.value.trim() || "未命名文章";
    editor.classList.add("is-committed");
    if (status) {
      status.textContent =
        commits === 1 ? "main · 已推送，等待构建" : `main · 已推送 ${commits} 次提交`;
    }
    if (save) {
      const original = save.textContent;
      save.textContent = "已提交";
      save.disabled = true;
      window.setTimeout(() => {
        save.textContent = original;
        save.disabled = false;
      }, 1400);
    }
  });
}

function initConfig() {
  const root = document.querySelector<HTMLElement>("[data-config]");
  if (!root) return;

  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-config-tab]"));

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = tab.dataset.configTab;
      tabs.forEach((item) => item.setAttribute("aria-selected", String(item === tab)));
      root.querySelectorAll<HTMLElement>("[data-config-panel]").forEach((panel) => {
        panel.hidden = panel.dataset.configPanel !== id;
      });
      root.querySelectorAll<HTMLElement>("[data-config-form-panel]").forEach((panel) => {
        panel.hidden = panel.dataset.configFormPanel !== id;
      });
      root.querySelectorAll("[data-yaml-field]").forEach((el) => el.classList.remove("is-linked"));
      root.querySelectorAll("[data-form-field]").forEach((el) => el.classList.remove("is-linked"));
    });
  });

  // Hover a YAML key, light up the control it produces — and the other way.
  const pair = (from: string, to: string) => {
    root.querySelectorAll<HTMLElement>(`[${from}]`).forEach((source) => {
      const key = source.getAttribute(from);
      const target = root.querySelector<HTMLElement>(`[${to}="${key}"]`);
      if (!key || !target) return;
      const on = () => target.classList.add("is-linked");
      const off = () => target.classList.remove("is-linked");
      source.addEventListener("mouseenter", on);
      source.addEventListener("mouseleave", off);
      source.addEventListener("focusin", on);
      source.addEventListener("focusout", off);
    });
  };
  pair("data-yaml-field", "data-form-field");
  pair("data-form-field", "data-yaml-field");
}

function initLab() {
  const root = document.querySelector<HTMLElement>("[data-lab]");
  if (!root) return;
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-lab-tab]"));
  const title = root.querySelector<HTMLElement>("[data-lab-title]");
  const type = root.querySelector<HTMLElement>("[data-lab-type]");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = tab.dataset.labTab;
      tabs.forEach((item) => item.setAttribute("aria-selected", String(item === tab)));
      root.querySelectorAll<HTMLElement>("[data-lab-panel]").forEach((panel) => {
        panel.hidden = panel.dataset.labPanel !== id;
      });
      if (title && tab.firstElementChild) title.textContent = tab.firstElementChild.textContent || "";
      if (type && tab.querySelector("code")) type.textContent = tab.querySelector("code")?.textContent || "";
    });
  });
}

function initHost() {
  const root = document.querySelector<HTMLElement>("[data-host]");
  if (!root) return;
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-host-tab]"));
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = tab.dataset.hostTab;
      tabs.forEach((item) => item.setAttribute("aria-selected", String(item === tab)));
      root.querySelectorAll<HTMLElement>("[data-host-panel]").forEach((panel) => {
        panel.hidden = panel.dataset.hostPanel !== id;
      });
    });
  });
}

function initCopy() {
  document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((button) => {
    if (button.dataset.bound === "true") return;
    button.dataset.bound = "true";
    button.addEventListener("click", async () => {
      const text = button.dataset.copy || "";
      const original = button.textContent;
      try {
        await navigator.clipboard.writeText(text);
        button.textContent = "已复制";
      } catch {
        button.textContent = "请手动复制";
      }
      window.setTimeout(() => {
        button.textContent = original;
      }, 1600);
    });
  });
}

function initAll() {
  initThemeToggle();
  initMobileMenu();
  initReveal();
  initProgress();
  initRail();
  initEditor();
  initConfig();
  initLab();
  initHost();
  initCopy();
}

initAll();
document.addEventListener("astro:page-load", initAll);