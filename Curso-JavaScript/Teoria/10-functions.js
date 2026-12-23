// Functions

// Simple

function myFunction () {
    console.log("!Hola, Función¡");
}
for (let i = 0; i < 5; i++) {
    myFunction();
}

console.log("....");

// Con Parametros

function myFunctionWithParams (name) {
    console.log(`¡Hola, ${name}!`);
}

myFunctionWithParams("Jonathan");
myFunctionWithParams("Andres");

console.log("....");

// Funciones Anónimas

const myFunc2 = function (name) {
    console.log(`¡Hola, ${name}!`);
}

myFunc2("Jonathan");

console.log("....");

// Arrow Functions

const myFunc3 = (name) => {
    console.log(`¡Hola, ${name}!`);
}

const myFunc4 = (name) => console.log(`¡Hola, ${name}!`);

myFunc3("Andres");
myFunc4("Jonathan");

console.log("....");

// Parámetros

function suma (a, b) {
    console.log(a + b);
}

suma(5, 10);
suma(5);
suma();

function defaultSuma (a = 0, b = 0) {
    console.log(a + b);
}

defaultSuma();
defaultSuma(5);
defaultSuma(5, 10);
defaultSuma(b = 5);

console.log("....");

// Retorno de Valores

function mult (a, b) {
    return a * b;
}

console.log(mult(5, 10));

let result = mult(5, 10);
console.log(result);

console.log("....");

// Funciones Anidadas

function extern () {
    console.log("Función Externa");
    function intern () {
        console.log("Función Interna");
    }
    intern();
}

extern();
// intern(); // Error por Scope

console.log("....");

// Funciones de Orden Superior

function applyFunc (func, param) {
    func(param);
}

applyFunc(myFunc4, "Función de orden superior");

console.log("....");

// forEach

let myArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

myArray.forEach(function (value) {
    console.log(value);
});

console.log("...");

myArray.forEach((value) => console.log(value));

console.log("...");

let mySet = new Set(["Jonathan", "Jimenez", "JAJA", 20, true, "jonathan@gmail.com"]);

mySet.forEach((value) => console.log(value));

console.log("...");

let myMap = new Map([
    ["name", "Jonathan"],
    ["email", "jonathan@gmail.com"],
    ["age", 37]
]);

myMap.forEach((value) => console.log(value));

