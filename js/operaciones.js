// Obtiene el valor numérico de un input por su ID
function obtenerValor(id) {
    return parseFloat(document.getElementById(id).value) || 0;
}

// Muestra el resultado en pantalla
function mostrarResultado(valor) {
    document.getElementById('resultado').textContent = `Resultado: ${valor}`;
}

// Operaciones
function Sumar() {
    mostrarResultado(obtenerValor('num1') + obtenerValor('num2'));
}

function Restar() {
    mostrarResultado(obtenerValor('num1') - obtenerValor('num2'));
}

function Multiplicar() {
    mostrarResultado(obtenerValor('num1') * obtenerValor('num2'));
}

function Dividir() {
    let num2 = obtenerValor('num2');
    if (num2 === 0) {
        mostrarResultado('Error: División por cero');
    } else {
        mostrarResultado(obtenerValor('num1') / num2);
    }
}
