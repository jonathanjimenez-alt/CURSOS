// 1. Concatena dos cadenas de texto

let greeting = "Hola";
let name = "JavaScript"; 

let message = "¡" + greeting + ", " + name + "!";

console.log(message);

// 2. Muestra la longitud de una cadena de texto

console.log(message.length);

// 3. Muestra el primer y último carácter de un string

// Primer Caracter
console.log(name[0]);

// Ultimo Caracter
console.log(name.slice(-1));
console.log(name.at(-1));

// 4. Convierte a mayúsculas y minúsculas un string

console.log(message.toUpperCase()); // Mayúsculas
console.log(message.toLowerCase()); // Minúsculas

// 5. Crea una cadena de texto en varias líneas

let string = `
    ¡Hola!,
    Este es el curso de 
    JavaScript, Bienvenido!!!.
`;

// 6. Interpola el valor de una variable en un string

let name2 = "Jonathan";

string = `
    ¡Hola! ${name2},
    Este es el curso de 
    JavaScript, Bienvenido!!!.
`;

// 7. Reemplaza todos los espacios en blanco de un string por guiones

string = `   ¡Hola! ${name2},  Este es el curso de   JavaScript, Bienvenido!!!.  `;

console.log(string.replace(" ", "-")); // Reemplaza solo la primera coincidencia
console.log(string.replaceAll(" ", "-")); // Reemplaza todas las coincidencias

// 8. Comprueba si una cadena de texto contiene una palabra concreta

let search = string.includes("curso");
console.log(search);

// 9. Comprueba si dos strings son iguales

let string1 = "JavaScript";
let string2 = "javascript";

let coincidencia = string1 == string2 ? console.log("Son Iguales") : console.log("No Son Iguales");

// 10. Comprueba si dos strings tienen la misma longitud

let sameLength = string1.length == string2.length ? console.log("Misma Longitud") : console.log("No tienen la misma Longitud");