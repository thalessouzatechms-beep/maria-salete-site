const WHATSAPP_NUMBER = "5547991665735";

// Menu do celular
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

function closeMenu() {
  if (!menuButton || !nav) return;

  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Abrir menu");
}

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute(
      "aria-label",
      open ? "Fechar menu" : "Abrir menu"
    );
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

// Links gerais para o WhatsApp
document.querySelectorAll("[data-whatsapp]").forEach(link => {
  const message =
    link.dataset.message ||
    "Olá, Maria Salete! Gostaria de saber mais sobre seus atendimentos e consultar horários disponíveis.";

  link.href =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

// Formulário de agendamento
const bookingForm = document.getElementById("booking-form");

if (bookingForm) {
  bookingForm.addEventListener("submit", event => {
    event.preventDefault();

    const therapyField = document.getElementById("therapy");
    const therapy = therapyField ? therapyField.value : "";

    const modalityField = bookingForm.querySelector(
      'input[name="modality"]:checked'
    );
    const modality = modalityField ? modalityField.value : "";

    if (!therapy || !modality) {
      alert("Selecione a terapia e a modalidade de atendimento.");
      return;
    }

    const lines = [
      "Olá, Maria Salete! Gostaria de consultar um atendimento.",
      "",
      `Terapia: ${therapy}`,
      `Modalidade: ${modality}`
    ];

    if (modality === "Presencial") {
      lines.push("Local: São Joaquim da Barra - SP");
      lines.push("Endereço: Rua São Paulo, 720 - Baixada");
    } else {
      lines.push(
        "Gostaria de receber informações sobre o atendimento online."
      );
    }

    lines.push("");
    lines.push("Poderia me informar os horários disponíveis?");

    const message = lines.join("\n");
    const url =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.location.href = url;
  });
}

// Ano automático no rodapé
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}
