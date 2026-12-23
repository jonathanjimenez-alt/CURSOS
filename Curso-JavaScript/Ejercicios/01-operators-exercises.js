// 1. Crea una variable para cada operación aritmética

let a = 30;
let b = 5;

let suma = a + b;
let resta = a - b;
let multiplicacion = a * b;
let division = a / b;
let modulo = a % b;
let exponente = a ** b

// 2. Crea una variable para cada tipo de operación de asignación, que haga uso de las variables utilizadas para las operaciones aritméticas

a = 100

let asigSuma = a;
asigSuma += suma;
console.log(asigSuma);

let asigResta = a;
asigResta -= resta;
console.log(asigResta);

let asigMultiplicacion = a;
asigMultiplicacion *= multiplicacion;
console.log(asigMultiplicacion);

let asigDivision = a;
asigDivision /= division;
console.log(asigDivision);

let asigModulo = a;
asigModulo %= modulo;
console.log(asigModulo);

let asigExponente = a;
asigExponente **= exponente;
console.log(asigExponente);

console.log("....");

// 3. Imprime 5 comparaciones verdaderas con diferentes operadores de comparación

a = 5;
b = 2;

console.log(a > b);
console.log(b < a);
console.log(b != a);
console.log(b === 2);
console.log(a !== "a");

console.log("....");

// 4. Imprime 5 comparaciones falsas con diferentes operadores de comparación

a = 5;
b = 2;

console.log(a < b);
console.log(b > a);
console.log(b == a);
console.log(b !== 2);
console.log(a <= b);

console.log("....");

// 5. Utiliza el operador lógico and

console.log(a > b && b == 2);
console.log(a >= 5 && b >= 2);

console.log("....");

// 6. Utiliza el operador lógico or

console.log(a > b || b < 2);
console.log(a != 5 || a !== b);

console.log("....");

// 7. Combina ambos operadores lógicos

console.log((a > 3 && b < 1) || a === 5);

console.log("....");
// 8. Añade alguna negación

console.log((a > 3 && b < 1) || !(a === 5));

console.log("...."); 

// 9. Utiliza el operador ternario

let mayor = a > b ? "a es mayor que b" : "b es mayor o igual que a";

let edad = 20;
edad >= 18 ? console.log("Tiene Permiso") : console.log("No tiene Permiso");

// 10. Combina operadores aritméticos, de comparáción y lógicas

console.log("...."); 

let expresion;

expresion = (a - b) < 5 && (a + b * 2) === 9;
console.log(expresion);

expresion = (a - b) > 5 && (a + b * 2) !== 9;
console.log(expresion);