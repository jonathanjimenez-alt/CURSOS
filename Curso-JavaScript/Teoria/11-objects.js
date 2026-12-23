// Objects

// Sintaxis

let person = {
    name: "Andres",
    age: 20,
    alias: "JAJA"
}

console.log(person);

// Acceso a propiedades

// Notación por Punto
console.log(person.name);

// Notación por Corchetes
console.log(person["name"]);

// Modificación de Propiedades

person.name = "Jonathan";
console.log(person.name);

console.log(typeof person.age);
person.age = "20";
console.log(person.age);
console.log(typeof person.age);

// Eliminación dePropiedades

delete person.age;
console.log(person);

// Nueva Propiedad

person.email = "jonathan@gmail.com";
console.log(person);

person["age"] = 37;
console.log(person);

// Métodos (Funciones)

let person2 = {
    name: "Jonathan",
    age: 20,
    alias: "JAJA",
    walk: function () {
        console.log("La persona Camina");
    }
}

person2.walk();

// Anidación de Objetos

let person3 = {
    name: "Jonathan",
    age: 20,
    alias: "JAJA",
    walk: function () {
        console.log("La persona Camina");
    },
    job: {
        name: "Programador",
        exp: 2,
        work: function () {
            console.log(`La persona de ${this.exp} años de experiencia Trabaja`);
        }
    }
}

console.log(person3);

console.log(person3.name);
console.log(person3.job);
console.log(person3.job.name);
person3.job.work();

// Igualdad de Objects

let person4 = {
    name: "Jonathan",
    alias: "JAJA",
    email: "jonathan@gmail.com",
    age: 20
}

console.log(person);
console.log(person4);

console.log(person == person4);
console.log(person === person4);

console.log(person.name == person4.name);

// Iteración

for (const key in person4) {
    console.log(`${key}: ${person4[key]}`);
}

// Funciones como Objects

function Person (name, age) { // Debería ser una clase
    this.name = name;
    this.age = age;
}

let person5 = new Person("Jonathan", 20);
console.log(person5);

console.log(typeof person5);
console.log(typeof person5);