/**
 * Intronic Labs — Hardware Product Detail Renderer (product.html)
 */

(function () {
  "use strict";

  const root = document.getElementById("productDetailRoot");
  if (!root) return;

  const products = Array.isArray(window.INTRONIC_PRODUCTS)
    ? window.INTRONIC_PRODUCTS
    : [];

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const index = Math.max(
    0,
    products.findIndex((p) => p.id === id)
  );
  const product = products[index];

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
    if (s.includes("available")) return "badge--emerald";
    if (s.includes("pilot")) return "badge--cyan";
    return "badge--copper";
  }

  if (!product) {
    root.innerHTML = `
      <section class="detail-hero">
        <div class="container">
          <h1>Product not found</h1>
          <p class="detail-subtitle" style="margin-bottom:1.5rem;">Browse our full catalog of Intronic Labs electronic modules and hardware products.</p>
          <a class="btn btn-primary" href="index.html#products">View All Products</a>
        </div>
      </section>`;
    return;
  }

  document.title = `${product.name} — ${product.tagline} | Intronic Labs`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", product.summary);

  const gallery =
    Array.isArray(product.gallery) && product.gallery.length
      ? product.gallery
      : [{ src: product.image, caption: product.name }];

  const CHECK_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

  root.innerHTML = `
    <section class="detail-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="index.html">Home</a>
          <span>/</span>
          <a href="index.html#products">Products</a>
          <span>/</span>
          <span>${escapeHtml(product.name)}</span>
        </nav>

        <div class="detail-header-grid">
          <div>
            <div class="detail-badges">
              <span class="badge">${escapeHtml(product.category)}</span>
              <span class="badge ${statusBadge(product.status)}">${escapeHtml(product.status)}</span>
              <span class="badge badge--indigo">${escapeHtml(product.sku)}</span>
            </div>
            <h1 class="detail-title">${escapeHtml(product.name)}</h1>
            <p class="detail-subtitle">${escapeHtml(product.tagline)}</p>
          </div>

          <dl class="detail-meta-card">
            <div><dt>SKU</dt><dd class="mono">${escapeHtml(product.sku)}</dd></div>
            <div><dt>Availability</dt><dd>${escapeHtml(product.status)}</dd></div>
            <div><dt>Pricing</dt><dd style="color:var(--copper);">${escapeHtml(product.priceLabel)}</dd></div>
            <div><dt>Lead Time</dt><dd>${escapeHtml(product.leadTime)}</dd></div>
          </dl>
        </div>

        <div class="detail-gallery">
          <div class="gallery-main">
            <img id="galleryMainImg" src="${escapeHtml(gallery[0].src)}" alt="${escapeHtml(gallery[0].caption || product.name)}">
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
              <h2>Hardware Overview</h2>
              <p>${escapeHtml(product.summary)}</p>
            </div>

            <div class="detail-block">
              <h2>Key Features</h2>
              <ul class="feature-checklist">
                ${(product.features || [])
                  .map((f) => `<li>${CHECK_ICON}<span>${escapeHtml(f)}</span></li>`)
                  .join("")}
              </ul>
            </div>

            <div class="specs-table-card">
              <h3>Technical Specifications</h3>
              <table class="specs-table">
                <tbody>
                  ${(product.specs || [])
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
              <h3>Order or Request Datasheet</h3>
              <p>Interested in evaluation units, OEM customization, or volume manufacturing for <strong>${escapeHtml(product.name)}</strong>?</p>
              <a class="btn btn-primary" href="index.html?service=${encodeURIComponent("Product Order / Evaluation Unit")}&topic=${encodeURIComponent(`${product.name} (${product.sku})`)}#contact">
                Request Quote / Sample
              </a>
            </div>

            <div class="deliverables-card">
              <h3>Target Applications</h3>
              <ul class="cap-list">
                ${(product.applications || [])
                  .map((a) => `<li>${escapeHtml(a)}</li>`)
                  .join("")}
              </ul>
            </div>

            ${
              product.roadmapNote
                ? `<div class="nda-note"><strong>OEM &amp; Production Note:</strong> ${escapeHtml(product.roadmapNote)}</div>`
                : ""
            }
          </aside>
        </div>

        <div class="pager-row">
          <a class="btn btn-secondary btn-sm" href="index.html#products">← Back to All Products</a>
          <a class="btn btn-secondary btn-sm" href="index.html#contact">Custom OEM Enquiry →</a>
        </div>
      </div>
    </section>
  `;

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
