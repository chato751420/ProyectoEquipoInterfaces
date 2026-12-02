let users = []; // Se rellena con una copia de initialUsers al cargar la página

// ===== B1: Delegación de eventos, readForm y resetForm =====


// ===== B2: Nombre y edad en tiempo real =====


// ===== B3: Tarjeta, caducidad y CVV en tiempo real =====

function onCardInput(input){
    if(input === "")return "vacio";
    if(input.length !== 16)return "numero digitos";
    if(/[a-zA-ZñÑ]/.test(input))return "letras";
    if(!/^\d+$/.test(input))return "caracteres extraños"
    return true;
}

function onExpiryInput(input){
    if(input === "")return "vacio";
    if(/[a-zA-ZñÑ]/.test(input))return "letras";

    const partes = input.split("/");
    if (partes.length === 1) return "formato";

    const [mes, anio] = partes;
    if (mes.length !== 2) return "formato";
    if (anio.length !== 2) return "formato";
    if(!/^\d+$/.test(mes))return "caracteres extraños";
    if(!/^\d+$/.test(anio))return "caracteres extraños";



    const mesNumero = Number(mes);
    if (mesNumero < 1 || mesNumero > 12) return "mes";

    return true;

}
function onCvvInput(input){
    if(input === "")return "vacio";
    if(input.length !== 3)return "numero digitos";
    if(/[a-zA-ZñÑ]/.test(input))return "letras";
    if(!/^\d+$/.test(input))return "caracteres extraños"

    return true;

}

// ===== B4: Aficiones y casilla Todas =====


// ===== B5: Comida y sabores del datalist =====


// ===== C1: Renderizado de tabla y usuarios iniciales =====


// ===== C2: Añadir fila y total de usuarios =====


// ===== D1: Mostrar y quitar errores de validación =====


// ===== D2: Botón Crear, modal de verificación y mensajes =====


// ===== INICIALIZACIÓN =====
document.addEventListener("DOMContentLoaded", () => {
    // Aquí se inicializarán los usuarios, la tabla y los listeners en la integración
});