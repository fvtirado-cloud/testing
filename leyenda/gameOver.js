document.addEventListener("DOMContentLoaded", function () {
  let continueGameOver = true;
  function prepararPantallaGameOver() {
    if (pantalla == 5 && continueGameOver) {
      continueGameOver = false;
      document.getElementById("pantalla").innerHTML =
        "<div><p>GameOver</p></div>";
      setTimeout(() => {
        reiniciarJuego();
      }, 3000);
    }
  }
  function reiniciarJuego() {
    pantalla = 0;
    teamBBDD = [];
    baddiesSelectorium = [
      [0, 0, 1],
      [0, 0, 1],
      [0, 0, 1],
      [0, 0, 1],
    ];
    battleLose = true;
    cineActual = 0;
    nextPant = 0;
    money = 0;
    itemBags = [20, [0, 0, 0, 0, 0]];

    recompensatorium = [[], 0, []];

    mapatorium = { coorPlay: [3, 3], mapaId: 0 };
  }
  let intervaloPant5 = setInterval(() => {
    prepararPantallaGameOver();
  }, 100);
});
