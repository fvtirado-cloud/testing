let velocidadMovNav = 1;
let tutorialActiv = true;
document.addEventListener("DOMContentLoaded", function () {
  let contineConfig = true;

  function prepararPantallaConfig() {
    if (pantalla == 8 && contineConfig) {
      contineConfig = false;
      document.getElementById("pantalla").innerHTML =
        "<div><button id='botonInicio'>Regresar al inicio</button></div><div><p>Velocidad de movimiento</p><input type='range' min='1' max='9' value='" +
        velocidadMovNav +
        "' id='rangoVelMov'></div>";

      document.getElementById("botonInicio").addEventListener("click", () => {
        pantalla = 0;
        contineConfig = true;
      });
      document.getElementById("rangoVelMov").oninput = function () {
        let valor = this.value;
        valor = valor * -1 + 10;
        velocidadMovNav = valor;
        console.log(valor);
      };
    }
  }
  let intervaloPant8 = setInterval(() => {
    prepararPantallaConfig();
  }, 100);
});
