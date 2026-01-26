function checkLongitud(longitud) {

  if(longitud === '') return "debe ingresar la longitud"
  if(typeof longitud !== "string") return "La longitud recibida no es válida";

  if (longitud < 3) return "La longitud debe ser mayor o igual a 3"
  if (longitud > 10) return "La longitud debe ser menor o igual a 10"

    if (longitud < 3) return "La longitud debe ser mayor o igual a 3"
    if (longitud > 10) return "La longitud debe ser menor o igual a 10"
}

function generarContrasena(longitud, incluirEspeciales, incluirNumeros, incluirMayusculas ) {
  
  var letras = "abcdefghijklmnopqrstuvwxyz";

  var numeros = "0123456789";

  var especiales = "!@#$%&*()[]{}></?";

  var letrasMayusculas = letras.toUpperCase()

  var caracteresDisponibles = letras; 

  if (incluirEspeciales) {
      caracteresDisponibles = caracteresDisponibles + especiales
  }

  if (incluirNumeros) {
      caracteresDisponibles = caracteresDisponibles + numeros     
  }

  if (incluirMayusculas) {
      caracteresDisponibles = caracteresDisponibles + letrasMayusculas
  }

  var contrasena = '';

  if (longitud >= 3) {
    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;
    

    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;

    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;
  }

    if (longitud >= 4) {
    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;

    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;

    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;
  }
    if (longitud >= 5) {
    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;

    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;

    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;
  }
      if (longitud >= 6) {
    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;

    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;

    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;
  }
    if (longitud >= 7) {
    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;

    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;

    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;
  }
      if (longitud >= 8) {
    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;

    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;

    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;
  }
    if (longitud >= 9) {
    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;

    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;

    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;
  }
    if (longitud >= 10) {
    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;

    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;

    var numAleatorio = Math.random()
    var longitudCaracteresDisponibles = caracteresDisponibles.length;
    var multiAleatorioYLongCaracDispo = numAleatorio * longitudCaracteresDisponibles;
    var valorEntero = Math.floor(multiAleatorioYLongCaracDispo);
    var caracter = caracteresDisponibles.charAt(valorEntero);
    contrasena = contrasena + caracter;
  }
  return "Contraseña generada: " + contrasena;
}

// <------- NO TOCAR -------->
module.exports = {
  checkLongitud,
  generarContrasena,
};
