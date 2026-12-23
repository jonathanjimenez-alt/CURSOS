// Classes

class Person {
    // Constructor
    constructor (name, age, alias) {
        this.name = name;
        this.age = age;
        this.alias = alias;
    }
}

// Sintaxis

let person = new Person("Jonathan", 20, "JAJA");
let person2 = new Person("Andres", 18, "THE_JAJA");

console.log(person);
console.log(person2);

// Valores por defecto

// Los Valores son Obligatorios por Orden cuandop no se tiene un predeterminado

class DefaultPerson {
    constructor (name = "Sin Nombre", age = 0, alias = "Sin Alias") {
        this.name = name;
        this.age = age;
        this.alias = alias;
    }
    
}

let person3 = new DefaultPerson("Jonathan", 20);
console.log(person3);

// Acceso a Propiedades

console.log(person3.alias);
console.log(person3["alias"]);

person3.alias = "JAJA";
console.log(person3.alias);

console.log(person3);

// Funciones en Classes

class PersonWithMethod {
    constructor (name = "Sin Nombre", age = 0, alias = "Sin Alias") {
        this.name = name;
        this.age = age;
        this.alias = alias;
    }
    
    walk () {
        console.log("La Persona Camina.");
    }
}

let person4 = new PersonWithMethod("Jonathan", 20, "JAJA");
console.log(person4);

person4.walk();

// Propiedades Privadas

class PrivatePerson {
    // Propiedades Privadas
    #bank
    
    constructor (name, age, alias, bank) {
        this.name = name;
        this.age = age;
        this.alias = alias;
        this.#bank = bank;
    }

    pay () {
        this.#bank;
    }

}

let person5 = new PrivatePerson("Jonathan", 20, "JAJA", "JONA123456789");
console.log(person5);

// Ya no se puede acceder ni para imprimir ni para modificarla, ya que si se intenta modificar su valor se crea una propiedad nueva;
// console.log(person5.bank); 

// person5.bank = "lfkjaslfjsfjlscscsn"; // bank no es #bank

console.log(person5);

// Getters & Setters

class GetPerson {
    
    #name
    #age
    #alias
    #bank

    constructor (name, age, alias, bank) {
        this.#name = name;
        this.#age = age;
        this.#alias = alias;
        this.#bank = bank;
    }
    // Solo Lectura
    get name () {
        return this.#name;
    }
    // Solo Modificación
    set bank (newBank) {
        this.#bank = newBank;
    }
    // Solo Lectura
    get bank () {
        return this.#bank;
    }
}

let person6 = new GetPerson ("Jonathan", 20, "JAJA", "JONA123456789");
console.log(person6);

// Solo lectura
console.log(person6.name);

// Modificacion y Lectura
person6.bank = "new JONA123456789";
console.log(person6.bank);

// Herencia de Classes

class Animal {
    constructor (name) {
        this.name = name;
    }

    sound () {
        console.log("El Animal Emite un Sonido Genérico");
    }
}

class Dog extends Animal {

    sound () {
        console.log("Guau");
    }

    run () {
        console.log("El Perro Corre");
    }
}

class Fish extends Animal {

    constructor (name, size) {
        super(name);
        this.size = size;
    }

    swim () {
        console.log("El Pez Nada");
    }
}

let myDog = new Dog("JAJADog");
myDog.run();
myDog.sound();

let myFish = new Fish("JAJAFish", 10);
myFish.swim();
myFish.sound();

// Metodos Estśticos

class MathOperations {
    static sum (a, b) {
        return a + b;
    }
}

console.log(MathOperations.sum(5, 10));

