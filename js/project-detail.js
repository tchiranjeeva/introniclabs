/**
 * Intronic Labs — Project Case Study Detail Renderer (project.html)
 */

(function () {
  "use strict";

  const root = document.getElementById("projectDetailRoot");
  if (!root) return;

  const projects = Array.isArray(window.INTRONIC_PROJECTS)
    ? window.INTRONIC_PROJECTS
    : [];

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const index = Math.max(
    0,
    projects.findIndex((p) => p.id === id)
  );
  const project = projects[index];

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function statusBadge(status) {
    const s = String(status || "").toLowerCase();
    if (s.includes("production") || s.includes("delivered")) return "badge--emerald";
    if (s.includes("validated") || s.includes("testing")) return "badge--cyan";
    return "badge--indigo";
  }

  if (!project) {
    root.innerHTML = `
      <section class="detail-hero">
        <div class="container">
          <h1>Project not found</h1>
          <p class="detail-subtitle" style="margin-bottom:1.5rem;">This case study link may have changed. Explore all completed engineering projects below.</p>
          <a class="btn btn-primary" href="index.html#projects">Back to Portfolio</a>
        </div>
      </section>`;
    return;
  }

  document.title = `${project.title} | Intronic Labs`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", project.summary);

  const gallery =
    Array.isArray(project.gallery) && project.gallery.length
      ? project.gallery
      : [{ src: project.image, caption: project.title }];

  const prevProject = projects[(index - 1 + projects.length) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];

  const CHECK_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

  root.innerHTML = `
    <section class="detail-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="index.html">Home</a>
          <span>/</span>
          <a href="index.html#projects">Projects</a>
          <span>/</span>
          <span>${escapeHtml(project.title)}</span>
        </nav>

        <div class="detail-header-grid">
          <div>
            <div class="detail-badges">
              <span class="badge">${escapeHtml(project.category)}</span>
              <span class="badge ${statusBadge(project.status)}">${escapeHtml(project.status)}</span>
            </div>
            <h1 class="detail-title">${escapeHtml(project.title)}</h1>
            <p class="detail-subtitle">${escapeHtml(project.subtitle)}</p>
          </div>

          <dl class="detail-meta-card">
            <div><dt>Domain</dt><dd>${escapeHtml(project.clientType || "Hardware R&D")}</dd></div>
            <div><dt>Year</dt><dd>${escapeHtml(project.year)}</dd></div>
            <div><dt>Status</dt><dd>${escapeHtml(project.status)}</dd></div>
            <div><dt>Category</dt><dd>${escapeHtml(project.category)}</dd></div>
          </dl>
        </div>

        <div class="detail-gallery">
          <div class="gallery-main gallery-main--contain">
          <img id="galleryMainImg" src="${escapeHtml(gallery[0].src)}" alt="${escapeHtml(gallery[0].caption || project.title)}">
        </div>
          <p id="galleryCaption" class="gallery-caption">${escapeHtml(gallery[0].caption || "")}</p>
          ${
            gallery.length > 1
              ? `<div class="gallery-thumbs">
                  ${gallery
                    .map(
                      (img, i) => `
                    <button type="button" class="gallery-thumb ${i === 0 ? "is-active" : ""}" data-src="${escapeHtml(img.src)}" data-caption="${escapeHtml(img.caption || "")}" aria-label="View image ${i + 1}">
                      <img src="${escapeHtml(img.src)}" alt="">
                    </button>`
                    )
                    .join("")}
                </div>`
              : ""
          }
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="detail-body-grid">
          <div class="detail-prose">
            <div class="detail-block">
              <h2>Project Overview</h2>
              <p>${escapeHtml(project.summary)}</p>
            </div>

            <div class="detail-block">
              <h2>Engineering Challenge</h2>
              <p>${escapeHtml(project.challenge)}</p>
            </div>

            <div class="detail-block">
              <h2>Solution & Architecture</h2>
              <p>${escapeHtml(project.solution)}</p>
            </div>

            <div class="detail-block">
              <h2>Key Engineering Highlights</h2>
              <ul class="feature-checklist">
                ${(project.highlights || [])
                  .map((h) => `<li>${CHECK_ICON}<span>${escapeHtml(h)}</span></li>`)
                  .join("")}
              </ul>
            </div>

            <div class="specs-table-card">
              <h3>Technical Specifications</h3>
              <table class="specs-table">
                <tbody>
                  ${(project.specs || [])
                    .map(
                      (s) => `
                    <tr>
                      <th scope="row">${escapeHtml(s.label)}</th>
                      <td>${escapeHtml(s.value)}</td>
                    </tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>

          <aside class="detail-sidebar">
            <div class="sidebar-cta-card">
              <h3>Need a similar system?</h3>
              <p>Tell us about your target specs, quantities, and schedule. We can scope the hardware, PCB layout, and firmware architecture.</p>
              <a class="btn btn-primary" href="index.html?service=${encodeURIComponent("Complete Electronic Product Development")}&topic=${encodeURIComponent(project.title)}#contact">
                Start a Similar Project
              </a>
            </div>

            <div class="deliverables-card">
              <h3>Key Deliverables</h3>
              <ul class="cap-list">
                ${(project.deliverables || [])
                  .map((d) => `<li>${escapeHtml(d)}</li>`)
                  .join("")}
              </ul>
            </div>

            <div class="deliverables-card">
              <h3>Technologies</h3>
              <ul class="chip-list">
                ${(project.tags || [])
                  .map((t) => `<li class="chip">${escapeHtml(t)}</li>`)
                  .join("")}
              </ul>
            </div>

            ${
              project.sourceUrl
                ? `<div class="deliverables-card">
                    <h3>Original Write-Up</h3>
                    <p style="font-size:0.86rem; margin-bottom:0.85rem;">Published on the engineering portfolio archive.</p>
                    <a class="btn btn-secondary btn-sm" style="width:100%;" href="${escapeHtml(project.sourceUrl)}" target="_blank" rel="noopener noreferrer">
                      View Source Article ↗
                    </a>
                  </div>`
                : ""
            }
          </aside>
        </div>

        <div class="pager-row">
          <a class="btn btn-secondary btn-sm" href="project.html?id=${encodeURIComponent(prevProject.id)}">
            ← ${escapeHtml(prevProject.title)}
          </a>
          <a class="btn btn-secondary btn-sm" href="project.html?id=${encodeURIComponent(nextProject.id)}">
            ${escapeHtml(nextProject.title)} →
          </a>
        </div>
      </div>
    </section>
  `;

  // Gallery thumbnail switcher
  const mainImg = document.getElementById("galleryMainImg");
  const caption = document.getElementById("galleryCaption");
  root.querySelectorAll(".gallery-thumb").forEach((btn) => {
    btn.addEventListener("click", () => {
      root.querySelectorAll(".gallery-thumb").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (mainImg) mainImg.src = btn.dataset.src;
      if (caption) caption.textContent = btn.dataset.caption || "";
    });
  });
})();
