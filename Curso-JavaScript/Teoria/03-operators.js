// Operadores 

// Operadores Aritmeticos

let a = 5;
let b = 10;

console.log(a + b); // Suma
console.log(a - b); // Resta
console.log(a * b); // Multiplicación
console.log(a / b); // División

console.log(a % b); // Módulo
console.log(a ** b); // Exponente

a++; // Incremento
console.log(a); 

b--; // Decremento
console.log(b); 

// Operadores de Asignación

let myVarible = 2; 
console.log(myVarible);

myVarible += 2;
console.log(myVarible);

myVarible -= 2;
console.log(myVarible);

myVarible *= 2;
console.log(myVarible);

myVarible /= 2;
console.log(myVarible);

myVarible %= 2;
console.log(myVarible);

myVarible **= 2;
console.log(myVarible);

// Operadores de Comparación

// Truthy  values (valores verdaderos)
/*
    Todos los numeros positivos y negativos menos el cero
    Todas las cadenas de texto menos las vacías
    Boolean True
*/

// Falsy values (valores falsos)
/*
    0
    on
    null
    undefined
    NaN
    Boolean false
    Cadenas de Texto vacías
*/

console.log(a > b); // Mayor Que
console.log(a < b); // Menor Que
console.log(a >= b); // Mayor o Igual que
console.log(a <= b); // Menor o Igual Que
console.log(a == b); // Igual
console.log(a === b); // Estrictamente Igual o Igualdad Por Identidad (Por Tipo y Valor)
console.log(a != b); // Diferente de
console.log(a !== b); // Diferente Por Identidad 

console.log("....");

// Operadores Lógicos

// and (&&) 
console.log(5 > 10 && 15 > 20);
console.log(5 < 10 && 15 < 20);
console.log(5 < 10 && 15 > 20);
console.log(5 < 10 && 15 < 20 && 30 > 40);

console.log("...");

// or (||)
console.log(5 > 10 || 15 > 20);
console.log(5 < 10 || 15 < 20);
console.log(5 < 10 || 15 > 20);
console.log(5 < 10 || 15 < 20 || 30 > 40);

console.log(5 < 10 && 15 < 20 || 30 < 40);

console.log("...");

// not (!)
console.log(!(5 > 10 && 15 > 20));
console.log(!(5 > 10 || 15 > 20));

console.log(!(5 > 10) && 15 > 20);
console.log(!(5 < 10) || 15 > 20);

// Operadores Ternarios

const isRaining = true;

!isRaining ? console.log("Esta Lloviendo"): console.log("No Esta Lloviendo");