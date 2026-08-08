const params = new URLSearchParams(window.location.search);
const id = params.get("product");
const product = window.AURA_PRODUCTS[id];
const phone = "573212156678";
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

if (product && productImageAssets[id]) product.image = productImageAssets[id];

function useElegantArrows() {
  document.querySelectorAll("a, button").forEach((element) => {
    if (!element.innerHTML.includes("↗")) return;
    element.innerHTML = element.innerHTML.replaceAll("↗", '<span class="elegant-arrow" aria-hidden="true">→</span>');
  });
}
const productStories = {
  "oil-control": { science:"Los filtros de la fórmula se orientan a UVA, UVB y luz HEVL. La L-carnitina y las micropartículas absorbentes son el núcleo de su enfoque Oil Control para piel con brillo.", questions:["¿Sientes que algunos protectores te dejan la piel brillante o pesada durante el día?","¿Ese brillo hace que evites reaplicar la protección solar?","¿Te serviría una textura ligera con acabado seco al tacto para hacer más fácil usar SPF todos los días?"] },
  "fusion-water": { science:"Fusion Water MAGIC Light une filtros SPF 50, pigmentos de color y activos hidratantes/antioxidantes. El objetivo es proteger mientras deja una cobertura visual ligera y uniforme.", questions:["¿Buscas protegerte del sol pero prefieres evitar una base pesada?","¿Te cuesta encontrar un SPF que se vea natural sobre tu tono de piel?","¿Te ayudaría tener protección y una cobertura ligera en un mismo paso de mañana?"] },
  "cetaphil-cleanser": { science:"La fórmula de baja espuma combina niacinamida, pantenol y glicerina para limpiar exceso de grasa y maquillaje sin quitar por completo el confort de una piel sensible.", questions:["Después de lavar tu rostro, ¿sientes brillo de nuevo muy rápido o sientes tirantez?","¿Has usado limpiadores que eliminan grasa pero dejan tu piel incómoda?","¿Te gustaría una limpieza diaria que retire impurezas y cuide la sensación de confort?"] },
  "cerave-foaming": { science:"El sistema de limpieza en gel genera espuma para retirar grasa y suciedad. Ceramidas, niacinamida y ácido hialurónico acompañan el equilibrio de hidratación de la barrera.", questions:["¿Tu piel produce grasa, pero aun así se siente incómoda después de limpiarla?","¿Notas que una limpieza demasiado agresiva te deja tirante o reactivo?","¿Te beneficiaría un gel espumoso que limpie con ingredientes de apoyo para la barrera?"] },
  "cerave-hydrating-16": { science:"Su enfoque une tres ceramidas, ácido hialurónico y tecnología MVE®. Esto permite iniciar la rutina con limpieza suave sin convertir el lavado en un paso que deje la piel seca.", questions:["¿Sientes la piel tirante justo después de lavarte el rostro?","¿Evitas los limpiadores porque te preocupa perder hidratación?","¿Te serviría empezar la rutina con un limpiador pensado para piel normal a seca y sensible?"] },
  "cerave-moisturizing": { science:"Las ceramidas, el ácido hialurónico y los lípidos de apoyo se combinan con MVE®, un sistema de liberación controlada de ingredientes humectantes durante el día.", questions:["¿Tu piel se siente áspera, tirante o pide crema varias veces al día?","¿Sientes que la hidratación que usas no te acompaña por suficiente tiempo?","¿Te gustaría una crema rica, sin fragancia, pensada para rostro y cuerpo?"] },
  "bioderma-sensibio": { science:"Las micelas son estructuras limpiadoras que atraen maquillaje e impurezas. Bioderma las formula con inspiración en los lípidos cutáneos, pH fisiológico y un complejo de azúcares biomiméticos calmantes.", questions:["¿Tu piel se siente incómoda cuando retiras maquillaje o limpias alrededor de los ojos?","¿Te gustaría reducir pasos y evitar el enjuague cuando necesitas una limpieza suave?","¿Te serviría una opción micelar para mañana o noche que respete la sensación de confort?"] },
  "cerave-hydrating-19": { science:"Esta presentación amplia mantiene el enfoque de ceramidas, ácido hialurónico y MVE® del limpiador hidratante para una limpieza suave y frecuente.", questions:["¿Usas limpiador a diario y quieres un formato que acompañe una rutina constante?","¿Notas tirantez con limpiadores comunes?","¿Te ayudaría una presentación amplia de un limpiador para piel normal a seca y sensible?"] }
};
const editorialVisuals = {
  "oil-control": { image:"assets/editorial/solar-matte.svg", eyebrow:"Protección de acabado mate", title:"Defensa ligera para días de brillo.", copy:"Una composición visual que acompaña su enfoque de filtros solares, control de sebo y sensación seca al tacto." },
  "fusion-water": { image:"assets/editorial/solar-glow.svg", eyebrow:"Protección con luz", title:"Protección que se integra a tu tono.", copy:"Capas de protección, hidratación y pigmentos ligeros se encuentran en una experiencia pensada para la rutina diaria." },
  "cetaphil-cleanser": { image:"assets/editorial/cleanse-balance.svg", eyebrow:"Limpieza en equilibrio", title:"Retirar impurezas sin perder confort.", copy:"Las formas fluidas representan una limpieza diaria que busca sentirse efectiva y respetuosa con la piel." },
  "cerave-foaming": { image:"assets/editorial/cleanse-balance.svg", eyebrow:"Limpieza y barrera", title:"Frescura que respeta el equilibrio.", copy:"La espuma elimina lo que sobra; los activos de apoyo acompañan la sensación de confort después del lavado." },
  "cerave-hydrating-16": { image:"assets/editorial/hydrate-barrier.svg", eyebrow:"Hidratación y barrera", title:"Limpia sin dejar atrás la hidratación.", copy:"Capas, lípidos y gotas representan el enfoque de limpieza suave y apoyo a la barrera que guía esta fórmula." },
  "cerave-moisturizing": { image:"assets/editorial/hydrate-barrier.svg", eyebrow:"Hidratación duradera", title:"Confort visible, capa tras capa.", copy:"Una lectura visual de la crema: ceramidas, humectantes y una barrera que acompaña rostro y cuerpo." },
  "bioderma-sensibio": { image:"assets/editorial/micellar-comfort.svg", eyebrow:"Tecnología micelar", title:"Micelas que limpian con suavidad.", copy:"Círculos y ondas inspirados en las micelas: estructuras que ayudan a capturar impurezas sin necesidad de enjuague." },
  "cerave-hydrating-19": { image:"assets/editorial/hydrate-barrier.svg", eyebrow:"Hidratación y barrera", title:"Una rutina suave que acompaña todos los días.", copy:"La versión de formato amplio conserva el mismo enfoque de limpieza confortable y apoyo a la barrera." }
};
const displayNames = {
  "oil-control": "Oil Control FPS 50+",
  "fusion-water": "Fusion Water Light",
  "cetaphil-cleanser": "Limpiador Diario",
  "cerave-foaming": "Foaming Cleanser",
  "cerave-hydrating-16": "Hydrating Cleanser",
  "cerave-moisturizing": "Crema Hidratante",
  "bioderma-sensibio": "Sensibio H2O",
  "cerave-hydrating-19": "Hydrating Cleanser"
};

