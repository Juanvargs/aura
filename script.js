const whatsappNumber = "573192050232";
const productMessage = "Hola AURA E%26B, quiero pedir la CeraVe Crema Hidratante de 19 oz (539 g) por $86.900. ¿Está disponible?";

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.href = `https://wa.me/${whatsappNumber}?text=${productMessage}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

const observer = new IntersectionObserver(
  (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")),
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
