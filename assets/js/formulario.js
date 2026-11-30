/* =========================================================
   FORMULARIO DE INSCRIPCIÓN (pages/formulario.html?id=...)
   Muestra la convocatoria elegida y envía la ficha por WhatsApp.
   La página no guarda nada: solo arma el mensaje.
   ========================================================= */


/* ===== 1. ELEMENTOS DE LA PÁGINA ===== */
const estado = document.querySelector("#estado");
const resumen = document.querySelector("#resumen");
const formulario = document.querySelector("#formulario");

// Aquí guardamos la convocatoria cuando la encontremos
let elegida = null;


/* ===== 2. LEER QUÉ CONVOCATORIA SE ELIGIÓ ===== */
// Viene en la dirección: formulario.html?id=aniversario-txt
const id = new URLSearchParams(window.location.search).get("id");


/* ===== 3. CARGAR EL JSON Y MOSTRAR EL RESUMEN ===== */
async function cargarConvocatoria() {
  const respuesta = await fetch("../assets/data/convocatorias.json");
  const datos = await respuesta.json();

  for (const categoria of datos.categorias) {
    for (const convocatoria of categoria.convocatorias) {
      if (convocatoria.id === id) {
        elegida = convocatoria;

        document.querySelector("#evento").textContent = convocatoria.evento;
        document.querySelector("#fecha").textContent = convocatoria.fecha + " · " + convocatoria.lugar;
        document.querySelector("#cierre").textContent = "Cierra el " + convocatoria.cierre + " · " + convocatoria.cupos + " cupos";
        document.querySelector("#requisitos").textContent = convocatoria.requisitos;

        estado.textContent = "";
        resumen.hidden = false;
        formulario.hidden = false;
        return;
      }
    }
  }

  estado.textContent = "Elige una convocatoria desde la lista.";
}


/* ===== 4. ENVIAR POR WHATSAPP ===== */
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // que la página no se recargue

  // Armamos el mensaje con lo que se escribió
  const mensaje =
    "¡Hola! Quiero inscribir a mi elenco en " + elegida.evento + "\n" +
    "Elenco: " + formulario.elenco.value + "\n" +
    "Representante: " + formulario.representante.value + "\n" +
    "Integrantes: " + formulario.integrantes.value + "\n" +
    "Canción: " + formulario.cancion.value;

  // Abrimos WhatsApp con el mensaje listo y pasamos a la confirmación
  const enlace = "https://wa.me/" + elegida.whatsapp + "?text=" + encodeURIComponent(mensaje);
  window.open(enlace);
  window.location.href = "confirmacion.html";
});


/* ===== 5. INICIAR Y AVISAR SI FALLA ===== */
cargarConvocatoria().catch(function () {
  estado.textContent = "No se pudo cargar la convocatoria.";
});
