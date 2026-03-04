function compararDosNumeros(a, b) {
  if (a > b) return "El número 1 es MAYOR que el número 2";
  if (a < b) return "El número 1 es MENOR que el número 2";
  return "Los dos números son IGUALES";
}

function leerNumero(idInput) {
  const raw = document.getElementById(idInput).value;

  // Evita que esté vacío
  if (raw === "") return null;

  // Convierte a número (puede ser decimal)
  const n = Number(raw);

  // Valida NaN (por si acaso)
  if (Number.isNaN(n)) return null;

  return n;
}

document.getElementById("btnComparar").addEventListener("click", () => {
  const a = leerNumero("num1");
  const b = leerNumero("num2");

  if (a === null || b === null) {
    const msg = "⚠️ Escribe ambos números antes de comparar.";
    document.getElementById("salida").textContent = `Resultado: ${msg}`;
    console.log(msg);
    return;
  }

  const resultado = compararDosNumeros(a, b);

  // En pantalla
  document.getElementById("salida").textContent = `Resultado: ${resultado}`;

  // En consola (como tu tarea pide)
  console.log("=== Comparación de dos números ===");
  console.log("Número 1:", a);
  console.log("Número 2:", b);
  console.log("Resultado:", resultado);
});

document.getElementById("btnLimpiar").addEventListener("click", () => {
  document.getElementById("num1").value = "";
  document.getElementById("num2").value = "";
  document.getElementById("salida").textContent = "Resultado: —";
  console.clear();
});