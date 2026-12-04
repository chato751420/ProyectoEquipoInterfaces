let users = []; // Se rellena con una copia de initialUsers al cargar la página

// ===== B1: Delegación de eventos, readForm y resetForm =====


// ===== B2: Nombre y edad en tiempo real =====


// ===== B3: Tarjeta, caducidad y CVV en tiempo real =====


// ===== B4: Aficiones y casilla Todas =====


// ===== B5: Comida y sabores del datalist =====


// ===== C1: Renderizado de tabla y usuarios iniciales =====


// ===== C2: Añadir fila y total de usuarios =====


// ===== D1: Mostrar y quitar errores de validación =====

// Orden en el que aparecen los campos en el formulario (sirve para llevar el foco al primer error).
// Las claves son las mismas que las de "data" y "errors" del contrato.
const FIELD_ORDER = ["name", "age", "country", "hobbies", "food", "flavor", "cardNumber", "expiry", "cvv"];

// Campos que no son un único control, sino un grupo de casillas o radios.
const GROUP_FIELDS = {
    hobbies: { selector: 'input[name="hobby"]', container: "hobbiesGroup" },
    food: { selector: 'input[name="food"]', container: "foodGroup" }
};

// Otros nombres con los que alguna parte puede referirse a un campo.
const FIELD_ALIASES = {
    hobby: "hobbies",
    hobbyAll: "hobbies",
    hobbiesGroup: "hobbies",
    foodGroup: "food",
    card: "cardNumber",
    cardnumber: "cardNumber",
    number: "cardNumber",
    cvc: "cvv"
};

// Códigos de error que devuelven algunas partes en lugar de un texto para el usuario.
// Se traducen aquí para que nunca se muestre un código en pantalla.
const ERROR_CODES = {
    "vacio": () => "Este campo es obligatorio",
    "numero digitos": (key) => key === "cvv" ? "Debe tener exactamente 3 dígitos" : "Debe tener 16 dígitos",
    "letras": () => "Solo se admiten números",
    "caracteres extraños": () => "Solo se admiten números",
    "formato": () => "Usa el formato MM/AA",
    "mes": () => "El mes debe estar entre 01 y 12"
};

