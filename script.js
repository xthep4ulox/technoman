// ==============================================================
// 1. SEUS DADOS (Edite aqui uma única vez para todas as páginas)
// ==============================================================
const CONFIG = {
  brandName: "Technoman",
  brandInitials: "TM",
  role: "Sites & Desenvolvimento Web",
  whatsappNumber: "5511940476600", // DDI + DDD + número (apenas números)
  email: "technoman995@gmail.com",
  instagram: "https://www.instagram.com/technoman._/",
  linkedin: "",
  github: ""
};

// ==============================================================
// 2. SEUS PROJETOS REALIZADOS (Reais — adicione `liveUrl` ou `image` se quiser)
// ==============================================================
const PROJECTS = [
  {
    id: "simulados-ung",
    title: "Simulados UNG",
    category: "Sistema Web",
    contactType: "Sistema ou Projeto Sob Medida",
    result: "Plataforma Web",
    domain: "simulados-ung.vercel.app",
    liveUrl: "https://simulados-ung.vercel.app",
    image: "",
    bg: "linear-gradient(135deg, #162235 0%, #0B111C 100%)",
    headline: "Plataforma prática para treinar questões e provas",
    summary: "Aplicação web focada em usabilidade para estudantes realizarem simulados de forma rápida, intuitiva e responsiva.",
    challenge: "Entregar uma interface limpa e sem distrações que funcionasse perfeitamente tanto no computador quanto no celular dos alunos.",
    solution: "Desenvolvimento de fluxo interativo de simulados com navegação fluida, feedback imediato e performance otimizada.",
    tags: ["Sistema Web", "Interface Interativa", "Responsivo"],
    featured: true
  },
  {
    id: "studio-navarro",
    title: "Studio Navarro",
    category: "Landing Page",
    contactType: "Landing Page de Vendas",
    result: "Foco em Conversão",
    domain: "studionavarro.vercel.app",
    liveUrl: "https://studionavarro.vercel.app",
    image: "",
    bg: "linear-gradient(135deg, #23201E 0%, #11100F 100%)",
    headline: "Posicionamento sofisticado e captação de clientes",
    summary: "Página comercial sob medida para apresentar serviços, transmitir alto valor percebido e converter visitantes em agendamentos.",
    challenge: "Traduzir a sofisticação do estúdio para o digital e conduzir o visitante sem fricção até o contato comercial.",
    solution: "Design exclusivo de alto contraste, leitura rápida no celular e chamadas estratégicas conectadas ao WhatsApp.",
    tags: ["Landing Page", "Posicionamento", "WhatsApp Direto"],
    featured: true
  }
];

