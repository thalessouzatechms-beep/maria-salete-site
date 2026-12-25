// Configure o número no formato internacional: 55 + DDD + número, somente dígitos.
const WHATSAPP_NUMBER = "5547991665735";
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
});
document.querySelectorAll("[data-whatsapp]").forEach(link => {
  if (/^55\d{10,11}$/.test(WHATSAPP_NUMBER)) {
    const message = encodeURIComponent("Olá, Maria Salete! Gostaria de saber mais sobre seu trabalho e consultar horários disponíveis.");
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.href = "#contato";
    link.addEventListener("click", event => {
      event.preventDefault();
      alert("O WhatsApp ainda precisa ser configurado. Edite WHATSAPP_NUMBER no arquivo script.js.");
    });
  }
});
document.getElementById("year").textContent = new Date().getFullYear();
