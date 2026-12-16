/* =========================================================
   FICHA DE EVENTO (pages/evento.html?id=...)
   Una sola página sirve para todos los eventos:
   el id de la dirección dice cuál mostrar.
   ========================================================= */


/* ===== 1. ELEMENTOS DE LA PÁGINA ===== */
const estado = document.querySelector("#estado");
const ficha = document.querySelector("#ficha");


/* ===== 2. LEER QUÉ EVENTO SE ELIGIÓ ===== */
// Viene en la dirección: evento.html?id=aniversario-txt
const id = new URLSearchParams(window.location.search).get("id");


/* ===== 3. CARGAR EL JSON Y BUSCAR EL EVENTO ===== */
async function cargarEvento() {
  const respuesta = await fetch("../assets/data/eventos.json");
  const datos = await respuesta.json();

  for (const evento of datos.eventos) {
    if (evento.id === id) {
      mostrarEvento(evento);
      return;
    }
  }

  estado.textContent = "No encontramos ese evento. Vuelve a la cartelera.";
}


/* ===== 4. LLENAR LA FICHA ===== */
function mostrarEvento(evento) {
  document.title = evento.nombre + " · K-Agenda";

  // Cartel y textos
  document.querySelector("#cartel").className = "cartel cartel-grande cartel-" + evento.cartel;
  document.querySelector("#palabra").textContent = evento.palabra;
  document.querySelector("#tipo").textContent = evento.tipo;
  document.querySelector("#nombre").textContent = evento.nombre;
  document.querySelector("#descripcion").textContent = evento.descripcion;
  document.querySelector("#fecha").textContent = evento.fecha;
  document.querySelector("#horario").textContent = evento.horario;
  document.querySelector("#lugar").textContent = evento.lugar;
  document.querySelector("#organiza").textContent = evento.organiza;
  document.querySelector("#fandom").textContent = evento.fandom;

  // Programa del día: una fila por cada actividad
  const programa = document.querySelector("#programa");
  for (const parte of evento.programa) {
    const fila = document.createElement("li");
    fila.innerHTML = `<strong>${parte.hora}</strong><div><b>${parte.que}</b><small>${parte.donde}</small></div>`;
    programa.appendChild(fila);
  }

  // Compartir por WhatsApp: el mensaje va escrito en el enlace
  const mensaje = evento.nombre + " · " + evento.fecha + " · " + evento.horario + " · Plaza Camacho";
  document.querySelector("#compartir").href = "https://wa.me/?text=" + encodeURIComponent(mensaje);

  // Google Calendar: título, fechas y lugar van en el enlace
  document.querySelector("#calendario").href =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=" + encodeURIComponent(evento.nombre) +
    "&dates=" + evento.inicio + "/" + evento.fin +
    "&ctz=America/La_Paz" +
    "&location=" + encodeURIComponent("Plaza Camacho, La Paz") +
    "&details=" + encodeURIComponent(evento.descripcion);

  // Enlace extra (repertorio o inscripción), solo si el evento lo tiene
  if (evento.extra) {
    const extra = document.querySelector("#extra");
    extra.textContent = evento.extra.texto + " →";
    extra.href = evento.extra.enlace;
    extra.hidden = false;
  }

  // Grupo de WhatsApp del fanclub, solo si existe
  if (evento.grupo) {
    document.querySelector("#grupo").href = evento.grupo;
    document.querySelector("#bloque-grupo").hidden = false;
  }

  estado.hidden = true;
  ficha.hidden = false;
}


/* ===== 5. INICIAR Y AVISAR SI FALLA ===== */
cargarEvento().catch(function () {
  estado.textContent = "No se pudo cargar el evento.";
});
