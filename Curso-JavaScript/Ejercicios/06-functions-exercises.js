// 1. Crea una función que reciba dos números y devuelva su suma
let num1 = 34;
let num2 = 54;

console.log("------- SIMPLE -------");

// Simple 
function suma1 () {
    console.log(num1 + num2);
}

suma1(num1, num2);

console.log("------- CON PARÁMETROS -------");

// Con Parámetros
function suma2 (num1, num2) {
    let resultado = num1 + num2;
    return `El total de la suma ${num1} + ${num2} = ${resultado}`;
}

let resultado1 = suma2(num1, num2);
console.log(resultado1);

console.log("------- ARROW FUNCTION -------");

// Arrow Function
const suma3 = (num1, num2) => console.log(`El total de la suma ${num1} + ${num2} = ${num1 + num2}`);
suma3(num1, num2);

console.log("------- FUNCIONES ANIDADAS -------");

// Funciones Anidadas

// Sin Return
function suma4 (num1, num2) {
    let resultado = 0;

    function sumar (a, b) {
        resultado = a + b;
    }

    sumar(num1, num2);
    console.log(`El total de la suma ${num1} + ${num2} = ${num1 + num2}`);
}

suma4(num1, num2);

console.log("...");

// Con Return
function suma5 (num1, num2) {
    function sumar (a, b) {
        return `El total de la suma ${a} + ${b} = ${a + b}`;
    }

    return sumar(num1, num2);
}

const resultado2 = suma5(num1, num2);
console.log(resultado2);

console.log("------- ORDEN SUPERIOR -------");

// Funciones de Orden Superior

function suma6 (num1, num2) {
    console.log(`El total de la suma ${num1} + ${num2} = ${num1 + num2}`);
}

function myResult (sum, num1, num2) {
    sum(num1, num2);
}

myResult(suma6, num1, num2)

console.log("--------------------------------");

// 2. Crea una función que reciba un array de números y devuelva el mayor de ellos

let numeros = [2, 34, 45, 1, 23, 4, 456, 345, 44444, 344];

function mayor1(numeros) {
    let mayorActual = numeros[0];

    for (const numero of numeros) {
        if (numero > mayorActual) {
            mayorActual = numero;
        }
    }

    return mayorActual;
}

let mensaje = mayor1(numeros);
console.log(`El número mayor de la lista ${numeros} es (${mensaje}).`);

console.log("....");

numeros = [2, 34, 45, 1, 23, 4, 456, 345, 44444, 344];

function mayor2(lista) {
    let mayorActual = lista[0];

    for (const numero of lista) {
        if (numero > mayorActual) {
            mayorActual = numero;
        }
    }

    console.log(`El número mayor de la lista ${lista} es (${mayorActual}).`);
}

mayor2(numeros);

console.log("--------------------------------");

// 3. Crea una función que reciba un string y devuelva el número de vocales que contiene

const texto = "Aprender programación paso a paso ayuda a entender cómo funciona cada línea de código en la práctica.";

function numVocales (texto, vocales = "aeiouáéíóúü") {
    
    let contador = 0;
    
    for (let i = 0; i < texto.length; i++) {
        const caracter = texto[i];
        const letra = caracter.toLowerCase();

        if (vocales.includes(letra)) {
            contador++;
            console.log(`Posición ${i} (#${contador}): "${caracter}"`);
        }
    }

    return contador;
}

const totalVocales = numVocales(texto);
console.log(`Total de vocales: ${totalVocales}`);

console.log("--------------------------------");

// 4. Crea una función que reciba un array de strings y devuelva un nuevo array con las strings en mayúsculas

const palabras = ["javascript", "bucles", "función", "array"];

function aMayusculas(lista) {
    const resultado = [];

    for (const texto of lista) {
        resultado.push(texto.toUpperCase());
    }

    return resultado;
}

const mayusculas = aMayusculas(palabras);
console.log(mayusculas); 
console.log(palabras);

console.log("------------------------------------------------------");

// 5. Crea una función que reciba un número y devuelva true si es primo, y false en caso contrario

function esPrimo(numero) {
    if (numero <= 1) {
        return false;
    }

    for (let i = 2; i < numero; i++) {
        if (numero % i === 0) {
            return false; 
        }
    }

    return true; 
}

console.log(esPrimo(2));  
console.log(esPrimo(7));  
console.log(esPrimo(9));  

console.log("------------------------------------------------------");

// 6. Crea una función que reciba dos arrays y devuelva un nuevo array que contenga los elementos comunes entre ambos

const listaA = [1, 4, 7, 10, 4, 15];
const listaB = [2, 4, 8, 10, 20, 4];

function elementosComunes(array1, array2) {
    const comunes = [];

    for (const elemento of array1) {
        if (array2.includes(elemento) && !comunes.includes(elemento)) {
            comunes.push(elemento);
        }
    }

    return comunes;
}

const resultado = elementosComunes(listaA, listaB);
console.log(resultado); 
console.log(listaA);    
console.log(listaB);    

console.log("------------------------------------------------------");

// 7. Crea una función que reciba un array de números y devuelva la suma de todos los números pares

const myArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

function sumaPar(array) {
    let suma = 0;
    const pares = [];

    for (const numero of array) {
        if (numero % 2 === 0) {
            suma += numero;
            pares.push(numero);
        }
    }

    return `${pares.join(" + ")} = ${suma}`;
}

const mensaje2 = sumaPar(myArray);
console.log(mensaje2);

console.log("------------------------------------------------------");

// 8. Crea una función que reciba un array de números y devuelva un nuevo array con cada número elevado al cuadrado

function potencia (array) {
    const cuadrado = [];
    
    for (const numero of array) {
        cuadrado.push(numero ** 2);
    }

    return cuadrado;
}

const mensaje3 = potencia(myArray);

console.log(`Array Antes: ${myArray}`);
console.log(myArray.length);

console.log(`Array Despues: ${mensaje3}`);
console.log(mensaje3.length);

console.log("------------------------------------------------------");

// 9. Crea una función que reciba una cadena de texto y devuelva la misma cadena con las palabras en orden inverso

const texto2 = "El código limpio facilita leer, mantener y depurar cualquier programa.";

function invertirPalabrasFor(texto) {
    const palabras = texto.trim().split(/\s+/);
    const invertidas = [];

    for (let i = palabras.length - 1; i >= 0; i--) {
        invertidas.push(palabras[i]);
    }

    return invertidas.join(" ");
}

const textoInvertido1 = invertirPalabrasFor(texto2);
console.log(textoInvertido1);

console.log("------------------------------------------------------");

// 10. Crea una función que calcule el factorial de un número dado

function factorial(numero) {
    if (numero < 0) {
        return null; 
    }

    let resultado = 1;

    for (let i = 2; i <= numero; i++) {
        resultado *= i;
    }

    return resultado;
}

const totalFactorial = factorial(0);
console.log(totalFactorial);