/* =========================================================
   EN VIVO (pages/en-vivo.html)
   Compara la hora actual con la hora de cada actividad
   y marca cuáles terminaron, cuál pasa ahora y cuál sigue.
   ========================================================= */


/* ===== 1. ELEMENTOS DE LA PÁGINA ===== */
const cronograma = document.querySelector("#cronograma");
const filas = cronograma.querySelectorAll("li");
const estadoVivo = document.querySelector("#estado-vivo");


/* ===== 2. PASAR "18:30" A MINUTOS (18 × 60 + 30 = 1110) ===== */
// Así es fácil comparar horas: un número más grande es más tarde.
function aMinutos(texto) {
  const partes = texto.split(":");
  return Number(partes[0]) * 60 + Number(partes[1]);
}


/* ===== 3. ¿QUÉ HORA ES? ===== */
// Normalmente usamos la hora del celular.
// Para probar se puede escribir en la dirección: en-vivo.html?hora=18:15
const horaPrueba = new URLSearchParams(window.location.search).get("hora");
let ahora;

if (horaPrueba) {
  ahora = aMinutos(horaPrueba);
} else {
  const fecha = new Date();
  ahora = fecha.getHours() * 60 + fecha.getMinutes();
}


/* ===== 4. MARCAR CADA ACTIVIDAD ===== */
let yaHaySiguiente = false;

filas.forEach(function (fila, i) {
  const inicio = aMinutos(fila.dataset.hora);

  // Termina cuando empieza la siguiente (o a la hora final del día)
  let fin;
  if (i < filas.length - 1) {
    fin = aMinutos(filas[i + 1].dataset.hora);
  } else {
    fin = aMinutos(cronograma.dataset.fin);
  }

  const etiqueta = fila.querySelector(".etiqueta");

  if (ahora >= fin) {
    fila.classList.add("pasado");
    etiqueta.textContent = "Terminó";
  } else if (ahora >= inicio) {
    fila.classList.add("ahora");
    etiqueta.classList.add("etiqueta-ahora");
    etiqueta.textContent = "Ahora";
    estadoVivo.textContent = "Ahora: " + fila.querySelector("b").textContent + " · " + fila.querySelector("small").textContent;
  } else if (!yaHaySiguiente) {
    etiqueta.textContent = "Sigue";
    yaHaySiguiente = true;
  }
});


/* ===== 5. MENSAJE CUANDO NO HAY NADA EN CURSO ===== */
const primera = aMinutos(filas[0].dataset.hora);
const ultima = aMinutos(cronograma.dataset.fin);

if (ahora < primera) {
  estadoVivo.textContent = "Todavía no empieza: arranca a las " + filas[0].dataset.hora + ".";
} else if (ahora >= ultima) {
  estadoVivo.textContent = "Por hoy terminó. ¡Nos vemos en la próxima!";
}
