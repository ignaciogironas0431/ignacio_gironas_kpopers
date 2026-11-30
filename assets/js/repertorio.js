/* =========================================================
   REPERTORIO DEL RPD (pages/rpd.html)
   Lee repertorio.json y muestra una tarjeta por canción.
   ========================================================= */


/* ===== 1. ELEMENTOS DE LA PÁGINA ===== */
const lista = document.querySelector(".lista-repertorio");


/* ===== 2. CARGAR EL JSON ===== */
async function cargarRepertorio() {
  const respuesta = await fetch("../assets/data/repertorio.json");
  const datos = await respuesta.json();


  /* ===== 3. ARMAR LAS TARJETAS ===== */
  for (const categoria of datos.categorias) {
    for (const cancion of categoria.canciones) {
      const card = document.createElement("article");
      card.className = "tarjeta";
      card.innerHTML = `
        <span class="etiqueta">${categoria.nombre}</span>
        <h3>${cancion.titulo}</h3>
        <p>${cancion.grupo} · ${cancion.parte} · ${cancion.duracion}</p>
        <a href="cancion.html?id=${cancion.id}">Ver canción</a>
      `;
      lista.append(card);
    }
  }
}


/* ===== 4. INICIAR Y AVISAR SI FALLA ===== */
cargarRepertorio().catch(function () {
  lista.textContent = "No se pudo cargar el repertorio.";
});
