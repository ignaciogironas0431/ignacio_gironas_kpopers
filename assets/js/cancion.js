/* =========================================================
   FICHA DE CANCIÓN (pages/cancion.html?id=...)
   Busca la canción elegida en repertorio.json y llena la ficha.
   ========================================================= */


/* ===== 1. ELEMENTOS DE LA PÁGINA ===== */
const estado = document.querySelector("#estado");
const ficha = document.querySelector("#ficha");
const otras = document.querySelector("#otras");


/* ===== 2. LEER QUÉ CANCIÓN SE ELIGIÓ ===== */
// Viene en la dirección: cancion.html?id=magnetic
const id = new URLSearchParams(window.location.search).get("id");


/* ===== 3. CARGAR EL JSON Y JUNTAR TODAS LAS CANCIONES ===== */
async function cargarCancion() {
  const respuesta = await fetch("../assets/data/repertorio.json");
  const datos = await respuesta.json();

  // Una sola lista con todas las canciones (y su generación)
  const todas = [];
  for (const categoria of datos.categorias) {
    for (const cancion of categoria.canciones) {
      cancion.generacion = categoria.nombre;
      todas.push(cancion);
    }
  }

  // Buscamos en qué posición está la elegida
  const posicion = todas.findIndex(function (c) { return c.id === id; });
  if (posicion === -1) {
    estado.textContent = "No encontramos esa canción. Vuelve al repertorio.";
    return;
  }
  const cancion = todas[posicion];


  /* ===== 4. LLENAR LA FICHA ===== */
  document.querySelector("#categoria").textContent = cancion.generacion;
  document.querySelector("#titulo").textContent = cancion.titulo;
  document.querySelector("#grupo").textContent = cancion.grupo;
  document.querySelector("#parte").textContent = cancion.parte;
  document.querySelector("#inicio").textContent = cancion.inicio;
  document.querySelector("#duracion").textContent = cancion.duracion;
  document.querySelector("#nota").textContent = cancion.nota;

  // El short: en el JSON solo va el código (lo que va después de "shorts/")
  document.querySelector("#video").src = "https://www.youtube.com/embed/" + cancion.video;
  document.querySelector("#coreografia").href = "https://youtube.com/shorts/" + cancion.video;
  document.querySelector("#compartir").href = "https://wa.me/?text=" + encodeURIComponent("Repasemos " + cancion.titulo + " de " + cancion.grupo + " para el RPD");

  // Ficha de conteo: una fila por cada bloque de 8 tiempos
  for (const fila of cancion.conteo) {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${fila[0]}</td><td>${fila[1]}</td>`;
    document.querySelector("#conteo").append(tr);
  }

  // Canción anterior y siguiente (si llega al final, vuelve al inicio)
  const anterior = todas[(posicion - 1 + todas.length) % todas.length];
  const siguiente = todas[(posicion + 1) % todas.length];
  document.querySelector("#anterior").href = "cancion.html?id=" + anterior.id;
  document.querySelector("#siguiente").href = "cancion.html?id=" + siguiente.id;


  /* ===== 5. OTRAS CANCIONES DEL BLOQUE ===== */
  for (const otra of todas) {
    if (otra.id === cancion.id) continue;   // saltamos la que ya estamos viendo
    const card = document.createElement("article");
    card.className = "tarjeta";
    card.innerHTML = `
      <a class="cartel cartel-${otra.cartel}" href="cancion.html?id=${otra.id}">
        <div class="barras"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
        <b>${otra.palabra}</b>
      </a>
      <h3>${otra.titulo}</h3>
      <p>${otra.grupo} · ${otra.duracion}</p>
    `;
    otras.append(card);
  }

  estado.textContent = "";
  ficha.hidden = false;
}


/* ===== 6. INICIAR Y AVISAR SI FALLA ===== */
cargarCancion().catch(function () {
  estado.textContent = "No se pudo cargar la canción.";
});
