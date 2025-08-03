// 1. Crea una página HTML con un contenedor de una imagen. Debes tener preparadas diez
// imágenes y en función de la tecla numérica que se pulse (0, 1, 2, 3, 4, 5, 6, 7, 8, 9)
// debe aparecer esa imagen en el contenedor. Cuando se pulse otro número, debe vaciarse el
//  contenedor y cargarse de nuevo su imagen correspondiente.

let imagen = document.getElementsByClassName("imagen")[0];

document.addEventListener("keydown", function (event) {
  if (event.key === "0") {
    imagen.src = "./ejercicio1-img/image0.png";
    document.dispatchEvent(event);
  }
  if (event.key === "1") {
    imagen.src = "./ejercicio1-img/image1.png";
    document.dispatchEvent(event);
  }
  if (event.key === "2") {
    imagen.src = "./ejercicio1-img/image2.png";
    document.dispatchEvent(event);
  }
  if (event.key === "3") {
    imagen.src = "./ejercicio1-img/image3.png";
    document.dispatchEvent(event);
  }
  if (event.key === "4") {
    imagen.src = "./ejercicio1-img/image4.png";
    document.dispatchEvent(event);
  }
  if (event.key === "5") {
    imagen.src = "./ejercicio1-img/image5.png";
    document.dispatchEvent(event);
  }
  if (event.key === "6") {
    imagen.src = "./ejercicio1-img/image6.png";
    document.dispatchEvent(event);
  }
  if (event.key === "7") {
    imagen.src = "./ejercicio1-img/image7.png";
    document.dispatchEvent(event);
  }
  if (event.key === "8") {
    imagen.src = "./ejercicio1-img/image8.png";
    document.dispatchEvent(event);
  }
  if (event.key === "9") {
    imagen.src = "./ejercicio1-img/image9.png";
    document.dispatchEvent(event);
  }
});
