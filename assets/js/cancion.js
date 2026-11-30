/* =========================================================
   FICHA DE CANCIÓN (pages/cancion.html?id=...)
   Busca la canción elegida en repertorio.json y llena la ficha.
   ========================================================= */


/* ===== 1. ELEMENTOS DE LA PÁGINA ===== */
const estado = document.querySelector("#estado");
const ficha = document.querySelector("#ficha");


/* ===== 2. LEER QUÉ CANCIÓN SE ELIGIÓ ===== */
// Viene en la dirección: cancion.html?id=magnetic
const id = new URLSearchParams(window.location.search).get("id");


/* ===== 3. CARGAR EL JSON Y BUSCAR LA CANCIÓN ===== */
async function cargarCancion() {
  const respuesta = await fetch("../assets/data/repertorio.json");
  const datos = await respuesta.json();

  for (const categoria of datos.categorias) {
    for (const cancion of categoria.canciones) {
      if (cancion.id === id) {


        /* ===== 4. LLENAR LA FICHA ===== */
        document.querySelector("#categoria").textContent = categoria.nombre;
        document.querySelector("#titulo").textContent = cancion.titulo;
        document.querySelector("#grupo").textContent = cancion.grupo;
        document.querySelector("#parte").textContent = cancion.parte;
        document.querySelector("#inicio").textContent = cancion.inicio;
        document.querySelector("#duracion").textContent = cancion.duracion;
        document.querySelector("#nota").textContent = cancion.nota;

        // El short: en el JSON solo va el código (lo que va después de "shorts/")
        document.querySelector("#video").src = "https://www.youtube.com/embed/" + cancion.video;

        estado.textContent = "";
        ficha.hidden = false;
        return;
      }
    }
  }

  // Si termina de buscar y no la encontró
  estado.textContent = "No encontramos esa canción. Vuelve al repertorio.";
}


/* ===== 5. INICIAR Y AVISAR SI FALLA ===== */
cargarCancion().catch(function () {
  estado.textContent = "No se pudo cargar la canción.";
});
