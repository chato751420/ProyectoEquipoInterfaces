// Lógica pura: ninguna función de este archivo puede acceder al DOM.

// ===== A1: Validación de datos personales y preferencias =====


// ===== A2: Validación de la tarjeta de crédito =====


// ===== A3: Formatos y máscara =====

function onlyDigits(text) {
    return String(text).replace(/\D/g, "");
}

function capitalizeWords(text) {
    return String(text)
        .toLowerCase()
        .replace(/(^|\s)\S/g, (match) => match.toUpperCase());
}

// El espacio solo se añade si detrás hay más dígitos.
function formatCardNumber(text) {
    return onlyDigits(text)
        .slice(0, 16)
        .replace(/(\d{4})(?=\d)/g, "$1 ");
}

// Con 2 dígitos o menos no pone barra, para poder borrarla sin que reaparezca.
function formatExpiry(text) {
    const digits = onlyDigits(text).slice(0, 4);
    if (digits.length <= 2) return digits;
    return digits.slice(0, 2) + "/" + digits.slice(2);
}

function maskCard(digits) {
    return "**** **** **** " + onlyDigits(digits).slice(-4);
}

// ----- Pruebas en consola (fase 1).-----
//console.assert(onlyDigits("45a3-9 1") === "45391", "onlyDigits básico");
//console.assert(onlyDigits("") === "", "onlyDigits vacío");

//console.assert(capitalizeWords("MARTA ruiz soler") === "Marta Ruiz Soler", "capitalizeWords básico");
//console.assert(capitalizeWords("álvaro íñigo") === "Álvaro Íñigo", "capitalizeWords acentos");
//console.assert(capitalizeWords("marta ") === "Marta ", "capitalizeWords conserva el espacio final");
//console.assert(capitalizeWords("") === "", "capitalizeWords vacío");

//console.assert(formatCardNumber("4539148803436467") === "4539 1488 0343 6467", "tarjeta completa");
//console.assert(formatCardNumber("45391") === "4539 1", "tarjeta parcial");
//console.assert(formatCardNumber("4539") === "4539", "tarjeta sin espacio colgando");
//console.assert(formatCardNumber("4539 1488 0343 6467 999") === "4539 1488 0343 6467", "tarjeta recortada a 16");
//console.assert(formatCardNumber(formatCardNumber("45391488")) === formatCardNumber("45391488"), "tarjeta idempotente");

//console.assert(formatExpiry("0828") === "08/28", "caducidad completa");
//console.assert(formatExpiry("08") === "08", "caducidad sin barra con 2 dígitos");
//console.assert(formatExpiry("082") === "08/2", "caducidad parcial");
//console.assert(formatExpiry("08/28") === "08/28", "caducidad idempotente");
//console.assert(formatExpiry("08/2899") === "08/28", "caducidad recortada");

//console.assert(maskCard("4539148803436467") === "**** **** **** 6467", "máscara del contrato");

// ===== A4: Datos iniciales, sabores, validación completa y creación =====