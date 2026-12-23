// NOTA: Explora diferentes sintaxis de bucles para resolver los ejercicios

// 1. Crea un bucle que imprima los números del 1 al 20

// for
console.log("----------- FOR -----------");

for (let num = 1; num <= 10; num++) {
    console.log(`Numero: ${num}`);
}

// while
console.log("----------- WHILE -----------");

let num = 1;

while (num <= 10) {
    console.log(`Numeros: ${num}`);
    num++;
}

// do...while
console.log("----------- DO...WHILE -----------");

num = 1;

do {
    console.log(`Numeros: ${num}`);
    num++;
} while (num <= 10);

// for...of
console.log("----------- FOR...OF -----------");

let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let [num, numero] of numeros.entries()) {
    console.log(`Numeros Iterables: ${num}, Número Array: ${numero}`);
}

// 2. Crea un bucle que sume todos los números del 1 al 100 y muestre el resultado

// for
console.log("----------- FOR -----------");

let suma = 0;

for (let num = 1; num <= 100; num++) {
    let anterior = suma;
    suma += num;
    console.log(`${num}: ${anterior} + ${num} = ${suma}`);
}

console.log(`Total de la suma de los números del 1 al 100: ${suma}`);

// while
console.log("----------- WHILE -----------");

suma = 0;
num = 1

while (num <= 100) {
    let anterior = suma;
    suma += num;
    console.log(`${num}: ${anterior} + ${num} = ${suma}`);
    num++;
}

console.log(`Total de la suma de los números del 1 al 100: ${suma}`);


// do...while
console.log("----------- DO...WHILE -----------");

suma = 0;
num = 1;

do {
    let anterior = suma;
    suma += num;
    console.log(`${num}: ${anterior} + ${num} = ${suma}`);
    num++;
} while (num <= 100);

console.log(`Total de la suma de los números del 1 al 100: ${suma}`);

// for...of
console.log("----------- FOR...OF -----------");

numeros = Array.from({ length: 100 }, (_, i) => i + 1);
console.log(numeros);

suma = 0;

for (const [num, numero] of numeros.entries()) {
    const anterior = suma;
    suma += numero;
    console.log(`${num + 1}: ${anterior} + ${numero} = ${suma}`);
}

// 3. Crea un bucle que imprima todos los números pares entre 1 y 50

// for
console.log("----------- FOR -----------");

let contador = 0;

for (let numPar = 1; numPar <= 50; numPar++) {
    if (numPar % 2 === 0) {
        contador++;
        console.log(`${contador} -> ${numPar}`);
    }
}

// while
console.log("----------- WHILE -----------");

contador = 0;
numPar = 0;

while (numPar <= 50) {
    if (numPar % 2 === 0) {
        contador++;
        console.log(`${contador} -> ${numPar}`);
    }
    numPar++;
}

// do...While
console.log("----------- DO...WHILE -----------");

contador = 0;
numPar = 0;

do {
    if (numPar % 2 === 0) {
        contador++;
        console.log(`${contador} -> ${numPar}`);
    }
    numPar++;
} while (numPar <= 50);

// for...of
console.log("----------- FOR...OF -----------");

numeros = Array.from({ length: 50 }, (_, i) => i + 1);
console.log(numeros);

contador = 0;

for (const numPar of numeros) {
    if (numPar % 2 === 0) {
        contador++;
        console.log(`${contador} -> ${numPar}`);
    }
}

// 4. Dado un array de nombres, usa un bucle para imprimir cada nombre en la consola

const nombres = ["Sofía", "Mateo", "Valentina", "Lucas", "Camila", "Sebastián", "Isabella", "Tomás", "Mariana", "Nicolás"];

// for
console.log("----------- FOR -----------");

for (let nombre = 0; nombre < nombres.length; nombre++) {
    console.log(`${nombre}: ${nombres[nombre]}`);
}

// while
console.log("----------- WHILE -----------");

let nombre = 0;

while (nombre < nombres.length) {
    console.log(`${nombre}: ${nombres[nombre]}`);
    nombre++;
}

// do...While
console.log("----------- DO...WHILE -----------");

nombre = 0;

do {
    console.log(`${nombre}: ${nombres[nombre]}`);
    nombre++;
} while (nombre < nombres.length);

