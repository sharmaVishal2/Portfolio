const body = document.body;
const navbar = document.querySelector(".navbar");
const mobileMenu = document.getElementById("mobileMenu");
const menuToggle = document.querySelector(".menu-toggle");
const themeToggle = document.getElementById("themeToggle");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function renderIcons() {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons({ attrs: { "stroke-width": 1.8 } });
  }
}

function setTheme() {
  const isLight = body.classList.contains("theme-light");
  themeToggle?.setAttribute("aria-pressed", String(isLight));
  themeToggle?.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  if (themeToggle) themeToggle.innerHTML = isLight ? '<i data-lucide="moon"></i>' : '<i data-lucide="sun"></i>';
  renderIcons();
}

function closeMenu() {
  mobileMenu?.classList.remove("is-open");
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Open menu");
}

function hydrateProjectDialogs() {
  const dialog = document.getElementById("projectDialog");
  const dialogContent = document.getElementById("dialogContent");
  const dialogClose = document.getElementById("dialogClose");
  if (!dialog || !dialogContent) return;

  const projects = window.PORTFOLIO_PROJECTS || {};

  function list(items) {
    if (!items || !items.length) return "";
    return `<ul class="dialog-section-list">${items.map(i => `<li>${i}</li>`).join("")}</ul>`;
  }

  function tradeoffsList(tradeoffs) {
    if (!tradeoffs || !tradeoffs.length) return "";
    return `
      <div class="dialog-tradeoffs">
        ${tradeoffs.map(t => {
          const parts = t.split(":");
          if (parts.length > 1) {
            return `<div class="tradeoff-card"><strong>${parts[0]}:</strong><span>${parts.slice(1).join(":")}</span></div>`;
          }
          return `<div class="tradeoff-card"><span>${t}</span></div>`;
        }).join("")}
      </div>
    `;
  }

  function renderDialog(project) {
    dialogContent.innerHTML = `
      <div class="dialog-body">
        <div class="dialog-content">
          <div class="project-overline">
            <span class="section-kicker">${project.eyebrow}</span>
            ${project.live ? '<span class="live-pulse"><i></i> Live Demo</span>' : '<span class="live-pulse"><i></i> Case Study</span>'}
          </div>
          <h2 id="dialogTitle">${project.title}</h2>
          <p class="dialog-summary">${project.subtitle}</p>
          
          <div class="dialog-links">
            <a href="${project.github}" target="_blank" rel="noopener" class="button button-primary">
              <i data-lucide="github" aria-hidden="true"></i> <span>View on GitHub</span>
            </a>
            ${project.live ? `
              <a href="${project.live}" target="_blank" rel="noopener" class="button button-secondary">
                <i data-lucide="globe" aria-hidden="true"></i> <span>Live Demo</span>
              </a>
            ` : ""}
          </div>

          <div class="dialog-sections">
            <div class="dialog-section">
              <h3><i data-lucide="info"></i> Project Overview</h3>
              <p>${project.overview}</p>
            </div>

            ${project.problem ? `
              <div class="dialog-section">
                <h3><i data-lucide="alert-triangle"></i> Problem &amp; System Constraints</h3>
                <p>${project.problem}</p>
              </div>
            ` : ""}

            ${project.solution ? `
              <div class="dialog-section">
                <h3><i data-lucide="check-circle-2"></i> Architecture &amp; Solution</h3>
                <p>${project.solution}</p>
              </div>
            ` : ""}

            ${project.tradeoffs ? `
              <div class="dialog-section">
                <h3><i data-lucide="scale"></i> Key Architectural Trade-offs</h3>
                ${tradeoffsList(project.tradeoffs)}
              </div>
            ` : ""}

            <div class="dialog-section">
              <h3><i data-lucide="workflow"></i> System Flow</h3>
              <div class="architecture-flow">
                ${project.architecture.map((a, idx) => `
                  <div class="flow-step">
                    <span class="step-num">${idx + 1}</span>
                    <span class="step-desc">${a}</span>
                  </div>
                `).join("")}
              </div>
            </div>

            <div class="dialog-section">
              <h3><i data-lucide="cpu"></i> Core Features &amp; Implementation</h3>
              ${list(project.features)}
            </div>

            ${project.challenges ? `
              <div class="dialog-section">
                <h3><i data-lucide="zap"></i> Technical Challenges &amp; Resolution</h3>
                <p>${project.challenges}</p>
              </div>
            ` : ""}

            ${project.future ? `
              <div class="dialog-section">
                <h3><i data-lucide="compass"></i> Future Roadmap</h3>
                ${list(project.future)}
              </div>
            ` : ""}
          </div>
        </div>

        <div class="dialog-visual">
          <div class="dialog-visual-header">
            <h4>Technology Stack</h4>
            <div class="tag-list">
              ${project.stack.map(s => `<span>${s}</span>`).join("")}
            </div>
          </div>
          ${project.image ? `
            <div class="dialog-visual-img">
              <img src="${project.image}" alt="${project.title} Architecture Preview" loading="lazy" decoding="async" />
            </div>
          ` : ""}
          <div class="dialog-repo-box">
            <p>Full source code, tests, and documentation are available in the public repository.</p>
            <a href="${project.github}" target="_blank" rel="noopener" class="text-link">
              Inspect source code <i data-lucide="arrow-up-right"></i>
            </a>
          </div>
        </div>
      </div>
    `;
    renderIcons();
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".project-open");
    if (!btn) return;
    const key = btn.dataset.project;
    const project = projects[key];
    if (!project) return;
    renderDialog(project);
    dialog.showModal();
    document.body.style.overflow = "hidden";
  });

  function closeDialog() {
    dialog.close();
    document.body.style.overflow = "";
  }

  dialogClose?.addEventListener("click", closeDialog);

  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) closeDialog();
  });

  dialog.addEventListener("close", () => {
    document.body.style.overflow = "";
  });
}

