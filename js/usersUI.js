let users = []; // Se rellena con una copia de initialUsers al cargar la página

// ===== B1: Delegación de eventos, readForm y resetForm =====


// ===== B2: Nombre y edad en tiempo real =====


// ===== B3: Tarjeta, caducidad y CVV en tiempo real =====


// ===== B4: Aficiones y casilla Todas =====


// ===== B5: Comida y sabores del datalist =====


// ===== C1: Renderizado de tabla y usuarios iniciales =====
function createUserRow(user) {
      const tr = document.createElement("tr");
      tr.dataset.id = user.id;

      const values = [
        user.id, user.name, user.age, user.country,
        user.hobbies.join(", "), user.food, user.flavor,
        maskCard(user.card.number)
      ];

      values.forEach(value => {
        const td = document.createElement("td");
        td.textContent = value;
        tr.appendChild(td);
      });
      return tr;
    }

    function renderTable(users) {
      const body = document.getElementById("usersBody");
      body.innerHTML = "";
      users.forEach(user => body.appendChild(createUserRow(user)));
      document.getElementById("usersCount").textContent = users.length;
    }


// ===== C2: Añadir fila y total de usuarios =====


// ===== D1: Mostrar y quitar errores de validación =====


// ===== D2: Botón Crear, modal de verificación y mensajes =====


// ===== INICIALIZACIÓN =====
document.addEventListener("DOMContentLoaded", () => {
    // Aquí se inicializarán los usuarios, la tabla y los listeners en la integración
});
