function obtenerNumeros() {
  let n1 = document.getElementById("num1").value;
  let n2 = document.getElementById("num2").value;

  if (n1 === "" || n2 === "") {
    mostrarResultado("⚠️ Por favor, ingresa ambos números.");
    return null;
  }

  return [parseFloat(n1), parseFloat(n2)];
}

function mostrarResultado(mensaje) {
  document.getElementById("resultado").innerText = "Resultado: " + mensaje;
}

function sumar() {
  let numeros = obtenerNumeros();
  if (numeros) {
    mostrarResultado(numeros[0] + numeros[1]);
  }
}

function restar() {
  let numeros = obtenerNumeros();
  if (numeros) {
    mostrarResultado(numeros[0] - numeros[1]);
  }
}

function multiplicar() {
  let numeros = obtenerNumeros();
  if (numeros) {
    mostrarResultado(numeros[0] * numeros[1]);
  }
}

function dividir() {
  let numeros = obtenerNumeros();
  if (numeros) {
    if (numeros[1] === 0) {
      mostrarResultado("⚠️ No se puede dividir entre 0.");
    } else {
      mostrarResultado(numeros[0] / numeros[1]);
    }
  }
}
