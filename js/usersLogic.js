// Lógica pura: ninguna función de este archivo puede acceder al DOM.

// ===== A1: Validación de datos personales y preferencias =====


// ===== A2: Validación de la tarjeta de crédito =====


// ===== A3: Formatos y máscara =====


// ===== A4: Datos iniciales, sabores, validación completa y creación =====


const initialUsers = [
    {
        id: 1,
        name: "Ana López García",
        age: 34,
        country: "España",
        hobbies: ["Tenis", "Viajar"],
        food: "Pizza",
        flavor: "Margarita",
        card: { number: "4539148803436467", expiry: "08/28" }
    },
    {
        id: 2,
        name: "Carlos Martín Ruiz",
        age: 27,
        country: "Portugal",
        hobbies: ["Cocina", "Caminar"],
        food: "Hamburguesa",
        flavor: "Vegana",
        card: { number: "5425233430109903", expiry: "11/27" }
    }
];

const flavorsByFood = {
    Pizza: ["Barbacoa", "Cuatro quesos", "Margarita"],
    Hamburguesa: ["Clásica", "Pollo", "Vegana"],
    Ensalada: ["César", "Griega", "Mixta"]
};

function getFlavors(food) {
    return flavorsByFood[food] || [];
}

function validateUser(data, today) {
    const errors = {};

    const checks = {
        name: validateName(data.name),
        age: validateAge(data.age),
        country: validateCountry(data.country),
        hobbies: validateHobbies(data.hobbies),
        food: validateFood(data.food),
        flavor: validateFlavor(data.flavor, data.food),
        cardNumber: validateCardNumber(data.cardNumber),
        expiry: validateExpiry(data.expiry, today),
        cvv: validateCvv(data.cvv)
    };

    for (const field in checks) {
        if (checks[field] !== "") {
            errors[field] = checks[field];
        }
    }

    return errors;
}

function nextId(users) {
    let max = 0;
    for (const user of users) {
        if (user.id > max) {
            max = user.id;
        }
    }
    return max + 1;
}

function createUser(users, data) {
    const user = {
        id: nextId(users),
        name: data.name,
        age: Number(data.age),
        country: data.country,
        hobbies: data.hobbies,
        food: data.food,
        flavor: data.flavor,
        card: { number: data.cardNumber, expiry: data.expiry }
    };

    users.push(user);
    return user;
}

// ===== Pruebas A4 =====
/* console.assert(getFlavors("Pizza").length === 3, "getFlavors Pizza");
console.assert(getFlavors("").length === 0, "getFlavors sin comida");

console.assert(nextId([]) === 1, "nextId vacío");
console.assert(nextId(initialUsers) === 3, "nextId iniciales");

const pruebaUsers = [];
const nuevo = createUser(pruebaUsers, {
    name: "Marta Ruiz Soler", age: "29", country: "España",
    hobbies: ["Tenis", "Viajar"], food: "Pizza", flavor: "Cuatro quesos",
    cardNumber: "4539148803436467", expiry: "08/28", cvv: "123"
});
console.assert(nuevo.id === 1, "createUser id");
console.assert(nuevo.age === 29, "createUser edad numérica");
console.assert(nuevo.cvv === undefined, "createUser sin cvv");
console.assert(pruebaUsers.length === 1, "createUser añade al array"); */