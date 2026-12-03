const params = new URLSearchParams(window.location.search);
const id = params.get("product");
const product = window.AURA_PRODUCTS[id];
const phone = "573212156678";
if (product) product.image = `assets/products/${id}/card.webp`;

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
const productNarratives = {
  "oil-control": { eyebrow:"Fotoprotección para piel con brillo", title:"Protección muy alta, pensada para sentirse ligera.", copy:"Eucerin reúne filtros frente a UVA, UVB y luz visible de alta energía (HEVL) con L-carnitina y micropartículas absorbentes: una propuesta diaria para piel grasa o propensa a imperfecciones.", points:["FPS 50+ · rostro","Tecnología Oil Control","Sin fragancia · no comedogénico"] },
  "fusion-water": { eyebrow:"Fotoprotección con color", title:"Unifica el tono mientras proteges tu piel.", copy:"Fusion Water MAGIC Light combina SPF 50, pigmentos que aportan cobertura natural, ácido hialurónico y Mediterranean Alga Extract. La marca lo presenta para aportar un acabado sedoso sin residuo graso.", points:["FPS 50 · 50 ml","Cobertura ligera","Acción hidratante y antioxidante"] },
  "cetaphil-cleanser": { eyebrow:"Limpieza para piel mixta a grasa", title:"Limpia a fondo sin convertir el lavado en tirantez.", copy:"Su gel de baja espuma está formulado con niacinamida, pantenol y glicerina. Cetaphil lo indica para retirar suciedad, grasa y maquillaje mientras ayuda a preservar la barrera de la piel sensible.", points:["Gel de baja espuma","Niacinamida + pantenol","Libre de aceite · no obstruye poros"] },
  "cerave-foaming": { eyebrow:"Limpieza espumosa", title:"Frescura para piel normal a grasa, con apoyo a la barrera.", copy:"El gel espumoso de CeraVe elimina grasa, suciedad y maquillaje. Sus tres ceramidas esenciales, ácido hialurónico y niacinamida acompañan una limpieza que busca no dejar la piel tirante.", points:["Piel normal a grasa","3 ceramidas esenciales","Sin perfume · no comedogénico"] },
  "cerave-hydrating-16": { eyebrow:"Limpieza hidratante", title:"Empieza la rutina sin sacrificar comodidad.", copy:"Este limpiador está dirigido a piel normal a seca. CeraVe combina tres ceramidas, ácido hialurónico y su tecnología MVE para limpiar suavemente y apoyar la retención de humedad.", points:["Piel normal a seca","Tecnología MVE®","Sin perfume · no comedogénico"] },
  "cerave-moisturizing": { eyebrow:"Hidratación de rostro y cuerpo", title:"Una crema rica para una barrera que necesita apoyo.", copy:"La crema hidratante CeraVe incorpora tres ceramidas esenciales, ácido hialurónico y tecnología MVE. Está indicada para piel seca a muy seca, en rostro y cuerpo, y no contiene perfume.", points:["Rostro y cuerpo","3 ceramidas + ácido hialurónico","Tecnología MVE®"] },
  "bioderma-sensibio": { eyebrow:"Limpieza sin enjuague", title:"Retira maquillaje e impurezas con tecnología micelar.", copy:"Sensibio H2O está formulada para piel sensible. Bioderma explica que sus micelas se inspiran en los lípidos de la piel y se acompañan de pH fisiológico y azúcares biomiméticos calmantes.", points:["Rostro y ojos","No requiere enjuague","Sin perfume · pH fisiológico"] },
  "cerave-hydrating-19": { eyebrow:"Formato amplio, misma fórmula", title:"El mismo gesto de limpieza hidratante para una rutina constante.", copy:"Esta presentación conserva el enfoque del Limpiador Hidratante CeraVe: ceramidas, ácido hialurónico y tecnología MVE para piel normal a seca. La galería se comparte con el formato de 16 oz porque corresponde a la misma fórmula.", points:["Piel normal a seca","Tecnología MVE®","Sin perfume · no comedogénico"] }
};