// for...of
console.log("----------- FOR...OF -----------");

let indice = 0;

for (const nombre of nombres) {
    console.log(`${indice}: ${nombre}`);
    indice++;
}

// 5. Escribe un bucle que cuente el número de vocales en una cadena de texto

// for
console.log("----------- FOR -----------");

const texto = "Aprender programación paso a paso ayuda a entender cómo funciona cada línea de código en la práctica.";
const vocales = "aeiouáéíóúü";

let contador1 = 0;

for (let i = 0; i < texto.length; i++) {
    const caracter = texto[i];
    const letra = caracter.toLowerCase();

    if (vocales.includes(letra)) {
        contador1++;
        console.log(`Posición ${i} (#${contador1}): "${caracter}"`);
    }
}
console.log(`Total de vocales: ${contador1}`);

// while
console.log("----------- WHILE -----------");

contador = 0;
let i = 0

while (i < texto.length) {
    const caracter = texto[i];
    const letra = caracter.toLowerCase();

    if (vocales.includes(letra)) {
        contador++;
        console.log(`Posición ${i} (#${contador1}): "${caracter}"`);
    }

    i++;
}

console.log(`Total de vocales: ${contador1}`);

// do...While
console.log("----------- DO...WHILE -----------");

contador = 0;
i = 0;

do {
    const caracter = texto[i];
    const letra = caracter.toLowerCase();

    if (vocales.includes(letra)) {
        contador++;
        console.log(`Posición ${i} (#${contador}): "${caracter}"`);
    }

    i++;
} while (i < texto.length);

// for...of
console.log("----------- FOR...OF -----------");

let posicion = 0;
let contadorVocales = 0;

for (const caracter of texto) {
    const letra = caracter.toLowerCase();

    if (vocales.includes(letra)) {
        contadorVocales++;
        console.log(`Posición ${posicion} (#${contadorVocales}): "${caracter}"`);
    }
    posicion++;
}

console.log(`Total de vocales: ${contadorVocales}`);

// 6. Dado un array de números, usa un bucle para multiplicar todos los números y mostrar el producto

// for
console.log("----------- FOR -----------");

const numerosM = [3, 4, 5, 6, 7, 8, 9, 10, 1, 2];
let producto = 1;

for (let i = 0; i < numerosM.length; i++) {
    const numero = numerosM[i];
    const anterior = producto;
    producto *= numero; 
    console.log(`Posición: (${i}), Elemento: (${numero}) -> ${anterior} x ${numero} = ${producto}`);
}

console.log(`Producto total: ${producto}`);

// while
console.log("----------- WHILE -----------");

producto = 1;
i = 0;

while (i < numerosM.length) {
    const numero = numerosM[i];
    const anterior = producto;
    producto *= numero;
    console.log(`Posición: (${i}), Elemento: (${numero}) -> ${anterior} x ${numero} = ${producto}`);
    i++;
}

console.log(`Producto total: ${producto}`);

// do...While
console.log("----------- DO...WHILE -----------");

producto = 1;
i = 0;

do {
    const numero = numerosM[i];
    const anterior = producto;
    producto *= numero;
    console.log(`Posición: (${i}), Elemento: (${numero}) -> ${anterior} x ${numero} = ${producto}`);
    i++;
} while (i < numerosM.length);

console.log(`Producto total: ${producto}`);

// for...of
console.log("----------- FOR...OF -----------");

producto = 1;
i = 0;

for (const numero of numerosM) {
    const anterior = producto;
    producto *= numero;
    console.log(`Posición: (${i}), Elemento: (${numero}) -> ${anterior} x ${numero} = ${producto}`);
    i++;
}

console.log(`Producto total: ${producto}`);

// 7. Escribe un bucle que imprima la tabla de multiplicar del 5

// for
console.log("----------- FOR -----------");

console.log("TABLA DE MULTIPLICAR DEL 5");

const numTabla = 5;

for (let i = 1; i <= 10; i++) {
    const multiplicacion = numTabla * i;
    console.log(`${numTabla} x ${i} = ${multiplicacion}`);
}

// while
console.log("----------- WHILE -----------");

i = 1;