if (!product) {
  window.location.replace("index.html#catalogo");
} else {
  const displayName = displayNames[id] || product.name;
  document.title = `${displayName} | AURA E&B`;
  const message = product.unavailable
    ? `Hola AURA, quiero saber cuándo vuelve a estar disponible ${product.name} (${product.format}).`
    : `Hola AURA, quiero pedir ${product.name} (${product.format}) por ${product.price}. ¿Está disponible?`;
  const action = product.unavailable ? "Avisarme cuando llegue" : "Pedir por WhatsApp";
  const story = productStories[id];
  const editorial = editorialVisuals[id];
  const ingredients = product.ingredients.map(([name, detail], index) => `<article class="ingredient reveal"><span>0${index + 1}</span><h3>${name}</h3><p>${detail}</p></article>`).join("");
  const steps = product.use.map((step, index) => `<li><span>0${index + 1}</span>${step}</li>`).join("");
  const questions = story.questions.map((question, index) => `<article><span>0${index + 1}</span><p>${question}</p></article>`).join("");

  document.querySelector("#product-page").innerHTML = `
    <section class="product-hero"><div class="product-copy reveal"><p class="eyebrow">${product.brand} · ${product.category}</p><h1>${displayName}</h1><p class="full-product-name">${product.name}</p><p class="intro">${product.intro}</p><div class="meta"><span>${product.format}</span><span>${product.skin}</span></div><a class="cta" href="https://wa.me/${phone}?text=${encodeURIComponent(message)}" target="_blank" rel="noopener noreferrer">${action} ↗</a></div><div class="product-image reveal"><img src="${product.image}" alt="${product.name}" /><div class="price-panel"><s>${product.previous}</s><strong>${product.price}</strong></div></div></section>
    <section class="promise"><div class="reveal"><p class="eyebrow">La idea detrás de la fórmula</p><h2>No es solo un paso. Es una decisión para tu piel.</h2></div><p class="reveal">${product.intro} Revisa cada detalle para entender qué aporta a tu rutina y elegir con más seguridad.</p></section>
    <section class="editorial-visual"><div class="editorial-art reveal"><img src="${product.image}" alt="${product.name}" /></div><div class="editorial-copy reveal"><p class="eyebrow">${editorial.eyebrow}</p><h2>${editorial.title}</h2><p>${editorial.copy}</p><div class="editorial-ingredients">${product.ingredients.slice(0, 3).map(([name]) => `<span>${name}</span>`).join("")}</div></div></section>
    <section class="ingredients"><div class="section-title reveal"><p class="eyebrow">Ingredientes destacados</p><h2>Qué contiene y qué función cumple.</h2><p>Mostramos los ingredientes funcionales más relevantes de la fórmula. Verifica siempre el empaque recibido para consultar el INCI vigente y descartar alergias personales.</p></div><div class="ingredient-list">${ingredients}</div></section>
    <section class="technology"><div class="reveal"><p class="eyebrow">Tecnología / enfoque</p><h2>La ciencia explicada sin complicarla.</h2></div><p class="tech-copy reveal">${product.technology}</p></section>
    <section class="science"><div class="section-title reveal"><p class="eyebrow">Cómo actúa en la rutina</p><h2>La formulación, vista de cerca.</h2></div><div class="science-copy reveal"><p>${story.science}</p><div><span>Ingrediente</span><i>→</i><span>Tecnología / fórmula</span><i>→</i><span>Experiencia de uso</span></div></div></section>
    <section class="questions"><div class="section-title reveal"><p class="eyebrow">Antes de elegir</p><h2>Hazte estas preguntas.</h2><p>Inspiradas en un enfoque de venta consultiva: no buscan diagnosticarte, sino ayudarte a conectar lo que sientes con el paso que estás evaluando.</p></div><div class="question-grid">${questions}</div><a class="question-cta cta" href="https://wa.me/${phone}?text=${encodeURIComponent(`Hola AURA, estoy evaluando ${product.name}. Mi necesidad es: `)}" target="_blank" rel="noopener noreferrer">Quiero asesoría para mi caso ↗</a></section>
    <section class="for-you"><div class="reveal"><p class="eyebrow">¿Para quién es?</p><h2>${product.skin}</h2></div><div class="why reveal"><p class="eyebrow">Por qué elegirlo</p><p>${product.why}</p></div></section>
    <section class="steps"><div class="section-title reveal"><p class="eyebrow">Cómo incorporarlo</p><h2>Una rutina simple funciona mejor cuando eres constante.</h2></div><ol>${steps}</ol></section>
    <section class="transparency"><div class="reveal"><p class="eyebrow">Transparencia AURA</p><h2>Información para elegir, no para prometer de más.</h2></div><div class="reveal"><p>Esta ficha es educativa y no sustituye la evaluación de un dermatólogo. Si presentas alergias, una condición de piel o estás en tratamiento, consulta a un profesional antes de incorporar productos nuevos.</p><p>La formulación puede actualizarse según el fabricante. Consulta la fuente de la marca y el listado del empaque como referencia final.</p><a class="source" href="${product.source}" target="_blank" rel="noreferrer">Ver información oficial de ${product.brand} ↗</a></div></section>
    <section class="closing reveal"><p class="eyebrow">AURA E&amp;B</p><h2>¿Este es el producto que tu rutina estaba buscando?</h2><p>Escríbenos y confirmamos disponibilidad, precio y entrega antes de tu compra.</p><a class="cta" href="https://wa.me/${phone}?text=${encodeURIComponent(message)}" target="_blank" rel="noopener noreferrer">${action} ↗</a></section>`;
  document.querySelector("#header-buy").href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  document.querySelector("#header-buy").target = "_blank";
  useElegantArrows();
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")), { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}
