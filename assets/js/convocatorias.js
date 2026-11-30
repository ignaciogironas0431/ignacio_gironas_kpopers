/* =========================================================
   CONVOCATORIAS (pages/inscripciones.html)
   Lee convocatorias.json y muestra una tarjeta por convocatoria.
   ========================================================= */


/* ===== 1. ELEMENTOS DE LA PÁGINA ===== */
const lista = document.querySelector(".lista-convocatorias");


/* ===== 2. CARGAR EL JSON ===== */
async function cargarConvocatorias() {
  const respuesta = await fetch("../assets/data/convocatorias.json");
  const datos = await respuesta.json();


  /* ===== 3. ARMAR LAS TARJETAS ===== */
  for (const categoria of datos.categorias) {
    for (const convocatoria of categoria.convocatorias) {
      const card = document.createElement("article");
      card.className = "tarjeta";
      card.innerHTML = `
        <span class="etiqueta">${categoria.nombre}</span>
        <h3>${convocatoria.evento}</h3>
        <p>${convocatoria.fecha} · ${convocatoria.lugar}</p>
        <p>${convocatoria.cupos} cupos · Cierra el ${convocatoria.cierre}</p>
        <a class="boton boton-magenta" href="formulario.html?id=${convocatoria.id}">Inscribir a mi elenco</a>
      `;
      lista.append(card);
    }
  }
}


/* ===== 4. INICIAR Y AVISAR SI FALLA ===== */
cargarConvocatorias().catch(function () {
  lista.textContent = "No se pudieron cargar las convocatorias.";
});
