// Maps -> (clave, valor)

// Declaración
let myMap = new Map();

console.log(myMap);

// Inicializacion

myMap = new Map ([
    ["name", "Jonathan"],
    ["email", "jonathan@gmail.com"],
    ["age", 20]
]);

console.log(myMap);

// Métodos y Proiedades Comunes

// Añadir y Actualizar
// Set
myMap.set("alias", "JAJA");
console.log(myMap)

myMap.set("name", "Jonathan Jimenez");
console.log(myMap);

// Obtener Informacion
// get
console.log(myMap.get("name"));

// has
console.log(myMap.has("surname")); // False
console.log(myMap.has("age")); // True

// delete
myMap.delete("email");
console.log(myMap);

// Keys()
console.log(myMap.keys());

// Values()
console.log(myMap.values());

// Size
console.log(myMap.size);

// Entries()
console.log(myMap.entries());

// Clear
myMap.clear();
console.log(myMap);

