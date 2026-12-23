// Sets

// Delcaración
let mySet = new Set();

console.log(mySet);

// Inicialización

mySet = new Set(["Jonathan", "Jimenez", "JAJA", 20, true, "jonathan@gmail.com"]);
console.log(mySet);

// Métodos Comunes

// add y delete

// add
mySet.add("https://google.com");
console.log(mySet);

// delete
mySet.delete("https://google.com");
console.log(mySet);

console.log(mySet.delete("Jonathan"));
console.log(mySet);

console.log(mySet.delete(true));
console.log(mySet);

// has
console.log(mySet.has("Jimenez")); // True
console.log(mySet.has("Jonathan")); // False

// size
console.log(mySet.size);

// Convertir un set a un array
let myArray = Array.from(mySet);
console.log(myArray);

mySet = new Set(myArray);
console.log(mySet);

// No admite duplicados
mySet.add("jonathan@gmail.com");
mySet.add("jonathan@gmail.com");

mySet.add("Jonathan@gGmail.com");

console.log(mySet);