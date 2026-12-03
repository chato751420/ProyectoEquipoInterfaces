// Lógica pura: ninguna función de este archivo puede acceder al DOM.

// ===== A1: Validación de datos personales y preferencias =====
const ejemploUser = {
name: "Marta Ruiz Soler", age: "29", country: "España",
hobbies: ["Tenis", "Viajar"], // sin "Todas"
food: "Pizza", flavor: "Cuatro quesos",
cardNumber: "4539148803436467", expiry: "08/28", cvv: "123"
}

function validateName(text){
  const textTrim = (text || "").trim();
  
  if(textTrim !== "" && textTrim.length >= 7 && !/\d/.test(textTrim) && textTrim.split(/\s+/).length >= 2){
    return "";
  }
  return "Introduce nombre y apellido (7 caracteres minimos sin numeros";
}

function validateAge(text){
  const textTrim = (text || "").trim();
  
  const number = Number(textTrim);
  if(Number.isNaN(number) || !Number.isInteger(number) || number <= 0 || !/^\d+$/.test(textTrim)){
    return "Introduce una edad mayor que 0";
  }
  return "";
}

function validateCountry(text){
  const textTrim = (text || "").trim();
  return textTrim === "" ? "Seleciona un país" : "";
}

function validateHobbies(hobbies){
  if(!Array.isArray(hobbies) || hobbies.length === 0){
    return "Selecciona al menos una aficion";
  }
  return "";
}

function validateFood(food){
  const foodsAvailable = ["Pizza", "Hamburguesa", "Ensalada"];
  if(food !== null && foodsAvailable.includes(food)){
    return "";
  }
  return "Selecciona una comida";
}
function validateFlavor(flavor, food){
  const flavorTrim = (flavor || "").trim();
    if (flavorTrim === "") {
        return "Elige un saborcito riquito riquito";
    }

    const availableFlavors = getFlavors(food);
  
    if (!availableFlavors.includes(flavorTrim)) {
        return "El sabor no corresponde a la comida seleccionada";
    }

    return "";
  
}



// ===== A2: Validación de la tarjeta de crédito =====


// ===== A3: Formatos y máscara =====


// ===== A4: Datos iniciales, sabores, validación completa y creación =====
