// Strings

// Concatenación de Cadenas

let myName = "Jonathan";
let greeting = "Hola, " +  myName;

console.log(greeting);
console.log(typeof greeting);

// Longitud

console.log(greeting.length);

// Acceso a Caracteres
console.log(greeting[0]);
console.log(greeting[13]);

// Metodos Comunes
console.log(greeting.toUpperCase());
console.log(greeting.toLowerCase());
console.log(greeting.indexOf("Jonathan"));
console.log(greeting.indexOf("Hola"));
console.log(greeting.includes("Jonathan"));
console.log(greeting.includes("Hola"));
console.log(greeting.slice(2, 11));
console.log(greeting.replace("Jonathan", "Andres"));

// Template Literals
let message = `Hola, este es el curso 
de JavaScript`;

console.log(message);

let email = "jonathan@gmail.com";

console.log(`Hola, ${myName}!, Tu email es: ${email}`);