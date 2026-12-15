/* =========================================================
   CONVOCATORIAS (pages/inscripciones.html)
   Lee convocatorias.json y muestra una tarjeta por convocatoria.
   Los filtros están en filtros.js.
   ========================================================= */


/* ===== 1. ELEMENTOS DE LA PÁGINA ===== */
const lista = document.querySelector(".lista-convocatorias");


/* ===== 2. CARGAR EL JSON ===== */
async function cargarConvocatorias() {
  const respuesta = await fetch("../assets/data/convocatorias.json");
  const datos = await respuesta.json();


  /* ===== 3. ARMAR LAS TARJETAS ===== */
  for (const categoria of datos.categorias) {
    for (const c of categoria.convocatorias) {
      // Porcentaje de cupos ocupados para la barra (ej: 8 de 12 = 67%)
      const porcentaje = Math.round(c.ocupados / c.cupos * 100);

      // Si quedan 4 cupos o menos, la tarjeta avisa que se acaban
      const quedan = c.cupos - c.ocupados;
      let aviso = "";
      if (quedan <= 4) {
        aviso = `<span class="etiqueta etiqueta-ahora">¡Últimos ${quedan} cupos!</span>`;
      }

      const card = document.createElement("article");
      card.className = "tarjeta convocatoria filtrable";
      if (quedan <= 4) card.classList.add("pocos");
      card.dataset.tipo = categoria.id;   // para el filtro: "show" o "concurso"
      card.innerHTML = `
        <div class="cartel cartel-${c.cartel}">
          <div class="barras"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
          <b>${c.palabra}</b>
        </div>
        <div class="info">
          <span class="etiqueta">${categoria.nombre}</span>
          <h3>${c.evento}</h3>
          <p>${c.fecha} · ${c.lugar}</p>
          <p class="destacado">Cierra el ${c.cierre}</p>
        </div>
        <div class="cupos">
          ${aviso}
          <p>Cupos: ${c.ocupados} de ${c.cupos} elencos</p>
          <div class="barra"><span style="width: ${porcentaje}%"></span></div>
        </div>
        <a class="boton boton-magenta" href="formulario.html?id=${c.id}">Inscribir a mi elenco</a>
      `;
      lista.append(card);
    }
  }
}


/* ===== 4. INICIAR Y AVISAR SI FALLA ===== */
cargarConvocatorias().catch(function () {
  lista.textContent = "No se pudieron cargar las convocatorias.";
});
