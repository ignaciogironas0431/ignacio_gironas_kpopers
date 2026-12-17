# K-Agenda · Plaza Camacho

Cartelera de la comunidad K-pop de la Plaza Camacho (La Paz).
Proyecto final de **Taller de Diseño Digital 1** · UCB · Ignacio Gironás · 2026.

## La persona: Cami

Cami Ramos tiene 19 años, estudia y baila covers con su grupo **Reverance**.
Va a la plaza los viernes y sábados, usa el celular con una mano y al aire libre,
y coordina todo por WhatsApp. La página responde a sus tres escenarios:

| Escenario | Lo que necesita | Páginas |
|---|---|---|
| 1. ¿Qué hay esta semana y dónde? | Qué, cuándo, en qué sector y quién organiza | Agenda, Ficha de evento, En vivo, Mapa |
| 2. ¿Qué va a sonar en el RPD? | Repasar las canciones y la parte exacta | RPD (repertorio), Ficha de canción |
| 3. Inscribir a su elenco | Ver cupos y mandar todos los datos de una vez | Inscripciones, Formulario, Confirmación |

Decisión principal: **sin cuentas ni base de datos**. K-Agenda informa y
WhatsApp sigue siendo el canal de la comunidad.

## Cómo abrirla

Las páginas leen archivos `.json` con `fetch`, así que hay que abrirlas
desde un servidor (por ejemplo, la extensión **Live Server** de VS Code)
y no con doble clic.

## Carpetas

```
index.html            Inicio
pages/                Las demás páginas
assets/css/styles.css Todos los estilos
assets/js/            Un archivo por función
assets/data/          Los datos (eventos, canciones, convocatorias)
assets/img/           Ícono de la pestaña
```

## Qué hace cada archivo JavaScript

| Archivo | Qué hace |
|---|---|
| `filtros.js` | Filtra tarjetas por día, tipo o texto comparando los atributos `data-*` |
| `evento.js` | Lee `?id=` de la dirección, busca el evento en `eventos.json` y llena la ficha (calendario y WhatsApp incluidos) |
| `repertorio.js` | Crea una tarjeta por cada canción de `repertorio.json` |
| `cancion.js` | Muestra una canción según `?id=`, con su video y la parte que suena |
| `convocatorias.js` | Calcula los cupos que quedan y avisa cuando son pocos |
| `formulario.js` | Arma el mensaje con los 6 datos y abre WhatsApp (`wa.me/?text=`) |
| `menu.js` | Abre y cierra el menú hamburguesa en celular |
| `en-vivo.js` | Compara la hora actual con el cronograma y marca Terminó / Ahora / Sigue |

Para probar En vivo a otra hora: `pages/en-vivo.html?hora=18:15`.

## Datos de ejemplo

Los eventos y convocatorias son de ejemplo para la semana del 18 de diciembre de 2026.
Los grupos de WhatsApp de los fanclubs son reales. Los correos e Instagram de
Contacto son de muestra.
