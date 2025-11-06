let boton = document.getElementById("mostrarBtn");
let mensaje = document.getElementById("mensaje");

boton.addEventListener("click", function() {
  if (mensaje.style.display === "none") {
    mensaje.style.display = "block";
    boton.textContent = "Ocultar Mensaje";
  } else {
    mensaje.style.display = "none";
    boton.textContent = "Mostrar Mensaje";
  }
});