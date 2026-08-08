const phone = "573212156678";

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
const productImageAssets = {
  "oil-control": "assets/products/oil-control.jpeg",
  "fusion-water": "assets/products/fusion-water.jpeg",
  "cetaphil-cleanser": "assets/products/cetaphil-cleanser.jpeg",
  "cerave-foaming": "assets/products/cerave-foaming.jpeg",
  "cerave-hydrating-16": "assets/products/cerave-hydrating-16.jpeg",
  "cerave-moisturizing": "assets/products/cerave-moisturizing.jpeg",
  "bioderma-sensibio": "assets/products/bioderma-sensibio.jpeg",
  "cerave-hydrating-19": "assets/products/cerave-hydrating-19.jpeg"
};

cards.forEach((card) => {
  const image = card.querySelector("img");
  const imagePath = productImageAssets[card.dataset.productId];
  if (image && imagePath) image.src = imagePath;
});

function filterProducts(filter) {
  let visible = 0;
  cards.forEach((card) => {
    const show = filter === "todos" || card.dataset.category.includes(filter);
    card.classList.toggle("hidden", !show);
    if (show) visible += 1;
  });
  count.textContent = `${visible} ${visible === 1 ? "producto" : "productos"}`;
  document.querySelectorAll(".filter").forEach((button) => button.classList.toggle("active", button.dataset.filter === filter));
}

filters.forEach((button) => button.addEventListener("click", () => {
  filterProducts(button.dataset.filter);
  document.querySelector("#catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible"));
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const diagnosisContent = {
  oil: {
    title: "Control de brillo",
    text: "Explora limpiadores para piel mixta a grasa y protectores con acabado seco. Empieza por la categoría de limpieza o protección solar.",
    filter: "proteccion"
  },
  dry: {
    title: "Confort e hidratación",
    text: "Explora limpieza hidratante y crema para apoyar la barrera de una piel normal a seca.",
    filter: "hidratacion"
  },
  sensitive: {
    title: "Limpieza sensible",
    text: "Explora opciones de limpieza suave y sin enjuague. Lee siempre la ficha técnica y confirma ingredientes si tienes alergias.",
    filter: "limpieza"
  },
  sun: {
    title: "Protección diaria",
    text: "Explora los protectores SPF 50+ del portafolio y compara acabado mate o cobertura ligera con color.",
    filter: "proteccion"
  }
};

const diagnosisResult = document.querySelector(".diagnosis-result");
const diagnosisTitle = diagnosisResult.querySelector("h3");
const diagnosisText = diagnosisResult.querySelector("p:not(.eyebrow)");
const diagnosisAction = diagnosisResult.querySelector(".diagnosis-action");

const catalogSection = document.querySelector("#catalogo");
const floatingWhatsapp = document.querySelector(".whatsapp");

if (catalogSection && floatingWhatsapp) {
  new IntersectionObserver((entries) => {
    document.body.classList.toggle("catalog-active", entries[0].isIntersecting);
  }, { threshold: 0.06 }).observe(catalogSection);
}

document.querySelectorAll("[data-diagnosis]").forEach((button) => button.addEventListener("click", () => {
  const result = diagnosisContent[button.dataset.diagnosis];
  document.querySelectorAll("[data-diagnosis]").forEach((option) => option.classList.toggle("active", option === button));
  diagnosisTitle.textContent = result.title;
  diagnosisText.textContent = result.text;
  diagnosisAction.textContent = "Explorar productos";
  diagnosisAction.onclick = (event) => {
    event.preventDefault();
    filterProducts(result.filter);
    document.querySelector("#catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
  };
}));

document.querySelectorAll(".product-card[data-product-id]").forEach((card) => {
  const openProduct = (event) => {
    if (event.target.closest("a, button, summary, details")) return;
    window.location.href = `product-detail.html?product=${card.dataset.productId}`;
  };
  card.addEventListener("click", openProduct);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      window.location.href = `product-detail.html?product=${card.dataset.productId}`;
    }
  });
});