function hydrateNavigation() {
  const navLinks = [...document.querySelectorAll(".desktop-nav a")];
  const sections = navLinks
    .map((link) => {
      const href = link.getAttribute("href");
      return href && href.startsWith("#") ? document.querySelector(href) : null;
    })
    .filter(Boolean);

  const updateNavigation = () => {
    navbar?.classList.toggle("is-scrolled", window.scrollY > 12);
    const marker = window.scrollY + (navbar?.offsetHeight || 0) + 42;
    let activeId = "";
    sections.forEach((section) => {
      if (section.offsetTop <= marker) activeId = section.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  };

  window.addEventListener("scroll", updateNavigation, { passive: true });
  updateNavigation();
}

function hydrateRevealAnimations() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const parents = new Map();
    revealItems.forEach((el) => {
      const parent = el.parentElement;
      if (!parents.has(parent)) parents.set(parent, []);
      parents.get(parent).push(el);
    });
    parents.forEach((siblings) => {
      siblings.forEach((el, index) => {
        if (!el.style.getPropertyValue("--delay")) {
          el.style.setProperty("--delay", `${index * 60}ms`);
        }
      });
    });

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
}

function hydrateMetrics() {
  const metrics = document.querySelectorAll(".metric-value[data-count]");
  const countUp = (element) => {
    const target = Number(element.dataset.count || 0);
    const prefix = element.dataset.prefix || "";
    const suffix = element.dataset.suffix || "";
    const duration = 900;
    const start = performance.now();

    const step = (timestamp) => {
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = `${prefix}${Math.round(target * eased).toLocaleString()}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        countUp(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.4 });

    metrics.forEach((metric) => observer.observe(metric));
  } else {
    metrics.forEach((metric) => {
      const prefix = metric.dataset.prefix || "";
      const suffix = metric.dataset.suffix || "";
      metric.textContent = `${prefix}${Number(metric.dataset.count || 0).toLocaleString()}${suffix}`;
    });
  }
}

if (localStorage.getItem("site-theme") === "light") body.classList.add("theme-light");
setTheme();
renderIcons();

themeToggle?.addEventListener("click", () => {
  const isLight = body.classList.toggle("theme-light");
  localStorage.setItem("site-theme", isLight ? "light" : "dark");
  setTheme();
});

menuToggle?.addEventListener("click", () => {
  const isOpen = mobileMenu?.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

document.querySelectorAll(".mobile-menu a").forEach((link) => link.addEventListener("click", closeMenu));

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") return;
    const section = document.querySelector(targetId);
    if (!section) return;
    event.preventDefault();
    closeMenu();
    const top = section.getBoundingClientRect().top + window.scrollY - (navbar?.offsetHeight || 0) + 1;
    window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
    history.replaceState(null, "", targetId);
  });
});

hydrateNavigation();
hydrateRevealAnimations();
hydrateMetrics();
hydrateProjectDialogs();

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

function hydrateScrollProgress() {
  const bar = document.querySelector(".scroll-progress");
  if (!bar) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const ratio = max > 0 ? Math.min((window.scrollY || doc.scrollTop) / max, 1) : 0;
    bar.style.transform = `scaleX(${ratio})`;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();
}

function hydrateCardEffects() {
  if (reduceMotion || window.matchMedia("(hover: none)").matches) return;
  const cards = document.querySelectorAll(
    ".skill-card, .featured-card, .xp-card, .principle-card, .achievement-card, .program-card, .ach-mini-card"
  );
  cards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      const rotateX = ((y / rect.height) - 0.5) * -2.6;
      const rotateY = ((x / rect.width) - 0.5) * 2.6;
      card.style.transform = `translateY(-6px) perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    }, { passive: true });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

hydrateScrollProgress();
hydrateCardEffects();
