/**
 * Shared Site Logic:
 * 1. Live Visitor & Pageview Counter (uses CounterAPI + local fallback so it never breaks)
 * 2. Automatic Homepage Tool Grid Renderer (reads from TOOLS_REGISTRY)
 */
(function () {
  async function updateVisitorCounter() {
    const totalEl = document.getElementById("total-visits");
    const pageEl = document.getElementById("page-visits");
    if (!totalEl && !pageEl) return;

    const ns = (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.counterNamespace)
      ? SITE_CONFIG.counterNamespace
      : "litepress-tools-demo";

    const pageKey = (location.pathname.split("/").pop() || "index")
      .replace(/[^a-zA-Z0-9_-]/g, "_")
      .toLowerCase();

    try {
      // Increment global site visits once per session
      const sessionFlag = "counted_site_" + ns;
      const siteEndpoint = sessionStorage.getItem(sessionFlag)
        ? `https://api.counterapi.dev/v1/${ns}/total-visits`
        : `https://api.counterapi.dev/v1/${ns}/total-visits/up`;

      const res = await fetch(siteEndpoint);
      if (res.ok) {
        const data = await res.json();
        sessionStorage.setItem(sessionFlag, "1");
        if (totalEl && typeof data.count === "number") {
          totalEl.textContent = data.count.toLocaleString();
        }
      }

      // Increment current tool/page views
      if (pageEl) {
        const pRes = await fetch(`https://api.counterapi.dev/v1/${ns}/page_${pageKey}/up`);
        if (pRes.ok) {
          const pData = await pRes.json();
          if (typeof pData.count === "number") {
            pageEl.textContent = pData.count.toLocaleString();
          }
        }
      }
    } catch (err) {
      // Graceful fallback if offline or ad-blocker blocks external API
      const localCount = Number(localStorage.getItem("local_visits") || 0) + 1;
      localStorage.setItem("local_visits", String(localCount));
      if (totalEl) totalEl.textContent = localCount.toLocaleString();
      if (pageEl) pageEl.textContent = localCount.toLocaleString();
    }
  }

  function renderToolsDirectory() {
    const grid = document.getElementById("tools-grid");
    const tabsWrap = document.getElementById("category-tabs");
    const searchInput = document.getElementById("tool-search");
    if (!grid || typeof TOOLS_REGISTRY === "undefined") return;

    let activeCategory = "All";
    let query = "";

    const categories = ["All", ...new Set(TOOLS_REGISTRY.map(t => t.category))];

    function renderTabs() {
      if (!tabsWrap) return;
      tabsWrap.innerHTML = categories.map(cat => `
        <button class="tab-btn ${cat === activeCategory ? "active" : ""}" data-cat="${cat}">
          ${cat}
        </button>
      `).join("");

      tabsWrap.querySelectorAll(".tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          activeCategory = btn.dataset.cat;
          renderTabs();
          renderCards();
        });
      });
    }

    function renderCards() {
      const filtered = TOOLS_REGISTRY.filter(tool => {
        const matchesCat = activeCategory === "All" || tool.category === activeCategory;
        const haystack = (tool.title + " " + tool.description + " " + (tool.keywords || []).join(" ")).toLowerCase();
        const matchesQuery = !query || haystack.includes(query);
        return matchesCat && matchesQuery;
      });

      if (!filtered.length) {
        grid.innerHTML = `<p style="color:var(--muted);">No matching compressor tools found.</p>`;
        return;
      }

      grid.innerHTML = filtered.map(tool => {
        const isLive = tool.status === "live";
        const tag = isLive ? "a" : "div";
        const hrefAttr = isLive ? `href="${tool.url}"` : "";
        return `
          <${tag} ${hrefAttr} class="tool-card ${isLive ? "" : "is-soon"}">
            <div>
              <div class="card-top">
                <div class="tool-icon">${tool.icon}</div>
                <span class="badge ${isLive ? "" : "soon"}">${tool.badge || (isLive ? "Free Tool" : "Soon")}</span>
              </div>
              <h3>${tool.title}</h3>
              <p>${tool.description}</p>
            </div>
            <div class="card-footer">
              <span>${tool.category}</span>
              <span>${isLive ? "Open Tool →" : "In Development"}</span>
            </div>
          </${tag}>
        `;
      }).join("");
    }

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        query = e.target.value.trim().toLowerCase();
        renderCards();
      });
    }

    renderTabs();
    renderCards();
  }

  document.addEventListener("DOMContentLoaded", () => {
    updateVisitorCounter();
    renderToolsDirectory();
  });
})();
