let users = []; // Se rellena con una copia de initialUsers al cargar la página

// ===== B1: Delegación de eventos, readForm y resetForm =====


// ===== B2: Nombre y edad en tiempo real =====


// ===== B3: Tarjeta, caducidad y CVV en tiempo real =====


// ===== B4: Aficiones y casilla Todas =====


// ===== B5: Comida y sabores del datalist =====


// ===== C1: Renderizado de tabla y usuarios iniciales =====


// ===== C2: Añadir fila y total de usuarios =====

function addUserRow(user) {
    const tabla = document.querySelector("#usersBody");
    const contador = document.querySelector("#usersCount");

    let tr = document.createElement("tr");
    tr.dataset.id = user.id;

    const hobbies = user.hobbies.join(", ");
    const cardNumber = maskCard(user.card.number);

    const datos = [
        user.name,
        user.age,
        user.country,
        hobbies,
        user.food,
        user.flavor,
        cardNumber,
        user.card.expiry
    ];

    datos.forEach(dato =>{
        const td = document.createElement("td");
        td.textContent = dato;
        tr.appendChild(td);
    });

    tabla.appendChild(tr);

    const total = tabla.querySelectorAll("tr").length;
    contador.textContent = total;
}

// ===== D1: Mostrar y quitar errores de validación =====


// ===== D2: Botón Crear, modal de verificación y mensajes =====


// ===== INICIALIZACIÓN =====
document.addEventListener("DOMContentLoaded", () => {
    // Aquí se inicializarán los usuarios, la tabla y los listeners en la integración
});