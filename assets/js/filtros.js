/* =========================================================
   FILTROS Y BUSCADOR (agenda, rpd, inscripciones, fanclubs)
   - Cada grupo de botones es <div class="filtros" data-filtro="tipo">
     y cada botón lleva data-valor="rpd", "show", etc.
   - Lo que se filtra lleva la clase "filtrable" y el mismo dato:
     <article class="tarjeta filtrable" data-tipo="rpd">
   - El buscador es <input class="buscador">
   ========================================================= */


/* ===== 1. QUÉ ESTÁ ELEGIDO AHORA ===== */
const elegido = {};      // ej: { dia: "todos", tipo: "rpd" }
let textoBuscado = "";


/* ===== 2. MOSTRAR U OCULTAR ===== */
function aplicar() {
  // Se busca cada vez, así también funciona con tarjetas que puso otro JS
  const elementos = document.querySelectorAll(".filtrable");

  for (const el of elementos) {
    let visible = true;

    // ¿Cumple con cada filtro elegido?
    for (const filtro in elegido) {
      const valor = elegido[filtro];
      const suyo = el.dataset[filtro];
      if (valor !== "todos" && suyo && suyo !== valor) {
        visible = false;
      }
    }

    // ¿Tiene el texto que se buscó? (solo para tarjetas)
    if (textoBuscado && el.classList.contains("tarjeta")) {
      const texto = el.textContent.toLowerCase();
      if (!texto.includes(textoBuscado)) {
        visible = false;
      }
    }

    el.hidden = !visible;
  }
}


/* ===== 3. BOTONES DE FILTRO ===== */
for (const grupo of document.querySelectorAll(".filtros")) {
  const filtro = grupo.dataset.filtro;
  elegido[filtro] = "todos";

  for (const boton of grupo.querySelectorAll(".filtro")) {
    boton.addEventListener("click", function () {
      elegido[filtro] = boton.dataset.valor;

      // Marcamos el botón activo
      for (const b of grupo.querySelectorAll(".filtro")) {
        b.classList.remove("activo");
      }
      boton.classList.add("activo");

      aplicar();
    });
  }
}


/* ===== 4. BUSCADOR ===== */
const buscador = document.querySelector(".buscador");

if (buscador) {
  buscador.addEventListener("input", function () {
    textoBuscado = buscador.value.toLowerCase().trim();
    aplicar();
  });
}
