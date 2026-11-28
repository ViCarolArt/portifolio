(function () {
  "use strict";

  /* =========================================================
     CONFIG
     ========================================================= */
  const ADMIN_PASSWORD = "[SENHA REMOVIDA]";
  const DRAFT_KEY = "portfolio_draft_v1";
  const ENGAGEMENT_KEY = "portfolio_engagement_v1";
  const ADMIN_SESSION_KEY = "portfolio_admin_session";
  const MAX_DOC_BYTES = 2 * 1024 * 1024; // 2MB
  const MAX_IMAGE_WIDTH = 1000;

  // Fallback data used if data.json can't be fetched (e.g. opening the file
  // directly from disk, where browsers block local fetch requests).
  const DEFAULT_DATA = {
    projetos: [],
    reflexoes: [
      {
        id: "r-03082026",
        titulo: "Apresentação",
        data: "03/08/2026",
        resumo: "No primeiro dia de aula, tivemos uma apresentação, conhecemos a escola e começamos uma nova etapa de aprendizado.",
        avaliacao: "",
        link: "",
        imagem: "",
        documento: "",
        documentoNome: ""
      }
    ],
    eventos: [
      {
        id: "e-portas-abertas",
        titulo: "FATEC Portas Abertas",
        data: "",
        resumo: "No FATEC Portas Abertas, apresentamos a faculdade e o nosso curso de DSM (Desenvolvimento de Software Multiplataforma), compartilhando um pouco sobre o curso e nossa experiência.",
        avaliacao: "",
        link: "",
        imagem: "",
        documento: "",
        documentoNome: ""
      }
    ]
  };

  const TYPE_CONFIG = {
    projetos: { container: "projetos-list", icon: "🧩", empty: "Nenhum projeto publicado ainda.", singular: "projeto" },
    reflexoes: { container: "reflexoes-list", icon: "📝", empty: "Nenhuma reflexão publicada ainda.", singular: "reflexão" },
    eventos: { container: "eventos-list", icon: "📅", empty: "Nenhum evento publicado ainda.", singular: "evento" }
  };

  const state = {
    data: { projetos: [], reflexoes: [], eventos: [] },
    engagement: {}, // { [itemId]: { liked, likes, comments: [{id, nome, texto, data}] } }
    isAdmin: false,
    openComments: new Set()
  };

  /* =========================================================
     HELPERS
     ========================================================= */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

  function escapeHtml(str) {
    return String(str || "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  function getEngagement(id) {
    if (!state.engagement[id]) {
      state.engagement[id] = { liked: false, likes: 0, comments: [] };
    }
    return state.engagement[id];
  }

  function saveDraft() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(state.data));
    } catch (e) {
      alert("Não foi possível salvar: o armazenamento local do navegador está cheio. Tente usar imagens menores ou links em vez de anexar arquivos.");
    }
  }

  function saveEngagement() {
    try {
      localStorage.setItem(ENGAGEMENT_KEY, JSON.stringify(state.engagement));
    } catch (e) { /* engagement data is non-critical, fail silently */ }
  }

  /* =========================================================
     LOAD
     ========================================================= */
  async function loadInitialData() {
    const draftRaw = localStorage.getItem(DRAFT_KEY);
    if (draftRaw) {
      try {
        state.data = JSON.parse(draftRaw);
        return;
      } catch (e) { /* fall through to fetch */ }
    }
    try {
      const res = await fetch("data.json", { cache: "no-store" });
      if (!res.ok) throw new Error("bad response");
      state.data = await res.json();
    } catch (e) {
      state.data = JSON.parse(JSON.stringify(DEFAULT_DATA));
    }
  }

  function loadEngagement() {
    const raw = localStorage.getItem(ENGAGEMENT_KEY);
    if (raw) {
      try { state.engagement = JSON.parse(raw); } catch (e) { state.engagement = {}; }
    }
  }

  /* =========================================================
     RENDER
     ========================================================= */
  function renderAll() {
    Object.keys(TYPE_CONFIG).forEach(renderSection);
  }

  function renderSection(type) {
    const cfg = TYPE_CONFIG[type];
    const container = document.getElementById(cfg.container);
    if (!container) return;
    const items = state.data[type] || [];

    if (items.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <span class="empty-state-icon">${cfg.icon}</span>
          <p>${cfg.empty}</p>
          ${state.isAdmin ? `<p class="empty-state-hint">Clique em “+” acima para adicionar.</p>` : `<p class="empty-state-hint soon">Em breve.</p>`}
        </div>`;
      return;
    }

    container.innerHTML = items.map((item) => renderCard(item, type)).join("");
  }

  function renderCard(item, type) {
    const eng = getEngagement(item.id);
    const commentsOpen = state.openComments.has(item.id);

    const cover = item.imagem
      ? `<div class="content-cover"><img src="${item.imagem}" alt="${escapeHtml(item.titulo)}"></div>`
      : `<div class="content-cover content-cover-empty"><span>${TYPE_CONFIG[type].icon}</span></div>`;

    const links = `
      ${item.link ? `<a class="link-btn" href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer">Abrir link <span aria-hidden="true">→</span></a>` : ""}
      ${item.documento ? `<a class="link-btn" href="${item.documento}" download="${escapeHtml(item.documentoNome || "documento")}">📄 ${escapeHtml(item.documentoNome || "Documento")}</a>` : ""}
    `;

    const commentsHtml = eng.comments.map((c) => `
      <li class="comment-item">
        <div>
          <span class="comment-author">${escapeHtml(c.nome || "Visitante")}</span>
          <span class="comment-date">${escapeHtml(c.data || "")}</span>
          <p>${escapeHtml(c.texto)}</p>
        </div>
        <button class="icon-btn admin-only" data-action="delete-comment" data-comment-id="${c.id}" title="Excluir comentário">✕</button>
      </li>
    `).join("");

    return `
      <article class="content-card" data-id="${item.id}" data-type="${type}">
        ${cover}
        <div class="content-body">
          <div class="content-meta">
            ${item.data ? `<span class="content-date">${escapeHtml(item.data)}</span>` : "<span></span>"}
            <div class="content-admin-actions admin-only">
              <button class="icon-btn" data-action="edit" title="Editar">✏️</button>
              <button class="icon-btn" data-action="delete" title="Excluir">🗑️</button>
            </div>
          </div>
          <h3>${escapeHtml(item.titulo)}</h3>
          ${item.resumo ? `<p class="content-text">${escapeHtml(item.resumo)}</p>` : ""}
          ${item.avaliacao ? `<div class="content-eval"><span class="content-eval-label">Avaliação pessoal</span><p>${escapeHtml(item.avaliacao)}</p></div>` : ""}
          ${(item.link || item.documento) ? `<div class="content-links">${links}</div>` : ""}

          <div class="content-engage">
            <button class="like-btn ${eng.liked ? "liked" : ""}" data-action="like">
              <span class="like-icon">${eng.liked ? "♥" : "♡"}</span><span class="like-count">${eng.likes}</span>
            </button>
            <button class="comment-toggle" data-action="toggle-comments">💬 ${eng.comments.length} coment${eng.comments.length === 1 ? "ário" : "ários"}</button>
          </div>

          <div class="comments" ${commentsOpen ? "" : "hidden"}>
            ${eng.comments.length ? `<ul class="comment-list">${commentsHtml}</ul>` : `<p class="comment-empty">Seja a primeira pessoa a comentar.</p>`}
            <form class="comment-form" data-action="add-comment">
              <input type="text" class="comment-name" placeholder="Seu nome (opcional)" maxlength="60">
              <textarea class="comment-text" placeholder="Escreva um comentário..." rows="2" required maxlength="500"></textarea>
              <button type="submit" class="btn btn-primary btn-sm">Comentar</button>
            </form>
          </div>
        </div>
      </article>
    `;
  }

  /* =========================================================
     ADMIN MODE
     ========================================================= */
  function setAdminMode(isAdmin) {
    state.isAdmin = isAdmin;
    document.body.classList.toggle("is-admin", isAdmin);
    $("#admin-bar").hidden = !isAdmin;
    $("#admin-toggle").hidden = isAdmin;
    renderAll();
  }

  /* =========================================================
     MODALS
     ========================================================= */
  function openModal(id) {
    const modal = document.getElementById(id);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const firstField = modal.querySelector("input, textarea");
    if (firstField) setTimeout(() => firstField.focus(), 50);
  }
  function closeModal(id) {
    document.getElementById(id).hidden = true;
    document.body.style.overflow = "";
  }

  $$("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });
  $$(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModal(overlay.id);
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      $$(".modal-overlay").forEach((overlay) => {
        if (!overlay.hidden) closeModal(overlay.id);
      });
    }
  });

  /* ---------- Password modal ---------- */
  $("#admin-toggle").addEventListener("click", () => {
    $("#password-input").value = "";
    $("#password-error").hidden = true;
    openModal("password-modal");
  });

  $("#password-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const value = $("#password-input").value;
    if (value === ADMIN_PASSWORD) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
      closeModal("password-modal");
      setAdminMode(true);
    } else {
      $("#password-error").hidden = false;
    }
  });

  $("#admin-logout").addEventListener("click", () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setAdminMode(false);
  });

  /* ---------- Export / Import / Discard ---------- */
  $("#admin-export").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state.data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  $("#admin-import").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state.data = {
          projetos: Array.isArray(parsed.projetos) ? parsed.projetos : [],
          reflexoes: Array.isArray(parsed.reflexoes) ? parsed.reflexoes : [],
          eventos: Array.isArray(parsed.eventos) ? parsed.eventos : []
        };
        saveDraft();
        renderAll();
        alert("Dados importados com sucesso.");
      } catch (err) {
        alert("Não foi possível ler esse arquivo. Verifique se é um data.json válido.");
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  });

  $("#admin-discard").addEventListener("click", () => {
    if (confirm("Descartar todas as alterações salvas neste navegador e recarregar o conteúdo original do site?")) {
      localStorage.removeItem(DRAFT_KEY);
      location.reload();
    }
  });

  /* ---------- Add buttons ---------- */
  $$(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => openItemModal(btn.dataset.type));
  });

  /* ---------- Item form (create/edit) ---------- */
  const itemForm = $("#item-form");

  function openItemModal(type, item) {
    itemForm.reset();
    $("#item-modal-title").textContent = item
      ? `Editar ${TYPE_CONFIG[type].singular}`
      : `Adicionar ${TYPE_CONFIG[type].singular}`;
    $("#item-type").value = type;
    $("#item-id").value = item ? item.id : "";
    $("#item-titulo").value = item ? item.titulo : "";
    $("#item-data").value = item ? item.data : "";
    $("#item-resumo").value = item ? item.resumo : "";
    $("#item-avaliacao").value = item ? item.avaliacao : "";
    $("#item-link").value = item ? item.link : "";

    itemForm.dataset.imagem = (item && item.imagem) || "";
    itemForm.dataset.documento = (item && item.documento) || "";
    itemForm.dataset.documentoNome = (item && item.documentoNome) || "";

    $("#item-imagem-note").textContent = item && item.imagem ? "Imagem atual será mantida se nada for escolhido." : "";
    $("#item-documento-note").textContent = item && item.documento ? `Arquivo atual: ${item.documentoNome || "documento"} (mantido se nada for escolhido).` : "";

    openModal("item-modal");
  }

  function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const reader = new FileReader();
      reader.onload = () => {
        img.onload = () => {
          const scale = Math.min(1, MAX_IMAGE_WIDTH / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  itemForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const type = $("#item-type").value;
    const id = $("#item-id").value || uid();

    let imagem = itemForm.dataset.imagem || "";
    let documento = itemForm.dataset.documento || "";
    let documentoNome = itemForm.dataset.documentoNome || "";

    const imageFile = $("#item-imagem").files[0];
    if (imageFile) {
      try {
        imagem = await compressImage(imageFile);
      } catch (err) {
        alert("Não foi possível processar essa imagem.");
        return;
      }
    }

    const docFile = $("#item-documento").files[0];
    if (docFile) {
      if (docFile.size > MAX_DOC_BYTES) {
        alert("Esse arquivo passa de 2 MB. Use um arquivo menor ou cole um link (ex: Google Drive) no campo Link.");
        return;
      }
      try {
        documento = await readFileAsDataURL(docFile);
        documentoNome = docFile.name;
      } catch (err) {
        alert("Não foi possível processar esse arquivo.");
        return;
      }
    }

    const item = {
      id,
      titulo: $("#item-titulo").value.trim(),
      data: $("#item-data").value.trim(),
      resumo: $("#item-resumo").value.trim(),
      avaliacao: $("#item-avaliacao").value.trim(),
      link: $("#item-link").value.trim(),
      imagem,
      documento,
      documentoNome
    };

    const list = state.data[type];
    const existingIndex = list.findIndex((i) => i.id === id);
    if (existingIndex >= 0) list[existingIndex] = item;
    else list.unshift(item);

    saveDraft();
    closeModal("item-modal");
    renderSection(type);
  });

  /* =========================================================
     CARD ACTIONS (event delegation)
     ========================================================= */
  document.addEventListener("click", (e) => {
    const actionBtn = e.target.closest("[data-action]");
    if (!actionBtn) return;
    const card = actionBtn.closest(".content-card");
    if (!card) return;
    const { id, type } = card.dataset;
    const action = actionBtn.dataset.action;

    if (action === "edit") {
      const item = state.data[type].find((i) => i.id === id);
      if (item) openItemModal(type, item);
    }

    if (action === "delete") {
      if (confirm("Excluir este item? Essa ação não pode ser desfeita.")) {
        state.data[type] = state.data[type].filter((i) => i.id !== id);
        delete state.engagement[id];
        saveDraft();
        saveEngagement();
        renderSection(type);
      }
    }

    if (action === "like") {
      const eng = getEngagement(id);
      eng.liked = !eng.liked;
      eng.likes = Math.max(0, eng.likes + (eng.liked ? 1 : -1));
      saveEngagement();
      renderSection(type);
    }

    if (action === "toggle-comments") {
      if (state.openComments.has(id)) state.openComments.delete(id);
      else state.openComments.add(id);
      renderSection(type);
    }

    if (action === "delete-comment") {
      const eng = getEngagement(id);
      eng.comments = eng.comments.filter((c) => c.id !== actionBtn.dataset.commentId);
      saveEngagement();
      state.openComments.add(id);
      renderSection(type);
    }
  });

  document.addEventListener("submit", (e) => {
    const form = e.target;
    if (form.dataset.action !== "add-comment") return;
    e.preventDefault();
    const card = form.closest(".content-card");
    const { id, type } = card.dataset;
    const nome = form.querySelector(".comment-name").value.trim();
    const texto = form.querySelector(".comment-text").value.trim();
    if (!texto) return;

    const eng = getEngagement(id);
    eng.comments.push({
      id: uid(),
      nome: nome || "Visitante",
      texto,
      data: new Date().toLocaleDateString("pt-BR")
    });
    saveEngagement();
    state.openComments.add(id);
    renderSection(type);
  });

  /* =========================================================
     INIT
     ========================================================= */
  (async function init() {
    await loadInitialData();
    loadEngagement();
    renderAll();
    if (sessionStorage.getItem(ADMIN_SESSION_KEY) === "1") {
      setAdminMode(true);
    }
  })();
})();
