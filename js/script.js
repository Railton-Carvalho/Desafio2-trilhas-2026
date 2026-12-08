const form = document.getElementById("signup-form");
const successMessage = document.getElementById("success-message");

const fields = {
  nome: document.getElementById("nome"),
  nascimento: document.getElementById("nascimento"),
  cpf: document.getElementById("cpf"),
  sexo: document.getElementById("sexo"),
  email: document.getElementById("email"),
  telefone: document.getElementById("telefone"),
  termos: document.getElementById("termos"),
};

/* ---------- Helpers ---------- */
const onlyDigits = (value) => value.replace(/\D/g, "");

function setError(input, message) {
  const field = input.closest(".field");
  field.classList.add("has-error");
  field.querySelector(".error-message").textContent = message;
  input.setAttribute("aria-invalid", "true");
}

function clearError(input) {
  const field = input.closest(".field");
  field.classList.remove("has-error");
  field.querySelector(".error-message").textContent = "";
  input.removeAttribute("aria-invalid");
}

/* ---------- Máscaras ---------- */
function maskDate(value) {
  return onlyDigits(value)
    .slice(0, 8)
    .replace(/(\d{2})(\d)/, "$1/$2")
    .replace(/(\d{2})(\d)/, "$1/$2");
}

function maskCpf(value) {
  return onlyDigits(value)
    .slice(0, 11)
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

function maskPhone(value) {
  const digits = onlyDigits(value).slice(0, 11);
  if (digits.length <= 2) return digits.replace(/(\d{1,2})/, "($1");
  if (digits.length <= 6) return digits.replace(/(\d{2})(\d+)/, "($1) $2");
  if (digits.length <= 10) return digits.replace(/(\d{2})(\d{4})(\d+)/, "($1) $2-$3");
  return digits.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
}

const masks = {
  nascimento: maskDate,
  cpf: maskCpf,
  telefone: maskPhone,
};

Object.entries(masks).forEach(([name, mask]) => {
  fields[name].addEventListener("input", (event) => {
    event.target.value = mask(event.target.value);
  });
});

