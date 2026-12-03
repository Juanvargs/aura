const phone = "573212156678";

// Los enlaces ya traen su href en el HTML; esto solo los mantiene al día si cambia el mensaje.
document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  const message = link.dataset.message || "Hola AURA, quiero información sobre sus productos.";
  link.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

function useElegantArrows(scope = document) {
  scope.querySelectorAll("a, button").forEach((element) => {
    if (!element.innerHTML.includes("↗")) return;
    element.innerHTML = element.innerHTML.replaceAll("↗", '<span class="elegant-arrow" aria-hidden="true">→</span>');
  });
}

useElegantArrows();

const filters = document.querySelectorAll("[data-filter]");
const cards = document.querySelectorAll(".product-card");
const count = document.querySelector("#product-count");
const catalogSection = document.querySelector("#catalogo");

function updateCount(visible) {
  count.textContent = `${visible} ${visible === 1 ? "producto" : "productos"}`;
}

function setActiveFilter(filter) {
  document.querySelectorAll(".filter").forEach((button) => {
    const active = button.dataset.filter === filter;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function filterProducts(filter) {
  let visible = 0;
  cards.forEach((card) => {
    const show = filter === "todos" || card.dataset.category.includes(filter);
    card.classList.toggle("hidden", !show);
    if (show) visible += 1;
  });
  updateCount(visible);
  setActiveFilter(filter);
}

function showProducts(ids) {
  cards.forEach((card) => card.classList.toggle("hidden", !ids.includes(card.dataset.productId)));
  updateCount(ids.length);
  setActiveFilter(null);
}

function scrollToCatalog() {
  catalogSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

filters.forEach((button) => button.addEventListener("click", () => {
  filterProducts(button.dataset.filter);
  scrollToCatalog();
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible"));
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

// Cada necesidad muestra exactamente los productos que menciona su texto.
const diagnosisContent = {
  oil: {
    title: "Control de brillo",
    text: "Limpiadores para piel mixta a grasa y un protector con acabado seco.",
    ids: ["cerave-foaming", "cetaphil-cleanser", "oil-control"]
  },
  dry: {
    title: "Confort e hidratación",
    text: "Limpieza hidratante y crema para apoyar la barrera de una piel normal a seca.",
    ids: ["cerave-hydrating-16", "cerave-hydrating-19", "cerave-moisturizing"]
  },
  sensitive: {
    title: "Limpieza sensible",
    text: "Opciones de limpieza suave, con y sin enjuague. Lee la ficha técnica y confirma ingredientes si tienes alergias.",
    ids: ["bioderma-sensibio", "cerave-hydrating-16", "cerave-hydrating-19"]
  },
  sun: {
    title: "Protección diaria",
    text: "Protectores SPF 50+: acabado mate para piel grasa o cobertura ligera con color.",
    ids: ["oil-control", "fusion-water"]
  }
};

const diagnosisResult = document.querySelector(".diagnosis-result");
const diagnosisTitle = diagnosisResult.querySelector("h3");
const diagnosisText = diagnosisResult.querySelector("p:not(.eyebrow)");
const diagnosisAction = diagnosisResult.querySelector(".diagnosis-action");
let selectedDiagnosis = null;

diagnosisAction.addEventListener("click", (event) => {
  if (!selectedDiagnosis) return;
  event.preventDefault();
  showProducts(selectedDiagnosis.ids);
  scrollToCatalog();
});

document.querySelectorAll("[data-diagnosis]").forEach((button) => button.addEventListener("click", () => {
  selectedDiagnosis = diagnosisContent[button.dataset.diagnosis];
  document.querySelectorAll("[data-diagnosis]").forEach((option) => {
    const active = option === button;
    option.classList.toggle("active", active);
    option.setAttribute("aria-pressed", String(active));
  });
  diagnosisTitle.textContent = selectedDiagnosis.title;
  diagnosisText.textContent = selectedDiagnosis.text;
  const total = selectedDiagnosis.ids.length;
  diagnosisAction.textContent = `Ver ${total} ${total === 1 ? "producto" : "productos"}`;
}));

const floatingWhatsapp = document.querySelector(".whatsapp");
// El botón flotante se oculta donde taparía botones propios (catálogo y preguntas frecuentes).
const fabZones = [catalogSection, document.querySelector(".policies")].filter(Boolean);

if (fabZones.length && floatingWhatsapp) {
  const inside = new Set();
  const fabObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => (entry.isIntersecting ? inside.add(entry.target) : inside.delete(entry.target)));
    document.body.classList.toggle("catalog-active", inside.size > 0);
  }, { threshold: 0.06 });
  fabZones.forEach((zone) => fabObserver.observe(zone));
}
