document.addEventListener("DOMContentLoaded", function () {
  let continueRecom = true;

  let recuerdoNivel = [];
  let recuerdoAprend = [];
  let recuerdoStats = [];
  let recuerdoActor = 0;
  let recuerdoPunto = 0;
  function prepararPantallaRecom() {
    if (pantalla == 4 && continueRecom) {
      continueRecom = false;
      document.getElementById("pantalla").innerHTML =
        "<div><div>Victoria</div><div id='central'></div><div id='zonaBot'></div></div>";
      zonaExp();
    }
  }

  function zonaExp() {
    //Construye la zonaExp
    let contenido = "";
    recuerdoNivel = [0, 0, 0, 0, 0];
    recuerdoStats = [];
    recuerdoAprend = [[], [], [], [], []];
    //0:SubidaPorClase 1:SubidaPorCrec 2:SubidaPorEleccion
    for (let i = 0; i < 5; i++) {
      recuerdoStats.push({
        vida: [0, 0],
        poder: [0, 0],
        atake: [0, 0, 0],
        defensa: [0, 0, 0],
        mente: [0, 0, 0],
        velocidad: [0, 0, 0],
        suerte: [0, 0, 0],
      });
    }
    recuerdoActor = 0;
    recuerdoPunto = 0;
    teamBBDD.forEach((actor, index) => {
      contenido += "<div id='actor_" + index + "'><p>" + actor.nombre;
      if (recompensatorium[0].includes(index)) {
        contenido += " no gana exp.";
      } else {
        contenido += " " + actor.exp[0] + "/" + actor.exp[1];
      }
      if (recuerdoNivel[index] > 0) {
        contenido += " sube ";
        if (recuerdoNivel[index] == 1) {
          contenido += "un nivel";
        } else {
          contenido += recuerdoNivel[index] + " niveles";
        }
      }
      contenido += ".</p>";
      contenido +=
        "<progress max='" + actor.exp[1] + "' value='" + actor.exp[0] + "'>";
      contenido += "</div>";
    });
    document.getElementById("central").innerHTML = contenido;

    let tiempoEsp = 0;
    for (let i = recompensatorium[1]; i > 0; i -= 1) {
      tiempoEsp += 20;

      setTimeout(() => {
        subirNivel();
        actualizarZonaExp();
      }, tiempoEsp);
    }
    tiempoEsp += 1000;
    console.log(teamBBDD);
    /*teamBBDD.forEach((actor, index) => {
      if (!recompensatorium[0].includes(index)) {
        teamBBDD[index].exp[0] += recompensatorium[1];
      }
    });
    console.log(teamBBDD);
    setTimeout(() => {
      actualizarZonaExp();
    }, 1000);*/
    setTimeout(() => {
      document.getElementById("zonaBot").innerHTML =
        "<button id='botonNext'>Siguiente</button>";
      document.getElementById("botonNext").addEventListener("click", () => {
        zonaNivel();
      });
    }, tiempoEsp);
  }
  function zonaNivel() {
    let suma = 0;
    console.log(recuerdoNivel);
    recuerdoNivel.forEach((nivel) => {
      suma += nivel;
    });
    console.log(suma);
    if (suma > 0) {
      document.getElementById("central").innerHTML = "";

      document.getElementById("zonaBot").innerHTML = "";
      recuerdoPunto = recuerdoNivel[recuerdoActor];
      actualizarZonaNivel();
    } else {
      zonaMoch();
    }
  }
  function zonaMoch() {
    if (recompensatorium[2].length > 0) {
      actualizarZonaMoch();
    } else {
      finalizar();
    }
  }
  function finalizar() {
    pantalla = 6;
    continueRecom = true;
  }
  function actualizarZonaMoch() {
    let contenido =
      "<div><div><p>Mochila " +
      itemBags[1].length +
      "/" +
      itemBags[0] +
      ":</p><p>Selecciona un objeto de la mochila para tirarlo:</p></div><div id='mochila'><div>";
    itemBags[1].forEach((item, index) => {
      contenido +=
        "<button id='tirar_" +
        index +
        "'>" +
        almaItems[item].nombre +
        "</button>";
      if ((index + 1) % 5 == 0) {
        contenido += "</div>";
        if (index + 1 < itemBags[1].length) {
          contenido += "<div>";
        }
      } else if (index + 1 == itemBags[1].length) {
        contenido += "</div>";
      }
    });
    contenido +=
      "</div><div><div><p>Selecciona un objeto para añadirlo:</p></div><div id='recompensa'><div>";
    recompensatorium[2].forEach((itemRec, index) => {
      contenido +=
        "<button id='recoger_" +
        index +
        "'>" +
        almaItems[itemRec].nombre +
        "</button>";
      if ((index + 1) % 5 == 0) {
        contenido += "</div>";
        if (index + 1 < recompensatorium[2].length) {
          contenido += "<div>";
        }
      } else if (index + 1 == recompensatorium[2].length) {
        contenido += "</div>";
      }
    });
    contenido += "</div></div><div id='mensaje_item'></div></div>";
    document.getElementById("central").innerHTML = contenido;
    itemBags[1].forEach((item, index) => {
      document
        .getElementById("tirar_" + index)
        .addEventListener("click", () => {
          tirarItem(index, item);
        });
    });
    recompensatorium[2].forEach((item, index) => {
      document
        .getElementById("recoger_" + index)
        .addEventListener("click", () => {
          cogerItem(index, item);
        });
    });

    document.getElementById("zonaBot").innerHTML =
      "<button id='finalizar'>Finalizar</button>";
    document.getElementById("finalizar").addEventListener("click", () => {
      finalizar();
    });
  }
  function tirarItem(ind, id) {
    //Si no es un objeto tirable, no lo puede tirar
    if (![2].includes(almaItems[id].tipo)) {
      itemBags[1].splice(ind, 1);

      recompensatorium[2].push(id);
      actualizarZonaMoch();
    } else {
      document.getElementById("mensaje_item").innerHTML =
        "<p>No puedes tirar esto: " + almaItems[id].nombre + " .</p>";
    }
  }
  function cogerItem(ind, id) {
    if (itemBags[1].length + 1 <= itemBags[0]) {
      recompensatorium[2].splice(ind, 1);

      itemBags[1].push(id);
      actualizarZonaMoch();
    } else {
      document.getElementById("mensaje_item").innerHTML =
        "<p>No queda más espacio en la mochila.</p>";
    }
  }
  function actualizarZonaNivel(botonesSubir = true) {
    console.log("uno");
    if (recuerdoActor < 5) {
      console.log("dos");
      if (recuerdoNivel[recuerdoActor] >= 1) {
        if (!recompensatorium[0].includes(recuerdoActor)) {
          console.log("tres");
          let contenido =
            "<div><p>" +
            teamBBDD[recuerdoActor].nombre +
            " sube al nivel " +
            teamBBDD[recuerdoActor].nivel;

          let contBas = [];
          recuerdoAprend[recuerdoActor].forEach((mov) => {
            if (mov[0] == 0) {
              contBas.push(mov[1]);
            }
          });
          if (contBas.length > 0) {
            contenido += "</p><p>Ha aprendido estos basicos: ";
            contBas.forEach((contB) => {
              contenido += almaBasicos[contB].nombre;
            });
          }
          console.log(teamBBDD[recuerdoActor].basicos);
          contenido +=
            "</p><p>Vida: Origen." +
            (teamBBDD[recuerdoActor].vida[0] -
              (recuerdoStats[recuerdoActor].vida[0] +
                recuerdoStats[recuerdoActor].vida[1])) +
            "+ PorClase." +
            recuerdoStats[recuerdoActor].vida[0] +
            "+ PorEqui." +
            recuerdoStats[recuerdoActor].vida[1] +
            "=" +
            teamBBDD[recuerdoActor].vida[0] +
            "</p><p>Poder: Origen." +
            (teamBBDD[recuerdoActor].poder[0] -
              (recuerdoStats[recuerdoActor].poder[0] +
                recuerdoStats[recuerdoActor].poder[1])) +
            "+ PorClase." +
            recuerdoStats[recuerdoActor].poder[0] +
            "+ PorEqui." +
            recuerdoStats[recuerdoActor].poder[1] +
            "=" +
            teamBBDD[recuerdoActor].poder[0] +
            "</p><p>---Elige una Stat para subir---</p><p id='punt_rest'>Puntos restantes: " +
            recuerdoPunto +
            "</p><p>Fuerza: Origen." +
            (teamBBDD[recuerdoActor].atake -
              (recuerdoStats[recuerdoActor].atake[0] +
                recuerdoStats[recuerdoActor].atake[1] +
                recuerdoStats[recuerdoActor].atake[2])) +
            "+ PorClase." +
            recuerdoStats[recuerdoActor].atake[0] +
            "+ PorEqui." +
            recuerdoStats[recuerdoActor].atake[1] +
            "+ Extra." +
            recuerdoStats[recuerdoActor].atake[2] +
            "=" +
            teamBBDD[recuerdoActor].atake;

          if (botonesSubir) {
            contenido += "<button id='subir_atk'>Subir +1</button>";
          }
          contenido +=
            "</p><p>Defensa: Origen." +
            (teamBBDD[recuerdoActor].defensa -
              (recuerdoStats[recuerdoActor].defensa[0] +
                recuerdoStats[recuerdoActor].defensa[1] +
                recuerdoStats[recuerdoActor].defensa[2])) +
            "+ PorClase." +
            recuerdoStats[recuerdoActor].defensa[0] +
            "+ PorEqui." +
            recuerdoStats[recuerdoActor].defensa[1] +
            "+ Extra." +
            recuerdoStats[recuerdoActor].defensa[2] +
            "=" +
            teamBBDD[recuerdoActor].defensa;
          if (botonesSubir) {
            contenido += "<button id='subir_def'>Subir +1</button>";
          }
          contenido +=
            "</p><p>Velocidad: Origen." +
            (teamBBDD[recuerdoActor].velocidad -
              (recuerdoStats[recuerdoActor].velocidad[0] +
                recuerdoStats[recuerdoActor].velocidad[1] +
                recuerdoStats[recuerdoActor].velocidad[2])) +
            "+ PorClase." +
            recuerdoStats[recuerdoActor].velocidad[0] +
            "+ PorEqui." +
            recuerdoStats[recuerdoActor].velocidad[1] +
            "+ Extra." +
            recuerdoStats[recuerdoActor].velocidad[2] +
            "=" +
            teamBBDD[recuerdoActor].velocidad;
          if (botonesSubir) {
            contenido += "<button id='subir_vel'>Subir +1</button>";
          }
          contenido +=
            "</p><p>Mente: Origen." +
            (teamBBDD[recuerdoActor].mente -
              (recuerdoStats[recuerdoActor].mente[0] +
                recuerdoStats[recuerdoActor].mente[1] +
                recuerdoStats[recuerdoActor].mente[2])) +
            "+ PorClase." +
            recuerdoStats[recuerdoActor].mente[0] +
            "+ PorEqui." +
            recuerdoStats[recuerdoActor].mente[1] +
            "+ Extra." +
            recuerdoStats[recuerdoActor].mente[2] +
            "=" +
            teamBBDD[recuerdoActor].mente;
          if (botonesSubir) {
            contenido += "<button id='subir_men'>Subir +1</button>";
          }
          contenido +=
            "</p><p>Suerte: Origen." +
            (teamBBDD[recuerdoActor].suerte -
              (recuerdoStats[recuerdoActor].suerte[0] +
                recuerdoStats[recuerdoActor].suerte[1] +
                recuerdoStats[recuerdoActor].suerte[2])) +
            "+ PorClase." +
            recuerdoStats[recuerdoActor].suerte[0] +
            "+ PorEqui." +
            recuerdoStats[recuerdoActor].suerte[1] +
            "+ Extra." +
            recuerdoStats[recuerdoActor].suerte[2] +
            "=" +
            teamBBDD[recuerdoActor].suerte;
          if (botonesSubir) {
            contenido += "<button id='subir_sue'>Subir +1</button>";
          }
          contenido += "</p></div>";
          document.getElementById("central").innerHTML = contenido;

          if (botonesSubir) {
            document
              .getElementById("subir_atk")
              .addEventListener("click", () => {
                subirPunto("atk");
              });
            document
              .getElementById("subir_def")
              .addEventListener("click", () => {
                subirPunto("def");
              });
            document
              .getElementById("subir_vel")
              .addEventListener("click", () => {
                subirPunto("vel");
              });
            document
              .getElementById("subir_men")
              .addEventListener("click", () => {
                subirPunto("men");
              });
            document
              .getElementById("subir_sue")
              .addEventListener("click", () => {
                subirPunto("sue");
              });
          } else {
            setTimeout(() => {
              recuerdoActor += 1;
              recuerdoPunto = recuerdoNivel[recuerdoActor];
              actualizarZonaNivel();
            }, 2000);
          }
        } else {
          recuerdoActor += 1;
          actualizarZonaNivel();
        }
      } else {
        recuerdoActor += 1;
        recuerdoPunto = recuerdoNivel[recuerdoActor];
        actualizarZonaNivel();
      }
    } else {
      zonaMoch();
    }
  }
  function subirPunto(stat) {
    recuerdoPunto -= 1;
    let botonesSubir = true;
    if (recuerdoPunto <= 0) {
      botonesSubir = false;
    }
    if (stat == "atk") {
      recuerdoStats[recuerdoActor].atake[2] += 1;
      teamBBDD[recuerdoActor].atake += 1;
    }
    if (stat == "def") {
      recuerdoStats[recuerdoActor].defensa[2] += 1;
      teamBBDD[recuerdoActor].defensa += 1;
    }
    if (stat == "men") {
      recuerdoStats[recuerdoActor].mente[2] += 1;
      teamBBDD[recuerdoActor].mente += 1;
    }
    if (stat == "vel") {
      recuerdoStats[recuerdoActor].velocidad[2] += 1;
      teamBBDD[recuerdoActor].velocidad += 1;
    }
    if (stat == "sue") {
      recuerdoStats[recuerdoActor].suerte[2] += 1;
      teamBBDD[recuerdoActor].suerte += 1;
    }

    actualizarZonaNivel(botonesSubir);
  }
  function actualizarZonaExp() {
    teamBBDD.forEach((actor, index) => {
      let contenido = "<p>" + actor.nombre;
      if (recompensatorium[0].includes(index)) {
        contenido += " no gana exp";
      } else {
        contenido += " " + actor.exp[0] + "/" + actor.exp[1];
        if (recuerdoNivel[index] > 0) {
          contenido += " sube ";
          if (recuerdoNivel[index] == 1) {
            contenido += "un nivel";
          } else {
            contenido += recuerdoNivel[index] + " niveles";
          }
        }
      }
      contenido += ".</p>";
      contenido +=
        "<progress max='" + actor.exp[1] + "' value='" + actor.exp[0] + "'>";
      document.getElementById("actor_" + index).innerHTML = contenido;
    });
  }

  function subirNivel() {
    teamBBDD.forEach((actor, index) => {
      if (!recompensatorium[0].includes(index)) {
        teamBBDD[index].exp[0] += 1;
        //Subida de nivel
        if (teamBBDD[index].exp[0] >= teamBBDD[index].exp[1]) {
          teamBBDD[index].exp[0] = 0;
          teamBBDD[index].exp[1] = Math.floor(
            teamBBDD[index].exp[1] + teamBBDD[index].exp[1] * 1.25
          );
          teamBBDD[index].nivel += 1;
          recuerdoNivel[index] += 1;
          //Añadir basicos
          almaClases[teamBBDD[index].clase].aprendeBas.forEach((basik) => {
            if (teamBBDD[index].nivel == basik[0]) {
              recuerdoAprend[index].push([0, basik[1]]);
              teamBBDD[index].basicos.push(basik[1]);
            }
          });

          //Vida
          if (
            teamBBDD[index].nivel %
              almaClases[teamBBDD[index].clase].crec.vida[0] ==
            0
          ) {
            //Por clase
            teamBBDD[index].vida[1] +=
              almaClases[teamBBDD[index].clase].crec.vida[1];
            teamBBDD[index].vida[0] +=
              almaClases[teamBBDD[index].clase].crec.vida[1];
            recuerdoStats[index].vida[0] +=
              almaClases[teamBBDD[index].clase].crec.vida[1];
          }
          //Por equipo
          teamBBDD[index].vida[1] += teamBBDD[index].eqCrec[0][1];
          teamBBDD[index].vida[0] += teamBBDD[index].eqCrec[0][1];
          recuerdoStats[index].vida[1] += teamBBDD[index].eqCrec[0][1];
          //Poder
          if (
            teamBBDD[index].nivel %
              almaClases[teamBBDD[index].clase].crec.poder[0] ==
            0
          ) {
            //Por clase
            teamBBDD[index].poder[1] +=
              almaClases[teamBBDD[index].clase].crec.poder[1];
            teamBBDD[index].poder[0] +=
              almaClases[teamBBDD[index].clase].crec.poder[1];
            recuerdoStats[index].poder[0] +=
              almaClases[teamBBDD[index].clase].crec.poder[1];
          }
          //Por equipo
          teamBBDD[index].poder[1] += teamBBDD[index].eqCrec[1][1];
          teamBBDD[index].poder[0] += teamBBDD[index].eqCrec[1][1];
          recuerdoStats[index].poder[1] += teamBBDD[index].eqCrec[1][1];
          //Atake
          if (
            teamBBDD[index].nivel %
              almaClases[teamBBDD[index].clase].crec.atake[0] ==
            0
          ) {
            //Por clase
            teamBBDD[index].atake +=
              almaClases[teamBBDD[index].clase].crec.atake[1];
            recuerdoStats[index].atake[0] +=
              almaClases[teamBBDD[index].clase].crec.atake[1];
          }
          //Por equipo
          teamBBDD[index].atake += teamBBDD[index].eqCrec[2][1];
          recuerdoStats[index].atake[1] += teamBBDD[index].eqCrec[2][1];
          //Defensa
          if (
            teamBBDD[index].nivel %
              almaClases[teamBBDD[index].clase].crec.defensa[0] ==
            0
          ) {
            //Por clase
            teamBBDD[index].defensa +=
              almaClases[teamBBDD[index].clase].crec.defensa[1];
            recuerdoStats[index].defensa[0] +=
              almaClases[teamBBDD[index].clase].crec.defensa[1];
          }
          //Por equipo
          teamBBDD[index].defensa += teamBBDD[index].eqCrec[3][1];
          recuerdoStats[index].defensa[1] += teamBBDD[index].eqCrec[3][1];
          //Velocidad
          if (
            teamBBDD[index].nivel %
              almaClases[teamBBDD[index].clase].crec.velocidad[0] ==
            0
          ) {
            //Por clase
            teamBBDD[index].velocidad +=
              almaClases[teamBBDD[index].clase].crec.velocidad[1];
            recuerdoStats[index].velocidad[0] +=
              almaClases[teamBBDD[index].clase].crec.velocidad[1];
          }
          //Por equipo
          teamBBDD[index].velocidad += teamBBDD[index].eqCrec[4][1];
          recuerdoStats[index].velocidad[1] += teamBBDD[index].eqCrec[4][1];
          //Mente
          if (
            teamBBDD[index].nivel %
              almaClases[teamBBDD[index].clase].crec.mente[0] ==
            0
          ) {
            //Por clase
            teamBBDD[index].mente +=
              almaClases[teamBBDD[index].clase].crec.mente[1];
            recuerdoStats[index].mente[0] +=
              almaClases[teamBBDD[index].clase].crec.mente[1];
          }
          //Por equipo
          teamBBDD[index].mente += teamBBDD[index].eqCrec[5][1];
          recuerdoStats[index].mente[1] += teamBBDD[index].eqCrec[5][1];
          //Suerte
          if (
            teamBBDD[index].nivel %
              almaClases[teamBBDD[index].clase].crec.suerte[0] ==
            0
          ) {
            //Por clase
            teamBBDD[index].suerte +=
              almaClases[teamBBDD[index].clase].crec.suerte[1];
            recuerdoStats[index].suerte[0] +=
              almaClases[teamBBDD[index].clase].crec.suerte[1];
          }
          //Por equipo
          teamBBDD[index].suerte += teamBBDD[index].eqCrec[6][1];
          recuerdoStats[index].suerte[1] += teamBBDD[index].eqCrec[6][1];
        }
      }
    });
  }

  let intervaloPant4 = setInterval(() => {
    prepararPantallaRecom();
  }, 100);
});
