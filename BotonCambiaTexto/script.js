let boton = document.getElementById("cambiarTexto");
let saludo = document.getElementById("saludo");

const mensajes = [
  "¡Texto Cambiado con JS!",
  "¡Hola desde JavaScript ☕",
  "¡Un cambio con estilo total💅",
  "¡Cada click es una oportunidad de aprender 🧠",
  "¡Listos para impresionar a la profe Ana con estilo 😎",
  "¡Teams sigamos creando cosas geniales 🤝",
  "¡No hay error, solo una nueva oportunidad para mejorar 🔁",
  "¡El futuro se programa con pasión ♥",
];


const fondos = [
  "linear-gradient(135deg, #a8edea, #fed6e3)",
  "linear-gradient(135deg, #f6d365, #fda085)",
  "linear-gradient(135deg, #fbc2eb, #a6c1ee)",
  "linear-gradient(135deg, #84fab0, #8fd3f4)",
  "linear-gradient(135deg, #cfd9df, #e2ebf0)"
];

let indiceFondo = 0;

boton.addEventListener("click", () => {
  
  saludo.classList.add("fade");

  setTimeout(() => {
   
    const randomTexto = mensajes[Math.floor(Math.random() * mensajes.length)];
    saludo.textContent = randomTexto;

 
    document.body.style.background = fondos[indiceFondo];
    indiceFondo = (indiceFondo + 1) % fondos.length;

   
    saludo.classList.remove("fade");
    saludo.classList.add("rebote");


    setTimeout(() => {
   saludo.classList.remove("rebote");
    }, 600);
  }, 300);
});   


//! Para que cambie una y otra vez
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
// });