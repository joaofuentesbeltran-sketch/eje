const pantalla = document.getElementById("pantalla");
const historial = document.getElementById("historial");

let resultadoMostrado = false;

function agregarValo(valor) {
    const operadores = ["+", "-", "*", "/"];

    if (pantalla.value === "Error") {
        pantalla.value = "0";
    }

    if (resultadoMostrado) {
        if (operadores.includes(valor)) {
            resultadoMostrado = false;
        } else {
            pantalla.value = valor === "." ? "0." : valor;
            resultadoMostrado = false;
            return;
        }
    }

    const ultimoCaracter = pantalla.value.slice(-1);

    if (operadores.includes(ultimoCaracter) && operadores.includes(valor)) {
        pantalla.value = pantalla.value.slice(0, -1) + valor;
        return;
    }

    if (pantalla.value === "0" && valor !== "." && !operadores.includes(valor)) {
        pantalla.value = valor === "00" ? "0" : valor;
        return;
    }

    if (valor === "." ) {
        const numeroActual = pantalla.value.split(/[+\-*/]/).pop();
        if (numeroActual.includes(".")) return;
    }

    pantalla.value += valor;
}

function insertarPi() {
    const pi = Math.PI.toString();
    if (pantalla.value === "0" || pantalla.value === "Error" || resultadoMostrado) {
        pantalla.value = pi;
    } else {
        pantalla.value += pi;
    }
    resultadoMostrado = false;
}

function limpiarPantalla() {
    pantalla.value = "0";
    historial.textContent = "";
    resultadoMostrado = false;
}

function borrarUltimo() {
    if (pantalla.value === "Error" || resultadoMostrado) {
        limpiarPantalla();
        return;
    }

    pantalla.value = pantalla.value.length > 1
        ? pantalla.value.slice(0, -1)
        : "0";
}

function mostrarResultado(resultado) {
    if (!Number.isFinite(resultado)) {
        pantalla.value = "Error";
        resultadoMostrado = false;
        return;
    }

    pantalla.value = Number(resultado.toFixed(8)).toString();
    resultadoMostrado = true;
}

function calcularCientifica(operacion) {
    if (operacion === "pi") {
        insertarPi();
        return;
    }

    const valorActual = Number(pantalla.value);

    if (!Number.isFinite(valorActual)) {
        pantalla.value = "Error";
        return;
    }

    const radianes = valorActual * Math.PI / 180;
    let resultado;

    switch (operacion) {
        case "sin":
            historial.textContent = `sin(${valorActual}°)`;
            resultado = Math.sin(radianes);
            break;

        case "cos":
            historial.textContent = `cos(${valorActual}°)`;
            resultado = Math.cos(radianes);
            break;

        case "tan":
            historial.textContent = `tan(${valorActual}°)`;
            resultado = Math.tan(radianes);
            break;

        case "sqrt":
            if (valorActual < 0) {
                pantalla.value = "Error";
                return;
            }
            historial.textContent = `√(${valorActual})`;
            resultado = Math.sqrt(valorActual);
            break;

        case "pow2":
            historial.textContent = `(${valorActual})²`;
            resultado = valorActual ** 2;
            break;

        case "log":
            if (valorActual <= 0) {
                pantalla.value = "Error";
                return;
            }
            historial.textContent = `log(${valorActual})`;
            resultado = Math.log10(valorActual);
            break;

        case "porcentaje":
            historial.textContent = `${valorActual}%`;
            resultado = valorActual / 100;
            break;

        case "signo":
            resultado = -valorActual;
            break;

        default:
            return;
    }

    mostrarResultado(resultado);
}

function calcularResultado() {
    try {
        const expresion = pantalla.value;

        // Solo permite números, operadores y paréntesis.
        if (!/^[0-9+\-*/.() ]+$/.test(expresion)) {
            pantalla.value = "Error";
            return;
        }

        const resultado = Function('"use strict"; return (' + expresion + ')')();

        if (!Number.isFinite(resultado)) {
            pantalla.value = "Error";
            resultadoMostrado = false;
            return;
        }

        historial.textContent = `${expresion} =`;
        mostrarResultado(resultado);
    } catch (error) {
        pantalla.value = "Error";
        resultadoMostrado = false;
    }
}
