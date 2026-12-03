// Lógica pura: ninguna función de este archivo puede acceder al DOM.

// ===== A1: Validación de datos personales y preferencias =====


// ===== A2: Validación de la tarjeta de crédito =====
function validateCardNumber(digits) {
  const value = String(digits ?? "");

  if (value === "") return "Introduce el número de tarjeta";
  if (!/^\d+$/.test(value)) return "Solo puede contener dígitos";
  if (value.length !== 16) return "Debe tener exactamente 16 dígitos";
  return "";
}

function validateCvv(text) {
  const value = String(text ?? "");

  if (value === "") return "Introduce el código de seguridad";
  if (!/^\d{3}$/.test(value)) return "Debe tener exactamente 3 dígitos";
  return "";
}

function validateExpiry(text, today) {
  const value = String(text ?? "");

  if (value === "") return "Introduce la fecha de caducidad";

  const match = /^(\d{2})\/(\d{2})$/.exec(value);
  if (!match) return "Usa el formato MM/AA";

  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);

  if (month < 1 || month > 12) return "El mes debe estar entre 01 y 12";

  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth() + 1; // getMonth() va de 0 a 11
  if (year < currentYear || (year === currentYear && month < currentMonth)) {
    return "La tarjeta está caducada";
  }
  return "";
}

// ===== A3: Formatos y máscara =====


// ===== A4: Datos iniciales, sabores, validación completa y creación =====
