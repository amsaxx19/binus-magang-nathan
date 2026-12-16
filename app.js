(function () {
  const DATA = window.BINUS_DATA;
  if (!DATA) {
    document.getElementById("companyList").innerHTML =
      '<div class="empty-state">Data gagal dimuat. Jalankan build_data.py terlebih dulu.</div>';
    return;
  }

  const IC = {
    star: `<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    trophy: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
    car: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>`,
    zap: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    clock: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    alert: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
    pin: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    laptop: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="2" y1="20" x2="22" y2="20"/></svg>`,
    ext: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    map: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>`,
    globe: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/></svg>`,
    check: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
    plus: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    file: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
  };

  const HOME = DATA.student.home;
  const BENHIL = DATA.student.nebengHub || {
    name: "Titik Nebeng Mama — Benhil / Sudirman",
    address: "Bendungan Hilir / Jl. Jend. Sudirman, Jakarta Pusat",
    lat: -6.2116,
    lon: 106.8145,
  };

  const jobsByCompany = new Map();
  DATA.jobs.forEach((j) => {
    if (!jobsByCompany.has(j.companyId)) jobsByCompany.set(j.companyId, []);
    jobsByCompany.get(j.companyId).push(j);
  });

  const expandedJobCards = new Set();
  let currentMode = "all"; // 'all' | 'ranked' | 'rejected' | 'map'

  // Collapse strategy banner by default on mobile
  const strategyDetails = document.querySelector(".strategy-details");
  if (strategyDetails && window.matchMedia("(max-width: 1024px)").matches) {
    strategyDetails.removeAttribute("open");
  }

  let toastTimer = null;
  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add("hidden"), 2500);
  }

  function cleanCompanyForSearch(name) {
    return String(name || "")
      .replace(/^(?:PT\.?\s+|CV\.?\s+|Yayasan\s+)/i, "")
      .replace(/,?\s*\b(?:Tbk\.?|Persero)\b\.?/gi, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function buildHrLinkedInUrl(companyName) {
    const q = `HR Recruiter Talent Acquisition ${cleanCompanyForSearch(companyName)}`;
    return `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(q)}`;
  }

  function buildHrFollowupMessage(companyName, position) {
    const co = cleanCompanyForSearch(companyName);
    const pos = position || "Internship";
    return [
      `Halo Kak, selamat pagi/siang.`,
      `Perkenalkan saya Nathan, mahasiswa S1 Sistem Informasi BINUS University (IPK 3.50, peminatan Business Intelligence, sertifikasi Oracle Academy AI Database Systems).`,
      `Saya baru saja submit lamaran magang 12 bulan untuk posisi ${pos} di ${co} melalui portal BINUS Enrichment (periode Feb 2027 - Feb 2028).`,
      `Izin follow-up dan melampirkan CV + portfolio proyek SQL, Power BI, QA & Systems Analysis saya apabila diperlukan untuk proses screening. Terima kasih banyak atas waktunya, Kak!`
    ].join("\n\n");
  }

  async function copyTextWithFeedback(text, okMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(okMsg);
    } catch (_) {
      prompt("Salin teks ini:", text);
    }
  }

  function renderActiveAppsBar() {
    const el = document.getElementById("activeAppsBar");
    if (!el) return;
    const activeApps = (DATA.student && DATA.student.activeApps) || [];
    if (!activeApps.length) {
      el.classList.add("hidden");
      return;
    }
    const freeSlots = Math.max(0, 5 - activeApps.length);
    el.classList.remove("hidden");
    el.innerHTML = `
      <div class="active-apps-head">
        <strong>Lamaran Aktif di Portal BINUS (${activeApps.length}/5 slot terpakai · sisa ${freeSlots} slot kosong!)</strong>
        <a class="btn btn-outline btn-xs" href="https://internship.apps.binus.ac.id/Dashboard/Student" target="_blank" rel="noopener">Buka Portal BINUS ${IC.ext}</a>
      </div>
      <div class="active-apps-list">
        ${activeApps.map((a, idx) => `
          <div class="active-app-chip">
            <div class="active-app-info">
              <strong>${escapeHtml(a.companyName)}</strong>
              <span>${escapeHtml(a.position)} · ${escapeHtml(a.duration)} bln · Status: <b>${escapeHtml(a.status)}</b></span>
            </div>
            <div class="active-app-btns">
              <a class="btn btn-outline btn-xs" href="${buildHrLinkedInUrl(a.companyName)}" target="_blank" rel="noopener">Cari HR LinkedIn ${IC.ext}</a>
              <button type="button" class="btn btn-primary btn-xs btn-copy-active-dm" data-idx="${idx}">Salin DM HR</button>
            </div>
          </div>
        `).join("")}
      </div>
    `;
    el.querySelectorAll(".btn-copy-active-dm").forEach((btn) => {
      btn.addEventListener("click", () => {
        const a = activeApps[Number(btn.dataset.idx)];
        if (!a) return;
        copyTextWithFeedback(
          buildHrFollowupMessage(a.companyName, a.position),
          `DM Follow-Up HR untuk ${cleanCompanyForSearch(a.companyName)} tersalin!`
        );
      });
    });
  }

  // Shortlist stored in localStorage
  const LS_KEY = "binus_nathan_shortlist_v1";
  let shortlist = [];
  try {
    shortlist = JSON.parse(localStorage.getItem(LS_KEY) || "[]");
  } catch (_) {}

  // User manual rejected/expired company marks stored in localStorage
  const FLAGS_KEY = "binus_nathan_user_flags_v1";
  let userFlags = {};
  try {
    userFlags = JSON.parse(localStorage.getItem(FLAGS_KEY) || "{}");
  } catch (_) {}

  function saveUserFlags() {
    localStorage.setItem(FLAGS_KEY, JSON.stringify(userFlags));
    updateHeaderCounters();
  }

  function getCompanyStatus(c) {
    const manual = userFlags[String(c.id)] || null;
    const portalRejected = Boolean(c.previouslyApplied || (c.rejectedHistory && c.rejectedHistory.length));
    const hasExpiredJobs = Boolean(c.hasExpiredJobs || (c.expiredJobCount || 0) > 0);
    const isRejected = portalRejected || (manual && manual.status === "rejected");
    const isManualExpired = Boolean(manual && manual.status === "expired");
    const isFlagged = isRejected || isManualExpired || hasExpiredJobs;
    return {
      manual,
      portalRejected,
      hasExpiredJobs,
      expiredJobCount: c.expiredJobCount || 0,
      isRejected,
      isManualExpired,
      isFlagged,
    };
  }

  function toggleManualFlag(companyId, status) {
    const key = String(companyId);
    const comp = DATA.companies.find((x) => x.id === companyId);
    const name = comp ? comp.displayName || comp.name : "Perusahaan";
    if (userFlags[key] && userFlags[key].status === status) {
      delete userFlags[key];
      showToast(`Tanda dihapus dari ${name}`);
    } else {
      userFlags[key] = {
        status,
        label: status === "rejected" ? "Ditandai Ditolak HR" : "Ditandai Expired 7 Hari",
        updatedAt: new Date().toLocaleDateString("id-ID"),
      };
      showToast(`${name} ditandai: ${userFlags[key].label}`);
    }
    saveUserFlags();
  }

  function saveShortlist() {
    localStorage.setItem(LS_KEY, JSON.stringify(shortlist));
    renderShortlist();
  }

  function jobMatchesDuration(j, dur) {
    const n = Number(j.duration || 0);
    if (dur === "12") return n >= 10;
    if (dur === "12exact") return n === 12;
    return true;
  }

  function getJobsForCompany(cid, dur = null) {
    const activeDur = dur ?? (elDur ? elDur.value : "12");
    return (jobsByCompany.get(cid) || []).filter((j) => jobMatchesDuration(j, activeDur));
  }

  function updateHeaderCounters() {
    const activeDur = elDur ? elDur.value : "12";
    const matchingCompanies = DATA.companies.filter((c) => getJobsForCompany(c.id, activeDur).length > 0);
    const totalMatchingJobs = matchingCompanies.reduce((sum, c) => sum + getJobsForCompany(c.id, activeDur).length, 0);
    const rankedTotal = matchingCompanies.filter((c) => c.annualRanking).length;
    const sejalanTotal = matchingCompanies.filter((c) => c.sejalanMama).length;
    const flaggedTotal = matchingCompanies.filter((c) => {
      const st = getCompanyStatus(c);
      const hasExpInDur = getJobsForCompany(c.id, activeDur).some((j) => j.isExpiredDate);
      return st.isRejected || st.isManualExpired || hasExpInDur;
    }).length;

    document.getElementById("rankedCountBadge").textContent = String(rankedTotal);
    document.getElementById("rejectedCountBadge").textContent = String(flaggedTotal);

    const jobLbl = activeDur === "all" ? "Lowongan" : "Lowongan 12 Bln";
    document.getElementById("kpiStrip").innerHTML = [
      [totalMatchingJobs, jobLbl, "", ""],
      [rankedTotal, "Top Co", "", ""],
      [sejalanTotal, "Sejalan Mama", "kpi-nebeng", "kpiSejalanBtn"],
      [flaggedTotal, "Ditolak/Exp", "kpi-warn", "kpiRejectedBtn"],
    ]
      .map(
        ([v, l, cls, bid]) =>
          `<div class="kpi-pill ${cls}" ${bid ? `id="${bid}" role="button" tabindex="0"` : ""}><span class="val">${v}</span><span class="lbl">${l}</span></div>`
      )
      .join("");

    const kpiRej = document.getElementById("kpiRejectedBtn");
    if (kpiRej) kpiRej.addEventListener("click", () => setMode("rejected"));
    const kpiSej = document.getElementById("kpiSejalanBtn");
    if (kpiSej) {
      kpiSej.addEventListener("click", () => {
        elBenhil.checked = !elBenhil.checked;
        if (currentMode === "rejected") setMode("all");
        else render();
        showToast(elBenhil.checked ? "Filter aktif: Sejalan Rute Mama (Karawaci–Tol–Benhil)" : "Filter Sejalan Mama dimatikan");
      });
    }
  }

  // Initialize Leaflet Map with Dual Hubs + Mama's Actual OSRM Driving Route (Karawaci -> Tol Jkt-Tgr -> Benhil)
  const map = L.map("map", { zoomControl: true }).setView([-6.212, 106.715], 11);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19,
  }).addTo(map);

  const MAMA_ROUTE = DATA.student.mamaRoute || null;
  if (MAMA_ROUTE && Array.isArray(MAMA_ROUTE.coords) && MAMA_ROUTE.coords.length > 1) {
    // Soft wide corridor halo showing easy drop-off zone along Tol Jkt-Tgr
    L.polyline(MAMA_ROUTE.coords, {
      color: "#5b21b6",
      weight: 14,
      opacity: 0.14,
      interactive: false,
    }).addTo(map);
    // Crisp route line
    L.polyline(MAMA_ROUTE.coords, {
      color: "#5b21b6",
      weight: 3.5,
      opacity: 0.85,
      dashArray: "8 6",
    })
      .addTo(map)
      .bindPopup(
        `<strong>${MAMA_ROUTE.label}</strong><br><span style="font-size:12px;color:#475569;">${MAMA_ROUTE.distanceKm} km (~${MAMA_ROUTE.durationMin} mnt lancar) · Kantor di sepanjang jalur ini (AlSut, Puri, Kebon Jeruk, Central Park, Slipi, Sudirman/Benhil) bisa nebeng drop-off.</span>`
      );
  }

  L.circle([HOME.lat, HOME.lon], {
    radius: 10000,
    color: "#2351d1",
    weight: 1.5,
    dashArray: "6 6",
    fillColor: "#2351d1",
    fillOpacity: 0.04,
  }).addTo(map);

  L.circle([BENHIL.lat, BENHIL.lon], {
    radius: 5000,
    color: "#5b21b6",
    weight: 1.5,
    dashArray: "5 5",
    fillColor: "#5b21b6",
    fillOpacity: 0.06,
  }).addTo(map);

  const homeIcon = L.divIcon({
    className: "home-pin-wrap",
    html: `<div style="width:30px;height:30px;border-radius:99px;background:#b91c1c;border:3px solid #fff;box-shadow:0 4px 12px rgba(185,28,28,0.45);display:grid;place-items:center;color:#fff;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });
  L.marker([HOME.lat, HOME.lon], { icon: homeIcon, zIndexOffset: 1000 })
    .addTo(map)
    .bindPopup(`<strong>${HOME.name}</strong><br><span style="font-size:12px;color:#475569;">${HOME.address}</span>`);

  const benhilIcon = L.divIcon({
    className: "benhil-pin-wrap",
    html: `<div style="width:30px;height:30px;border-radius:99px;background:#5b21b6;border:3px solid #fff;box-shadow:0 4px 12px rgba(91,33,182,0.45);display:grid;place-items:center;color:#fff;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });
  L.marker([BENHIL.lat, BENHIL.lon], { icon: benhilIcon, zIndexOffset: 990 })
    .addTo(map)
    .bindPopup(`<strong>${BENHIL.name}</strong><br><span style="font-size:12px;color:#475569;">${BENHIL.address}<br>Radius 5 km = Sudirman, SCBD, Thamrin, Kuningan, Senayan</span>`);

  const markerLayer = L.layerGroup().addTo(map);
  const markersById = new Map();
  let routeLine = null;
  let selectedCompanyId = null;

  const TIER_COLORS = { S: "#047857", A: "#2351d1", B: "#a15c07", C: "#636e85" };

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function extractAtsKeywords(job) {
    const raw = `${job.position} ${job.desc || ""} ${job.jobReq || ""}`;
    const dict = [
      "SQL", "Python", "Java", "JavaScript", "TypeScript", "React", "Node.js", "Excel",
      "Power BI", "Tableau", "Figma", "Jira", "Confluence", "Agile", "Scrum", "SDLC",
      "UAT", "PRD", "BRD", "UML", "ERD", "BPMN", "ERP", "SAP", "API", "REST", "Git",
      "UI/UX", "Wireframe", "Prototype", "Flowchart", "Business Process", "System Analysis",
      "Requirement Gathering", "Data Analysis", "Dashboard", "Testing", "QA", "Automation",
      "Project Management", "Stakeholder", "Documentation", "Information Systems", "Cloud", "AWS", "GCP",
    ];
    const found = dict.filter((k) => new RegExp(`\\b${k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(raw));
    return found.length ? found.slice(0, 12) : ["Business Process", "Requirement Gathering", "Documentation", "SQL", "Excel", "Communication"];
  }

  function formatHomeCommute(c) {
    if (c.workStatuses.length === 1 && c.workStatuses[0] === "Virtual") {
      return `${IC.laptop}<span>100% Virtual / WFH · <span class="num">0 mnt</span> (${escapeHtml(c.primaryCity || "Indonesia")})</span>`;
    }
    const prefix = c.workStatuses.includes("Virtual")
      ? "Ada Virtual · "
      : c.workStatuses.includes("Hybrid")
        ? "Hybrid · "
        : "";
    return `${IC.pin}<span>${prefix}Rumah <span class="num">${c.driveKm} km</span> · <span class="num">${c.driveMinNormal}–${c.driveMinRush} mnt</span> (${escapeHtml(c.locLabel)})</span>`;
  }

  // Filter elements
  const elQ = document.getElementById("qSearch");
  const elDist = document.getElementById("fDist");
  const elWork = document.getElementById("fWork");
  const elRole = document.getElementById("fRole");
  const elDur = document.getElementById("fDur");
  const elTier = document.getElementById("fTier");
  const elSort = document.getElementById("fSort");
  const elRanked = document.getElementById("cRanked");
  const elBenhil = document.getElementById("cBenhil");
  const elRec = document.getElementById("cRec");
  const elFast = document.getElementById("cFast");
  const elHideApplied = document.getElementById("cHideApplied");
  const elHideExpiredJobs = document.getElementById("cHideExpiredJobs");
  const elJabo = document.getElementById("cJabodetabek");

  const workspaceEl = document.getElementById("mainWorkspace");
  const tabList = document.getElementById("tabList");
  const tabRanked = document.getElementById("tabRanked");
  const tabRejected = document.getElementById("tabRejected");
  const tabMap = document.getElementById("tabMap");
  const rankedIntro = document.getElementById("rankedIntro");
  const rejectedSection = document.getElementById("rejectedSection");

  function clearSelectedRoute() {
    selectedCompanyId = null;
    if (routeLine) {
      map.removeLayer(routeLine);
      routeLine = null;
    }
    const ov = document.getElementById("routeOverlay");
    if (ov) {
      ov.classList.add("hidden");
      ov.innerHTML = "";
    }
    document.querySelectorAll(".card.active").forEach((el) => el.classList.remove("active"));
    map.closePopup();
  }

  map.on("click", () => {
    if (selectedCompanyId) clearSelectedRoute();
  });

  function setMode(mode, focusSelectedOnMap = false) {
    currentMode = mode;
    tabList.classList.toggle("active", mode === "all");
    tabRanked.classList.toggle("active", mode === "ranked");
    tabRejected.classList.toggle("active", mode === "rejected");
    tabMap.classList.toggle("active", mode === "map");

    tabList.setAttribute("aria-selected", String(mode === "all"));
    tabRanked.setAttribute("aria-selected", String(mode === "ranked"));
    tabRejected.setAttribute("aria-selected", String(mode === "rejected"));
    tabMap.setAttribute("aria-selected", String(mode === "map"));

    if (mode === "map") {
      workspaceEl.dataset.mobileView = "map";
      window.scrollTo({ top: Math.max(0, workspaceEl.offsetTop - 110), behavior: "smooth" });
      setTimeout(() => {
        map.invalidateSize();
        if (focusSelectedOnMap && selectedCompanyId) {
          const comp = DATA.companies.find((x) => x.id === selectedCompanyId);
          if (comp) drawRouteAndBounds(comp);
        } else if (!focusSelectedOnMap) {
          clearSelectedRoute();
        }
      }, 90);
      return;
    }

    workspaceEl.dataset.mobileView = "list";
    if (mode === "ranked") {
      elRanked.checked = true;
      elHideApplied.checked = false;
      elSort.value = "ranking";
      rankedIntro.classList.remove("hidden");
      rejectedSection.classList.add("hidden");
    } else if (mode === "rejected") {
      elRanked.checked = false;
      elHideApplied.checked = false;
      elHideExpiredJobs.checked = false;
      elJabo.checked = false;
      rankedIntro.classList.add("hidden");
      rejectedSection.classList.remove("hidden");
    } else {
      elRanked.checked = false;
      if (elSort.value === "ranking") elSort.value = "worth";
      rankedIntro.classList.add("hidden");
      rejectedSection.classList.add("hidden");
    }
    render();
  }

  tabList.addEventListener("click", () => setMode("all"));
  tabRanked.addEventListener("click", () => setMode("ranked"));
  tabRejected.addEventListener("click", () => setMode("rejected"));
  tabMap.addEventListener("click", () => setMode("map", false));
  const btnMapBack = document.getElementById("btnMapBackToList");
  if (btnMapBack) btnMapBack.addEventListener("click", () => setMode(elRanked.checked ? "ranked" : "all"));

  // Mobile Filter Sheet
  const filterPanel = document.getElementById("filterPanel");
  const filterBackdrop = document.getElementById("filterBackdrop");
  const btnMobileFilters = document.getElementById("btnMobileFilters");

  function openFilterSheet() {
    closeShortlistSheet();
    filterPanel.classList.add("sheet-open");
    filterBackdrop.classList.remove("hidden");
    btnMobileFilters.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeFilterSheet() {
    filterPanel.classList.remove("sheet-open");
    filterBackdrop.classList.add("hidden");
    btnMobileFilters.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  btnMobileFilters.addEventListener("click", openFilterSheet);
  document.getElementById("btnApplyFilterTop").addEventListener("click", closeFilterSheet);
  document.getElementById("btnApplyFilterSheet").addEventListener("click", closeFilterSheet);
  filterBackdrop.addEventListener("click", closeFilterSheet);

  // Mobile 5-Slot Bottom Sheet
  const shortlistBar = document.getElementById("shortlistBar");
  const shortlistBackdrop = document.getElementById("shortlistBackdrop");
  const btnMobileSlot = document.getElementById("btnMobileSlot");

  function openShortlistSheet() {
    closeFilterSheet();
    shortlistBar.classList.add("sheet-open");
    shortlistBackdrop.classList.remove("hidden");
    btnMobileSlot.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeShortlistSheet() {
    shortlistBar.classList.remove("sheet-open");
    shortlistBackdrop.classList.add("hidden");
    btnMobileSlot.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  btnMobileSlot.addEventListener("click", openShortlistSheet);
  document.getElementById("btnCloseShortlist").addEventListener("click", closeShortlistSheet);
  shortlistBackdrop.addEventListener("click", closeShortlistSheet);

  function updateFilterCountBadge() {
    let count = 0;
    if (elDist.value !== "all") count++;
    if (elWork.value !== "all") count++;
    if (elRole.value !== "all") count++;
    if (elDur.value !== "12") count++;
    if (elTier.value !== "all") count++;
    if (elSort.value !== "worth") count++;
    if (elRanked.checked) count++;
    if (elBenhil.checked) count++;
    if (elRec.checked) count++;
    if (elFast.checked) count++;
    if (elHideApplied.checked) count++;
    if (elHideExpiredJobs.checked) count++;
    if (elJabo.checked) count++;
    const pill = document.getElementById("activeFilterCount");
    pill.textContent = String(count);
    pill.classList.toggle("hidden", count === 0);
  }

  function getFiltered() {
    const q = elQ.value.trim().toLowerCase();
    const dist = elDist.value;
    const work = elWork.value;
    const role = elRole.value;
    const dur = elDur.value;
    const tier = elTier.value;
    const onlyRanked = elRanked.checked;
    const onlyBenhil = elBenhil.checked;
    const onlyRec = elRec.checked;
    const onlyFast = elFast.checked;
    const hideApplied = elHideApplied.checked;
    const hideExpiredJobs = elHideExpiredJobs.checked;
    const onlyJabo = elJabo.checked;

    const list = DATA.companies.filter((c) => {
      const cJobs = getJobsForCompany(c.id, dur);
      if (!cJobs.length) return false;
      const st = getCompanyStatus(c);
      const hasExpInDur = cJobs.some((j) => j.isExpiredDate);

      if (currentMode === "rejected") {
        if (!(st.isRejected || st.isManualExpired || hasExpInDur)) return false;
      } else {
        if (hideApplied && (st.isRejected || st.isManualExpired)) return false;
        if (hideExpiredJobs && cJobs.every((j) => j.isExpiredDate)) return false;
        if (onlyRanked && !c.annualRanking) return false;
        if (onlyBenhil && !c.sejalanMama) return false;
        if (onlyRec && !cJobs.some((j) => j.isRecommended)) return false;
        if (onlyFast && c.responseSpeed.includes("Lambat")) return false;
        if (tier !== "all" && c.tier !== tier) return false;

        const isVirt = cJobs.some((j) => j.workStatus === "Virtual");
        if (onlyJabo && !isVirt && c.driveKm > 65) return false;

        if (dist === "virtual" && !isVirt) return false;
        if (dist === "sejalan" && !c.sejalanMama) return false;
        if (dist === "sejalan_tol" && c.sejalanType !== "langsung") return false;
        if (dist === "smart" && !isVirt && c.driveKm > 15 && !c.sejalanMama) return false;
        if (dist === "benhil8" && (c.benhilKm == null || c.benhilKm > 8.5)) return false;
        if (["10", "18", "30"].includes(dist)) {
          const maxKm = Number(dist);
          if (!isVirt && c.driveKm > maxKm) return false;
        }

        if (work !== "all" && !cJobs.some((j) => j.workStatus === work)) return false;
        if (role !== "all" && !cJobs.some((j) => j.roleCategory === role)) return false;
      }

      if (q) {
        const rankTxt = c.annualRanking
          ? `${c.annualRanking.badges.join(" ")} ${c.annualRanking.summary}`
          : "";
        const hay = [
          c.displayName,
          c.name,
          c.category,
          c.primaryAddress,
          c.primaryCity,
          c.locLabel,
          c.verdict,
          c.culture,
          rankTxt,
          ...cJobs.map((j) => `${j.position} ${j.desc} ${j.jobReq}`),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sort = elSort.value;
    list.sort((a, b) => {
      if (currentMode === "rejected") {
        const sa = getCompanyStatus(a);
        const sb = getCompanyStatus(b);
        return (sb.isRejected ? 1 : 0) - (sa.isRejected ? 1 : 0) || b.worthItScore - a.worthItScore;
      }
      if (sort === "sejalan") {
        const sa = a.sejalanMama ? (a.routeDetourKm ?? 99) : 999;
        const sb = b.sejalanMama ? (b.routeDetourKm ?? 99) : 999;
        return sa - sb || b.worthItScore - a.worthItScore;
      }
      if (sort === "ranking") {
        const ra = a.annualRanking ? a.annualRanking.rankOrder : 999;
        const rb = b.annualRanking ? b.annualRanking.rankOrder : 999;
        return ra - rb || b.worthItScore - a.worthItScore;
      }
      if (sort === "benhil") {
        const ba = a.benhilKm ?? 999;
        const bb = b.benhilKm ?? 999;
        return ba - bb || b.worthItScore - a.worthItScore;
      }
      if (sort === "dist") {
        const da = a.workStatuses.length === 1 && a.workStatuses[0] === "Virtual" ? 0 : a.driveKm;
        const db = b.workStatuses.length === 1 && b.workStatuses[0] === "Virtual" ? 0 : b.driveKm;
        return da - db || b.worthItScore - a.worthItScore;
      }
      if (sort === "quality") return b.companyQuality - a.companyQuality || a.driveKm - b.driveKm;
      if (sort === "jobs") return b.jobCount - a.jobCount || b.worthItScore - a.worthItScore;
      return b.worthItScore - a.worthItScore || a.driveKm - b.driveKm;
    });
    return list;
  }

  function renderRejectedOverview() {
    if (currentMode !== "rejected") {
      rejectedSection.innerHTML = "";
      return;
    }

    const portalHistory = DATA.student.history || [];
    const manualItems = Object.entries(userFlags)
      .map(([cid, info]) => {
        const comp = DATA.companies.find((c) => c.id === Number(cid));
        return comp ? { comp, info } : null;
      })
      .filter(Boolean);

    const expiredJobs = (DATA.expiredJobs || []).filter((ej) => jobMatchesDuration(ej, elDur.value));

    const histHtml = [
      ...portalHistory.map((h) => {
        const comp = DATA.companies.find((c) => c.name.toLowerCase() === h.companyName.toLowerCase());
        const disp = comp ? comp.displayName || comp.name : h.companyName;
        return `
        <div class="rej-item">
          <div class="rej-item-info">
            <div class="rej-item-title">${escapeHtml(disp)} — ${escapeHtml(h.position)}</div>
            <div class="rej-item-sub">
              <span class="tag tag-denied">${IC.alert} Auto-Expired 7 Hari (Ditolak Sistem)</span>
              <span>${escapeHtml(h.duration)}</span>
              <span>${escapeHtml(h.notes || "No response from Company")}</span>
            </div>
          </div>
          ${comp ? `<button type="button" class="btn btn-outline btn-xs rej-open-btn" data-cid="${comp.id}">Lihat Detail</button>` : ""}
        </div>`;
      }),
      ...manualItems.map(({ comp, info }) => `
        <div class="rej-item">
          <div class="rej-item-info">
            <div class="rej-item-title">${escapeHtml(comp.displayName || comp.name)}</div>
            <div class="rej-item-sub">
              <span class="tag ${info.status === "rejected" ? "tag-denied" : "tag-expired"}">${escapeHtml(info.label)}</span>
              <span>Ditandai ${escapeHtml(info.updatedAt)}</span>
            </div>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-outline btn-xs rej-open-btn" data-cid="${comp.id}">Detail</button>
            <button type="button" class="btn btn-ghost btn-xs rej-unmark-btn" data-cid="${comp.id}" data-status="${info.status}">Hapus Tanda</button>
          </div>
        </div>`),
    ].join("");

    const expJobsHtml = expiredJobs
      .map(
        (ej) => `
      <div class="rej-item">
        <div class="rej-item-info">
          <div class="rej-item-title">${escapeHtml(ej.companyName)} — ${escapeHtml(ej.position)}</div>
          <div class="rej-item-sub">
            <span class="tag tag-expired">${IC.clock} ${escapeHtml(ej.reason)}</span>
            <span>${escapeHtml(ej.workStatus)} · ${escapeHtml(ej.duration)} bln</span>
          </div>
        </div>
        <button type="button" class="btn btn-outline btn-xs rej-open-btn" data-cid="${ej.companyId}">Cek Kantor</button>
      </div>`
      )
      .join("");

    rejectedSection.innerHTML = `
      <div class="rej-panel rej-panel-danger">
        <div class="rej-panel-head">
          <div>
            <h3>Riwayat Lamaran Ditolak / Auto-Expired 7 Hari (${portalHistory.length + manualItems.length})</h3>
            <p>Perusahaan yang sudah pernah menolak atau habis batas 7 hari tanpa respon HR. Kamu juga bisa tandai perusahaan lain lewat tombol di dalam <strong>Review &amp; Jobdesc</strong>.</p>
          </div>
        </div>
        <div class="rej-list">${histHtml || '<div style="font-size:13px;color:var(--muted);">Belum ada riwayat ditolak.</div>'}</div>
      </div>

      <div class="rej-panel rej-panel-amber">
        <div class="rej-panel-head">
          <div>
            <h3>Lowongan Tanggal Periode Sudah Lewat / Expired di Portal (${expiredJobs.length} posisi)</h3>
            <p>Terdeteksi periode mulai/akhir sudah lewat dari 25 Nov 2026 — hindari buang slot apply ke lowongan periode lama ini sebelum konfirmasi HR.</p>
          </div>
        </div>
        <div class="rej-list">${expJobsHtml || '<div style="font-size:13px;color:var(--muted);">Tidak ada lowongan expired.</div>'}</div>
      </div>
    `;

    rejectedSection.querySelectorAll(".rej-open-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const comp = DATA.companies.find((x) => x.id === Number(btn.dataset.cid));
        if (comp) openDrawer(comp);
      });
    });
    rejectedSection.querySelectorAll(".rej-unmark-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleManualFlag(Number(btn.dataset.cid), btn.dataset.status);
        render();
      });
    });
  }

  function drawRouteAndBounds(c) {
    if (routeLine) {
      map.removeLayer(routeLine);
      routeLine = null;
    }
    const useBenhil = c.nearBenhil && c.benhilKm < c.driveKm;
    const originLatLng = useBenhil ? [BENHIL.lat, BENHIL.lon] : [HOME.lat, HOME.lon];

    routeLine = L.polyline([originLatLng, [c.lat, c.lon]], {
      color: useBenhil ? "#5b21b6" : TIER_COLORS[c.tier] || "#2351d1",
      weight: 3.5,
      opacity: 0.9,
      dashArray: c.workStatuses.includes("Virtual") ? "6 8" : null,
    }).addTo(map);

    map.fitBounds(L.latLngBounds([originLatLng, [c.lat, c.lon]]), {
      padding: [48, 48],
      maxZoom: 15,
    });

    const ov = document.getElementById("routeOverlay");
    ov.classList.remove("hidden");
    const routeMetricHtml = useBenhil
      ? `<strong>${c.benhilKm} km dr Benhil</strong><small>${c.benhilMinNormal}–${c.benhilMinRush} mnt (Nebeng) · Rumah ${c.driveKm} km</small>`
      : `<strong>${c.driveKm} km dr Rumah</strong><small>Lancar ${c.driveMinNormal} mnt · Sibuk ${c.driveMinRush} mnt</small>`;
    const gmapsLink = useBenhil ? c.gmapsBenhilUrl || c.gmapsUrl : c.gmapsUrl;
    const gmapsLabel = useBenhil ? "Rute Benhil" : "Rute Rumah";

    ov.innerHTML = `
      <div style="min-width:0;flex:1;padding-right:28px;">
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:2px;">
          <span class="tier-badge tier-${c.tier}" style="width:24px;height:24px;font-size:12px;">${c.tier}</span>
          <h4 style="margin:0;">${escapeHtml(c.displayName || c.name)}</h4>
          <span class="num" style="font-size:12px;color:#94a3b8;">${c.worthItScore}/100</span>
        </div>
        <p>${escapeHtml(c.primaryAddress || c.locLabel)} · ${c.jobCount} lowongan</p>
      </div>
      <div class="route-metrics">
        <div class="rm">${routeMetricHtml}</div>
        <div style="display:flex;gap:6px;">
          <button type="button" id="btnRouteOpenDetail" class="btn btn-ghost-dark btn-sm">Detail</button>
          <a class="btn btn-accent-dark btn-sm" href="${gmapsLink}" target="_blank" rel="noopener">${gmapsLabel} ${IC.ext}</a>
        </div>
      </div>
      <button type="button" id="btnCloseRouteOverlay" class="route-close-btn" aria-label="Tutup rute">×</button>
    `;
    const closeBtn = document.getElementById("btnCloseRouteOverlay");
    if (closeBtn) {
      closeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        clearSelectedRoute();
      });
    }
    const detailBtn = document.getElementById("btnRouteOpenDetail");
    if (detailBtn) {
      detailBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openDrawer(c);
      });
    }
    const mk = markersById.get(c.id);
    if (mk) mk.openPopup();
  }

  function focusOnMap(c, openRoute = true, switchToMapOnMobile = false) {
    selectedCompanyId = c.id;
    document.querySelectorAll(".card.active").forEach((el) => el.classList.remove("active"));
    const cardEl = document.querySelector(`.card[data-cid="${c.id}"]`);
    if (cardEl) cardEl.classList.add("active");

    if (switchToMapOnMobile && window.matchMedia("(max-width: 1024px)").matches) {
      setMode("map", true);
      return;
    }
    if (openRoute) drawRouteAndBounds(c);
  }

  let lastFocusedEl = null;

  function openDrawer(c) {
    lastFocusedEl = document.activeElement;
    if (!window.matchMedia("(max-width: 1024px)").matches) {
      focusOnMap(c, true, false);
    } else {
      selectedCompanyId = c.id;
    }

    const st = getCompanyStatus(c);
    const cJobs = getJobsForCompany(c.id);
    const roleFilter = elRole.value;

    document.getElementById("drawerTitleWrap").innerHTML = `
      <div style="display:flex;align-items:center;gap:11px;">
        <span class="tier-badge tier-${c.tier}">${c.tier}</span>
        <div style="min-width:0;">
          <h2 id="drawerHeading" style="font-size:17px;line-height:1.2;">${escapeHtml(c.displayName || c.name)}</h2>
          <div style="font-size:12px;color:var(--muted);margin-top:2px;">Portal BINUS: <strong>${escapeHtml(c.name)}</strong></div>
          <div style="font-size:12px;color:var(--muted);margin-top:2px;">${escapeHtml(c.category)} · Worth It <strong class="num" style="color:var(--ink);">${c.worthItScore}/100</strong></div>
        </div>
      </div>
    `;

    const sortedJobs = [...cJobs].sort((a, b) => {
      const aMatch = roleFilter !== "all" && a.roleCategory === roleFilter ? 1 : 0;
      const bMatch = roleFilter !== "all" && b.roleCategory === roleFilter ? 1 : 0;
      return (a.isExpiredDate ? 1 : 0) - (b.isExpiredDate ? 1 : 0) || bMatch - aMatch || (b.isRecommended ? 1 : 0) - (a.isRecommended ? 1 : 0);
    });

    const jobHtml = sortedJobs
      .map((j) => {
        const inPlan = shortlist.some((s) => s.jobId === j.jobId);
        const kws = extractAtsKeywords(j);
        const rowCls = j.wasAppliedDenied ? "denied" : j.isExpiredDate ? "expired" : j.isRecommended ? "rec" : "";
        return `
        <div class="job-item ${rowCls}">
          <div class="job-head">
            <div>
              <h4>${j.isRecommended ? IC.star + " " : ""}${escapeHtml(j.position)}</h4>
              <div class="job-meta">
                ${j.wasAppliedDenied ? `<span class="tag tag-denied">${IC.alert} Pernah Auto-Expired 7 Hari</span>` : ""}
                ${j.isExpiredDate ? `<span class="tag tag-expired">${IC.clock} ${escapeHtml(j.expiredReason)}</span>` : ""}
                <span class="tag tag-${j.workStatus.toLowerCase()}">${escapeHtml(j.workStatus)}</span>
                <span>Durasi <strong class="num">${escapeHtml(j.duration)} bln</strong></span>
                <span>Slot <strong class="num">${j.available}/${j.quota}</strong></span>
                <span>Mulai ${escapeHtml(j.startDate)}</span>
              </div>
            </div>
            <button type="button" class="btn ${inPlan ? "btn-outline" : "btn-primary"} btn-sm btn-toggle-slot" data-jobid="${j.jobId}">
              ${inPlan ? IC.check + " Di 5-Slot" : IC.plus + " Pilih Slot"}
            </button>
          </div>
          <div class="ats-bar">
            <span><strong>Keyword CV (ATS):</strong> ${escapeHtml(kws.slice(0, 6).join(", "))}</span>
            <div class="ats-bar-actions">
              <button type="button" class="btn btn-primary btn-xs btn-copy-followup" data-jobid="${j.jobId}">Salin DM HR</button>
              <button type="button" class="btn btn-outline btn-xs btn-copy-ats" data-jobid="${j.jobId}">${IC.file} Prompt CV</button>
            </div>
          </div>
          <details class="job-details">
            <summary>Lihat Jobdesc &amp; Syarat (Portal BINUS)</summary>
            <div class="job-pre"><strong>Deskripsi:</strong>\n${escapeHtml(j.desc || "-")}\n\n<strong>Kualifikasi:</strong>\n${escapeHtml(j.jobReq || "-")}</div>
          </details>
        </div>
      `;
      })
      .join("");

    const rankSection = c.annualRanking
      ? `<div class="ranking-box"><strong>${IC.trophy} Ranking Tahunan (${escapeHtml(c.annualRanking.scope)}):</strong> ${escapeHtml(c.annualRanking.badges.join(" · "))}<div style="margin-top:4px;">${escapeHtml(c.annualRanking.summary)}</div></div>`
      : "";

    const historyAlert = st.portalRejected
      ? `<div class="card-alert-strip danger" style="margin-bottom:10px;">${IC.alert}<div><strong>Riwayat Portal BINUS:</strong> ${(c.rejectedHistory || []).map((h) => `${escapeHtml(h.position)} (${escapeHtml(h.duration)}) — ${escapeHtml(h.statusLabel)}`).join("; ")}</div></div>`
      : "";

    const expAlert = st.hasExpiredJobs
      ? `<div class="card-alert-strip amber" style="margin-bottom:10px;">${IC.clock}<div><strong>${st.expiredJobCount} lowongan di kantor ini tanggal periodenya sudah lewat</strong> — cek label <em>Tanggal Lewat</em> sebelum apply.</div></div>`
      : "";

    document.getElementById("drawerBody").innerHTML = `
      <div class="detail-section">
        <h3>Status Lamaran &amp; Penanda Pribadi</h3>
        ${historyAlert}
        ${expAlert}
        <div class="status-tracker-box">
          <span style="font-size:12.5px;color:var(--ink-2);">Tandai kantor ini jika pernah menolak atau expired agar muncul otomatis di tab <strong>Ditolak/Exp</strong>:</span>
          <div class="status-tracker-actions">
            <button type="button" class="btn btn-sm btn-danger-outline ${st.manual?.status === "rejected" ? "active" : ""}" id="btnMarkRejected">
              ${IC.alert} ${st.manual?.status === "rejected" ? "Ditandai Ditolak ✓" : "Tandai Ditolak HR"}
            </button>
            <button type="button" class="btn btn-sm btn-amber-outline ${st.manual?.status === "expired" ? "active" : ""}" id="btnMarkExpired">
              ${IC.clock} ${st.manual?.status === "expired" ? "Ditandai Expired ✓" : "Tandai Expired 7 Hari"}
            </button>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h3>Lokasi &amp; Waktu Tempuh (Rumah &amp; Nebeng Benhil)</h3>
        <p style="font-size:13.5px;color:var(--ink);"><strong>${escapeHtml(c.primaryAddress || c.locLabel)}</strong>${c.primaryDistrict ? `, ${escapeHtml(c.primaryDistrict)}` : ""} ${escapeHtml(c.primaryCity)}</p>
        <div class="info-kv">
          <div class="kv-card ${c.sejalanMama ? "kv-nebeng" : ""}">
            <small>Nebeng Mama (Karawaci → Tol → Benhil)</small>
            <strong class="num">${c.sejalanMama ? escapeHtml(c.sejalanLabel) : `Di luar jalur tol (+${c.routeDetourKm ?? "-"} km · ${c.benhilKm} km dr Benhil)`}</strong>
          </div>
          <div class="kv-card">
            <small>Langsung dari Rumah (Karawaci)</small>
            <strong class="num">${c.driveKm} km · ${c.driveMinNormal}–${c.driveMinRush} mnt</strong>
          </div>
          <div class="kv-card"><small>Sistem Kerja</small><strong>${escapeHtml(c.workStatuses.join(" / "))}</strong></div>
          <div class="kv-card"><small>Respon HR (vs 7 Hari BINUS)</small><strong>${escapeHtml(c.responseSpeed)}</strong></div>
        </div>
        <div style="margin-top:11px;display:flex;gap:8px;flex-wrap:wrap;">
          ${c.gmapsBenhilUrl ? `<a class="btn btn-primary btn-sm" href="${c.gmapsBenhilUrl}" target="_blank" rel="noopener">${IC.car} Rute Benhil ${IC.ext}</a>` : ""}
          <a class="btn btn-outline btn-sm" href="${c.gmapsUrl}" target="_blank" rel="noopener">${IC.map} Rute Karawaci ${IC.ext}</a>
          <a class="btn btn-outline btn-sm" href="${buildHrLinkedInUrl(c.displayName || c.name)}" target="_blank" rel="noopener">Cari HR LinkedIn ${IC.ext}</a>
          <a class="btn btn-outline btn-sm" href="https://internship.apps.binus.ac.id/Jobs/Student" target="_blank" rel="noopener">Portal BINUS ${IC.ext}</a>
          <button type="button" class="btn btn-outline btn-sm" id="btnDrawerShowMap">${IC.pin} Peta</button>
          ${c.website ? `<a class="btn btn-outline btn-sm" href="${c.website.startsWith("http") ? c.website : "https://" + c.website}" target="_blank" rel="noopener">${IC.globe} Web ${IC.ext}</a>` : ""}
        </div>
      </div>

      <div class="detail-section">
        <h3>Review &amp; Kondisi Perusahaan</h3>
        ${rankSection}
        <div style="font-size:12.5px;color:var(--muted);margin-bottom:6px;">${escapeHtml(c.reviewSource)} · Est. uang saku <strong style="color:var(--ink);">${escapeHtml(c.allowanceEst)}</strong></div>
        <p style="font-size:13.5px;"><strong>Kultur:</strong> ${escapeHtml(c.culture)}</p>
        <div class="verdict-callout"><strong>Verdict buat Nathan:</strong> ${escapeHtml(c.verdict)}</div>
        <div class="review-grid">
          <div class="review-box review-pro">
            <strong>Kelebihan (+)</strong>
            <ul>${c.pros.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}</ul>
          </div>
          <div class="review-box review-con">
            <strong>Catatan / Minus (-)</strong>
            <ul>${c.cons.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}</ul>
          </div>
        </div>
        ${c.partnerDesc ? `<details class="job-details" style="margin-top:10px;"><summary>Profil Resmi di Portal BINUS</summary><div class="job-pre">${escapeHtml(c.partnerDesc)}</div></details>` : ""}
      </div>

      <div class="detail-section">
        <h3>Daftar Lowongan Terbuka (${cJobs.length} Posisi)</h3>
        ${jobHtml}
      </div>
    `;

    document.getElementById("btnMarkRejected").addEventListener("click", () => {
      toggleManualFlag(c.id, "rejected");
      openDrawer(c);
      render();
    });
    document.getElementById("btnMarkExpired").addEventListener("click", () => {
      toggleManualFlag(c.id, "expired");
      openDrawer(c);
      render();
    });
    document.getElementById("btnDrawerShowMap").addEventListener("click", () => {
      closeDrawer();
      focusOnMap(c, true, true);
    });

    document.querySelectorAll("#drawerBody .btn-toggle-slot").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleShortlistJob(Number(btn.dataset.jobid));
        openDrawer(c);
        render();
      });
    });

    document.querySelectorAll("#drawerBody .btn-copy-followup").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const job = DATA.jobs.find((x) => x.jobId === Number(btn.dataset.jobid));
        if (!job) return;
        copyTextWithFeedback(
          buildHrFollowupMessage(c.displayName || c.name, job.position),
          `DM Follow-Up HR (${job.position}) tersalin! Tinggal paste ke LinkedIn HR.`
        );
      });
    });

    document.querySelectorAll("#drawerBody .btn-copy-ats").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        e.stopPropagation();
        const job = DATA.jobs.find((x) => x.jobId === Number(btn.dataset.jobid));
        if (!job) return;
        const kws = extractAtsKeywords(job).join(", ");
        const promptText = `Sesuaikan CV ATS untuk melamar magang ${c.displayName || c.name} — posisi ${job.position} (${job.duration} bln, ${job.workStatus}).\nKeyword wajib masuk CV: ${kws}\n\nJobdesc Portal BINUS:\n${job.desc || "-"}\n\nKualifikasi:\n${job.jobReq || "-"}`;
        try {
          await navigator.clipboard.writeText(promptText);
          showToast("Prompt + keyword ATS tersalin! Tinggal paste bareng CV.");
        } catch (_) {
          prompt("Salin prompt ATS ini:", promptText);
        }
      });
    });

    document.getElementById("drawerBackdrop").classList.remove("hidden");
    const drawer = document.getElementById("detailDrawer");
    drawer.classList.remove("hidden");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("btnCloseDrawer").focus();
  }

  function closeDrawer() {
    document.getElementById("drawerBackdrop").classList.add("hidden");
    const drawer = document.getElementById("detailDrawer");
    drawer.classList.add("hidden");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") lastFocusedEl.focus();
  }

  document.getElementById("btnCloseDrawer").addEventListener("click", closeDrawer);
  document.getElementById("drawerBackdrop").addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!document.getElementById("detailDrawer").classList.contains("hidden")) closeDrawer();
      else if (filterPanel.classList.contains("sheet-open")) closeFilterSheet();
      else if (shortlistBar.classList.contains("sheet-open")) closeShortlistSheet();
    }
  });

  function toggleShortlistJob(jobId) {
    const idx = shortlist.findIndex((s) => s.jobId === jobId);
    if (idx >= 0) {
      shortlist.splice(idx, 1);
      saveShortlist();
      showToast("Dihapus dari 5-Slot Apply");
      return;
    }
    if (shortlist.length >= 5) {
      showToast("Maksimal 5 slot aktif di portal BINUS — hapus 1 dulu.");
      return;
    }
    const job = DATA.jobs.find((j) => j.jobId === jobId);
    const comp = DATA.companies.find((c) => c.id === job.companyId);
    if (job && comp) {
      shortlist.push({
        jobId: job.jobId,
        companyId: comp.id,
        companyName: comp.displayName || comp.name,
        portalName: comp.name,
        position: job.position,
        workStatus: job.workStatus,
        duration: job.duration,
        driveKm: comp.driveKm,
        driveMinNormal: comp.driveMinNormal,
        driveMinRush: comp.driveMinRush,
        benhilKm: comp.benhilKm,
        nearBenhil: comp.nearBenhil,
        worthItScore: comp.worthItScore,
        isSlow: comp.responseSpeed.includes("Lambat"),
      });
      saveShortlist();
      showToast(`Masuk Slot: ${comp.displayName || comp.name}`);
    }
  }

  function renderShortlist() {
    document.getElementById("slotBadge").textContent = `${shortlist.length} / 5 Slot`;
    const mobPill = document.getElementById("mobileSlotPill");
    if (mobPill) mobPill.textContent = `${shortlist.length}/5`;
    if (btnMobileSlot) btnMobileSlot.classList.toggle("has-items", shortlist.length > 0);

    const chips = document.getElementById("shortlistChips");
    const mobSummary = document.getElementById("shortlistMobileSummary");
    const advEl = document.getElementById("shortlistAdvice");

    if (!shortlist.length) {
      chips.innerHTML = `<span style="font-size:12px;color:#94a3b8;">Belum ada lowongan dipilih</span>`;
      mobSummary.textContent = "Pilih hingga 5 lowongan";
      advEl.textContent = "Klik '+ Slot' di posisi mana saja atau tekan Paket 5 Slot.";
      advEl.style.color = "#cbd5e1";
      return;
    }

    chips.innerHTML = shortlist
      .map(
        (s) => `
      <span class="slot-chip">
        <strong>${escapeHtml(s.companyName.replace(/^PT\.?\s+/i, "").slice(0, 22))}</strong> · ${escapeHtml(s.position.slice(0, 18))}
        <button type="button" data-rm="${s.jobId}" aria-label="Hapus ${escapeHtml(s.companyName)}">×</button>
      </span>`
      )
      .join("");

    chips.querySelectorAll("button[data-rm]").forEach((b) =>
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleShortlistJob(Number(b.dataset.rm));
        render();
      })
    );

    const slowCnt = shortlist.filter((s) => s.isSlow).length;
    const avgScore = Math.round(shortlist.reduce((a, b) => a + b.worthItScore, 0) / shortlist.length);
    mobSummary.textContent = `Rata-rata ${avgScore}/100`;
    if (slowCnt >= 3) {
      advEl.textContent = `${slowCnt} perusahaan respon lambat (rawan timeout 7 hari). Ganti 1–2 ke respon cepat.`;
      advEl.style.color = "#fca5a5";
    } else {
      advEl.textContent = `Komposisi bagus — rata-rata ${avgScore}/100 (${shortlist.length - slowCnt} respon cepat/sedang).`;
      advEl.style.color = "#86efac";
    }
  }

  function render() {
    updateHeaderCounters();
    updateFilterCountBadge();
    renderRejectedOverview();
    const filtered = getFiltered();
    const hideExpiredJobs = elHideExpiredJobs.checked && currentMode !== "rejected";
    const totalJobsShown = filtered.reduce((acc, c) => {
      const cJobs = getJobsForCompany(c.id);
      return acc + (hideExpiredJobs ? cJobs.filter((j) => !j.isExpiredDate).length : cJobs.length);
    }, 0);

    const durTag = elDur.value === "all" ? "" : " (12 bln)";
    const labelText = `${filtered.length} perusahaan · ${totalJobsShown} lowongan${durTag}`;
    document.getElementById("resultCounter").textContent = `Menampilkan ${labelText}`;
    document.getElementById("resultCounterMobile").textContent = labelText;
    const applyBtnSheet = document.getElementById("btnApplyFilterSheet");
    if (applyBtnSheet) applyBtnSheet.textContent = `Lihat ${filtered.length} Perusahaan`;
    const mapBackLabel = document.getElementById("mapBackListLabel");
    if (mapBackLabel) mapBackLabel.textContent = `Daftar (${filtered.length})`;

    const roleFilter = elRole.value;
    const workFilter = elWork.value;
    const isPhone = window.matchMedia("(max-width: 600px)").matches;
    const defaultJobCap = isPhone ? 3 : 4;

    const listEl = document.getElementById("companyList");
    if (!filtered.length) {
      listEl.innerHTML =
        '<div class="empty-state">Tidak ada perusahaan yang cocok dengan filter ini. Longgarkan jarak atau klik <strong>Reset</strong>.</div>';
    } else {
      listEl.innerHTML = filtered
        .map((c) => {
          const st = getCompanyStatus(c);
          let cJobs = [...getJobsForCompany(c.id)];
          if (hideExpiredJobs) cJobs = cJobs.filter((j) => !j.isExpiredDate);
          const expInDurCount = cJobs.filter((j) => j.isExpiredDate).length;
          const availInDurSlots = cJobs.reduce((sum, j) => sum + (j.available || 0), 0);
          const workStatusesInDur = [...new Set(cJobs.map((j) => j.workStatus))];
          cJobs.sort((a, b) => {
            const am = (roleFilter !== "all" && a.roleCategory === roleFilter ? 2 : 0) + (workFilter !== "all" && a.workStatus === workFilter ? 1 : 0);
            const bm = (roleFilter !== "all" && b.roleCategory === roleFilter ? 2 : 0) + (workFilter !== "all" && b.workStatus === workFilter ? 1 : 0);
            return (a.isExpiredDate ? 1 : 0) - (b.isExpiredDate ? 1 : 0) || bm - am || (b.isRecommended ? 1 : 0) - (a.isRecommended ? 1 : 0);
          });

          const isExpanded = expandedJobCards.has(c.id);
          const visibleJobs = isExpanded ? cJobs : cJobs.slice(0, defaultJobCap);
          const hiddenCount = cJobs.length - visibleJobs.length;

          const wsTags = workStatusesInDur
            .map((w) => `<span class="tag tag-${w.toLowerCase()}">${w}</span>`)
            .join("");
          const respTag = c.responseSpeed.includes("Lambat")
            ? `<span class="tag tag-slow">${IC.clock} ${escapeHtml(c.responseSpeed)}</span>`
            : `<span class="tag tag-fast">${IC.zap} Respon ${escapeHtml(c.responseSpeed)}</span>`;

          const rankTags = c.annualRanking
            ? c.annualRanking.badges
                .map((b) => `<span class="tag tag-rank">${IC.trophy} ${escapeHtml(b)}</span>`)
                .join("")
            : "";

          const nebengTag = c.sejalanMama
            ? c.sejalanType === "langsung" || (c.routeDetourKm != null && c.routeDetourKm <= 4.0 && c.benhilKm > 9)
              ? `<span class="tag tag-nebeng">${IC.car} Sejalan Jalur Mama · +${c.routeDetourKm} km</span>`
              : `<span class="tag tag-nebeng">${IC.car} Nebeng Mama · ${c.benhilKm} km dr Benhil</span>`
            : "";

          const alertBanner = st.portalRejected
            ? `<div class="card-alert-strip danger">${IC.alert}<span>Pernah Ditolak / Auto-Expired 7 Hari: ${(c.rejectedHistory || []).map((h) => `${escapeHtml(h.position)} (${escapeHtml(h.duration)})`).join(", ")}</span></div>`
            : st.manual
              ? `<div class="card-alert-strip ${st.manual.status === "rejected" ? "danger" : "amber"}">${IC.alert}<span>${escapeHtml(st.manual.label)} (${escapeHtml(st.manual.updatedAt)})</span></div>`
              : expInDurCount > 0
                ? `<div class="card-alert-strip amber">${IC.clock}<span>${expInDurCount} dari ${cJobs.length} lowongan di kantor ini periodenya sudah lewat (Expired)</span></div>`
                : "";

          const cardStatusCls = st.isRejected || st.isManualExpired ? "is-rejected" : expInDurCount > 0 ? "is-expired-only" : "";

          const inlineJobsHtml = visibleJobs
            .map((j) => {
              const inPlan = shortlist.some((s) => s.jobId === j.jobId);
              const rowCls = j.wasAppliedDenied ? "denied-job" : j.isExpiredDate ? "expired-job" : j.isRecommended ? "rec-job" : "";
              return `
              <div class="inline-job-row ${rowCls}">
                <div class="inline-job-info">
                  <div class="inline-job-title">${j.isRecommended ? IC.star + " " : ""}${escapeHtml(j.position)}</div>
                  <div class="inline-job-meta">
                    ${j.wasAppliedDenied ? `<span class="tag tag-denied">Pernah Ditolak/Exp</span>` : ""}
                    ${j.isExpiredDate ? `<span class="tag tag-expired">Tanggal Lewat (${escapeHtml(j.startDate)})</span>` : ""}
                    <span class="tag tag-${j.workStatus.toLowerCase()}">${escapeHtml(j.workStatus)}</span>
                    <span class="num">${escapeHtml(j.duration)} bln</span>
                    <span class="num">Sisa ${j.available}/${j.quota}</span>
                  </div>
                </div>
                <button type="button" class="btn ${inPlan ? "btn-outline" : "btn-primary"} btn-xs btn-inline-slot" data-jobid="${j.jobId}">
                  ${inPlan ? IC.check + " Slot" : IC.plus + " Slot"}
                </button>
              </div>`;
            })
            .join("");

          return `
          <article class="card ${cardStatusCls} ${selectedCompanyId === c.id ? "active" : ""}" data-cid="${c.id}">
            ${alertBanner}
            <div class="card-top">
              <div class="card-title-wrap">
                <h2 class="card-title">${escapeHtml(c.displayName || c.name)}</h2>
                <div class="card-cat">${escapeHtml(c.category)} · Est. ${escapeHtml(c.allowanceEst)}</div>
              </div>
              <div class="score-box">
                <div class="score-num">
                  <strong>${c.worthItScore}</strong>
                  <small>Worth It</small>
                </div>
                <span class="tier-badge tier-${c.tier}">${c.tier}</span>
              </div>
            </div>

            <div class="badges-row">
              ${st.portalRejected ? `<span class="tag tag-denied">${IC.alert} Auto-Expired 7 Hari</span>` : ""}
              ${st.manual ? `<span class="tag ${st.manual.status === "rejected" ? "tag-denied" : "tag-expired"}">${escapeHtml(st.manual.label)}</span>` : ""}
              ${expInDurCount > 0 ? `<span class="tag tag-expired">${IC.clock} ${expInDurCount} Posisi Expired</span>` : ""}
              ${rankTags}
              ${nebengTag}
              ${c.hasRecommended ? `<span class="tag tag-rec">${IC.star} Rek. BINUS</span>` : ""}
              ${wsTags}
              ${respTag}
            </div>

            <div class="commute-strip">
              ${
                c.sejalanMama
                  ? `<div class="commute-line-row">
                      <div class="commute-nebeng-line">${IC.car}<span>${escapeHtml(c.sejalanLabel)}</span></div>
                    </div>`
                  : ""
              }
              <div class="commute-line-row">
                <div class="commute-main">${formatHomeCommute(c)}</div>
                <span class="commute-addr" title="${escapeHtml(c.primaryAddress)}">${escapeHtml(c.primaryAddress || c.primaryCity)}</span>
              </div>
            </div>

            <p class="verdict-line">${escapeHtml(c.verdict)}</p>

            <div class="subscores">
              ${[
                ["Reputasi", c.scores.reputasi],
                ["Ilmu", c.scores.belajar],
                ["Komuter", c.scores.komuter],
                ["Peluang", c.scores.peluang],
              ]
                .map(
                  ([lbl, val]) => `
                <div class="sub-item">
                  <div class="sub-head"><span>${lbl}</span><strong>${val}/25</strong></div>
                  <div class="sub-bar"><div class="sub-fill" style="width:${(val / 25) * 100}%;background:${val >= 20 ? "var(--tier-s)" : val >= 14 ? "var(--accent)" : "var(--tier-b)"}"></div></div>
                </div>`
                )
                .join("")}
            </div>

            <div class="inline-jobs-box">
              <div class="inline-jobs-head">
                <span>Lowongan (${cJobs.length} posisi · ${availInDurSlots} slot)</span>
              </div>
              <div class="inline-jobs-list">${inlineJobsHtml}</div>
              ${
                hiddenCount > 0
                  ? `<button type="button" class="inline-job-more" data-expand="${c.id}">+ Tampilkan ${hiddenCount} posisi lainnya</button>`
                  : isExpanded && cJobs.length > defaultJobCap
                    ? `<button type="button" class="inline-job-more" data-expand="${c.id}">Ringkas daftar posisi</button>`
                    : ""
              }
            </div>

            <div class="card-footer">
              <button type="button" class="btn btn-outline btn-sm btn-map" data-cid="${c.id}">${IC.map} Peta</button>
              <a class="btn btn-outline btn-sm" href="${c.nearBenhil && c.gmapsBenhilUrl ? c.gmapsBenhilUrl : c.gmapsUrl}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${c.nearBenhil ? "GMaps Benhil" : "GMaps"} ${IC.ext}</a>
              <button type="button" class="btn btn-primary btn-sm btn-detail" data-cid="${c.id}">Review &amp; Jobdesc</button>
            </div>
          </article>`;
        })
        .join("");

      listEl.querySelectorAll(".card").forEach((card) => {
        const cid = Number(card.dataset.cid);
        const comp = DATA.companies.find((x) => x.id === cid);
        card.addEventListener("click", () => openDrawer(comp));
      });
      listEl.querySelectorAll(".btn-map").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const comp = DATA.companies.find((x) => x.id === Number(btn.dataset.cid));
          focusOnMap(comp, true, true);
        });
      });
      listEl.querySelectorAll(".btn-detail").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const comp = DATA.companies.find((x) => x.id === Number(btn.dataset.cid));
          openDrawer(comp);
        });
      });
      listEl.querySelectorAll(".btn-inline-slot").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          toggleShortlistJob(Number(btn.dataset.jobid));
          render();
        });
      });
      listEl.querySelectorAll(".inline-job-more").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const cid = Number(btn.dataset.expand);
          if (expandedJobCards.has(cid)) expandedJobCards.delete(cid);
          else expandedJobCards.add(cid);
          render();
        });
      });
    }

    // Update map markers
    markerLayer.clearLayers();
    markersById.clear();
    filtered.forEach((c) => {
      const st = getCompanyStatus(c);
      const col = st.isRejected ? "#b91c1c" : TIER_COLORS[c.tier] || "#636e85";
      const radius = c.annualRanking ? 9.5 : c.tier === "S" ? 8.5 : c.tier === "A" ? 7 : 6;
      const mk = L.circleMarker([c.lat, c.lon], {
        radius,
        fillColor: col,
        color: c.annualRanking ? "#f59e0b" : "#ffffff",
        weight: c.annualRanking ? 2.5 : 2,
        fillOpacity: 0.94,
      }).addTo(markerLayer);

      const benhilNote = c.nearBenhil
        ? `<br><span style="font-size:12px;color:#5b21b6;font-weight:600;">Nebeng Benhil: ${c.benhilKm} km (${c.benhilMinNormal}–${c.benhilMinRush} mnt)</span>`
        : "";
      const rankNote = c.annualRanking
        ? `<br><span style="font-size:11.5px;color:#a15c07;font-weight:600;">${escapeHtml(c.annualRanking.badges[0])}</span>`
        : "";
      const rejNote = st.isRejected
        ? `<br><span style="font-size:11.5px;color:#b91c1c;font-weight:700;">Pernah Ditolak / Auto-Expired 7 Hari</span>`
        : "";

      mk.bindPopup(`
        <div style="min-width:210px;font-family:'IBM Plex Sans',sans-serif;">
          <strong style="font-size:13.5px;color:#111622;">[${c.tier} · ${c.worthItScore}] ${escapeHtml(c.displayName || c.name)}</strong>${rejNote}${rankNote}<br>
          <span style="font-size:12px;color:#636e85;">${escapeHtml(c.workStatuses.join(" / "))} · ${c.jobCount} lowongan</span><br>
          <span style="font-size:12px;color:#111622;font-weight:600;">Rumah: ${c.driveKm} km (${c.driveMinNormal}–${c.driveMinRush} mnt)</span>${benhilNote}
          <div style="margin-top:8px;display:flex;gap:10px;align-items:center;">
            <a href="${c.nearBenhil && c.gmapsBenhilUrl ? c.gmapsBenhilUrl : c.gmapsUrl}" target="_blank" rel="noopener" style="font-size:12px;color:#2351d1;font-weight:600;">Rute GMaps ↗</a>
            <button type="button" class="popup-open-detail" data-cid="${c.id}" style="background:#111622;color:#fff;border:none;border-radius:6px;padding:4px 8px;font-size:11.5px;font-weight:600;cursor:pointer;">Buka Review</button>
          </div>
        </div>
      `);

      mk.on("popupopen", () => {
        const btn = document.querySelector(`.popup-open-detail[data-cid="${c.id}"]`);
        if (btn) btn.addEventListener("click", () => openDrawer(c));
      });
      mk.on("click", () => focusOnMap(c, true, false));
      markersById.set(c.id, mk);
    });
  }

  // Controls
  [elQ, elDist, elWork, elRole, elDur, elTier, elSort, elRanked, elBenhil, elRec, elFast, elHideApplied, elHideExpiredJobs, elJabo].forEach((el) => {
    const handler = () => {
      if (el === elRanked && currentMode !== "rejected") {
        currentMode = elRanked.checked ? "ranked" : "all";
        tabRanked.classList.toggle("active", elRanked.checked);
        tabList.classList.toggle("active", !elRanked.checked);
        rankedIntro.classList.toggle("hidden", !elRanked.checked);
      }
      render();
    };
    el.addEventListener("input", handler);
    el.addEventListener("change", handler);
  });

  document.getElementById("btnFitBenhil").addEventListener("click", () => {
    clearSelectedRoute();
    map.setView([BENHIL.lat, BENHIL.lon], 13);
  });
  document.getElementById("btnFitHome").addEventListener("click", () => {
    clearSelectedRoute();
    if (MAMA_ROUTE && MAMA_ROUTE.coords && MAMA_ROUTE.coords.length > 1) {
      map.fitBounds(L.latLngBounds(MAMA_ROUTE.coords), { padding: [32, 32] });
    } else {
      map.setView([-6.212, 106.715], 11);
    }
  });
  document.getElementById("btnFitAll").addEventListener("click", () => {
    clearSelectedRoute();
    const pts = [[HOME.lat, HOME.lon], [BENHIL.lat, BENHIL.lon]];
    markersById.forEach((m) => pts.push(m.getLatLng()));
    if (pts.length > 1) map.fitBounds(L.latLngBounds(pts), { padding: [32, 32] });
  });

  function resetAllFilters() {
    currentMode = "all";
    elQ.value = "";
    elDist.value = "all";
    elWork.value = "all";
    elRole.value = "all";
    elDur.value = "12";
    elTier.value = "all";
    elSort.value = "worth";
    elRanked.checked = false;
    elBenhil.checked = false;
    elRec.checked = false;
    elFast.checked = false;
    elHideApplied.checked = false;
    elHideExpiredJobs.checked = false;
    elJabo.checked = true;
    tabList.classList.add("active");
    tabRanked.classList.remove("active");
    tabRejected.classList.remove("active");
    tabMap.classList.remove("active");
    workspaceEl.dataset.mobileView = "list";
    rankedIntro.classList.add("hidden");
    rejectedSection.classList.add("hidden");
    render();
  }

  document.getElementById("btnResetFilters").addEventListener("click", resetAllFilters);
  document.getElementById("btnResetFiltersTop").addEventListener("click", resetAllFilters);
  document.getElementById("btnResetFiltersSheet").addEventListener("click", () => {
    resetAllFilters();
    closeFilterSheet();
  });

  // Smart 5-slot preset: 100% 12-Month (2 Semester) + Karawaci / Sejalan Rute Tol Mama!
  document.getElementById("btnPresetTop5").addEventListener("click", () => {
    const targetNames = [
      "PT. Nutrifood Indonesia",
      "PT. Global Digital Niaga (blibli.com)",
      "PT. Kawan Lama Sejahtera",
      "PT. Mitra Integrasi Informatika",
      "PT Bank Digital BCA",
    ];
    shortlist = [];
    targetNames.forEach((tname) => {
      const comp = DATA.companies.find((c) => c.name === tname);
      if (!comp) return;
      const cJobs = getJobsForCompany(comp.id, "12").filter((j) => !j.isExpiredDate);
      const pick =
        cJobs.find((j) => j.isRecommended) ||
        cJobs.find((j) => /business analyst|product|data analyst|functional|quality/i.test(j.position)) ||
        cJobs[0];
      if (pick) {
        shortlist.push({
          jobId: pick.jobId,
          companyId: comp.id,
          companyName: comp.displayName || comp.name,
          portalName: comp.name,
          position: pick.position,
          workStatus: pick.workStatus,
          duration: pick.duration,
          driveKm: comp.driveKm,
          driveMinNormal: comp.driveMinNormal,
          driveMinRush: comp.driveMinRush,
          benhilKm: comp.benhilKm,
          nearBenhil: comp.sejalanMama,
          worthItScore: comp.worthItScore,
          isSlow: comp.responseSpeed.includes("Lambat"),
        });
      }
    });
    saveShortlist();
    currentMode = "all";
    elDur.value = "12";
    elDist.value = "smart";
    elFast.checked = true;
    elHideApplied.checked = true;
    elHideExpiredJobs.checked = true;
    elRanked.checked = false;
    tabList.classList.add("active");
    tabRanked.classList.remove("active");
    tabRejected.classList.remove("active");
    rankedIntro.classList.add("hidden");
    rejectedSection.classList.add("hidden");
    render();
    showToast("Paket 5 Slot 12 Bulan (Karawaci + Sejalan Tol Mama) diterapkan!");
    if (shortlist[2] && !window.matchMedia("(max-width: 1024px)").matches) {
      const c1 = DATA.companies.find((c) => c.id === shortlist[2].companyId);
      if (c1) focusOnMap(c1, true, false);
    }
  });

  document.getElementById("btnClearPlan").addEventListener("click", () => {
    shortlist = [];
    saveShortlist();
    render();
    showToast("5-Slot dikosongkan");
  });

  document.getElementById("btnCopyPlan").addEventListener("click", async () => {
    if (!shortlist.length) {
      showToast("Pilih dulu minimal 1 lowongan ke 5-Slot.");
      return;
    }
    const lines = [
      "Rencana 5 Slot Apply Magang BINUS — Nathan (Karawaci / Nebeng Mama Benhil–Sudirman):",
      ...shortlist.map((s, i) => {
        const locTxt = s.nearBenhil
          ? `Nebeng Benhil ${s.benhilKm} km | Rumah ${s.driveKm} km`
          : `Rumah ${s.driveKm} km (${s.driveMinNormal}–${s.driveMinRush} mnt)`;
        return `${i + 1}. ${s.companyName} — ${s.position} (${s.workStatus}, ${s.duration} bln | ${locTxt} | Skor ${s.worthItScore}/100)`;
      }),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast("Rencana 5 Slot tersalin! Tinggal paste di WA.");
    } catch (_) {
      prompt("Salin rencana ini:", lines.join("\n"));
    }
  });

  renderActiveAppsBar();
  updateHeaderCounters();
  render();
  renderShortlist();
})();
