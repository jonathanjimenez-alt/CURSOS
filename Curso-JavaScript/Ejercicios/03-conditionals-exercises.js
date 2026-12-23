// 1. Imprime por consola tu nombre si una variable toma su valor

let name = "Jonathan";

if (name) {
    console.log(name);
}

// 2. Imprime por consola un mensaje si el usuario y contraseña concide con unos establecidos

let usuarioEst = "Jonathan_234";
let contraseñaEst = "JavaScript_2026";

let usuario = "Jonathan_234";
let contraseña = "JavaScript_2026";

let validacion = usuario == usuarioEst && contraseña == contraseñaEst ? "El Usuario y Contraseña Coinciden" : "El Usuario o Contraseña No coincideon, Por favor Ingresalos Bien.";
console.log(validacion);

// 3. Verifica si un número es positivo, negativo o cero e imprime un mensaje

let numero = "-23";

if (numero > 0) {
    console.log(`El número ${numero} es positivo`);
} else if (numero == 0) {
    console.log(`El número es cero`);
} else if (numero < 0) {
    console.log(`El número ${numero} es negativo`);
} else {
    console.log("Por favor, Ingresa un número válido");
}

// 4. Verifica si una persona puede votar o no (mayor o igual a 18) e indica cuántos años le faltan

let age = 14;

if (age >= 18) {
    console.log(`La persona tiene ${age} años, puede votar.`);
} else {
    let missingAge = 18 - age;
    console.log(`La persona tiene ${age} años, le faltan ${missingAge} años para poder votar.`);
}

// 5. Usa el operador ternario para asignar el valor "adulto" o "menor" a una variable dependiendo de la edad 

let edad = 18;

let assign = edad >= 18 ? "Adulto" : "Menor";
console.log(assign);

// 6. Muestra en que estación del año nos encontramos dependiendo del valor de una variable "mes"

let mes = 3;
let estacion;

if (mes === 1 || mes === 2 || mes === 12) {
    estacion = "Invierno";
} else if (mes === 3 || mes === 4 || mes === 5) {
    estacion = "Primavera";
} else if (mes === 6 || mes === 7 || mes === 8) {
    estacion = "Verano";
} else if (mes === 9 || mes === 10 || mes === 11) {
    estacion = "Otoño";
} else {
    console.log("Ingrese un dato válido por favor.");
}

console.log(`Estamos en ${estacion}.`);

console.log("-------------------------------------------------");

// 7. Muestra el número de días que tiene un mes dependiendo de la variable del ejercicio anterior

// 7. Muestra el número de días que tiene un mes dependiendo de la variable del ejercicio anterior (con if / else)

let nombreMes;

if (mes === 1) {
    nombreMes = "Enero";
} else if (mes === 2) {
    nombreMes = "Febrero";
} else if (mes === 3) {
    nombreMes = "Marzo";
} else if (mes === 4) {
    nombreMes = "Abril";
} else if (mes === 5) {
    nombreMes = "Mayo";
} else if (mes === 6) {
    nombreMes = "Junio";
} else if (mes === 7) {
    nombreMes = "Julio";
} else if (mes === 8) {
    nombreMes = "Agosto";
} else if (mes === 9) {
    nombreMes = "Septiembre";
} else if (mes === 10) {
    nombreMes = "Octubre";
} else if (mes === 11) {
    nombreMes = "Noviembre";
} else if (mes === 12) {
    nombreMes = "Diciembre";
} else {
    console.log("Ingrese el número válido del mes, por favor.");
}

console.log(nombreMes);

// Año
let año = 2027;
console.log(`Ingresa el año en el que estamos: ${año}`);

// Año bisiesto y No Bisiesto
let esBisiesto = (año % 4 === 0 && año % 100 !== 0) || (año % 400 === 0);

if (esBisiesto) {
    console.log(`Este Año es Bisiesto, y cuenta con 366 días.`);
} else {
    console.log(`Este Año no es Bisiesto, y cuenta con 365 días.`);
}