// Devuelve la clave del contrato a partir de lo que se reciba:
// "age", "ageError", "#age", un alias ("hobby", "card"...) o el propio elemento del formulario.
function getFieldKey(field) {
    let key = "";
    if (typeof field === "string") {
        key = field.trim().replace(/^#/, "").replace(/Error$/, "");
    } else if (field && typeof field === "object") {
        if (field.name === "hobby") {
            key = "hobbies";
        } else if (field.name === "food") {
            key = "food";
        } else {
            key = field.id || field.name || "";
        }
    }
    return FIELD_ALIASES[key] || key;
}

// Convierte cualquier valor recibido como mensaje en el texto que se va a mostrar.
// true, false, null, undefined y "" significan "sin error".
function normalizeMessage(message, key) {
    if (message === undefined || message === null || typeof message === "boolean") {
        return "";
    }
    const text = String(message).trim();
    const translate = ERROR_CODES[text.toLowerCase()];
    return translate ? translate(key) : text;
}

// Devuelve los controles que hay que marcar para un campo (uno o varios).
function getFieldControls(key) {
    if (GROUP_FIELDS[key]) {
        return Array.from(document.querySelectorAll(GROUP_FIELDS[key].selector));
    }
    const control = document.getElementById(key);
    return control ? [control] : [];
}

// Devuelve el elemento <campo>Error. Si falta en el HTML, lo crea debajo del campo.
function getErrorBox(key, controls) {
    let errorBox = document.getElementById(key + "Error");
    if (errorBox || controls.length === 0) {
        return errorBox;
    }

    errorBox = document.createElement("div");
    errorBox.id = key + "Error";
    errorBox.className = "invalid-feedback";

    if (GROUP_FIELDS[key]) {
        errorBox.classList.add("d-block");
        const group = document.getElementById(GROUP_FIELDS[key].container);
        const anchor = group || controls[controls.length - 1].closest(".form-check") || controls[controls.length - 1];
        anchor.after(errorBox);
    } else {
        controls[0].after(errorBox);
    }
    return errorBox;
}

// Muestra el mensaje de error de un campo. Si el mensaje está vacío, quita el error.
// field: clave del campo ("name", "age", "hobbies"...) o el propio elemento del formulario.
function setFieldError(field, message) {
    const key = getFieldKey(field);
    const controls = getFieldControls(key);

    if (controls.length === 0) {
        console.warn(`D1 · setFieldError: no existe el campo "${key}" en el formulario`);
        return;
    }

    const text = normalizeMessage(message, key);
    const hasError = text !== "";
    const errorBox = getErrorBox(key, controls);

    if (errorBox) {
        errorBox.textContent = text;
    }

    for (const control of controls) {
        control.classList.toggle("is-invalid", hasError);
        if (hasError) {
            control.setAttribute("aria-invalid", "true");
            if (errorBox) {
                control.setAttribute("aria-describedby", errorBox.id);
            }
        } else {
            control.removeAttribute("aria-invalid");
            control.removeAttribute("aria-describedby");
        }
    }
}

// Marca todos los campos que vienen en errors y lleva el foco al primero (según el orden del formulario).
// Los campos que no están en errors quedan sin error. Devuelve true si se ha mostrado algún error.
function showErrors(errors) {
    clearErrors();

    if (!errors || typeof errors !== "object") {
        return false;
    }

    // Se pasan las claves a las del contrato y se descartan los mensajes vacíos.
    const normalized = {};
    for (const field in errors) {
        const key = getFieldKey(field);
        const text = normalizeMessage(errors[field], key);
        if (text !== "") {
            normalized[key] = text;
        }
    }

    // Primero los campos conocidos, en el orden del formulario; después cualquier otro.
    const keys = FIELD_ORDER.filter((key) => key in normalized)
        .concat(Object.keys(normalized).filter((key) => !FIELD_ORDER.includes(key)));

    let focused = false;
    for (const key of keys) {
        setFieldError(key, normalized[key]);
        if (!focused) {
            const control = getFieldControls(key).find((c) => !c.disabled);
            if (control) {
                control.focus();
                focused = true;
            }
        }
    }

    return keys.length > 0;
}

// Quita el error de todos los campos del formulario.
function clearErrors() {
    for (const key of FIELD_ORDER) {
        if (getFieldControls(key).length > 0) {
            setFieldError(key, "");
        }
    }
    for (const control of document.querySelectorAll("#userForm .is-invalid")) {
        control.classList.remove("is-invalid");
        control.removeAttribute("aria-invalid");
        control.removeAttribute("aria-describedby");
    }
}

// Adaptador para las funciones on… que devuelven el resultado de la validación
// en vez de llamar a setFieldError, o que esperan el texto en lugar del input.
// No modifica su código: solo envuelve la función para que su resultado llegue a D1.
function adaptFieldHandler(name, key) {
    const original = globalThis[name];
    if (typeof original !== "function" || original.adaptedByD1) {
        return;
    }

    const adapted = function (input) {
        let result = original.call(this, input);
        if (result === undefined) {
            return result; // Cumple el contrato: ya ha llamado a setFieldError.
        }
        if (input && typeof input === "object" && "value" in input) {
            result = original.call(this, input.value);
        }
        setFieldError(key, result);
        return result;
    };
    adapted.adaptedByD1 = true;
    globalThis[name] = adapted;
}

adaptFieldHandler("onNameChange", "name");
adaptFieldHandler("onAgeInput", "age");
adaptFieldHandler("onCardInput", "cardNumber");
adaptFieldHandler("onExpiryInput", "expiry");
adaptFieldHandler("onCvvInput", "cvv");
adaptFieldHandler("onHobbyChange", "hobbies");
adaptFieldHandler("onFoodChange", "food");
adaptFieldHandler("onFlavorChange", "flavor");

/* ===== Pruebas D1 (fase 1, en la consola del navegador con el index.html de B1) =====
showErrors({ age: "Introduce una edad mayor que 0", cvv: "Debe tener exactamente 3 dígitos" });
// → edad y CVV en rojo con su mensaje, el foco en Edad
setFieldError("age", "");
// → solo queda el error del CVV
showErrors({ hobbies: "Elige al menos una afición", food: "Elige una comida" });
// → todas las casillas y radios marcados, el foco en la primera afición
setFieldError("cvv", "numero digitos");
// → muestra "Debe tener exactamente 3 dígitos"
clearErrors();
// → el formulario queda sin errores
*/


// ===== D2: Botón Crear, modal de verificación y mensajes =====


// ===== INICIALIZACIÓN =====
document.addEventListener("DOMContentLoaded", () => {
    // Aquí se inicializarán los usuarios, la tabla y los listeners en la integración
});