// ==============================================================
// 3. INICIALIZAÇÃO GLOBAL (Todas as páginas)
// ==============================================================
document.querySelectorAll('[data-config="brandName"]').forEach((el) => {
  el.textContent = CONFIG.brandName;
});
document.querySelectorAll('[data-config="brandInitials"]').forEach((el) => {
  el.textContent = CONFIG.brandInitials;
});
document.querySelectorAll('[data-config="role"]').forEach((el) => {
  el.textContent = CONFIG.role;
});

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const quickWaUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(
  `Olá ${CONFIG.brandName}! Vi seu portfólio e gostaria de conversar sobre um site.`
)}`;

document.querySelectorAll('[data-link="whatsapp"]').forEach((el) => {
  el.href = quickWaUrl;
});
document.querySelectorAll('[data-link="email"]').forEach((el) => {
  el.href = `mailto:${CONFIG.email}`;
});
document.querySelectorAll('[data-link="instagram"]').forEach((el) => {
  if (CONFIG.instagram) el.href = CONFIG.instagram;
  else el.hidden = true;
});
document.querySelectorAll('[data-link="linkedin"]').forEach((el) => {
  if (CONFIG.linkedin) el.href = CONFIG.linkedin;
  else el.hidden = true;
});
document.querySelectorAll('[data-link="github"]').forEach((el) => {
  if (CONFIG.github) el.href = CONFIG.github;
  else el.hidden = true;
});

// ==============================================================
// 4. SCROLL PROGRESS, NAVBAR GLASS, BACK-TO-TOP E MENU MOBILE
// ==============================================================
const scrollProgressEl = document.getElementById("scroll-progress");
const navbarEl = document.getElementById("navbar");
const backToTopBtn = document.getElementById("back-to-top");

function updateScrollUI() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

  if (scrollProgressEl) {
    scrollProgressEl.style.width = `${pct}%`;
  }
  if (navbarEl) {
    navbarEl.classList.toggle("is-scrolled", scrollTop > 24);
  }
  if (backToTopBtn) {
    backToTopBtn.classList.toggle("is-visible", scrollTop > 320);
  }
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

if (backToTopBtn) {
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Menu mobile
const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");

if (menuToggle && mobileDrawer) {
  function setDrawerOpen(open) {
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  menuToggle.addEventListener("click", () => {
    setDrawerOpen(!mobileDrawer.classList.contains("is-open"));
  });

  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
      setDrawerOpen(false);
    }
  });
}

// Botão de compartilhar / copiar link no rodapé
const shareBtn = document.getElementById("share-site-btn");
const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2400);
}

if (shareBtn) {
  shareBtn.addEventListener("click", async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        showToast("Link copiado para a área de transferência!");
      }
    } catch {
      try {
        await navigator.clipboard.writeText(url);
        showToast("Link copiado!");
      } catch {
        showToast("Copie o endereço na barra do navegador.");
      }
    }
  });
}

// ==============================================================
// 4B. JANELA INTERATIVA DE FORMATOS NO HERO (index.html)
// ==============================================================
const STUDIO_TABS_DATA = {
  landing: {
    url: "technoman.com.br/landing-page",
    badge: "FOCO EM TRÁFEGO PAGO",
    title: "Página feita para converter anúncios em leads",
    desc: "Ideal para Google Ads e Instagram. Estrutura direta ao ponto, leitura escaneável no celular e botões estratégicos para o WhatsApp.",
    items: [
      "Carregamento instantâneo",
      "Copy comercial objetiva",
      "Pixel & Google prontos",
      "WhatsApp pré-preenchido"
    ],
    ctaLabel: "Quer uma Landing Page sob medida?",
    ctaHref: "contato.html?tipo=Landing%20Page%20de%20Vendas"
  },
  site: {
    url: "technoman.com.br/site-empresarial",
    badge: "AUTORIDADE & GOOGLE",
    title: "Site completo para posicionar sua marca",
    desc: "Ideal para empresas e profissionais liberais que querem transmitir credibilidade imediata e ser encontrados nas buscas do Google.",
    items: [
      "Visual 100% exclusivo",
      "Múltiplas páginas organizadas",
      "SEO local estruturado",
      "Domínio .com.br + HTTPS"
    ],
    ctaLabel: "Quer um Site Empresarial autoral?",
    ctaHref: "contato.html?tipo=Site%20Institucional"
  },
  webapp: {
    url: "technoman.com.br/sistema-web",
    badge: "FERRAMENTA SOB MEDIDA",
    title: "Aplicações web rápidas para sua operação",
    desc: "Plataformas interativas, simulados, calculadoras ou painéis feitos sob medida para economizar tempo e encantar seus clientes.",
    items: [
      "Fluxo 100% personalizado",
      "Funciona no PC e celular",
      "Interface limpa e intuitiva",
      "Código 100% seu"
    ],
    ctaLabel: "Tem um sistema ou ideia sob medida?",
    ctaHref: "contato.html?tipo=Sistema%20ou%20Projeto%20Sob%20Medida"
  }
};

const studioTabButtons = document.querySelectorAll("[data-studio-tab]");
if (studioTabButtons.length > 0) {
  const sUrl = document.getElementById("studio-url");
  const sBadge = document.getElementById("studio-badge");
  const sTitle = document.getElementById("studio-title");
  const sDesc = document.getElementById("studio-desc");
  const sList = document.getElementById("studio-list");
  const sCtaLabel = document.getElementById("studio-cta-label");
  const sCtaLink = document.getElementById("studio-cta-link");

  studioTabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.studioTab;
      const data = STUDIO_TABS_DATA[key];
      if (!data) return;

      studioTabButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      if (sUrl) sUrl.textContent = data.url;
      if (sBadge) sBadge.textContent = data.badge;
      if (sTitle) sTitle.textContent = data.title;
      if (sDesc) sDesc.textContent = data.desc;
      if (sList) sList.innerHTML = data.items.map((item) => `<li>${item}</li>`).join("");
      if (sCtaLabel) sCtaLabel.textContent = data.ctaLabel;
      if (sCtaLink) sCtaLink.href = data.ctaHref;
    });
  });
}

// ==============================================================
// 5. ACCORDION DE FAQ NUMERADO (Home e Sobre)
// ==============================================================
document.querySelectorAll(".faq-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const row = trigger.closest(".faq-row");
    if (!row) return;
    const isOpen = row.classList.contains("is-open");

    // Fecha os demais itens no mesmo grupo para manter visual limpo
    const parentGroup = row.closest(".faq-stack, .faq-card");
    if (parentGroup) {
      parentGroup.querySelectorAll(".faq-row.is-open").forEach((openRow) => {
        if (openRow !== row) {
          openRow.classList.remove("is-open");
          const btn = openRow.querySelector(".faq-trigger");
          if (btn) btn.setAttribute("aria-expanded", "false");
        }
      });
    }

    row.classList.toggle("is-open", !isOpen);
    trigger.setAttribute("aria-expanded", String(!isOpen));
  });
});

// ==============================================================
// 6. RENDERIZAÇÃO DE PROJETOS (projetos.html) + MODAL (Home & Projetos)
// ==============================================================
function buildProjectCard(p) {
  const thumbContent = p.image
    ? `<img src="${p.image}" alt="Preview do projeto ${p.title}" style="width:100%;height:100%;object-fit:cover;border-radius:8px;margin-top:8px;" />`
    : `<div class="thumb-preview-body">
          <strong>${p.headline}</strong>
          <span>${p.category} · Projeto entregue</span>
        </div>`;

  const liveLink = p.liveUrl
    ? `<div style="display:flex;align-items:center;gap:14px;">
        <a class="project-action-btn" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer">Visitar site ↗</a>
        <button type="button" class="project-action-btn" style="opacity:0.75;" data-open-modal="${p.id}">Detalhes +</button>
      </div>`
    : `<button type="button" class="project-action-btn" data-open-modal="${p.id}">Ver detalhes +</button>`;

  return `
    <article class="project-card">
      <div class="project-thumb" style="background: ${p.bg};">
        <div class="thumb-browser-bar">
          <div class="thumb-dots"><span></span><span></span><span></span></div>
          <span>${p.domain}</span>
        </div>
        ${thumbContent}
      </div>
      <div class="project-body">
        <div class="project-meta">
          <span class="project-cat">${p.category}</span>
          <span class="project-result">${p.result}</span>
        </div>
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        <div class="project-tags">
          ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
        <div class="project-actions">
          ${liveLink}
          <a class="project-action-link" href="contato.html?tipo=${encodeURIComponent(p.contactType)}&ref=${encodeURIComponent(p.title)}">Quero parecido →</a>
        </div>
      </div>
    </article>
  `;
}

// Lista completa na página projetos.html com filtros
const allProjectsContainer = document.getElementById("all-projects");
if (allProjectsContainer) {
  let currentFilter = "Todos";

  function renderAllProjects() {
    const list =
      currentFilter === "Todos"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === currentFilter);
    allProjectsContainer.innerHTML = list.map(buildProjectCard).join("");
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderAllProjects();
    });
  });

  renderAllProjects();
}

// Modal de detalhes (Home bento cards e Projetos cards)
const modalBackdrop = document.getElementById("project-modal");
if (modalBackdrop) {
  const mCat = document.getElementById("modal-cat");
  const mTitle = document.getElementById("modal-title");
  const mChallenge = document.getElementById("modal-challenge");
  const mSolution = document.getElementById("modal-solution");
  const mResult = document.getElementById("modal-result");
  const mCta = document.getElementById("modal-cta");

  function openProjectModal(projectId) {
    const p = PROJECTS.find((item) => item.id === projectId);
    if (!p) return;

    mCat.textContent = `${p.category} · ${p.domain}`;
    mTitle.textContent = p.title;
    mChallenge.textContent = p.challenge;
    mSolution.textContent = p.solution;
    mResult.textContent = p.result;
    mCta.href = `contato.html?tipo=${encodeURIComponent(p.contactType)}&ref=${encodeURIComponent(p.title)}`;
    modalBackdrop.hidden = false;
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    const btn = e.target.closest("[data-open-modal]");
    if (!btn) return;
    openProjectModal(btn.dataset.openModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalBackdrop.hidden) {
      modalBackdrop.hidden = true;
    }
    if (e.key === "Enter" || e.key === " ") {
      const target = document.activeElement?.closest("[data-open-modal]");
      if (target && target.tagName !== "BUTTON" && target.tagName !== "A") {
        e.preventDefault();
        openProjectModal(target.dataset.openModal);
      }
    }
  });

  document.getElementById("modal-close-btn").addEventListener("click", () => {
    modalBackdrop.hidden = true;
  });

  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) modalBackdrop.hidden = true;
  });
}

// ==============================================================
// 7. LÓGICA DA PÁGINA DE CONTATO (contato.html)
// ==============================================================
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  let selectedType = "Landing Page de Vendas";
  const chips = document.querySelectorAll(".choice-chip");
  const whatsInput = document.getElementById("whatsapp");
  const msgInput = document.getElementById("mensagem");

  function setProjectType(type) {
    selectedType = type;
    chips.forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.type === type);
    });
  }

  // Lê parâmetros vindos dos projetos (?tipo=...&ref=...)
  const params = new URLSearchParams(window.location.search);
  const urlTipo = params.get("tipo");
  const urlRef = params.get("ref");
  if (urlTipo) setProjectType(urlTipo);
  if (urlRef && msgInput) {
    msgInput.value = `Gostei do projeto "${urlRef}" e quero algo nessa linha para o meu negócio.`;
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => setProjectType(chip.dataset.type));
  });

  document.querySelectorAll(".spec-card").forEach((card) => {
    card.addEventListener("click", () => {
      setProjectType(card.dataset.selectType);
      const nomeInput = document.getElementById("nome");
      nomeInput.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => nomeInput.focus(), 200);
    });
  });

  whatsInput.addEventListener("input", (e) => {
    let digits = e.target.value.replace(/\D/g, "").slice(0, 11);
    if (digits.length > 6) {
      e.target.value = `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
    } else if (digits.length > 2) {
      e.target.value = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    } else if (digits.length > 0) {
      e.target.value = `(${digits}`;
    }
  });

  const errorBox = document.getElementById("form-error");
  const successPanel = document.getElementById("form-success");
  const previewEl = document.getElementById("message-preview");
  const retryBtn = document.getElementById("retry-wa");
  const copyBtn = document.getElementById("copy-btn");
  const resetBtn = document.getElementById("reset-btn");
  let generatedMsg = "";

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    errorBox.hidden = true;

    const nome = document.getElementById("nome").value.trim();
    const whatsapp = whatsInput.value.trim();
    const negocio = document.getElementById("negocio").value.trim();
    const prazo = document.getElementById("prazo").value;
    const mensagem = msgInput.value.trim();

    if (!nome || whatsapp.replace(/\D/g, "").length < 10) {
      errorBox.textContent = "Informe seu nome e um número de WhatsApp válido com DDD.";
      errorBox.hidden = false;
      return;
    }

    const lines = [
      `Olá ${CONFIG.brandName}! Quero conversar sobre um projeto:`,
      `• Nome: ${nome}`,
      `• WhatsApp: ${whatsapp}`,
      negocio ? `• Negócio: ${negocio}` : null,
      `• Projeto: ${selectedType}`,
      `• Prazo ideal: ${prazo}`,
      mensagem ? `• Detalhes: ${mensagem}` : null
    ].filter(Boolean);

    generatedMsg = lines.join("\n");
    const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(generatedMsg)}`;

    previewEl.textContent = generatedMsg;
    retryBtn.href = waUrl;
    contactForm.hidden = true;
    successPanel.hidden = false;

    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(generatedMsg);
      copyBtn.textContent = "✓ Copiado!";
      setTimeout(() => (copyBtn.textContent = "Copiar texto"), 2000);
    } catch {
      copyBtn.textContent = "Erro ao copiar";
    }
  });

  resetBtn.addEventListener("click", () => {
    successPanel.hidden = true;
    contactForm.hidden = false;
  });
}
