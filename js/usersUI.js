let users = []; // Se rellena con una copia de initialUsers al cargar la página

// ===== B1: Delegación de eventos, readForm y resetForm =====

// ===== B1 =====

function readForm() {
    const form = document.getElementById("userForm");

    const hobbies = Array.from(
        form.querySelectorAll('input[name="hobby"]:checked')
    )
        .filter((cb) => cb.id !== "hobbyAll")
        .map((cb) => cb.value);

    const selectedFood = form.querySelector('input[name="food"]:checked');

    return {
        name: form.querySelector("#name").value,
        age: form.querySelector("#age").value,
        country: form.querySelector("#country").value,
        hobbies,
        food: selectedFood ? selectedFood.value : "",
        flavor: form.querySelector("#flavor").value,
        cardNumber: form.querySelector("#cardNumber").value.replace(/\s+/g, ""),
        expiry: form.querySelector("#expiry").value,
        cvv: form.querySelector("#cvv").value,
    };
}

function resetForm() {
    const form = document.getElementById("userForm");
    form.reset();

    const flavorInput = document.getElementById("flavor");
    flavorInput.disabled = true;

    const flavorList = document.getElementById("flavorList");
    flavorList.innerHTML = "";
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("userForm");

    form.addEventListener("input", (e) => {
        const target = e.target;

        if (target.id === "age") {
            onAgeInput(target);
        } else if (target.id === "cardNumber") {
            onCardInput(target);
        } else if (target.id === "expiry") {
            onExpiryInput(target);
        } else if (target.id === "cvv") {
            onCvvInput(target);
        }
    });

    form.addEventListener("change", (e) => {
        const target = e.target;

        if (target.id === "name") {
            onNameChange(target);
        } else if (target.id === "country") {
            const error = validateCountry(target.value);
            setFieldError("country", error);
        } else if (target.name === "hobby") {
            onHobbyChange(target);
        } else if (target.name === "food") {
            onFoodChange(target);
        } else if (target.id === "flavor") {
            onFlavorChange(target);
        }
    });
});

// ===== B2: Nombre y edad en tiempo real =====


// ===== B3: Tarjeta, caducidad y CVV en tiempo real =====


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