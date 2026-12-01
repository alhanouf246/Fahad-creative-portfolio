// Feature tracked via Issue #1: Interactive attribution modal with keyboard accessibility
const FALLBACK_SVG =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
      <rect width="600" height="360" fill="#1e293b"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="18">
        Artwork Preview Placeholder (Asset Fallback)
      </text>
    </svg>`
  );

const projects = [
  {
    id: 1,
    title: "Desert Falcon 2D Sprite Sheet",
    category: "game-concept",
    badgeType: "ai",
    badgeLabel: "AI-Assisted Concept",
    image: "assets/falcon-sprite.png",
    description:
      "Multi-angle character sprite concept created for an indie side-scrolling adventure prototype.",
    tools: "AI Image Generator, Photopea",
    aiLevel: "Generated base silhouette & lighting; manually cleaned edges and color palette.",
    prompt: "2D game character turnaround sheet, desert falcon scout, flat cel-shaded style, clean background",
    edits: "Removed background artifacts, aligned frame spacing, and adjusted contrast for readability."
  },
  {
    id: 2,
    title: "Campus Tech Hackathon Poster",
    category: "graphic-design",
    badgeType: "hybrid",
    badgeLabel: "Human + Design Tool",
    image: "assets/hackathon-poster.png",
    description:
      "Promotional event banner and social media kit designed for student developer club outreach.",
    tools: "Canva, Custom Grid Typography",
    aiLevel: "100% human layout and typography; no generative AI imagery used.",
    prompt: "N/A (Designed manually from scratch)",
    edits: "Created custom color hierarchy, QR registration block, and print-ready bleed margins."
  },
  {
    id: 3,
    title: "Coastal Cliffside Study",
    category: "traditional",
    badgeType: "human",
    badgeLabel: "Original Artwork",
    image: "assets/coastal-acrylic.png",
    description:
      "Physical acrylic study on canvas exploring warm sunset reflections and textured brushwork.",
    tools: "Acrylic Paint on Canvas, High-Res Scanner",
    aiLevel: "Zero AI involvement — traditional physical painting.",
    prompt: "N/A",
    edits: "Cropped and color-balanced scanned photograph to match physical canvas tones."
  },
  {
    id: 4,
    title: "Neon Bazaar Environment Tile",
    category: "game-concept",
    badgeType: "ai",
    badgeLabel: "AI-Assisted Concept",
    image: "assets/neon-bazaar.png",
    description:
      "Isometric environment mood board exploring evening lighting for a cyberpunk market level.",
    tools: "AI Image Generator, Krita",
    aiLevel: "AI generated initial lighting study; overpainted architectural details manually.",
    prompt: "Isometric 2D game environment concept, futuristic night market, warm lantern glow, crisp lines",
    edits: "Fixed perspective distortion on foreground stalls and added custom signage."
  }
];

const grid = document.getElementById("portfolio-grid");
const emptyState = document.getElementById("empty-state");
const filterButtons = document.querySelectorAll(".filter-btn");

const modal = document.getElementById("detail-modal");
const modalBackdrop = document.getElementById("modal-backdrop");
const modalClose = document.getElementById("modal-close");
let lastFocusedElement = null;

function renderProjects(category = "all") {
  grid.innerHTML = "";
  const filtered =
    category === "all"
      ? projects
      : projects.filter((item) => item.category === category);

  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  filtered.forEach((project) => {
    const card = document.createElement("article");
    card.className = "card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View details for ${project.title}`);

    card.innerHTML = `
      <img class="card-img" src="${project.image}" alt="${project.title}" onerror="this.onerror=null;this.src='${FALLBACK_SVG}';" />
      <div class="card-body">
        <span class="badge badge-${project.badgeType}">${project.badgeLabel}</span>
        <h2>${project.title}</h2>
        <p>${project.description}</p>
        <span class="card-cta">Inspect Process & Attribution &rarr;</span>
      </div>
    `;

    card.addEventListener("click", () => openModal(project));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(project);
      }
    });

    grid.appendChild(card);
  });
}

function openModal(project) {
  lastFocusedElement = document.activeElement;
  const modalImg = document.getElementById("modal-img");
  modalImg.src = project.image;
  modalImg.alt = project.title;
  modalImg.onerror = () => {
    modalImg.onerror = null;
    modalImg.src = FALLBACK_SVG;
  };

  const badge = document.getElementById("modal-badge");
  badge.className = `badge badge-${project.badgeType}`;
  badge.textContent = project.badgeLabel;

  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-description").textContent = project.description;
  document.getElementById("modal-tools").textContent = project.tools;
  document.getElementById("modal-ai-level").textContent = project.aiLevel;
  document.getElementById("modal-prompt").textContent = project.prompt;
  document.getElementById("modal-edits").textContent = project.edits;

  modal.classList.remove("hidden");
  modalClose.focus();
}

function closeModal() {
  modal.classList.add("hidden");
  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.category);
  });
});

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});

renderProjects("all");
