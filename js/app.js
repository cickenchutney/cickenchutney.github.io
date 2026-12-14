(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const $ = (sel) => document.querySelector(sel);

  // Theme toggle (Sketchbook Light vs Blueprint Dark)
  const themeBtn = $("#themeToggle");
  const savedTheme = localStorage.getItem("portfolio-theme") || "light";
  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    if (themeBtn) themeBtn.textContent = "Sketchbook Mode";
  }

  themeBtn?.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
    themeBtn.textContent = next === "dark" ? "Sketchbook Mode" : "Blueprint Mode";
  });

  // Doodle SVG icons per card
  function getDoodleSvg(type) {
    const icons = {
      turbo: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="12" r="7"/><circle cx="11" cy="12" r="2.5"/><path d="M11 5h8a2 2 0 0 1 2 2v1H16"/></svg>`,
      arm: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20h14"/><path d="M8 20v-4l5-6 4 2"/><circle cx="13" cy="10" r="1.5"/><path d="M17 12l2-2m-2 2l2 2"/></svg>`,
      lidar: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>`,
      magnifier: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/><path d="M8.5 11.5L11 9l2.5 2.5"/></svg>`,
      nfc: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="10" height="14" rx="2"/><path d="M17 9a4 4 0 0 1 0 6"/><path d="M20 6.5a8 8 0 0 1 0 11"/></svg>`,
      spark: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13c2-4 5-4 7 0h4c2-4 5-4 7 0"/><circle cx="7" cy="13" r="3.2"/><circle cx="17" cy="13" r="3.2"/></svg>`,
      shield: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z"/><path d="M9.5 12l2 2 3.5-4"/></svg>`,
      bolt: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>`,
      rocket: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18l5-5m-1 6l3-3m4-12c3.5 0 6 2.5 6 6-3.5 4-7 6-10 6l-3-3c0-3 2-6.5 6-10z"/></svg>`
    };
    return icons[type] || icons.spark;
  }

  // Custom inline visual stages for non-photo cards
  function renderCustomVisual(kind) {
    if (kind === "scanforge") {
      return `
        <div class="custom-stage">
          <div style="font-family:var(--font-mono);font-size:0.74rem;font-weight:700;color:var(--emerald);">
            LIVE CODE ARCHITECTURE · iOS ARKit -> Open3D -> Drive
          </div>
          <div class="pipeline-flow">
            <div class="pipe-node">iPhone LiDAR<span>SwiftUI + ARKit</span></div>
            <div class="pipe-node">Wi-Fi Sync<span>Bonjour / QR</span></div>
            <div class="pipe-node">Open3D TSDF<span>2–5 mm Voxels</span></div>
            <div class="pipe-node">CAD + Drive<span>.3mf / .stl / OAuth</span></div>
          </div>
          <div class="scan-beam"></div>
        </div>`;
    }
    if (kind === "nda") {
      return `
        <div class="custom-stage">
          <div class="nda-box">
            <div class="nda-stamp">NDA PROTECTED · METRICS ONLY</div>
            <div style="font-family:var(--font-display);font-weight:700;font-size:1rem;">
              Chevrolet Bolt EV Autonomous Platform
            </div>
            <div style="font-size:0.84rem;color:var(--ink-soft);margin-top:0.25rem;">
              18% smaller roof rack • ~20% LiDAR &amp; camera sensor efficiency lift
            </div>
          </div>
        </div>`;
    }
    if (kind === "growth") {
      return `
        <div class="custom-stage">
          <div style="font-family:var(--font-mono);font-size:0.74rem;font-weight:700;color:var(--amber);text-align:center;">
            GROWTH &amp; LEADERSHIP TELEMETRY
          </div>
          <div class="growth-bars">
            <div class="bar-col">
              <div class="bar-val">38</div>
              <div class="bar-fill" style="height:48px;background:var(--orange);"></div>
              <div class="bar-lbl">Clients (4 Mo)</div>
            </div>
            <div class="bar-col">
              <div class="bar-val">80%</div>
              <div class="bar-fill" style="height:60px;background:var(--blue);"></div>
              <div class="bar-lbl">&ge;20% Rev Lift</div>
            </div>
            <div class="bar-col">
              <div class="bar-val">+40%</div>
              <div class="bar-fill" style="height:36px;background:var(--emerald);"></div>
              <div class="bar-lbl">Hyperloop Club</div>
            </div>
          </div>
        </div>`;
    }
    return "";
  }

  // Hero Stats
  const statsRoot = $("#heroStats");
  if (statsRoot) {
    statsRoot.innerHTML = data.heroStats
      .map(
        (s) => `
        <div class="stat-chip">
          <div class="stat-val ${s.accent}">${s.value}</div>
          <div class="stat-lbl">${s.label}</div>
        </div>`
      )
      .join("");
  }

  // Discipline Filter Tabs & Multidisciplinary Banner
  let activeDiscipline = "all";
  const tabsRoot = $("#filterTabs");
  const bannerRoot = $("#disciplineBanner");
  const gridRoot = $("#projectsGrid");

  function renderTabs() {
    if (!tabsRoot) return;
    tabsRoot.innerHTML = data.disciplines
      .map((d) => {
        const count =
          d.id === "all"
            ? data.projects.length
            : data.projects.filter((p) => p.category === d.id).length;
        return `<button class="filter-tab ${d.id === activeDiscipline ? "active" : ""}" data-filter="${d.id}">${d.label} (${count})</button>`;
      })
      .join("");

    tabsRoot.querySelectorAll(".filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDiscipline = btn.getAttribute("data-filter");
        renderTabs();
        renderBanner();
        renderProjects();
      });
    });
  }

  function renderBanner() {
    if (!bannerRoot) return;
    const d = data.disciplines.find((item) => item.id === activeDiscipline) || data.disciplines[0];
    bannerRoot.innerHTML = `
      <div>
        <span class="discipline-badge">${d.badge}</span>
        <p style="margin:0;font-weight:600;font-size:0.95rem;">${d.blurb}</p>
      </div>
      <ul class="discipline-list">
        ${d.highlights.map((h) => `<li>${h}</li>`).join("")}
      </ul>`;
  }

  function renderProjects() {
    if (!gridRoot) return;
    const items =
      activeDiscipline === "all"
        ? data.projects
        : data.projects.filter((p) => p.category === activeDiscipline);

    gridRoot.innerHTML = items
      .map((p) => {
        const hasMedia = p.media && p.media.length > 0;
        const visualHtml = hasMedia
          ? `<img src="${p.media[0].src}" alt="${p.title}" loading="lazy" />
             ${p.media.length > 1 ? `<span class="media-count-badge">${p.media.length} photos</span>` : ""}`
          : renderCustomVisual(p.customVisual);

        const extLink =
          p.links && p.links.length > 0
            ? `<a class="btn btn-blue" href="${p.links[0].url}" target="_blank" rel="noopener noreferrer">${p.links[0].label} ↗</a>`
            : "";

        return `
          <article class="project-card">
            <div class="project-media" data-project-id="${p.id}" role="button" tabindex="0" aria-label="Open ${p.title} details">
              ${visualHtml}
              <span class="category-pill">${p.categoryLabel}</span>
              <span class="doodle-corner" aria-hidden="true">${getDoodleSvg(p.doodle)}</span>
            </div>
            <div class="project-body">
              <div class="project-top">
                <h3 class="project-title">${p.title}</h3>
                <span class="project-loc">${p.location}</span>
              </div>
              <div class="project-sub">${p.subtitle}</div>
              <p class="project-desc">${p.summary}</p>
              <div class="mini-metrics">
                ${p.metrics
                  .map((m) => `<div class="mini-metric"><strong>${m.value}</strong><span>${m.label}</span></div>`)
                  .join("")}
              </div>
              <div class="tag-row">
                ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
              </div>
              <div class="card-actions">
                <button class="btn btn-primary open-case-btn" data-project-id="${p.id}">Inspect Case File</button>
                ${extLink}
              </div>
            </div>
          </article>`;
      })
      .join("");

    gridRoot.querySelectorAll(".open-case-btn, .project-media").forEach((el) => {
      el.addEventListener("click", () => {
        const id = el.getAttribute("data-project-id");
        if (id) openProjectModal(id);
      });
    });
  }

  // Experience & Skills
  const timelineRoot = $("#timelineList");
  if (timelineRoot) {
    timelineRoot.innerHTML = data.timeline
      .map(
        (t) => `
        <div class="timeline-card">
          <div class="timeline-head">
            <div class="timeline-role">${t.role}</div>
            <span class="timeline-period">${t.period}</span>
          </div>
          <div class="timeline-org">${t.org} · ${t.location}</div>
          <ul class="timeline-bullets">
            ${t.bullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>
        </div>`
      )
      .join("");
  }

  const skillsRoot = $("#skillsStack");
  if (skillsRoot) {
    skillsRoot.innerHTML = data.skills
      .map(
        (s) => `
        <div class="skill-box">
          <h3>${s.group}</h3>
          <div class="skill-pills">
            ${s.items.map((item) => `<span class="skill-pill">${item}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");
  }

  // Project Case-File Modal
  const projectModal = $("#projectModal");
  const projectModalBody = $("#projectModalBody");
  const projectModalTitle = $("#projectModalTitle");
  const projectModalSub = $("#projectModalSub");

  function openProjectModal(projectId) {
    const p = data.projects.find((item) => item.id === projectId);
    if (!p || !projectModal) return;

    projectModalTitle.textContent = p.title;
    projectModalSub.textContent = `${p.categoryLabel} · ${p.location}`;

    const hasMedia = p.media && p.media.length > 0;
    const galleryHtml = hasMedia
      ? `
        <div class="modal-gallery">
          <img id="modalMainImg" class="modal-main-img" src="${p.media[0].src}" alt="${p.title}" />
          <div id="modalCaption" class="modal-caption">${p.media[0].caption}</div>
          ${
            p.media.length > 1
              ? `<div class="modal-thumbs">
                  ${p.media
                    .map(
                      (m, idx) =>
                        `<img class="modal-thumb ${idx === 0 ? "active" : ""}" src="${m.src}" data-idx="${idx}" alt="${p.title} photo ${idx + 1}" />`
                    )
                    .join("")}
                </div>`
              : ""
          }
        </div>`
      : `<div style="margin-bottom:1rem;border:2px solid var(--border);border-radius:12px;overflow:hidden;">${renderCustomVisual(p.customVisual)}</div>`;

    const linksHtml =
      p.links && p.links.length
        ? `<div style="display:flex;gap:0.6rem;flex-wrap:wrap;margin-top:1rem;">
            ${p.links
              .map(
                (l) =>
                  `<a class="btn btn-blue" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>`
              )
              .join("")}
          </div>`
        : "";

    projectModalBody.innerHTML = `
      ${galleryHtml}
      <div class="mini-metrics" style="margin-bottom:1rem;">
        ${p.metrics
          .map((m) => `<div class="mini-metric"><strong>${m.value}</strong><span>${m.label}</span></div>`)
          .join("")}
      </div>
      <h4 style="font-family:var(--font-display);margin:0 0 0.35rem;">The Challenge</h4>
      <p style="margin:0 0 0.9rem;color:var(--ink-soft);">${p.deepDive.challenge}</p>
      <h4 style="font-family:var(--font-display);margin:0 0 0.35rem;">Engineering &amp; Execution</h4>
      <ul style="margin:0 0 0.9rem;padding-left:1.2rem;color:var(--ink-soft);">
        ${p.deepDive.solution.map((s) => `<li style="margin-bottom:0.3rem;">${s}</li>`).join("")}
      </ul>
      <div class="tag-row">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
      ${linksHtml}
    `;

    projectModalBody.querySelectorAll(".modal-thumb").forEach((thumb) => {
      thumb.addEventListener("click", () => {
        const idx = Number(thumb.getAttribute("data-idx"));
        const item = p.media[idx];
        $("#modalMainImg").src = item.src;
        $("#modalCaption").textContent = item.caption;
        projectModalBody.querySelectorAll(".modal-thumb").forEach((t) => t.classList.remove("active"));
        thumb.classList.add("active");
      });
    });

    projectModal.classList.add("open");
  }

  // Resume Modal
  const resumeModal = $("#resumeModal");
  document.querySelectorAll("[data-open-resume]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      resumeModal?.classList.add("open");
    });
  });

  // Close Modals
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      projectModal?.classList.remove("open");
      resumeModal?.classList.remove("open");
    });
  });

  [projectModal, resumeModal].forEach((backdrop) => {
    backdrop?.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.classList.remove("open");
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      projectModal?.classList.remove("open");
      resumeModal?.classList.remove("open");
    }
  });

  renderTabs();
  renderBanner();
  renderProjects();
})();
