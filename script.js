const phoneNumber = "5511999999999";
const whatsappLinks = document.querySelectorAll(".js-whatsapp");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const header = document.querySelector(".site-header");
const year = document.querySelector("#current-year");

function buildWhatsAppUrl(product) {
  const message =
    product === "um pedido"
      ? "Olá! Quero fazer um pedido na Villa Gelato. Pode me ajudar?"
      : `Olá! Quero pedir ${product} na Villa Gelato. Pode me ajudar?`;

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

whatsappLinks.forEach((link) => {
  link.href = buildWhatsAppUrl(link.dataset.product);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

function closeMenu() {
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
}

menuToggle.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -30px",
  }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

year.textContent = new Date().getFullYear();
