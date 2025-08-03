/*2. Crea una aplicación cuyo código HTML contenga únicamente una caja roja. Cada vez que
el usuario pulse algunas de las teclas de los cursores (flecha arriba, flecha abajo, flecha
a derecha, flecha a izquierda) la caja debe desplazarse 10 px en la dirección establecida por el cursor. */

let container = document.getElementsByClassName("container")[0];

let posX = 0;
let posY = 0;

document.addEventListener("keydown", function (event) {
  switch (event.key) {
    case "ArrowLeft":
      posX -= 10;
      break;
    case "ArrowRight":
      posX += 10;
      break;
    case "ArrowUp":
      posY -= 10;
      break;
    case "ArrowDown":
      posY += 10;
      break;
  }

  container.style.left = posX + "px";
  container.style.top = posY + "px";
});