// Días
if (mes === 2) {
    let diasFebrero = esBisiesto ? 29 : 28;
    console.log(`El mes de ${nombreMes} tiene ${diasFebrero} días.`);
} else if (mes === 4 || mes === 6 || mes === 9 || mes === 11) {
    console.log(`El mes de ${nombreMes} tiene 30 días.`);
} else if (mes >= 1 && mes <= 12) {
    console.log(`El mes de ${nombreMes} tiene 31 días.`);
}


console.log("-------------------------------------------------");

// switch

// 8. Usa un switch para imprimir un mensaje de saludo diferente dependiendo del idioma

let listaIdiomas = [
    "Español",
    "Inglés",
    "Francés",
    "Italiano",
    "Portugués",
    "Alemán",
    "Japonés",
    "Ruso"
];

console.group("Lista de Idiomas Disponibles:");
console.table(listaIdiomas);
console.groupEnd();

let idioma = "frances";
let nombre = "Jonathan";

switch (idioma.toLowerCase()) {
    case "español":
        console.log(`Hola, ${nombre}.`);
        break;
    case "ingles":
        console.log(`Hello, ${nombre}.`);
        break;
    case "frances":
        console.log(`Bonjour, ${nombre}.`);
        break;
    case "italiano":
        console.log(`Ciao, ${nombre}.`);
        break;
    case "portugues":
        console.log(`Olá, ${nombre}.`);
        break;
    case "aleman":
        console.log(`Hallo, ${nombre}.`);
        break;
    case "japones":
        console.log(`Konnichiwa, ${nombre}.`);
        break;
    case "ruso":
        console.log(`Privet, ${nombre}.`);
        break;
    default:
        console.log(`Idioma no soportado, ${nombre}.`);
        break;
}

// 9. Usa un switch para hacer de nuevo el ejercicio 6

mes = 3;
estacion;

switch (true) {
    case mes == 1 || mes == 2 || mes == 12:
        estacion = "Invierno";
        break;
    case mes == 3 || mes == 4 || mes == 5:
        estacion = "Primavera";
        break;
    case mes == 6 || mes == 7 || mes == 8:
        estacion = "Verano";
        break;
    case mes == 9 || mes == 10 || mes == 11:
        estacion = "Otoño";
        break;
    default:
        console.log("Ingrese un dato válido por favor.");
}

console.log(`Estamos en ${estacion}.`);

// 10. Usa un switch para hacer de nuevo el ejercicio 7

mes = 3;
año = 2027;
esBisiesto = (año % 4 === 0 && año % 100 !== 0) || (año % 400 === 0);

let diasMes;

switch (mes) {
    case 1:
        nombreMes = "Enero";
        diasMes = 31;
        break;
    case 2:
        nombreMes = "Febrero";
        diasMes = esBisiesto ? 29 : 28;
        break;
    case 3:
        nombreMes = "Marzo";
        diasMes = 31;
        break;
    case 4:
        nombreMes = "Abril";
        diasMes = 30;
        break;
    case 5:
        nombreMes = "Mayo";
        diasMes = 31;
        break;
    case 6:
        nombreMes = "Junio";
        diasMes = 30;
        break;
    case 7:
        nombreMes = "Julio";
        diasMes = 31;
        break;
    case 8:
        nombreMes = "Agosto";
        diasMes = 31;
        break;
    case 9:
        nombreMes = "Septiembre";
        diasMes = 30;
        break;
    case 10:
        nombreMes = "Octubre";
        diasMes = 31;
        break;
    case 11:
        nombreMes = "Noviembre";
        diasMes = 30;
        break;
    case 12:
        nombreMes = "Diciembre";
        diasMes = 31;
        break;
    default:
        console.log("Ingrese el número válido del mes, por favor.");
        break;
}

if (mes >= 1 && mes <= 12) {
    console.log(`El mes de ${nombreMes} tiene ${diasMes} días.`);
}
