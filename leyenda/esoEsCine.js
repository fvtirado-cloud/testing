document.addEventListener("DOMContentLoaded", function () {
  let continueCine = true;
  let frameActual = 0;
  function prepararPantallaCine() {
    if (pantalla == 3 && continueCine) {
      frameActual = 0;
      continueCine = false;
      document.getElementById("pantalla").innerHTML =
        "<div id='cineZona'></div>";
      if (almaCine[cineActual].textos[frameActual].includes("(")) {
        console.log("Dectect");
        let frase = almaCine[cineActual].textos[frameActual];
        frase = frase.replace("(A1)", teamBBDD[0].nombre);
        document.getElementById("cineZona").innerHTML =
          "<p id='frame'>" +
          frase +
          "</p><button id='botNext'>Siguiente</button>";
      } else {
        document.getElementById("cineZona").innerHTML =
          "<p id='frame'>" +
          almaCine[cineActual].textos[frameActual] +
          "</p><button id='botNext'>Siguiente</button>";
      }
      document.getElementById("botNext").addEventListener("click", () => {
        cambiarEscena();
      });
    }
  }
  function cambiarEscena() {
    frameActual += 1;
    //Cambiar de frame
    if (almaCine[cineActual].textos.length > frameActual) {
      document.getElementById("frame").innerHTML =
        almaCine[cineActual].textos[frameActual];
    }
    //Si termina el cine
    else {
      //Si entra en batalla
      if (almaCine[cineActual].direccion[0] == 2) {
        baddiesSelectorium = [];
        for (let i = 0; i < almaCine[cineActual].direccion[1].length; i++) {
          console.log(i);
          baddiesSelectorium.push([
            almaCine[cineActual].direccion[1][i][0],
            almaCine[cineActual].direccion[1][i][1],
            almaCine[cineActual].direccion[1][i][2],
          ]);
        }
      }
      pantalla = almaCine[cineActual].direccion[0];
      continueCine = true;
    }
  }

  let intervaloPant3 = setInterval(() => {
    prepararPantallaCine();
  }, 100);
});
