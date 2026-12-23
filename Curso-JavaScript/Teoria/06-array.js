// Arrays

// Declaración

let myArray = [];
let myArray2 = new Array();

console.log(myArray);
console.log(myArray2);

// Inicializacion

myArray = [2];
myArray2 = new Array(2);

console.log(myArray);
console.log(myArray2);

myArray = [1, 2, 3, 4];
myArray2 = new Array(1, 2, 3, 4);

console.log(myArray);
console.log(myArray2);

myArray = ["Jonathan", "Jimenez", "JAJA", 20, true];
myArray2 = new Array("Jonathan", "Jimenez", "JAJA", 20, true);

console.log(myArray);
console.log(myArray2);

// Adicion de Valores

myArray2 = new Array(3);
myArray2[0] = "Jonathan";
myArray2[1] = "Jimenez";
myArray2[2] = "JAJA";

console.log(myArray2);

myArray = [];
myArray[0] = "Jonathan";
myArray[1] = "Jimenez";

console.log(myArray);

console.log("------------- Métodos Comunes -------------")

// Métodos Comunes

myArray = [];

// Push y Pop
// Push
myArray.push("Jonathan");
myArray.push("Jimenez");
myArray.push("JAJA");
myArray.push("20");

console.log(myArray);

// Pop
console.log(myArray.pop());
console.log(myArray.pop());

console.log(myArray);

// shift y unshift
// Shift
myArray.shift();
console.log(myArray);

// Unshift
myArray.unshift("Jonathan", "JAJA");
console.log(myArray);

// Lenght
console.log(myArray.length);

// Clear
// Formas Para borrar un array
// myArray = []; Inicializar de nuevo el Array

myArray.length = 0;
//console.log(myArray); // No recomendado

// Slice
myArray = ["Jonathan", "Jimenez", "JAJA", 20, true];
console.log(myArray);

let myNewArray = myArray.slice(0, 2);
console.log(myNewArray);

// splice splice(start, deleteCount, item1, item2, ...)
myArray.splice(0, 2);
console.log(myArray);

myArray = ["Jonathan", "Jimenez", "JAJA", 20, true];

myArray.splice(1, 2, "Nueva Entrada");
console.log(myArray);
