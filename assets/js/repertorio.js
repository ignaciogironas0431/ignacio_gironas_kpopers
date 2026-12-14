/* =========================================================
   REPERTORIO DEL RPD (pages/rpd.html)
   Lee repertorio.json y muestra una tarjeta por canción.
   Los filtros y el buscador están en filtros.js.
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
      // La etiqueta solo aparece si sabemos qué parte suena
      let etiqueta = "";
      if (cancion.parte) {
        etiqueta = `<span class="etiqueta">${cancion.parte}</span>`;
      }

      const card = document.createElement("article");
      card.className = "tarjeta filtrable";
      card.dataset.tipo = categoria.id;   // para el filtro: "girl", "boy" o "solista"
      card.innerHTML = `
        <a class="cartel cartel-${cancion.cartel}" href="cancion.html?id=${cancion.id}">
          <div class="barras"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
          <b>${cancion.palabra}</b>
        </a>
        <h3>${cancion.titulo}</h3>
        <p>${cancion.grupo} · ${categoria.nombre}</p>
        ${etiqueta}
        <a href="cancion.html?id=${cancion.id}">Ver tutorial</a>
      `;
      lista.append(card);
    }
  }
}


/* ===== 4. INICIAR Y AVISAR SI FALLA ===== */
cargarRepertorio().catch(function () {
  lista.textContent = "No se pudo cargar el repertorio.";
});
