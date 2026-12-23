// Destructuring & Spreading

let myArray = [1, 2, 3, 4];

let person = {
    name: "Jonathan",
    age: 20,
    alias: "JAJA"
}

let myValue = myArray[1];
console.log(myValue);

let myName = person.name;
console.log(myName);

// Destructuring / Destructuración

// Sintaxis Arrays

let [myValue0, myValue1, myValue2, myValue3, myValue4] = myArray;

console.log(myValue0);
console.log(myValue1);
console.log(myValue2);
console.log(myValue3);
console.log(myValue4);

// Sintaxis de Arrays por valores predeterminados

let [myValue5 = 0, myValue6 = 0, myValue7 = 0, myValue8 = 0, myValue9 = 0] = myArray;

console.log(myValue5);
console.log(myValue6);
console.log(myValue7);
console.log(myValue8);
console.log(myValue9);

// Ignorar elementos de Array

let [myValue10, , , myValue13] = myArray;

console.log(myValue10);
// console.log(myValue11);
// console.log(myValue12);
console.log(myValue13);

// Sintaxis Objects

let {name, age, alias} = person;

console.log(name);
console.log(age);
console.log(alias);

// Sintaxis de Objetos por valores predeterminados

let { name2, age2, alias2, email = "jonathan@gmail.com" } = person;

console.log(name2); // No Existe
console.log(age2); // No Existe
console.log(alias2); // No Existe
console.log(email);

// Sintaxis Objects pero con nuevos nombres de variables

let {name: name3, age: age3, alias: alias3} = person;

console.log(name3);
console.log(age3);
console.log(alias3);

// Destructuracion de objetos animados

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

let {name: name4, job: {name: jobName}} = person3;

console.log(name4);
console.log(jobName);

// Spreading / Propagación (...)

// Sintaxis de Arrays
let myArray2 = [...myArray, 5, 6];
console.log(myArray2);

// Copia de Arrays

let myArray3 = [...myArray];
console.log(myArray3);

// Combinación de Arrays

let myArray4 = [...myArray, ...myArray2, ...myArray3];
console.log(myArray4);

// Sintaxis Objects

let person4 = { ...person, email: "jonathan@gmail.com"};
console.log(person4);

// Copia de Objects

let person5 = { ...person, ...person4};
console.log(person5);