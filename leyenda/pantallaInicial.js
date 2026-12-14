document.addEventListener("DOMContentLoaded", function () {
  let continuePantInic = true;
  function prepararPantalla() {
    if (pantalla == 0 && continuePantInic) {
      document.getElementById("pantalla").innerHTML =
        "<div><p>Leyenda 0: La isla</p><button id='iniciar'>Nueva partida</button><button>Continuar</button><button id='config'>Configuración</button></div>";
      document.getElementById("iniciar").addEventListener("click", () => {
        cambiarAInicio();
      });
      document.getElementById("config").addEventListener("click", () => {
        cambiarAConfigur();
      });
      continuePantInic = false;
    }
  }
  function cambiarAInicio() {
    pantalla = 3;
    cineActual = 0;
    continuePantInic = true;
  }
  function cambiarAConfigur() {
    pantalla = -1;
    continuePantInic = true;
  }

  let intervaloPant1 = setInterval(() => {
    prepararPantalla();
  }, 100);
});
