function concatenarPalabras(palabra) {
  if (typeof palabra !== "string") {
    throw new TypeError("El argumento debe ser una cadena de texto");
  }
  return this + " " + palabra;
}

String.prototype.concatenarPalabras = concatenarPalabras;

const text = "Hola".concatenarPalabras("Mundo"); // "Hola Mundo"
console.log(text);
