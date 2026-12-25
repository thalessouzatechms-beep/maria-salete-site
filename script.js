
const WHATSAPP_NUMBER = "5547991665735";

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");

  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute(
    "aria-label",
    open ? "Fechar menu" : "Abrir menu"
  );
});

// Links gerais para o WhatsApp
document.querySelectorAll("[data-whatsapp]").forEach(link => {
  const message =
    "Olá, Maria Salete! Gostaria de saber mais sobre seus atendimentos e consultar horários disponíveis.";

  link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

// Formulário de agendamento
const bookingForm = document.getElementById("booking-form");

bookingForm?.addEventListener("submit", event => {
  event.preventDefault();

  const therapy = document.getElementById("therapy").value;
  const modality = bookingForm.querySelector(
    'input[name="modality"]:checked'
  )?.value;

  if (!therapy || !modality) {
    alert("Selecione a terapia e a modalidade de atendimento.");
    return;
  }

  let message =
    `Olá, Maria Salete! Gostaria de consultar um atendimento.\n\n` +
    `Terapia: ${therapy}\n` +
    `Modalidade: ${modality}\n`;

  if (modality === "Presencial") {
    message +=
      "Local: São Joaquim da Barra - SP\n" +
      "Endereço: Rua São Paulo, 720 - Baixada\n";
  } else {
    message += "Gostaria de receber informações sobre o atendimento online.\n";
  }

  message += "\nPoderia me informar os horários disponíveis?";

  const url =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.location.href = url;
});

// Ano automático no rodapé
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}
