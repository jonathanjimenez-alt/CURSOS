// Condicionales

// if, else if, else

// if (si)

let age = 20;

if (age == 20) {
    console.log("La edad es 20");
}

// else (si no)

if (age == 20) {
    console.log("La edad es 20");
} else {
    console.log("La edad no es 20");
}

// else if (si no, si)

if (age == 20){
    console.log("La edad es 20");
} else if (age < 18) {
    console.log("Es menor de edad");
} else {
    console.log("La edad no es 20, ni es menor de edad");
}

// Operador Ternario (? :)

const message = age == 20 ? "La edad es 20" : "La edad no es 20, ni es menor de edad";
console.log(message);

// switch

let day = 3;
let dayName;

switch (day) {
    case 0:
        dayName = "Lunes";
        console.log(`El día es ${dayName}`);
        break;
    case 1:
        dayName = "Martes";
        console.log(`El día es ${dayName}`);
        break;
    case 2:
        dayName = "Miercoles";
        console.log(`El día es ${dayName}`);
        break;
    case 3:
        dayName = "Jueves";
        console.log(`El día es ${dayName}`);
        break;
    case 4:
        dayName = "viernes";
        console.log(`El día es ${dayName}`);
        break;
    case 5:
        dayName = "Sabado";
        console.log(`El día es ${dayName}`);
        break;
    case 6:
        dayName = "Domingo";
        console.log(`El día es ${dayName}`);
        break;
}

