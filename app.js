const USUARIO = "1";
const CLAVE = "1";
const MAX_INTENTOS = 5;

let intentos = 0;
let bloqueado = false;

let herramientas = [
    { nombre: "Striper", cantidad: 5, prestadas: 0, precio: 8000 },
    { nombre: "Cortadora", cantidad: 10, prestadas: 0, precio: 8000 },
    { nombre: "Fusionadora", cantidad: 10, prestadas: 0, precio: 120000 },
    { nombre: "Corta frio", cantidad: 10, prestadas: 0, precio: 5000 },
    { nombre: "Conector Rj45", cantidad: 10, prestadas: 0, precio: 500 },
    { nombre: "Conector optico", cantidad: 10, prestadas: 0, precio: 1500 },
    { nombre: "Pinza", cantidad: 10, prestadas: 0, precio: 5000 },
    { nombre: "Alicate", cantidad: 10, prestadas: 0, precio: 5000 }
];

const disponibles = (total, prestadas) => total - prestadas;
const calcularCosto = (precio, dias) => precio * dias;

function obtenerTextoMenu() {
    return herramientas
        .map((h, i) => `${i + 1}. ${h.nombre} ($${h.precio}/día)`)
        .join(" / ");
}

function pedirNumeroEntero(mensaje) {
    const entrada = prompt(mensaje);
    if (entrada === null) return null;

    const limpio = entrada.trim();
    if (limpio === "") return NaN;

    const numero = Number(limpio);
    return Number.isInteger(numero) ? numero : NaN;
}

function validarAcceso() {
    const mensajeEl = document.getElementById("mensaje");
    const menuEl = document.getElementById("menu");

    if (bloqueado) {
        mensajeEl.innerText = "Sistema bloqueado";
        return;
    }

    const usuario = document.getElementById("usuario").value.trim();
    const clave = document.getElementById("clave").value.trim();

    if (usuario === USUARIO && clave === CLAVE) {
        intentos = 0;
        mensajeEl.innerText = "Acceso permitido";
        menuEl.style.display = "block";
    } else {
        intentos++;
        const restantes = MAX_INTENTOS - intentos;

        if (restantes <= 0) {
            bloqueado = true;
            mensajeEl.innerText = "Sistema bloqueado";
            menuEl.style.display = "none";
        } else {
            mensajeEl.innerText = `Datos incorrectos. Intentos restantes: ${restantes}`;
        }
    }
}

function mostrarHerramientas() {
    const resultado = herramientas
        .map((h, i) =>
            `${i + 1}. ${h.nombre} - Disponibles: ${disponibles(h.cantidad, h.prestadas)}`
        )
        .join("<br>");

    document.getElementById("resultado").innerHTML = resultado;
}

