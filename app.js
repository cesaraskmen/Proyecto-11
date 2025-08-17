// Juego de adivinar número
// Variables principales
let numeroSecreto = Math.floor(Math.random() * 10) + 1;
let intentos = 0;
let gano = false;

console.log("Bienvenido al juego!");
console.log("Tienes que adivinar un número entre 1 y 10");
console.log("Tienes 3 intentos");

// Pedir nombre
let nombre = prompt("¿Cuál es tu nombre?");
if (nombre == null || nombre == "") {
    nombre = "Jugador";
}
console.log("Hola " + nombre + "!");

// Bucle principal del juego
while (intentos < 3 && gano == false) {
    intentos = intentos + 1;
    console.log("Intento " + intentos + " de 3");

    // Pedir número
    let entrada = prompt("Ingresa un número del 1 al 10:");

    // Validar entrada
    if (entrada == null || entrada == "") {
        console.log("No escribiste nada");
        intentos = intentos - 1;
        continue;
    }

    let numero = Number(entrada);

    // Verificar si es número
    if (isNaN(numero)) {
        console.log("Eso no es un número");
        intentos = intentos - 1;
        continue;
    }

    // Verificar rango
    if (numero < 1 || numero > 10) {
        console.log("Tiene que ser entre 1 y 10");
        intentos = intentos - 1;
        continue;
    }

    // Comparar números
    console.log("Tu número: " + numero);

    if (numero == numeroSecreto) {
        gano = true;
        console.log("¡Correcto! ¡Ganaste!");
        alert("¡Felicitaciones " + nombre + "! El número era " + numeroSecreto);
    } else if (numero < numeroSecreto) {
        console.log("Muy bajo");
    } else {
        console.log("Muy alto");
    }
}

// Mensaje final
if (gano == false) {
    console.log("Perdiste. El número era " + numeroSecreto);
    alert("Game Over " + nombre + ". El número era " + numeroSecreto);
}

console.log("Juego terminado");

// Preguntar si quiere jugar otra vez
let otraVez = confirm("¿Quieres jugar otra vez?");
if (otraVez == true) {
    location.reload();

    
    
}
