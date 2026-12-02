
// =====================================================
// FUNCIONES PROVISIONALES DEL EQUIPO A
// Se sustituirán por las definitivas durante la integración
// =====================================================


// A3 - Capitalizar palabras
function capitalizeWords(text) {

    return text
        .toLowerCase()
        .replace(/(^|\s)(\p{L})/gu, (match, space, letter) => {
            return space + letter.toLocaleUpperCase("es");
        });
}


// A3 - Dejar solamente números
function onlyDigits(text) {

    return text.replace(/\D/g, "");
}


// A1 - Validar nombre
function validateName(text) {

    if (text.trim() === "") {
        return "El nombre es obligatorio.";
    }

    // Permite letras, espacios, guiones y apóstrofes
    const namePattern = /^[\p{L}]+(?:[ '-][\p{L}]+)*$/u;

    if (!namePattern.test(text.trim())) {
        return "El nombre no puede contener números ni símbolos.";
    }

    return "";
}


// A1 - Validar edad
function validateAge(text) {

    if (text.trim() === "") {
        return "La edad es obligatoria.";
    }

    const age = Number(text);

    if (!Number.isInteger(age) || age <= 0) {
        return "Introduce una edad mayor que 0.";
    }

    return "";
}


// =====================================================
// D1 PROVISIONAL - MOSTRAR Y QUITAR ERRORES
// =====================================================

function setFieldError(field, message) {

    const input = document.getElementById(field);
    const errorElement = document.getElementById(field + "Error");

    if (!input || !errorElement) {
        return;
    }

    if (message !== "") {

        input.classList.add("is-invalid");
        input.classList.remove("is-valid");

        errorElement.textContent = message;

    } else {

        input.classList.remove("is-invalid");
        input.classList.add("is-valid");

        errorElement.textContent = "";
    }
}


// =====================================================
// B2 - NOMBRE Y EDAD EN TIEMPO REAL
// =====================================================


// Validar y formatear el nombre
function onNameChange(input) {

    input.value = capitalizeWords(input.value);

    const error = validateName(input.value);

    setFieldError("name", error);
}


// Validar y formatear la edad
function onAgeInput(input) {

    input.value = onlyDigits(input.value);

    const error = validateAge(input.value);

    setFieldError("age", error);
}


// =====================================================
// B1 PROVISIONAL - DELEGACIÓN DE EVENTOS
// =====================================================

const userForm = document.getElementById("userForm");


// Escuchar cambios en los campos
userForm.addEventListener("input", function(event) {

    const input = event.target;

    if (input.id === "name") {
        onNameChange(input);
    }

    if (input.id === "age") {
        onAgeInput(input);
    }

});


// =====================================================
// PRUEBA DEL FORMULARIO
// =====================================================

userForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const nameInput = document.getElementById("name");
    const ageInput = document.getElementById("age");

    // Volver a validar ambos campos
    onNameChange(nameInput);
    onAgeInput(ageInput);

    const nameError = validateName(nameInput.value);
    const ageError = validateAge(ageInput.value);

    const successMessage = document.getElementById("successMessage");

    if (nameError === "" && ageError === "") {

        successMessage.classList.remove("d-none");

    } else {

        successMessage.classList.add("d-none");

        // Llevar el foco al primer campo incorrecto
        if (nameError !== "") {
            nameInput.focus();
        } else {
            ageInput.focus();
        }
    }

});
