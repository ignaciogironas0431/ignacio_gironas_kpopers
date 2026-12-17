/* =========================================================
   MENÚ HAMBURGUESA (todas las páginas)
   Al tocar el botón, el menú se abre o se cierra.
   ========================================================= */

const botonMenu = document.querySelector("#boton-menu");
const menu = document.querySelector(".menu");

botonMenu.addEventListener("click", function () {
  // toggle: si tiene la clase la quita, si no la tiene la pone
  menu.classList.toggle("abierto");
  botonMenu.classList.toggle("abierto");

  // Para lectores de pantalla: avisar si está abierto o cerrado
  const abierto = menu.classList.contains("abierto");
  botonMenu.setAttribute("aria-expanded", abierto);
});
