// 1. Seleccionar elementos
const titulo = document.getElementById('titulo');
const mensaje = document.getElementById('mensaje');
const boton = document.getElementById('cambiarBtn');
const caja = document.getElementById('caja');

// 2. Escuchar evento click en el botón
boton.addEventListener('click', function() {
  // 3. Cambiar contenido
  titulo.textContent = '¡Cambiado con JS!';
  mensaje.innerHTML = 'Ahora el texto es <strong>diferente</strong> y el cuadro abajo ha cambiado';
  
  // 4. Cambiar estilos
  caja.style.backgroundColor = '#e74c3c';
  caja.style.borderRadius = '50%';
  caja.style.transform = 'rotate(45deg)';
  
  // Cambiar estilo del body
  document.body.style.backgroundColor = '#f0f0f0';
  
  // Cambiar el texto del botón
  boton.textContent = '¡Hecho!';
  
  // Deshabilitar el botón después de usarlo
  boton.disabled = true;
  boton.style.backgroundColor = '#95a5a6';
});