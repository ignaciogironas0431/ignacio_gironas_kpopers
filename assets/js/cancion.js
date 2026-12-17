/* =========================================================
   FICHA DE CANCIÓN (pages/cancion.html?id=...)
   Busca la canción elegida en repertorio.json y llena la ficha.
   Hay dos tipos de canciones en el JSON:
   - Completas: tienen short de tutorial ("video"), datos y conteo.
   - Simples: solo tienen el momento en un video de RPD ("rpd").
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

  // Una sola lista con todas las canciones (y su tipo de grupo)
  const todas = [];
  for (const categoria of datos.categorias) {
    for (const cancion of categoria.canciones) {
      cancion.categoria = categoria.nombre;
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


  /* ===== 4. DATOS QUE TIENEN TODAS ===== */
  document.querySelector("#categoria").textContent = cancion.categoria;
  document.querySelector("#titulo").textContent = cancion.titulo;
  document.querySelector("#grupo").textContent = cancion.grupo;
  document.querySelector("#compartir").href = "https://wa.me/?text=" + encodeURIComponent("Repasemos " + cancion.titulo + " de " + cancion.grupo + " para el RPD");


  /* ===== 5. EL VIDEO ===== */
  // Mostramos la ficha ANTES de poner el video: si YouTube carga
  // mientras la ficha está oculta, el reproductor queda chiquito.
  estado.textContent = "";
  ficha.hidden = false;

  const video = document.querySelector("#video");
  const coreografia = document.querySelector("#coreografia");

  if (cancion.video) {
    // Canción completa: short vertical de tutorial
    video.src = "https://www.youtube.com/embed/" + cancion.video;
    coreografia.href = "https://youtube.com/shorts/" + cancion.video;
  } else {
    // Canción simple: el video del RPD empieza justo en esa canción
    video.src = "https://www.youtube.com/embed/" + cancion.rpd.video + "?start=" + cancion.rpd.segundo;
    coreografia.href = "https://www.youtube.com/watch?v=" + cancion.rpd.video + "&t=" + cancion.rpd.segundo + "s";
    coreografia.textContent = "Ver en el video del RPD ↗";
    ficha.classList.add("ficha-ancha");   // video horizontal
  }


  /* ===== 6. LO QUE SOLO TIENEN LAS CANCIONES COMPLETAS ===== */
  if (cancion.inicio) {
    document.querySelector("#parte").textContent = cancion.parte;
    document.querySelector("#inicio").textContent = cancion.inicio;
    document.querySelector("#duracion").textContent = cancion.duracion;
  } else {
    document.querySelector("#datos").hidden = true;
  }

  if (cancion.nota) {
    document.querySelector("#nota").textContent = cancion.nota;
  } else if (cancion.parte) {
    document.querySelector("#nota").textContent = "Suena la parte: " + cancion.parte + ".";
  } else {
    document.querySelector("#nota").hidden = true;
  }

  if (cancion.conteo) {
    for (const fila of cancion.conteo) {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${fila[0]}</td><td>${fila[1]}</td>`;
      document.querySelector("#conteo").append(tr);
    }
  } else {
    document.querySelector("#bloque-conteo").hidden = true;
  }


  /* ===== 7. CANCIÓN ANTERIOR Y SIGUIENTE ===== */
  // Si llega al final, vuelve al inicio
  const anterior = todas[(posicion - 1 + todas.length) % todas.length];
  const siguiente = todas[(posicion + 1) % todas.length];
  document.querySelector("#anterior").href = "cancion.html?id=" + anterior.id;
  document.querySelector("#siguiente").href = "cancion.html?id=" + siguiente.id;


  /* ===== 8. MÁS CANCIONES: las 4 que siguen en la lista ===== */
  for (let i = 1; i <= 4; i++) {
    const otra = todas[(posicion + i) % todas.length];
    const card = document.createElement("article");
    card.className = "tarjeta";
    card.innerHTML = `
      <a class="cartel cartel-${otra.cartel}" href="cancion.html?id=${otra.id}">
        <div class="barras"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
        <b>${otra.palabra}</b>
      </a>
      <h3>${otra.titulo}</h3>
      <p>${otra.grupo}</p>
    `;
    otras.append(card);
  }

}


/* ===== 9. INICIAR Y AVISAR SI FALLA ===== */
cargarCancion().catch(function () {
  estado.textContent = "No se pudo cargar la canción.";
});