const productGalleries = {
  "oil-control": { layout:"solar", title:"Protección para el día, sin renunciar a un acabado seco.", copy:"La secuencia visual explica el uso diario de Oil Control: textura gel-crema, enfoque de L-carnitina y un formato fácil de llevar para reaplicar cuando lo necesites.", images:["assets/products/oil-control/gallery-1.webp","assets/products/oil-control/gallery-2.webp","assets/products/oil-control/gallery-3.webp"], alts:["Aplicación de Eucerin Oil Control sobre el rostro","Eucerin Oil Control y L-carnitina","Eucerin Oil Control en contexto de uso diario"] },
  "fusion-water": { layout:"solar-light", title:"Cobertura ligera, protección diaria y un acabado natural.", copy:"Fusion Water MAGIC Light se presenta desde la aplicación sobre la piel, su fórmula con pigmentos y antioxidantes, y la textura fluida que caracteriza su uso diario.", images:["assets/products/fusion-water/gallery-1.webp","assets/products/fusion-water/gallery-2.webp","assets/products/fusion-water/gallery-3.webp"], alts:["Aplicación de ISDIN Fusion Water MAGIC Light","ISDIN Fusion Water MAGIC Light y sus componentes destacados","Textura fluida de ISDIN Fusion Water MAGIC Light"] },
  "cetaphil-cleanser": { layout:"cleanser", title:"De la textura al gesto de limpieza.", copy:"La galería acompaña los tres momentos relevantes de su uso: textura, limpieza sobre rostro húmedo y activos destacados.", images:["assets/products/cetaphil-cleanser/gallery-1.webp","assets/products/cetaphil-cleanser/gallery-2.webp","assets/products/cetaphil-cleanser/gallery-3.webp"], alts:["Textura del limpiador Cetaphil","Aplicación del limpiador Cetaphil","Limpiador Cetaphil y glicerina"] },
  "cerave-foaming": { layout:"cleanser", title:"Espuma, limpieza y barrera.", copy:"Una lectura visual para explicar una fórmula espumosa y los activos que acompañan el lavado de piel normal a grasa.", images:["assets/products/cerave-foaming/gallery-1.webp","assets/products/cerave-foaming/gallery-2.webp","assets/products/cerave-foaming/gallery-3.webp"], alts:["Espuma de limpiador facial","Textura de gel limpiador","Concepto visual de ceramidas y niacinamida"] },
  "cerave-hydrating-16": { layout:"hydrating", title:"Limpieza que acompaña la hidratación.", copy:"Ceramidas, ácido hialurónico y un gesto de lavado suave ayudan a contar el rol de este limpiador dentro de una rutina para piel normal a seca.", images:["assets/products/cerave-hydrating-16/gallery-1.webp","assets/products/cerave-hydrating-16/gallery-2.webp","assets/products/cerave-hydrating-16/gallery-3.webp"], alts:["Limpiador hidratante con ceramidas y ácido hialurónico","Aplicación del limpiador hidratante","Textura cremosa del limpiador"] },
  "cerave-hydrating-19": { layout:"hydrating", title:"La misma fórmula, en un formato para acompañar tu constancia.", copy:"Este formato usa la misma galería del limpiador hidratante de 16 oz: cambian los mililitros, no el propósito de la fórmula.", images:["assets/products/cerave-hydrating-16/gallery-1.webp","assets/products/cerave-hydrating-16/gallery-2.webp","assets/products/cerave-hydrating-16/gallery-3.webp"], alts:["Limpiador hidratante con ceramidas y ácido hialurónico","Aplicación del limpiador hidratante","Textura cremosa del limpiador"] },
  "cerave-moisturizing": { layout:"body", title:"Textura rica, aplicación versátil y barrera cutánea.", copy:"La crema se presenta desde tres ángulos: la textura, su uso sobre el cuerpo y el papel de ceramidas y ácido hialurónico en la hidratación.", images:["assets/products/cerave-moisturizing/gallery-1.webp","assets/products/cerave-moisturizing/gallery-2.webp","assets/products/cerave-moisturizing/gallery-3.webp"], alts:["Textura de crema hidratante CeraVe","Aplicación corporal de crema hidratante","Concepto visual de hidratación y barrera"] },
  "bioderma-sensibio": { layout:"micellar", title:"Micelas, algodón y un gesto sin enjuague.", copy:"Estas imágenes acompañan lo esencial de Sensibio H2O: limpiar rostro y ojos con algodón, sin necesidad de aclarado.", images:["assets/products/bioderma-sensibio/gallery-1.webp","assets/products/bioderma-sensibio/gallery-2.webp","assets/products/bioderma-sensibio/gallery-3.webp"], alts:["Sensibio H2O y concepto de micelas","Sensibio H2O con algodones","Aplicación de agua micelar Bioderma"] }
};
const displayNames = {
  "oil-control": "Oil Control FPS 50+",
  "fusion-water": "Fusion Water Magic Light",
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
  const narrative = productNarratives[id];
  const gallery = productGalleries[id];
  const ingredients = product.ingredients.map(([name, detail], index) => `<article class="ingredient reveal"><span>0${index + 1}</span><h3>${name}</h3><p>${detail}</p></article>`).join("");
  const steps = product.use.map((step, index) => `<li><span>0${index + 1}</span>${step}</li>`).join("");
  const questions = story.questions.map((question, index) => `<article><span>0${index + 1}</span><p>${question}</p></article>`).join("");
  const visualMarkup = (index, placement, eyebrow, title, copy) => gallery ? `<section class="product-visual ${gallery.layout} visual-${placement}"><div class="visual-copy reveal"><p class="eyebrow">${eyebrow}</p><h2>${title}</h2><p>${copy}</p></div><figure class="visual-image reveal"><img src="${gallery.images[index]}" alt="${gallery.alts[index]}" loading="lazy" /></figure></section>` : "";
  const openingVisual = visualMarkup(0, "opening", "La experiencia del producto", gallery?.title || "", gallery?.copy || "");
  const infographics = { "cerave-hydrating-19": [] }[id] ?? ["info-1", "info-2"];
  const closeUpImages = [
    ...(gallery ? gallery.images.slice(1).map((src, index) => ({ src, alt: gallery.alts[index + 1] })) : []),
    ...infographics.map((name) => ({ src: `assets/products/${id}/${name}.webp`, alt: `${product.name}: ${name === "etiqueta" ? "etiqueta posterior con ingredientes" : "infografía con beneficios destacados"}` }))
  ];
  const closeUp = closeUpImages.length ? `<section class="close-up"><div class="section-title reveal"><p class="eyebrow">Míralo de cerca</p><h2>Textura, uso y beneficios.</h2>${id === "cerave-hydrating-19" ? "<p>Las fotos de uso son de referencia y muestran la presentación de 16 oz: es la misma fórmula.</p>" : ""}</div><div class="close-up-grid">${closeUpImages.map((image) => `<figure class="reveal"><img src="${image.src}" alt="${image.alt}" loading="lazy" decoding="async" /></figure>`).join("")}</div></section>` : "";

  document.querySelector("#product-page").innerHTML = `
    <section class="product-hero"><div class="product-copy"><p class="eyebrow">${product.brand} · ${product.category}</p><h1>${displayName}</h1><p class="full-product-name">${product.name}</p><p class="intro">${product.intro}</p><div class="meta"><span>${product.format}</span><span>${product.skin}</span></div><p class="hero-price"><s>${product.previous}</s><strong>${product.price}</strong></p><a class="cta" href="https://wa.me/${phone}?text=${encodeURIComponent(message)}" target="_blank" rel="noopener noreferrer">${action} ↗</a></div><div class="product-image"><img src="${product.image}" alt="${product.name}" width="600" height="600" /><div class="price-panel"><s>${product.previous}</s><strong>${product.price}</strong></div></div></section>
    <section class="promise product-promise"><div class="reveal"><p class="eyebrow">${narrative.eyebrow}</p><h2>${narrative.title}</h2></div><div class="reveal"><p>${narrative.copy}</p><div class="proof-points">${narrative.points.map((point) => `<span>${point}</span>`).join("")}</div></div></section>
    ${openingVisual}
    <section class="ingredients"><div class="section-title reveal"><p class="eyebrow">Ingredientes destacados</p><h2>Qué contiene y qué función cumple.</h2><p>Mostramos los ingredientes funcionales más relevantes de la fórmula. Verifica siempre el empaque recibido para consultar el INCI vigente y descartar alergias personales.</p></div><div class="ingredient-list">${ingredients}</div></section>
    <section class="technology"><div class="reveal"><p class="eyebrow">Tecnología / enfoque</p><h2>La ciencia explicada sin complicarla.</h2></div><p class="tech-copy reveal">${product.technology}</p></section>
    ${closeUp}
    <section class="science"><div class="section-title reveal"><p class="eyebrow">Cómo actúa en la rutina</p><h2>La formulación, vista de cerca.</h2></div><div class="science-copy reveal"><p>${story.science}</p><div><span>Ingrediente</span><i>→</i><span>Tecnología / fórmula</span><i>→</i><span>Experiencia de uso</span></div></div></section>
    <section class="questions"><div class="section-title reveal"><p class="eyebrow">Antes de elegir</p><h2>Hazte estas preguntas.</h2><p>Para ayudarte a decidir si es para ti. No son un diagnóstico: si tienes dudas, te asesoramos por WhatsApp.</p></div><div class="question-grid">${questions}</div><a class="question-cta cta" href="https://wa.me/${phone}?text=${encodeURIComponent(`Hola AURA, estoy evaluando ${product.name}. Mi necesidad es: `)}" target="_blank" rel="noopener noreferrer">Quiero asesoría para mi caso ↗</a></section>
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
