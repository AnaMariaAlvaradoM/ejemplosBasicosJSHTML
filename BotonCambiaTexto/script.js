let boton = document.getElementById("cambiarTexto");
let saludo = document.getElementById("saludo");

boton.addEventListener("click", function() {
  saludo.textContent = "¡Texto Cambiado con JS!";
  saludo.style.color = "blue";
});

//! Para que cambie una y otra vz
// let boton = document.getElementById("cambiarTexto");
// let saludo = document.getElementById("saludo");

// let textoOriginal = saludo.textContent;
// let colorOriginal = saludo.style.color || "black";

// let cambiado = false;

// boton.addEventListener("click", function() {
//   if (!cambiado) {
//     saludo.textContent = "¡Texto Cambiado con JS!";
//     saludo.style.color = "blue";
//   } else {
//     saludo.textContent = textoOriginal;
//     saludo.style.color = colorOriginal;
//   }
//   cambiado = !cambiado; 
// });