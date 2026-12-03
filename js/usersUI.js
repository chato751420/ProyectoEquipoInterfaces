let users = []; // Se rellena con una copia de initialUsers al cargar la página

// ===== B1: Delegación de eventos, readForm y resetForm =====


// ===== B2: Nombre y edad en tiempo real =====


// ===== B3: Tarjeta, caducidad y CVV en tiempo real =====


// ===== B4: Aficiones y casilla Todas =====


// ===== B5: Comida y sabores del datalist =====

function onFoodChange(radio) {
  const food = radio.value;
  const flavorInput = document.getElementById('flavor');
  const flavorList = document.getElementById('flavorList');

  const foodError = validateFood(food);
  setFieldError('food', foodError);

  const flavors = getFlavors(food);
  const fragment = document.createDocumentFragment();

  flavors.forEach((flavor) => {
    const option = document.createElement('option');
    option.value = flavor;
    fragment.appendChild(option);
  });

  flavorList.replaceChildren(fragment);

  flavorInput.value = '';
  flavorInput.disabled = flavors.length === 0;
  setFieldError('flavor', '');
}

function onFlavorChange(input) {
  const selectedRadio = document.querySelector('#userForm input[name="food"]:checked');
  const food = selectedRadio ? selectedRadio.value : '';

  const flavorError = validateFlavor(input.value, food);
  setFieldError('flavor', flavorError);
}


// ===== C1: Renderizado de tabla y usuarios iniciales =====


// ===== C2: Añadir fila y total de usuarios =====


// ===== D1: Mostrar y quitar errores de validación =====


// ===== D2: Botón Crear, modal de verificación y mensajes =====


// ===== INICIALIZACIÓN =====
document.addEventListener("DOMContentLoaded", () => {
    // Aquí se inicializarán los usuarios, la tabla y los listeners en la integración
});