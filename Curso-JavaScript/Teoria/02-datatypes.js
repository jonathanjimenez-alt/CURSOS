// Cadena de Texto (String)

let name = "Jonathan Jimenez";
let alias = "JAJA";
let email = "jonathanjimenez@gmail.com";

// Números (Number)

let age = 20; // Entero - int
let height = 1.77; // Decimal - float

// Booleanos (Boolean)

let isStudent = true;
let isTeacher = false;

// No Definido (Undefined)

let undefinedValue;
console.log(undefinedValue);

// Ausencia de Valor Intencional (Null)

let nullValue = null;

// Identificador de Symbolo (Symbol)

let mySimbolo = Symbol("identificadorSimbolo");
console.log(mySimbolo.description);

// Número ExtraLargo (BigInt)

let numeroLargo = BigInt("29802842042482048275357238385637896532948532853456738476387653253498349285");
let numeroLargo2 = 4545455n;

/*------------------------ Tipo de Dato ---------------------------*/
console.log("----------- Tipos de Datos -----------");
console.log(typeof name); // String
console.log(typeof alias); // String
console.log(typeof email); // String

console.log(typeof age); // Number - Int
console.log(typeof height); // Number - Float

console.log(typeof isStudent); // Boolean - True
console.log(typeof isTeacher); // Boolean - False

console.log(typeof undefinedValue); // Undefined
console.log(typeof mySimbolo); // Symbol
console.log(typeof numeroLargo); // BigInt