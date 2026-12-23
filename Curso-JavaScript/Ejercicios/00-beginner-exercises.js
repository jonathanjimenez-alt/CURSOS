// 1. Escribe un comentario en una línea

// ¡Hola JavaScript!, Esto es un comentario de una sola linea

// 2. Escribe un comentario en varias líneas

/*
    ¡Hola JavaScript!,
    Esto es
    un comentario
    de varias
    lineas.
*/

// 3. Declara variables con valores asociados a todos los datos de tipo primitivos

let greeting = "¡Hola!, Aprendiendo JavaScript." // String
let age = 20; // Number - Int
let price = 30.56; // Number - Float
let entrance = true; // Boolean - True
let noEntry = false; // Boolean - False
let lastName; // Undefined
let id = Symbol("id"); // Symbol
let longNumber = BigInt("234234234234"); // BigInt
let intentionalVoid = null; // null

// 4. Imprime por consola el valor de todas las variables

console.log("-------- Valor --------");

console.log(greeting);
console.log(age);
console.log(price);
console.log(entrance);
console.log(noEntry);
console.log(lastName);
console.log(id);
console.log(longNumber);
console.log(intentionalVoid);

// 5. Imprime por consola el tipo de todas las variables

console.log("-------- Tipo de Dato --------");

console.log(typeof greeting);
console.log(typeof age);
console.log(typeof price);
console.log(typeof entrance);
console.log(typeof noEntry);
console.log(typeof lastName);
console.log(typeof id);
console.log(typeof longNumber);
console.log(typeof intentionalVoid);

// 6. A continuación, modifica los valores de las variables por otros del mismo tipo

greeting = "¡Hola de Nuevo JavaScript!" // String
age = 50; // Number - Int
price = 499.9; // Number - Float
entrance = false; // Boolean - True
noEntry = true; // Boolean - False
lastName = undefined; // Undefined
id = Symbol("id_2"); // Symbol
longNumber = 48972947247239742937429372947n; // BigInt
intentionalVoid = null;

console.log("-------- Valor --------");

console.log(greeting);
console.log(age);
console.log(price);
console.log(entrance);
console.log(noEntry);
console.log(lastName);
console.log(id);
console.log(longNumber);
console.log(intentionalVoid);

// 7. A continuación, modifica los valores de las variables por otros de distinto tipo

greeting = 34
age = true
price = "499.9";
entrance = 344.78
noEntry = Symbol("1");
lastName = null; 
id = 122343543535353n; 
longNumber = undefined;
intentionalVoid = "null";

console.log("-------- Valor --------");

console.log(greeting);
console.log(age);
console.log(price);
console.log(entrance);
console.log(noEntry);
console.log(lastName);
console.log(id);
console.log(longNumber);
console.log(intentionalVoid);

console.log("-------- Tipo de Dato --------");

console.log(typeof greeting);
console.log(typeof age);
console.log(typeof price);
console.log(typeof entrance);
console.log(typeof noEntry);
console.log(typeof lastName);
console.log(typeof id);
console.log(typeof longNumber);
console.log(typeof intentionalVoid);

// 8. Declara constantes con valores asociados a todos los tipos de datos primitivos

const nombre = "Jonathan";
const edad = 20;
const heigh = 1.65;
const isStudenmt = true;
const id_person = Symbol("id");
const serialNumber = 2323232323n;
const isMarried = null;
const signature = undefined;

// 9. A continuación, modifica los valores de las constantes

/*
    nombre = undefined;
    edad = null;
    heigh = 20;
    isStudenmt = true;
    id_person = 232322323n;
    serialNumber = 1.65;
    isMarried = Symbol("id");
    signature = "Jonathan";
*/

// 10. Comenta las líneas que produzcan algún tipo de error al ejecutarse

/* 
    nombre = undefined;
    edad = null;
    heigh = 20;
    isStudenmt = true;
    id_person = 232322323n;
    serialNumber = 1.65;
    isMarried = Symbol("id");
    signature = "Jonathan";
*/