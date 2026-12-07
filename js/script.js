// Menu responsivo: abre e fecha a navegação em telas menores.
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Fecha o menu após selecionar uma seção.
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Alternância entre tema padrão e tema claro.
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const lightEnabled = document.body.classList.contains("light-mode");
  themeToggle.setAttribute("aria-label", lightEnabled ? "Ativar tema escuro" : "Ativar tema claro");
  themeToggle.textContent = lightEnabled ? "☾" : "☼";
});

// Validação em JavaScript e simulação de envio (não transmite dados a um servidor).
const form = document.getElementById("contactForm");
const feedback = document.getElementById("formFeedback");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let valid = true;

  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("messageError").textContent = "";
  feedback.textContent = "";

  if (!name) {
    document.getElementById("nameError").textContent = "Informe seu nome.";
    valid = false;
  }
  if (!email || !emailPattern.test(email)) {
    document.getElementById("emailError").textContent = "Informe um e-mail válido.";
    valid = false;
  }
  if (!message) {
    document.getElementById("messageError").textContent = "Escreva uma mensagem.";
    valid = false;
  }

  if (!valid) {
    feedback.textContent = "Revise os campos indicados.";
    feedback.style.color = "#b42318";
    return;
  }

  form.reset();
  feedback.textContent = "Mensagem enviada com sucesso! (simulação acadêmica)";
  feedback.style.color = "#16794b";
});

// Atualiza automaticamente o ano do rodapé.
document.getElementById("year").textContent = new Date().getFullYear();
