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
    id: "brassaria-internacional",
    title: "Brassaria Internacional",
    category: "Site Institucional",
    contactType: "Site Institucional",
    result: "100% Sob Medida",
    domain: "brassariainternacional.com.br",
    liveUrl: "",
    image: "",
    bg: "linear-gradient(135deg, #2B1D14 0%, #140E0A 100%)",
    headline: "Experiência marcante, ambiente e reservas rápidas",
    summary: "Site comercial desenvolvido para destacar a identidade da marca, apresentar o espaço e facilitar o contato direto pelo celular.",
    challenge: "Criar uma presença digital à altura do ambiente presencial, com navegação simples para quem busca informações rápidas no celular.",
    solution: "Layout autoral com carregamento leve, hierarquia visual forte e atalhos diretos para atendimento e reservas no WhatsApp.",
    tags: ["Site Institucional", "Mobile-First", "Identidade Digital"],
    featured: true
  },
  {
    id: "simulados-ung",
    title: "Simulados UNG",
    category: "Sistema Web",
    contactType: "Sistema ou Projeto Sob Medida",
    result: "Plataforma Web",
    domain: "simulados-ung",
    liveUrl: "",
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
    domain: "studionavarro.com.br",
    liveUrl: "",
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
// 4. RENDERIZAÇÃO DE PROJETOS (Home e Projetos)
// ==============================================================
function buildProjectCard(p) {
  const thumbContent = p.image
    ? `<img src="${p.image}" alt="Preview do projeto ${p.title}" style="width:100%;height:100%;object-fit:cover;border-radius:8px;margin-top:8px;" />`
    : `<div class="thumb-preview-body">
          <strong>${p.headline}</strong>
          <span>${p.category} · Projeto entregue</span>
        </div>`;

  const liveLink = p.liveUrl
    ? `<a class="project-action-btn" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer">Visitar site ↗</a>`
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

// Vitrine da Home (3 projetos em destaque)
const featuredContainer = document.getElementById("featured-projects");
if (featuredContainer) {
  featuredContainer.innerHTML = PROJECTS.filter((p) => p.featured).map(buildProjectCard).join("");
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

// Modal de detalhes (Home e Projetos)
const modalBackdrop = document.getElementById("project-modal");
if (modalBackdrop) {
  const mCat = document.getElementById("modal-cat");
  const mTitle = document.getElementById("modal-title");
  const mChallenge = document.getElementById("modal-challenge");
  const mSolution = document.getElementById("modal-solution");
  const mResult = document.getElementById("modal-result");
  const mCta = document.getElementById("modal-cta");

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-modal]");
    if (!btn) return;
    const p = PROJECTS.find((item) => item.id === btn.dataset.openModal);
    if (!p) return;

    mCat.textContent = `${p.category} · ${p.domain}`;
    mTitle.textContent = p.title;
    mChallenge.textContent = p.challenge;
    mSolution.textContent = p.solution;
    mResult.textContent = p.result;
    mCta.href = `contato.html?tipo=${encodeURIComponent(p.contactType)}&ref=${encodeURIComponent(p.title)}`;
    modalBackdrop.hidden = false;
  });

  document.getElementById("modal-close-btn").addEventListener("click", () => {
    modalBackdrop.hidden = true;
  });

  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) modalBackdrop.hidden = true;
  });
}

// ==============================================================
// 5. LÓGICA DA PÁGINA DE CONTATO (contato.html)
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
