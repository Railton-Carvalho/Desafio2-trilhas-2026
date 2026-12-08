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

/* ---------- Regras de validação ---------- */
function isValidCpf(value) {
  const cpf = onlyDigits(value);
  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;

  const checkDigit = (length) => {
    let sum = 0;
    for (let i = 0; i < length; i++) {
      sum += Number(cpf[i]) * (length + 1 - i);
    }
    const rest = (sum * 10) % 11;
    return rest === 10 ? 0 : rest;
  };

  return checkDigit(9) === Number(cpf[9]) && checkDigit(10) === Number(cpf[10]);
}

function parseDate(value) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!match) return null;
  const [, day, month, year] = match.map(Number);
  const date = new Date(year, month - 1, day);
  const isReal =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;
  return isReal ? date : null;
}

const VALID_DDDS = [
  11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34, 35,
  37, 38, 41, 42, 43, 44, 45, 46, 47, 48, 49, 51, 53, 54, 55, 61, 62, 63, 64,
  65, 66, 67, 68, 69, 71, 73, 74, 75, 77, 79, 81, 82, 83, 84, 85, 86, 87, 88,
  89, 91, 92, 93, 94, 95, 96, 97, 98, 99,
];

const validators = {
  nome(value) {
    const name = value.trim();
    if (!name) return "Informe seu nome completo";
    if (!/^[A-Za-zÀ-ÖØ-öø-ÿ' ]+$/.test(name)) return "O nome deve conter apenas letras";
    if (name.split(/\s+/).length < 2) return "Informe nome e sobrenome";
    return "";
  },

  nascimento(value) {
    if (!value) return "Informe sua data de nascimento";
    const date = parseDate(value);
    if (!date) return "Insira uma data válida";
    const today = new Date();
    if (date > today) return "A data não pode estar no futuro";
    if (date.getFullYear() < today.getFullYear() - 120) return "Insira uma data válida";
    return "";
  },

  cpf(value) {
    if (!value) return "Informe seu CPF";
    return isValidCpf(value) ? "" : "Insira um CPF válido";
  },

  sexo(value) {
    return value ? "" : "Selecione uma opção";
  },

  email(value) {
    const email = value.trim();
    if (!email) return "Informe seu e-mail";
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? "" : "Insira um e-mail válido";
  },

  telefone(value) {
    const digits = onlyDigits(value);
    if (!digits) return "Informe seu telefone";
    const isValidLength = digits.length === 10 || (digits.length === 11 && digits[2] === "9");
    if (!isValidLength || !VALID_DDDS.includes(Number(digits.slice(0, 2)))) {
      return "Insira um número de telefone válido";
    }
    return "";
  },

  termos(_, input) {
    return input.checked ? "" : "Você precisa aceitar os termos para continuar";
  },
};

function validateField(name) {
  const input = fields[name];
  const message = validators[name](input.value, input);
  if (message) {
    setError(input, message);
    return false;
  }
  clearError(input);
  return true;
}

/* ---------- Eventos ---------- */
Object.keys(fields).forEach((name) => {
  const input = fields[name];
  const isChoice = input.tagName === "SELECT" || input.type === "checkbox";

  // valida ao sair do campo; depois do primeiro erro, revalida enquanto digita
  input.addEventListener(isChoice ? "change" : "blur", () => validateField(name));
  input.addEventListener("input", () => {
    if (input.closest(".field").classList.contains("has-error")) validateField(name);
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  successMessage.hidden = true;

  const results = Object.keys(fields).map(validateField);
  const firstInvalid = Object.keys(fields).find((_, i) => !results[i]);

  if (firstInvalid) {
    fields[firstInvalid].focus();
    return;
  }

  form.reset();
  successMessage.hidden = false;
});

form.addEventListener("reset", () => {
  Object.values(fields).forEach(clearError);
  successMessage.hidden = true;
});
