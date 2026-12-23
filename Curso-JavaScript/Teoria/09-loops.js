// Loops o Bucles

// For (inicialización, condición, incremento)
console.log("--------- Bucle For ---------");

for (let i = 0; i <= 5; i++) {
    let nombre = "Jonathan";
    console.log(`Hola ${nombre}`);
}

console.log("-------------");

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

for (let i = 0; i < numbers.length; i++) {
    console.log(`Posición de "i": ${i}, y Posición de Numeros: ${numbers[i]}`);
}


// While 
/*
    Inicialización

    while (Condición) {
        Incremento
    }
*/
console.log("--------- Bucle While ---------");

let i = 0;
let nombre = "Jonathan";

while (i < 5) {
    console.log(`Hola ${nombre}`);
    i++;
}

console.log("-------------");

numbers;

i = 0;

while (i < numbers.length) {
    console.log(`Posición de "i": ${i}, y Posición de Numeros: ${numbers[i]}`);
    i++;
}

// Do While 
/*
    Inicialización

    do {
        Incremento
    } while (Condición);
*/
console.log("--------- Bucle Do While ---------");

i = 0;
nombre = "Jonathan";

do {
    console.log(`Hola ${nombre}`);
    i++;
} while (i < 5);

console.log("-------------");

numbers;
i = 0;

do {
    console.log(`Posición de "i": ${i}, y Posición de Numeros: ${numbers[i]}`);
    i++;
} while (i < numbers.length);

// For...of (Recorre valores directamente, sin índice ni incremento manual)
/*
    for (variable of iterable) {
        Código a ejecutar con cada valor
    }
*/

console.log("--------- Bucle For of ---------");

let myArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
let mySet = new Set(["Jonathan", "Jimenez", "JAJA", 20, true, "jonathan@gmail.com"]);
let myMap = new Map([
    ["name", "Jonathan"],
    ["email", "jonathan@gmail.com"],
    ["age", 37]
]);
let myString = "¡Hola, JavaScript!"

// Iteraciones

for (let valor of myArray) {
    console.log(`${valor}`);
}

console.log("-------------");

for (let valor of mySet) {
    console.log(`${valor}`);
}

console.log("-------------");

for (let valor of myMap) {
    console.log(`${valor}`);
}

console.log("-------------");

for (let valor of myString) {
    console.log(`${valor}`);
}

// Buenas Prácticas

// Break y Continue
for (let i = 0; i <= 10; i++) {
    if (i == 5) {
        continue;
    } else if (i == 7) {
        break;
    }

    console.log(`Hola ${i}`);
}
