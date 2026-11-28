/* =========================================================
   PORTAL DE ESTUDOS — motor compartilhado
   Navegação, ícones, progresso (localStorage), busca e
   renderização das páginas do portal.
   ========================================================= */
(function () {
  "use strict";

  const DATA = window.PORTAL_DATA;

  /* ---------------------------------------------------------
     Ícones (SVG estilo outline, feitos à mão)
     --------------------------------------------------------- */
  const ICONS = {
    book: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H18a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H6.5A2.5 2.5 0 0 1 4 17.5v-13Z"/><path d="M4 17.5A1.5 1.5 0 0 1 5.5 16H19"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    circle: '<circle cx="12" cy="12" r="8"/>',
    layers: '<path d="m12 3 8 4.5-8 4.5-8-4.5L12 3Z"/><path d="m4 12 8 4.5 8-4.5"/><path d="m4 16.5 8 4.5 8-4.5"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.6-3 2.7-4.8 5.5-4.8s4.9 1.8 5.5 4.8"/><circle cx="17" cy="9" r="2.4"/><path d="M15.2 14.6c2.2.4 3.6 1.9 4.1 4.4"/>',
    flag: '<path d="M6 3v18"/><path d="M6 4h11l-2.5 4L17 12H6"/>',
    target: '<circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r="1"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.2 2"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m19.5 19.5-4.4-4.4"/>',
    trending: '<path d="m3.5 16 6-6 4 4 6.5-7"/><path d="M14.5 6.5h5.5V12"/>',
    alert: '<path d="M12 3.5 21 19H3L12 3.5Z"/><path d="M12 9.5v4.2"/><circle cx="12" cy="16.7" r=".9" fill="currentColor" stroke="none"/>',
    heart: '<path d="M12 20.2S3.6 15 3.6 9.2A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8.4 2.6C20.4 15 12 20.2 12 20.2Z"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
    link: '<path d="M9.5 14.5 14.5 9.5"/><path d="M12 6.5 14 4.5a3.5 3.5 0 1 1 5 5L17 11.5"/><path d="M12 17.5l-2 2a3.5 3.5 0 1 1-5-5l2-2"/>',
    chevron: '<path d="m7 9.5 5 5 5-5"/>',
    home: '<path d="M4 11 12 4l8 7"/><path d="M6 10v9h12v-9"/><path d="M10 19v-5h4v5"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17"/><path d="M8 3v4"/><path d="M16 3v4"/>',
    bookmark: '<path d="M6.5 4h11a1 1 0 0 1 1 1v15l-6.5-4L5.5 20V5a1 1 0 0 1 1-1Z"/>',
    x: '<path d="m6 6 12 12"/><path d="m18 6-12 12"/>',
    menu: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>'
  };

  function svgIcon(name, cls) {
    const inner = ICONS[name] || ICONS.circle;
    return `<svg class="ic ${cls || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  }

  // Replace <span data-icon="name"> placeholders anywhere in a root element
  function hydrateIcons(root) {
    root.querySelectorAll("[data-icon]").forEach((el) => {
      el.innerHTML = svgIcon(el.getAttribute("data-icon"));
    });
  }

  /* ---------------------------------------------------------
     LocalStorage helpers
     --------------------------------------------------------- */
  const LS = {
    get(key, fallback) {
      try {
        const v = localStorage.getItem(key);
        return v === null ? fallback : JSON.parse(v);
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* quota / privacy mode */ }
    }
  };

  const K = {
    aulaDone: (id) => `portal_aula_done_${id}`,
    aulaReview: (id) => `portal_aula_review_${id}`,
    aulaNotes: (id) => `portal_notes_${id}`,
    checkItem: (id) => `portal_check_${id}`,
    provaStatus: (id) => `portal_prova_status_${id}`,
    ativStatus: (id) => `portal_ativ_status_${id}`,
    provasCustom: "portal_provas_custom",
    ativCustom: "portal_ativ_custom"
  };

  function allAulas() {
    const out = [];
    DATA.materias.forEach((m) => m.aulas.forEach((a) => out.push(Object.assign({ materiaId: m.id, materiaNome: m.sigla, materiaCor: m.cor }, a))));
    return out;
  }

  function materiaById(id) { return DATA.materias.find((m) => m.id === id); }

  function courseProgress(materia) {
    const total = materia.aulas.length || 1;
    const done = materia.aulas.filter((a) => LS.get(K.aulaDone(a.id), false)).length;
    return Math.round((done / total) * 100);
  }

  function overallProgress() {
    const aulas = allAulas();
    if (!aulas.length) return 0;
    const done = aulas.filter((a) => LS.get(K.aulaDone(a.id), false)).length;
    return Math.round((done / aulas.length) * 100);
  }

  /* ---------------------------------------------------------
     Navegação compartilhada
     --------------------------------------------------------- */
  function renderNav(active) {
    const mount = document.getElementById("portal-nav");
    if (!mount) return;

    const links = [
      { href: "estudos.html", key: "dashboard", label: "Dashboard", icon: "home" },
      { href: "materia.html?m=ihc", key: "ihc", label: "IHC", icon: "layers" },
      { href: "materia.html?m=agil", key: "agil", label: "Gestão Ágil", icon: "trending" },
      { href: "materia.html?m=poo", key: "poo", label: "POO", icon: "book" },
      { href: "provas.html", key: "provas", label: "Provas", icon: "alert" },
      { href: "atividades.html", key: "atividades", label: "Atividades", icon: "check" },
      { href: "links.html", key: "links", label: "Links úteis", icon: "link" }
    ];

    mount.innerHTML = `
      <header class="nav portal-topnav" id="nav">
        <div class="nav-inner">
          <a href="estudos.html" class="nav-logo"><span class="nav-logo-bracket">&lt;</span>Portal<span class="nav-logo-dot">.</span>estudos<span class="nav-logo-bracket">/&gt;</span></a>

          <nav class="nav-links" id="nav-links">
            ${links.map((l) => `<a href="${l.href}" class="nav-link${l.key === active ? " nav-link-active" : ""}">${svgIcon(l.icon, "nav-ic")}${l.label}</a>`).join("")}
          </nav>

          <div class="nav-right">
            <button class="admin-toggle" id="search-toggle" title="Buscar no portal" aria-label="Buscar no portal">
              ${svgIcon("search")}
              <span class="admin-toggle-label">Buscar</span>
            </button>
            <a href="index.html" class="admin-toggle" title="Voltar ao portfólio">
              ${svgIcon("home")}
              <span class="admin-toggle-label">Portfólio</span>
            </a>
            <button class="nav-toggle" id="nav-toggle" aria-label="Abrir menu" aria-expanded="false">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>`;

    const navToggle = document.getElementById("nav-toggle");
    const navLinks = document.getElementById("nav-links");
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.classList.toggle("active", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    const nav = document.getElementById("nav");
    const onScroll = () => { if (window.scrollY > 12) nav.classList.add("scrolled"); else nav.classList.remove("scrolled"); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    document.getElementById("search-toggle").addEventListener("click", openSearch);
  }

  /* ---------------------------------------------------------
     Busca global
     --------------------------------------------------------- */
  function buildSearchIndex() {
    const idx = [];
    allAulas().forEach((a) => {
      const text = (a.titulo + " " + (a.conteudo || "").replace(/<[^>]+>/g, " ")).toLowerCase();
      idx.push({ tipo: "Aula", materia: a.materiaNome, titulo: `${a.data} — ${a.titulo}`, texto: text, url: `materia.html?m=${a.materiaId}#${a.id}` });
    });
    DATA.provas.forEach((p) => {
      const m = materiaById(p.materiaId);
      idx.push({ tipo: "Prova", materia: m ? m.sigla : "", titulo: `${p.data} — Prova`, texto: (p.conteudo || "").toLowerCase(), url: "provas.html" });
    });
    DATA.materias.forEach((m) => {
      m.exercicios.forEach((ex) => idx.push({ tipo: "Exercícios", materia: m.sigla, titulo: ex.label, texto: ex.label.toLowerCase(), url: ex.url }));
    });
    return idx;
  }

  let searchIndex = null;
  function openSearch() {
    if (!searchIndex) searchIndex = buildSearchIndex();
    let overlay = document.getElementById("search-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.className = "modal-overlay";
      overlay.id = "search-overlay";
      overlay.innerHTML = `
        <div class="modal search-modal" role="dialog" aria-modal="true">
          <button class="modal-close" id="search-close" aria-label="Fechar">${svgIcon("x")}</button>
          <h3>Buscar no portal</h3>
          <input type="text" id="search-input" class="search-input" placeholder="Digite um termo: ex. Norman, Kanban, MVC..." autocomplete="off">
          <div class="search-results" id="search-results"></div>
        </div>`;
      document.body.appendChild(overlay);
      hydrateIcons(overlay);
      overlay.addEventListener("click", (e) => { if (e.target === overlay) closeSearch(); });
      document.getElementById("search-close").addEventListener("click", closeSearch);
      document.getElementById("search-input").addEventListener("input", (e) => renderSearchResults(e.target.value));
    }
    overlay.hidden = false;
    document.getElementById("search-input").value = "";
    document.getElementById("search-input").focus();
    renderSearchResults("");
  }
  function closeSearch() {
    const overlay = document.getElementById("search-overlay");
    if (overlay) overlay.hidden = true;
  }
  function renderSearchResults(query) {
    const results = document.getElementById("search-results");
    const q = query.trim().toLowerCase();
    let list = searchIndex;
    if (q) list = searchIndex.filter((i) => i.texto.includes(q) || i.titulo.toLowerCase().includes(q));
    if (!q) {
      results.innerHTML = `<p class="search-hint">Digite para buscar em todas as matérias, provas e atividades.</p>`;
      return;
    }
    if (!list.length) {
      results.innerHTML = `<p class="search-hint">Nenhum resultado para "${escapeHtml(query)}".</p>`;
      return;
    }
    results.innerHTML = list.slice(0, 30).map((i) => `
      <a class="search-result" href="${i.url}">
        <span class="search-result-tag">${i.tipo}${i.materia ? " · " + i.materia : ""}</span>
        <span class="search-result-title">${escapeHtml(i.titulo)}</span>
      </a>`).join("");
  }
  function escapeHtml(s) { return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

  document.addEventListener("keydown", (e) => {
    if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) { e.preventDefault(); openSearch(); }
    if (e.key === "Escape") closeSearch();
  });

  /* ---------------------------------------------------------
     Dashboard
     --------------------------------------------------------- */
  function renderDashboard() {
    const mount = document.getElementById("dashboard-root");
    if (!mount) return;

    const aluna = DATA.aluna;
    const aulas = allAulas().sort((a, b) => toDate(a.data) - toDate(b.data));
    const proximaProva = DATA.provas.slice().sort((a, b) => toDate(a.data) - toDate(b.data))[0];
    const pendentesAtiv = flattenAtividades().filter((a) => getAtivStatus(a) !== "Feito").length;
    const revisar = aulas.filter((a) => LS.get(K.aulaReview(a.id), false));
    const piAulas = aulas.filter((a) => /projeto integrador|\bpi\b/i.test(a.titulo));

    mount.innerHTML = `
      <section class="dash-hero reveal">
        <div class="dash-hero-text">
          <p class="eyebrow">// portal de estudos</p>
          <h1>Olá, ${aluna.nome.split(" ")[0]} <span class="wave">👋</span></h1>
          <p class="dash-hero-sub">${aluna.curso} — ${aluna.instituicao} · <strong>${aluna.semestre}</strong></p>
        </div>
        <div class="dash-hero-progress">
          <div class="ring" style="--pct:${overallProgress()}">
            <span class="ring-value">${overallProgress()}%</span>
          </div>
          <span class="ring-label">progresso geral</span>
        </div>
      </section>

      <div class="dash-subjects reveal">
        ${DATA.materias.map((m) => {
          const pct = courseProgress(m);
          return `
          <a class="dash-subject-card color-${m.cor}" href="materia.html?m=${m.id}">
            <div class="dash-subject-top">
              <span class="dash-subject-icon">${svgIcon(m.icone)}</span>
              <span class="dash-subject-pct">${pct}%</span>
            </div>
            <h3>${m.sigla}</h3>
            <p>${m.resumo}</p>
            <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          </a>`;
        }).join("")}
      </div>

      <div class="dash-cards reveal">
        <div class="dash-card">
          <h4>${svgIcon("alert")} Próxima prova</h4>
          ${proximaProva ? `<p class="dash-card-main">${proximaProva.data}</p><p class="dash-card-sub">${materiaById(proximaProva.materiaId).sigla} — ${proximaProva.conteudo}</p>` : `<p class="dash-card-sub">Nenhuma prova cadastrada.</p>`}
          <a class="dash-card-link" href="provas.html">Ver todas as provas →</a>
        </div>
        <div class="dash-card">
          <h4>${svgIcon("check")} Atividades pendentes</h4>
          <p class="dash-card-main">${pendentesAtiv}</p>
          <p class="dash-card-sub">atividade(s) ainda não marcadas como feitas</p>
          <a class="dash-card-link" href="atividades.html">Ver atividades →</a>
        </div>
        <div class="dash-card">
          <h4>${svgIcon("layers")} Projeto Integrador</h4>
          <p class="dash-card-main">${piAulas.length}</p>
          <p class="dash-card-sub">aula(s) relacionadas ao PI registradas</p>
          <a class="dash-card-link" href="materia.html?m=agil#agil-17082026">Ver Projeto Integrador →</a>
        </div>
        <div class="dash-card">
          <h4>${svgIcon("bookmark")} Para revisar depois</h4>
          <p class="dash-card-main">${revisar.length}</p>
          <p class="dash-card-sub">${revisar.length ? revisar.map((r) => r.titulo).slice(0, 2).join(", ") : "Nenhuma aula marcada."}</p>
        </div>
      </div>

      <div class="dash-calendar reveal">
        <h3>${svgIcon("calendar")} Calendário das aulas</h3>
        <div class="cal-list">
          ${aulas.map((a) => `
            <a class="cal-row" href="materia.html?m=${a.materiaId}#${a.id}">
              <span class="cal-date">${a.data}</span>
              <span class="cal-tag color-${a.materiaCor}">${a.materiaNome}</span>
              <span class="cal-title">${a.titulo}</span>
              <span class="cal-status">${LS.get(K.aulaDone(a.id), false) ? svgIcon("check", "cal-check") : ""}</span>
            </a>`).join("")}
        </div>
      </div>`;

    hydrateIcons(mount);
    observeReveal(mount);
  }

  function toDate(str) {
    const [d, m, y] = str.split("/").map(Number);
    return new Date(y, m - 1, d).getTime();
  }

  function flattenAtividades() {
    const out = [];
    DATA.materias.forEach((m) => {
      m.aulas.forEach((a) => {
        if (a.atividade) out.push({ id: `ativ-${a.id}`, materiaId: m.id, materiaNome: m.sigla, aula: `${a.data} — ${a.titulo}`, label: a.atividade.label, url: a.atividade.url });
        if (a.exercicio) out.push({ id: `exer-${a.id}`, materiaId: m.id, materiaNome: m.sigla, aula: `${a.data} — ${a.titulo}`, label: a.exercicio.label, url: a.exercicio.url });
      });
      m.exercicios.forEach((ex, i) => out.push({ id: `exer-${m.id}-${i}`, materiaId: m.id, materiaNome: m.sigla, aula: "Lista de exercícios", label: ex.label, url: ex.url }));
    });
    LS.get(K.ativCustom, []).forEach((c) => out.push(c));
    return out;
  }
  function getAtivStatus(item) { return LS.get(K.ativStatus(item.id), "Pendente"); }

  /* ---------------------------------------------------------
     Página de matéria
     --------------------------------------------------------- */
  function renderMateria() {
    const mount = document.getElementById("materia-root");
    if (!mount) return;
    const params = new URLSearchParams(location.search);
    const materia = materiaById(params.get("m") || "ihc") || DATA.materias[0];
    document.title = `${materia.sigla} — Portal de Estudos`;

    const pct = courseProgress(materia);

    mount.innerHTML = `
      <section class="subject-hero color-${materia.cor} reveal">
        <span class="subject-hero-icon">${svgIcon(materia.icone)}</span>
        <div>
          <p class="eyebrow">// matéria</p>
          <h1>${materia.nome}</h1>
          <p class="subject-hero-sub">${materia.resumo}</p>
        </div>
        <div class="subject-hero-progress">
          <div class="progress-bar progress-bar-lg"><div class="progress-fill" style="width:${pct}%"></div></div>
          <span>${pct}% concluído</span>
        </div>
      </section>

      ${materia.exercicios.length ? `
      <div class="subject-extra reveal">
        ${materia.exercicios.map((ex) => `<a class="doc-btn" href="${ex.url}" target="_blank" rel="noopener noreferrer">${svgIcon("link")}${ex.label}</a>`).join("")}
      </div>` : ""}

      <div class="accordion reveal" id="accordion">
        ${materia.aulas.map((a) => renderAula(a, materia)).join("")}
      </div>`;

    hydrateIcons(mount);
    mount.querySelectorAll("[data-diagram='mvc-mvp-mvvm']").forEach((el) => { el.innerHTML = layerDiagramSVG(); });
    bindAccordion(mount);
    bindAulaControls(mount);
    observeReveal(mount);

    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.classList.add("open");
        target.querySelector(".accordion-body").style.maxHeight = "none";
        setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 250);
      }
    }
  }

  function renderAula(a, materia) {
    const done = LS.get(K.aulaDone(a.id), false);
    const review = LS.get(K.aulaReview(a.id), false);
    const notes = LS.get(K.aulaNotes(a.id), "");
    return `
      <div class="accordion-item color-${materia.cor}${a.destaque ? " accordion-item-destaque" : ""}" id="${a.id}">
        <button class="accordion-header" type="button">
          <span class="accordion-date">${a.data}</span>
          <span class="accordion-heading">
            <span class="accordion-title">${a.titulo}</span>
            <span class="accordion-tags">${(a.tags || []).map((t) => `<span class="chip chip-sm">${t}</span>`).join("")}</span>
          </span>
          <label class="done-check" title="Marcar aula como concluída" onclick="event.stopPropagation()">
            <input type="checkbox" data-done-id="${a.id}" ${done ? "checked" : ""}>
            <span>Concluída</span>
          </label>
          <span class="accordion-chevron">${svgIcon("chevron")}</span>
        </button>
        <div class="accordion-body">
          <div class="accordion-body-inner">
            ${a.conteudo || ""}
            ${a.atividade ? `<a class="doc-btn" href="${a.atividade.url}" target="_blank" rel="noopener noreferrer">${svgIcon("link")}${a.atividade.label}</a>` : ""}
            ${a.exercicio ? `<a class="doc-btn" href="${a.exercicio.url}" target="_blank" rel="noopener noreferrer">${svgIcon("link")}${a.exercicio.label}</a>` : ""}
            <div class="aula-footer">
              <button class="review-btn${review ? " active" : ""}" data-review-id="${a.id}">${svgIcon("bookmark")} ${review ? "Marcada para revisar" : "Revisar depois"}</button>
            </div>
            <label class="notes-field">
              <span class="notes-label">Minhas anotações</span>
              <textarea data-notes-id="${a.id}" rows="3" placeholder="Adicione suas anotações sobre esta aula...">${escapeHtml(notes)}</textarea>
            </label>
          </div>
        </div>
      </div>`;
  }

  function layerDiagramSVG() {
    return `
      <svg viewBox="0 0 640 220" class="layer-svg" role="img" aria-label="Comunicação entre camadas em MVC, MVP e MVVM">
        <defs>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="var(--accent)"/></marker>
        </defs>
        <g font-family="Inter, sans-serif" font-size="13" fill="var(--text)">
          <rect x="20" y="30" width="150" height="60" rx="12" fill="var(--surface-2)" stroke="var(--border)"/>
          <text x="95" y="65" text-anchor="middle">View</text>
          <rect x="245" y="30" width="150" height="60" rx="12" fill="var(--surface-2)" stroke="var(--border)"/>
          <text x="320" y="65" text-anchor="middle">Controller / Presenter / ViewModel</text>
          <rect x="470" y="30" width="150" height="60" rx="12" fill="var(--surface-2)" stroke="var(--border)"/>
          <text x="545" y="65" text-anchor="middle">Model</text>

          <line x1="170" y1="60" x2="240" y2="60" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrow)"/>
          <line x1="395" y1="60" x2="465" y2="60" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrow)"/>
          <line x1="465" y1="80" x2="400" y2="80" stroke="var(--accent-2)" stroke-width="2" marker-end="url(#arrow)"/>
          <line x1="240" y1="80" x2="175" y2="80" stroke="var(--accent-2)" stroke-width="2" marker-end="url(#arrow)"/>

          <text x="320" y="140" text-anchor="middle" fill="var(--text-muted)" font-size="12">MVC: Controller intermedia • MVP: Presenter intermedia • MVVM: ligação por Data Binding</text>
        </g>
      </svg>`;
  }

  function bindAccordion(root) {
    root.querySelectorAll(".accordion-header").forEach((header) => {
      header.addEventListener("click", () => {
        const item = header.closest(".accordion-item");
        const body = item.querySelector(".accordion-body");
        const isOpen = item.classList.toggle("open");
        body.style.maxHeight = isOpen ? body.scrollHeight + "px" : null;
      });
    });
  }

  function bindAulaControls(root) {
    root.querySelectorAll("[data-done-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        LS.set(K.aulaDone(cb.dataset.doneId), cb.checked);
        const params = new URLSearchParams(location.search);
        const materia = materiaById(params.get("m") || "ihc");
        const pct = courseProgress(materia);
        root.querySelectorAll(".progress-fill").forEach((f) => (f.style.width = pct + "%"));
        root.querySelectorAll(".subject-hero-progress span").forEach((s) => (s.textContent = pct + "% concluído"));
      });
    });
    root.querySelectorAll("[data-review-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.reviewId;
        const current = LS.get(K.aulaReview(id), false);
        LS.set(K.aulaReview(id), !current);
        btn.classList.toggle("active", !current);
        btn.innerHTML = `${svgIcon("bookmark")} ${!current ? "Marcada para revisar" : "Revisar depois"}`;
      });
    });
    root.querySelectorAll("[data-notes-id]").forEach((ta) => {
      let t;
      ta.addEventListener("input", () => {
        clearTimeout(t);
        t = setTimeout(() => LS.set(K.aulaNotes(ta.dataset.notesId), ta.value), 350);
      });
    });
    root.querySelectorAll("[data-check-id]").forEach((cb) => {
      cb.checked = LS.get(K.checkItem(cb.dataset.checkId), false);
      cb.addEventListener("change", () => LS.set(K.checkItem(cb.dataset.checkId), cb.checked));
    });
  }

  /* ---------------------------------------------------------
     Provas
     --------------------------------------------------------- */
  function renderProvas() {
    const mount = document.getElementById("provas-root");
    if (!mount) return;
    const custom = LS.get(K.provasCustom, []);
    const provas = DATA.provas.concat(custom).sort((a, b) => toDate(a.data) - toDate(b.data));

    mount.innerHTML = `
      <section class="page-hero reveal">
        <p class="eyebrow">// planejamento</p>
        <h1>${svgIcon("alert")} Área de Provas</h1>
        <p class="page-hero-sub">Datas, conteúdos e status de cada prova do semestre.</p>
      </section>

      <div class="table-wrap reveal">
        <table class="data-table data-table-interactive" id="provas-table">
          <thead><tr><th>Data</th><th>Matéria</th><th>Conteúdo</th><th>Status</th></tr></thead>
          <tbody>
            ${provas.map((p) => {
              const materia = materiaById(p.materiaId);
              const status = LS.get(K.provaStatus(p.id), p.status || "A revisar");
              return `
              <tr>
                <td>${p.data}</td>
                <td><span class="chip color-${materia ? materia.cor : "blue"}">${materia ? materia.sigla : p.materiaNome || "—"}</span></td>
                <td>${p.conteudo}</td>
                <td>
                  <select class="status-select" data-prova-id="${p.id}">
                    ${["A revisar", "Estudando", "Pronta"].map((s) => `<option value="${s}" ${status === s ? "selected" : ""}>${s}</option>`).join("")}
                  </select>
                </td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>

      <button class="add-btn reveal" id="add-prova-btn">+ Adicionar prova</button>
      <form class="quick-form reveal" id="add-prova-form" hidden>
        <input type="text" id="prova-data" placeholder="Data (ex: 10/09/2026)" required>
        <select id="prova-materia">${DATA.materias.map((m) => `<option value="${m.id}">${m.sigla}</option>`).join("")}</select>
        <input type="text" id="prova-conteudo" placeholder="Conteúdo da prova" required>
        <button type="submit" class="btn btn-primary btn-sm">Salvar</button>
      </form>`;

    hydrateIcons(mount);
    observeReveal(mount);

    mount.querySelectorAll(".status-select").forEach((sel) => {
      sel.addEventListener("change", () => LS.set(K.provaStatus(sel.dataset.provaId), sel.value));
    });
    const addBtn = document.getElementById("add-prova-btn");
    const form = document.getElementById("add-prova-form");
    addBtn.addEventListener("click", () => { form.hidden = !form.hidden; });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const materiaId = document.getElementById("prova-materia").value;
      const novo = {
        id: "prova-custom-" + Date.now(),
        data: document.getElementById("prova-data").value,
        materiaId,
        conteudo: document.getElementById("prova-conteudo").value,
        status: "A revisar"
      };
      const list = LS.get(K.provasCustom, []);
      list.push(novo);
      LS.set(K.provasCustom, list);
      renderProvas();
    });
  }

  /* ---------------------------------------------------------
     Atividades
     --------------------------------------------------------- */
  function renderAtividades() {
    const mount = document.getElementById("atividades-root");
    if (!mount) return;
    const itens = flattenAtividades();

    mount.innerHTML = `
      <section class="page-hero reveal">
        <p class="eyebrow">// planejamento</p>
        <h1>${svgIcon("check")} Área de Atividades</h1>
        <p class="page-hero-sub">Todas as atividades e listas de exercícios em um só lugar.</p>
      </section>

      <div class="table-wrap reveal">
        <table class="data-table data-table-interactive">
          <thead><tr><th>Matéria</th><th>Aula</th><th>Link</th><th>Status</th></tr></thead>
          <tbody>
            ${itens.map((it) => {
              const materia = materiaById(it.materiaId);
              const status = getAtivStatus(it);
              return `
              <tr>
                <td><span class="chip color-${materia ? materia.cor : "blue"}">${it.materiaNome}</span></td>
                <td>${it.aula}</td>
                <td><a class="table-link" href="${it.url}" target="_blank" rel="noopener noreferrer">${svgIcon("link")} ${it.label}</a></td>
                <td>
                  <select class="status-select" data-ativ-id="${it.id}">
                    <option value="Pendente" ${status === "Pendente" ? "selected" : ""}>Pendente</option>
                    <option value="Feito" ${status === "Feito" ? "selected" : ""}>Feito</option>
                  </select>
                </td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>`;

    hydrateIcons(mount);
    observeReveal(mount);
    mount.querySelectorAll(".status-select").forEach((sel) => {
      sel.addEventListener("change", () => LS.set(K.ativStatus(sel.dataset.ativId), sel.value));
    });
  }

  /* ---------------------------------------------------------
     Links úteis
     --------------------------------------------------------- */
  function renderLinks() {
    const mount = document.getElementById("links-root");
    if (!mount) return;

    mount.innerHTML = `
      <section class="page-hero reveal">
        <p class="eyebrow">// referência rápida</p>
        <h1>${svgIcon("link")} Links Úteis</h1>
        <p class="page-hero-sub">Todos os links do Google Docs, organizados por matéria.</p>
      </section>

      <div class="links-grid reveal">
        ${DATA.materias.map((m) => {
          const items = [];
          m.aulas.forEach((a) => {
            if (a.atividade) items.push({ label: `${a.data} — ${a.atividade.label}`, url: a.atividade.url });
            if (a.exercicio) items.push({ label: `${a.data} — ${a.exercicio.label}`, url: a.exercicio.url });
          });
          m.exercicios.forEach((ex) => items.push({ label: ex.label, url: ex.url }));
          return `
          <div class="links-card color-${m.cor}">
            <h3>${svgIcon(m.icone)} ${m.sigla}</h3>
            <ul class="links-list">
              ${items.length ? items.map((it) => `<li><a href="${it.url}" target="_blank" rel="noopener noreferrer">${svgIcon("link")} ${it.label}</a></li>`).join("") : `<li class="links-empty">Nenhum link cadastrado ainda.</li>`}
            </ul>
          </div>`;
        }).join("")}
      </div>`;

    hydrateIcons(mount);
    observeReveal(mount);
  }

  /* ---------------------------------------------------------
     Scroll reveal (mesma técnica do site principal)
     --------------------------------------------------------- */
  function observeReveal(root) {
    const revealEls = root.querySelectorAll(".reveal");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("in-view"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach((el) => io.observe(el));
  }

  /* ---------------------------------------------------------
     Boot
     --------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.dataset.page;
    renderNav(page);
    if (page === "dashboard") renderDashboard();
    if (page === "materia") renderMateria();
    if (page === "provas") renderProvas();
    if (page === "atividades") renderAtividades();
    if (page === "links") renderLinks();

    const backToTop = document.getElementById("back-to-top");
    if (backToTop) {
      const onScroll = () => { if (window.scrollY > 480) backToTop.classList.add("visible"); else backToTop.classList.remove("visible"); };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }
  });
})();
