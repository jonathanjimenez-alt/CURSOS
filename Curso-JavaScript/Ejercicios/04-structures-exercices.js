// 1. Crea un array que almacene cinco animales

let animales = ["Perro", "Gato", "Águila", "Delfín", "Tortuga"];
console.log(animales);

// 2. Añade dos más. Uno al principio y otro al final

animales.unshift("León");
console.log(animales);

animales.push("Elefante");
console.log(animales);

// 3. Elimina el que se encuentra en tercera posición

animales.splice(2, 1);
console.log(animales);

// 4. Crea un set que almacene cinco libros

let libros = new Set([
    "Cien años de soledad",
    "1984",
    "El principito",
    "Don Quijote de la Mancha",
    "Crónica de una muerte anunciada"
]);

console.log(libros);

// 5. Añade dos más. Uno de ellos repetido

libros.add("Fahrenheit 451", "La sombra del viento", "Fahrenheit 451");
console.log(libros);

// 6. Elimina uno concreto a tu elección

libros.delete("1984");
console.log(libros);

// 7. Crea un mapa que asocie el número del mes a su nombre

let meses = new Map([
    [1, "Enero"],
    [2, "Febrero"],
    [3, "Marzo"],
    [4, "Abril"],
    [5, "Mayo"],
    [6, "Junio"],
    [7, "Julio"],
    [8, "Agosto"],
    [9, "Septiembre"],
    [10, "Octubre"],
    [11, "Noviembre"],
    [12, "Diciembre"]
]);

console.log(meses);

// 8. Comprueba si el mes número 5 existe en el map e imprime su valor

console.log(meses.has(5));

// En caso de que no exista es (false)

// 9. Añade al mapa una clave con un array que almacene los meses de verano

meses.set("mesesVerano", ["Junio", "Julio", "Agosto"]);
console.log(meses);

// 10. Crea un Array, transfórmalo a un Set y almacénalo en un Map

let motos = [
    "Honda",
    "Yamaha",
    "Kawasaki",
    "Suzuki",
    "Ducati",
    "BMW Motorrad",
    "KTM",
    "Triumph",
    "Harley-Davidson",
    "Royal Enfield"
];

console.log(motos);

let setMotos = new Set(motos);
console.log(setMotos);

let mapMotos = new Map([
    ["marcasMotos", setMotos]
]);
console.log(mapMotos);
console.log(mapMotos.keys());
console.log(mapMotos.values());