while (i <= 10) {
    const multiplicacion = numTabla * i;
    console.log(`${numTabla} x ${i} = ${multiplicacion}`);
    i++;
}

// do...While
console.log("----------- DO...WHILE -----------");

i = 1;

do {
    const multiplicacion = numTabla * i;
    console.log(`${numTabla} x ${i} = ${multiplicacion}`);
    i++;
} while (i <= 10);

// for...of
console.log("----------- FOR...OF -----------");

const numerosMt = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (const numero of numerosMt) {
    const multiplicacion = numTabla * numero;
    console.log(`${numTabla} x ${numero} = ${multiplicacion}`);
}

// 8. Usa un bucle para invertir una cadena de texto

// for
console.log("----------- FOR -----------");

const texto2 = "El código limpio facilita leer, mantener y depurar cualquier programa.";

let invertidoFor = "";

for (let i = texto2.length - 1; i >= 0; i--) {
    invertidoFor += texto2[i];
}

console.log(invertidoFor);

// while
console.log("----------- WHILE -----------");

i = texto2.length - 1; 
let invertidoWhile = "";

while (i >= 0) {
    invertidoWhile += texto2[i];
    i--;
}

console.log(invertidoFor);

// do...While
console.log("----------- DO...WHILE -----------");

i = texto2.length - 1;
let invrtidoDoWhile = "";

do {
    invertidoWhile += texto2[i];
    i--;
} while (i >= 0);

console.log(invertidoFor);

// for...of
console.log("----------- FOR...OF -----------");

texto2;

let invertidoForOf = "";

for (const caracter of texto2) {
    invertidoForOf = caracter + invertidoForOf;
}

console.log(invertidoForOf);

// 9. Usa un bucle para generar los primeros 10 números de la secuencia de Fibonacci

// for
console.log("----------- FOR -----------");

const n = 10;
const serie = [0, 1];
let anterior = 0;
let actual = 1;

for (let i = 2; i < n; i++) {
    const siguiente = anterior + actual;
    serie.push(siguiente);

    anterior = actual;
    actual = siguiente;
}

console.log(serie);

// while
console.log("----------- WHILE -----------");

n;
serie;
anterior = 0;
actual = 1;

while (serie.length < n) {
    const siguiente = anterior + actual;
    serie.push(siguiente);

    anterior = actual;
    actual = siguiente;
}

console.log(serie);

// do...While
console.log("----------- DO...WHILE -----------");

n;
const serieM = n >= 1 ? [0] : [];
if (n >= 2) serieM.push(1);

anterior = 0;
actual = 1;

if (n > 2) {
    do {
        const siguiente = anterior + actual;
        serieM.push(siguiente);

        anterior = actual;
        actual = siguiente;
    } while (serieM.length < n);
}

console.log(serieM);

// for...of
console.log("----------- FOR...OF -----------");

const serieS = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34];
let sumaTotal = 0;

for (const numero of serieS) {
    sumaTotal += numero;
    console.log(numero);
}

console.log(`Suma de la serie: ${sumaTotal}`);

// 10. Dado un array de números, usa un bucle para crear un nuevo array que contenga solo los números mayores a 10

// for
console.log("----------- FOR -----------");

const numerosMs = [4, 15, 10, 23, 8, 42, 11, 2, 99];

const mayoresA10 = [];

for (let i = 0; i < numeros.length; i++) {
    const numero = numeros[i];
    if (numero > 10) {
        mayoresA10.push(numero);
    }
}

console.log(mayoresA10); 

// while
console.log("----------- WHILE -----------");

mayoresA10;
i = 0;

while (i < numeros.length) {
    const numero = numeros[i];
    if (numero > 10) {
        mayoresA10.push(numero);
    }
    i++;
}

console.log(mayoresA10);


// do...While
console.log("----------- DO...WHILE -----------");

mayoresA10;
i = 0;

if (numeros.length > 0) {
    do {
        const numero = numeros[i];
        if (numero > 10) {
            mayoresA10.push(numero);
        }
        i++;
    } while (i < numeros.length);
}

console.log(mayoresA10); 

// for...of
console.log("----------- FOR...OF -----------");

mayoresA10;

for (const numero of numeros) {
    if (numero > 10) {
        mayoresA10.push(numero);
    }
}

console.log(mayoresA10); 