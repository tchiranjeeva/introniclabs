/**
 * Intronic Labs — Main Site Script
 * Zero-build, fast, accessible vanilla JS.
 *
 * CONTACT FORM CONFIGURATION:
 *   Set `formEndpoint` to a Formspree / Web3Forms / custom API URL when ready
 *   to submit directly without opening the user's email client.
 *   When left empty (""), the form gracefully validates and launches a
 *   pre-formatted email draft to `contactEmail` AND offers a copyable summary.
 */

(function () {
  "use strict";

  const CONFIG = {
    contactEmail: "chiranjeeva8@gmail.com",
    formEndpoint: "" // e.g. "https://formspree.io/f/your-form-id"
  };

  /* Helper: escape HTML for dynamic templates */
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Helper: arrow icon SVG */
  const ARROW_SVG =
    '<svg class="icon-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

  /* Helper: status badge class mapping */
  function getStatusClass(status) {
    const s = String(status || "").toLowerCase();
    if (s.includes("available") || s.includes("production") || s.includes("delivered")) {
      return "badge--emerald";
    }
    if (s.includes("pilot") || s.includes("testing") || s.includes("validated")) {
      return "badge--cyan";
    }
    if (s.includes("development") || s.includes("pre-order")) {
      return "badge--copper";
    }
    return "badge--indigo";
  }

  /* ------------------------------------------------------------------
     1. Footer Year
  ------------------------------------------------------------------ */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------
     2. Header Scroll State & Back-to-Top Button
  ------------------------------------------------------------------ */
  const header = document.getElementById("siteHeader");
  const backToTop = document.getElementById("backToTop");

  function onScroll() {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle("is-scrolled", y > 24);
    }
    if (backToTop) {
      backToTop.classList.toggle("is-visible", y > 520);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------------
     3. Mobile Navigation Drawer
  ------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  function closeMobileNav() {
    if (!menuToggle || !mobileNav) return;
    mobileNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    mobileNav.setAttribute("aria-hidden", "true");
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      mobileNav.setAttribute("aria-hidden", String(!isOpen));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMobileNav();
    });
  }

  /* ------------------------------------------------------------------
     4. Active Navigation Link Highlighting (IntersectionObserver)
  ------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* ------------------------------------------------------------------
     5. Scroll-Reveal Animations
  ------------------------------------------------------------------ */
  function observeReveals(root = document) {
    const nodes = root.querySelectorAll(".reveal:not(.is-visible)");
    if (!nodes.length) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    nodes.forEach((n) => revealObserver.observe(n));
  }
  observeReveals();

  /* ------------------------------------------------------------------
     6. Portfolio / Projects Rendering & Filtering
  ------------------------------------------------------------------ */
  const projectsGrid = document.getElementById("projectsGrid");
  const projectFilters = document.getElementById("projectFilters");
  const projectsMoreWrap = document.getElementById("projectsMoreWrap");
  const projectsData = Array.isArray(window.INTRONIC_PROJECTS)
    ? window.INTRONIC_PROJECTS
    : [];

  let activeProjectFilter = "Featured";

  function renderProjects(category = "Featured") {
    if (!projectsGrid) return;
    activeProjectFilter = category;

    let filtered;
    if (category === "Featured") {
      filtered = projectsData.filter((p) => p.featured);
      if (!filtered.length) filtered = projectsData.slice(0, 6);
    } else if (category === "All") {
      filtered = projectsData;
    } else {
      filtered = projectsData.filter((p) => p.category === category);
    }

    if (!filtered.length) {
      projectsGrid.innerHTML =
        '<p class="section-lead">No projects found in this category yet.</p>';
      return;
    }

    projectsGrid.innerHTML = filtered
      .map((project, idx) => {
        const delayClass = idx % 3 === 1 ? "reveal-delay-1" : idx % 3 === 2 ? "reveal-delay-2" : "";
        const tagsHtml = (project.tags || [])
          .slice(0, 3)
          .map((t) => `<li class="chip">${escapeHtml(t)}</li>`)
          .join("");
        const statusClass = getStatusClass(project.status);

        return `
          <article class="project-card reveal ${delayClass}">
            <a href="project.html?id=${encodeURIComponent(project.id)}" class="project-media project-media--pcb" aria-label="View ${escapeHtml(project.title)} case study">
              <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" loading="lazy" width="960" height="600">
              <div class="project-media-badges">
                <span class="badge">${escapeHtml(project.category)}</span>
                <span class="badge ${statusClass}">${escapeHtml(project.status)}</span>
              </div>
            </a>
            <div class="project-body">
              <div class="project-meta">
                <span>${project.number ? `PROJECT ${escapeHtml(project.number)} · ` : ""}${escapeHtml(project.clientType || "Engineering Case Study")}</span>
                <span>${escapeHtml(project.year)}</span>
              </div>
              <h3>
                <a href="project.html?id=${encodeURIComponent(project.id)}">${escapeHtml(project.title)}</a>
              </h3>
              <p>${escapeHtml(project.subtitle)}</p>
              <ul class="chip-list">${tagsHtml}</ul>
              <div class="project-footer">
                <a class="project-cta" href="project.html?id=${encodeURIComponent(project.id)}">
                  View Case Study ${ARROW_SVG}
                </a>
                <a class="btn-ghost mono" style="font-size:0.74rem;" href="#contact" data-prefill-service="Custom Electronics Project" data-prefill-note="Interested in a project similar to: ${escapeHtml(project.title)}">
                  Similar Build?
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Show or hide "Show all projects" action button
    if (projectsMoreWrap) {
      if (category === "Featured" && projectsData.length > filtered.length) {
        projectsMoreWrap.hidden = false;
        projectsMoreWrap.innerHTML = `
          <button type="button" class="btn btn-secondary" id="showAllProjectsBtn">
            View All ${projectsData.length} Engineering Projects ${ARROW_SVG}
          </button>`;
        const showAllBtn = document.getElementById("showAllProjectsBtn");
        if (showAllBtn) {
          showAllBtn.addEventListener("click", () => {
            if (projectFilters) {
              projectFilters.querySelectorAll(".filter-btn").forEach((b) => {
                b.classList.toggle("is-active", b.dataset.filter === "All");
              });
            }
            renderProjects("All");
          });
        }
      } else {
        projectsMoreWrap.hidden = true;
        projectsMoreWrap.innerHTML = "";
      }
    }

    observeReveals(projectsGrid);
    bindPrefillLinks(projectsGrid);
  }

  if (projectFilters && projectsGrid) {
    const uniqueCats = [...new Set(projectsData.map((p) => p.category))];
    const filterList = [
      { key: "Featured", label: `Featured (${projectsData.filter((p) => p.featured).length})` },
      { key: "All", label: `All (${projectsData.length})` },
      ...uniqueCats.map((c) => ({
        key: c,
        label: `${c} (${projectsData.filter((p) => p.category === c).length})`
      }))
    ];

    projectFilters.innerHTML = filterList
      .map(
        (item, idx) =>
          `<button type="button" class="filter-btn ${idx === 0 ? "is-active" : ""}" data-filter="${escapeHtml(item.key)}">${escapeHtml(item.label)}</button>`
      )
      .join("");

    projectFilters.addEventListener("click", (event) => {
      const btn = event.target.closest(".filter-btn");
      if (!btn || btn.dataset.filter === activeProjectFilter) return;
      projectFilters.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderProjects(btn.dataset.filter);
    });

    renderProjects("Featured");
  }

  /* ------------------------------------------------------------------
     7. Products Rendering
  ------------------------------------------------------------------ */
  const productsGrid = document.getElementById("productsGrid");
  const productsData = Array.isArray(window.INTRONIC_PRODUCTS)
    ? window.INTRONIC_PRODUCTS
    : [];

  function renderProducts() {
    if (!productsGrid) return;

    productsGrid.innerHTML = productsData
      .map((product, idx) => {
        const delayClass = idx % 3 === 1 ? "reveal-delay-1" : idx % 3 === 2 ? "reveal-delay-2" : "";
        const statusClass = getStatusClass(product.status);
        const quickSpecs = (product.specs || []).slice(0, 2);

        return `
          <article class="product-card reveal ${delayClass}">
            <a href="product.html?id=${encodeURIComponent(product.id)}" class="product-media" aria-label="View ${escapeHtml(product.name)} details">
              <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)} — ${escapeHtml(product.tagline)}" loading="lazy" width="960" height="600">
              <span class="badge ${statusClass}">${escapeHtml(product.status)}</span>
              <span class="product-sku">${escapeHtml(product.sku)}</span>
            </a>
            <div class="product-body">
              <span class="product-tagline">${escapeHtml(product.category)}</span>
              <h3>
                <a href="product.html?id=${encodeURIComponent(product.id)}">${escapeHtml(product.name)}</a>
              </h3>
              <p>${escapeHtml(product.tagline)}</p>
              <dl class="product-quick-specs">
                ${quickSpecs
                  .map(
                    (s) => `
                  <div>
                    <dt>${escapeHtml(s.label)}</dt>
                    <dd>${escapeHtml(s.value)}</dd>
                  </div>`
                  )
                  .join("")}
              </dl>
              <div class="product-footer">
                <span class="product-price">${escapeHtml(product.priceLabel)}</span>
                <a class="btn btn-secondary btn-sm" href="product.html?id=${encodeURIComponent(product.id)}">
                  Details ${ARROW_SVG}
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    observeReveals(productsGrid);
  }
  renderProducts();

  /* ------------------------------------------------------------------
     8. Capabilities Tabs
  ------------------------------------------------------------------ */
  const capTabs = document.querySelectorAll(".cap-tab");
  const capPanels = document.querySelectorAll(".cap-panel");

  if (capTabs.length && capPanels.length) {
    capTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const targetId = tab.getAttribute("data-tab");
        capTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        capPanels.forEach((panel) => {
          const active = panel.id === targetId;
          panel.classList.toggle("is-active", active);
          panel.hidden = !active;
        });
      });
    });
  }

  /* ------------------------------------------------------------------
     9. Copy Email Helper
  ------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email || CONFIG.contactEmail;
      try {
        await navigator.clipboard.writeText(email);
        const prev = copyEmailBtn.textContent;
        copyEmailBtn.textContent = "Copied";
        setTimeout(() => {
          copyEmailBtn.textContent = prev;
        }, 1800);
      } catch {
        window.prompt("Copy email address:", email);
      }
    });
  }

  /* ------------------------------------------------------------------
     10. Pre-fill Contact Form from Service / Product / URL Params
  ------------------------------------------------------------------ */
  const quoteForm = document.getElementById("quoteForm");
  const serviceSelect = document.getElementById("projectType");
  const briefField = document.getElementById("projectBrief");

  function prefillForm(service, note) {
    if (service && serviceSelect) {
      const match = Array.from(serviceSelect.options).find(
        (opt) => opt.value.toLowerCase() === service.toLowerCase() || opt.textContent.toLowerCase().includes(service.toLowerCase())
      );
      if (match) serviceSelect.value = match.value;
    }
    if (note && briefField && !briefField.value.trim()) {
      briefField.value = note + "\n\n";
    }
  }

  function bindPrefillLinks(root = document) {
    root.querySelectorAll("[data-prefill-service]").forEach((el) => {
      el.addEventListener("click", () => {
        prefillForm(el.dataset.prefillService, el.dataset.prefillNote || "");
      });
    });
  }
  bindPrefillLinks();

  // Check URL query params (used when coming from project.html / product.html)
  const urlParams = new URLSearchParams(window.location.search);
  const paramService = urlParams.get("service");
  const paramTopic = urlParams.get("topic");
  if (paramService || paramTopic) {
    prefillForm(
      paramService || "",
      paramTopic ? `Enquiry regarding: ${paramTopic}` : ""
    );
  }

  /* ------------------------------------------------------------------
     11. Contact / Quote Form Submission
  ------------------------------------------------------------------ */
  const formFeedback = document.getElementById("formFeedback");

  function showFeedback(type, html) {
    if (!formFeedback) return;
    formFeedback.className = `form-feedback is-visible is-${type}`;
    formFeedback.innerHTML = html;
  }

  if (quoteForm) {
    quoteForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const data = new FormData(quoteForm);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const company = String(data.get("company") || "").trim();
      const projectType = String(data.get("projectType") || "General Enquiry");
      const budget = String(data.get("budget") || "To be discussed");
      const timeline = String(data.get("timeline") || "Flexible");
      const brief = String(data.get("brief") || "").trim();
      const nda = data.get("nda") ? "Yes — please send an NDA before sharing detailed specs." : "No";

      if (!name || !email || !brief) {
        showFeedback("error", "Please fill in your name, email address, and a short description of your project.");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFeedback("error", "Please enter a valid email address so we can reply to your enquiry.");
        return;
      }

      const formattedBody = [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || "—"}`,
        `Service / Category: ${projectType}`,
        `Estimated Stage / Budget: ${budget}`,
        `Target Timeline: ${timeline}`,
        `NDA Requested: ${nda}`,
        "",
        "Project Description:",
        brief
      ].join("\n");

      // Option A: Live endpoint configured (Formspree / Web3Forms / backend API)
      if (CONFIG.formEndpoint) {
        const submitBtn = quoteForm.querySelector('button[type="submit"]');
        const prevText = submitBtn ? submitBtn.innerHTML : "";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Sending enquiry…";
        }

        try {
          const response = await fetch(CONFIG.formEndpoint, {
            method: "POST",
            headers: { Accept: "application/json" },
            body: data
          });
          if (!response.ok) throw new Error("Submission failed");
          quoteForm.reset();
          showFeedback(
            "success",
            "Thank you — your project brief has been received. Our engineering team typically responds within 1 business day."
          );
        } catch {
          const mailtoUrl = `mailto:${CONFIG.contactEmail}?subject=${encodeURIComponent(
            `[Intronic Labs] ${projectType} — ${name}`
          )}&body=${encodeURIComponent(formattedBody)}`;
          showFeedback(
            "error",
            `We couldn't reach the submission endpoint right now. Please <a href="${mailtoUrl}">send your prepared brief via email</a> directly.`
          );
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = prevText;
          }
        }
        return;
      }

      // Option B: Static zero-backend mode — open pre-filled email draft
      const mailtoUrl = `mailto:${CONFIG.contactEmail}?subject=${encodeURIComponent(
        `[Intronic Labs] ${projectType} — ${name}`
      )}&body=${encodeURIComponent(formattedBody)}`;

      showFeedback(
        "success",
        `Your project brief is ready! <a href="${mailtoUrl}">Click here to send via your email app</a>, or email <strong>${escapeHtml(CONFIG.contactEmail)}</strong> directly.`
      );

      // Trigger mail client smoothly
      window.location.href = mailtoUrl;
    });
  }
})();
