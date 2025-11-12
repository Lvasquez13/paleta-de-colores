      const grilla = document.getElementById("grilla");
      const cuadros = document.querySelectorAll(".cuadro");
      const body = document.querySelector("body");


      cuadros.forEach(cuadro => {
        cuadro.addEventListener("mouseenter", () => {
          // obtiene el color del cuadrado
          const color = getComputedStyle(cuadro).backgroundColor;
          // cambia el color del padre
          body.style.backgroundColor = color;
        });

        cuadro.addEventListener("mouseleave", () => {
          // cuando el mouse sale, vuelve al color inicial
          grilla.style.backgroundColor = "transparent";
          body.style.backgroundColor = "#1e1e1e";

        });
      });
  