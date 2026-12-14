let recuerdoBatallaId = -1;
let fisEvent = [];
let fisBaddies = [];
let intervalNavegaPlay;
let intervalNavegaPlay2;
let intervalNavegaPlay3;
let intervalNavegaPlay4;
document.addEventListener("DOMContentLoaded", function () {
  let continueNavega = true;
  let activadoNavega = false;

  let playLook = "up";
  let bordCol = [];
  let obsCol = [];
  let playerCol = [];
  let eventCol = [];
  let travCol = [];
  let baddCol = [];

  let llavesLis = [];
  let eventosList = [];

  function prepararPantallanavegaMapa() {
    if (pantalla == 6 && continueNavega) {
      continueNavega = false;
      activadoNavega = true;
      recuerdoBatallaId = -1;
      document.getElementById("pantalla").innerHTML =
        "<div id='mapa'><div id='virtuaMap' class='virtualMap'></div><div id='player'></div><div id='infoMapa'></div><div id='textEvent'></div></div>";
      //colocarEventosPri();
      //colocarBaddiesPri();
      virtualizarMapaFij();
      virtualizarMapa();
      crearMapa();
      actualizarMapa();
      setTimeout(() => {
        activarIntervalos();
        instantAct();
      }, 100);
    }
  }
  function colocarBaddiesPri() {
    fisBaddies = [];
    let indexBad = 0;
    almaMaps[mapatorium.mapaId].baddies.forEach((baddie) => {
      if (baddie[0] == "boxMove") {
        let area = [baddie[1][0], baddie[1][1], baddie[2][0], baddie[2][1]];
        let min = baddie[3][2][0];
        let max = baddie[3][2][1];
        let cant = baddie[3][1].length;
        let seleccionaos = [];
        for (let f = 0; f < cant; f++) {
          seleccionaos.push(f);
        }
        let ramdom = Math.floor(Math.random() * (max - min + 1) + min);
        for (let i = ramdom; i > 0; i--) {
          let otro = Math.floor(
            Math.random() * (seleccionaos.length - 1 - 0 + 1) + 0
          );
          let idGrupo = Math.floor(
            Math.random() * (baddie[4].length - 1 - 0 + 1) + 0
          );
          let ind = seleccionaos[otro];
          console.log(ind);
          //0:coor 1:mov(3:contador) 2:Escape 3:Grupo 4:Limites
          fisBaddies.push([
            [
              (baddie[3][1][ind][0] - 1) * 5 + 3,
              (baddie[3][1][ind][1] - 1) * 5 + 3,
            ],
            [baddie[3][0], "", 0, 0],
            false,
            [],
            [
              area[0] * 5 - 5,
              area[1] * 5 - 5,
              (area[0] + area[2]) * 5 + 1,
              (area[1] + area[3]) * 5 + 1,
            ],
          ]);
          //Añadir grupo enemigo
          for (let j = 0; j < baddie[4][idGrupo].length; j++) {
            fisBaddies[indexBad][3].push([
              baddie[4][idGrupo][j][0],
              baddie[4][idGrupo][j][1],
              baddie[4][idGrupo][j][2],
            ]);
          }
          indexBad += 1;
          seleccionaos.splice(otro, 1);
        }
      }
    });
    console.log(fisBaddies);
  }
  function colocarEventosPri() {
    fisEvent = [];
    almaMaps[mapatorium.mapaId].events.forEach((evento) => {
      if (
        almaEvents[evento[0]].tipo == "activate" &&
        !llavesGlobals.includes(evento[2])
      ) {
        fisEvent.push([
          evento[0],
          [(evento[1][0] - 1) * 5 + 3, (evento[1][1] - 1) * 5 + 3],
          evento[2],
        ]);
      }
    });
    console.log(fisEvent);
  }
  function instantAct() {
    eventosList = [];
    llavesLis = [];
    almaMaps[mapatorium.mapaId].events.forEach((evento) => {
      if (
        almaEvents[evento[0]].tipo == "instant" &&
        !llavesGlobals.includes(evento[2])
      ) {
        eventosList.push(evento[0]);
        llavesLis.push(evento[2]);
      }
    });
    console.log(eventosList);
    if (eventosList.length > 0) {
      cargarEventoLista();
    }
  }
  function cargarEventoLista() {
    if (eventosList.length > 0) {
      console.log(eventosList);
      console.log(llavesLis);
      let idEv = eventosList[0];
      let llaveEv = llavesLis[0];
      console.log(llaveEv);
      eventosList.shift();
      llavesLis.shift();
      desactivarIntervalos();
      console.log(llaveEv);
      secuenEvento(idEv, 0, llaveEv);
    } else {
      colocarEventosPri();
      virtualizarMapa();
      actualizarMapa();
      activarIntervalos();
    }
  }
  function secuenEvento(id, seqInd, llaveEv) {
    console.log(llaveEv);
    if (seqInd < almaEvents[id].seq.length) {
      let secuenciaTipo = almaEvents[id].seq[seqInd][0];
      if (secuenciaTipo == "text") {
        secuenText(id, seqInd, llaveEv);
      } else if (secuenciaTipo == "global") {
        secuenGlobal(id, seqInd, llaveEv);
      } else if (secuenciaTipo == "text2") {
        secuenText2(id, seqInd, llaveEv);
      } else if (secuenciaTipo == "getItem") {
        secuenItem(id, seqInd, llaveEv);
      } else if (secuenciaTipo == "remItem") {
        secuenBorrIt(id, seqInd, llaveEv);
      }
    } else {
      document.getElementById("textEvent").innerHTML = "";
      cargarEventoLista();
    }
  }
  function secuenText(id, seqInd, llaveEv) {
    document.getElementById("textEvent").innerHTML =
      "<p>" +
      almaEvents[id].seq[seqInd][2] +
      "</p><button id='botonEvent'>" +
      almaEvents[id].seq[seqInd][3] +
      "</button>";

    document.getElementById("botonEvent").addEventListener("click", () => {
      secuenEvento(id, seqInd + almaEvents[id].seq[seqInd][1], llaveEv);
    });
  }
  function secuenGlobal(id, seqInd, llaveEv) {
    console.log(llaveEv);
    if (almaEvents[id].seq[seqInd][3]) {
      if (almaEvents[id].seq[seqInd][2] == -1) {
        llavesGlobals.push(llaveEv);
      } else {
        llavesGlobals.push(almaEvents[id].seq[seqInd][2], llaveEv);
      }
    } else {
    }
    console.log(llavesGlobals);
    secuenEvento(id, seqInd + almaEvents[id].seq[seqInd][1], llaveEv);
  }
  function secuenText2(id, seqInd, llaveEv) {
    document.getElementById("textEvent").innerHTML =
      "<p>" +
      almaEvents[id].seq[seqInd][3] +
      "</p><button id='botonEvent1'>" +
      almaEvents[id].seq[seqInd][4] +
      "</button><button id='botonEvent2'>" +
      almaEvents[id].seq[seqInd][5] +
      "</button>";

    document.getElementById("botonEvent1").addEventListener("click", () => {
      secuenEvento(id, seqInd + almaEvents[id].seq[seqInd][1], llaveEv);
    });
    console.log(seqInd + almaEvents[id].seq[seqInd][2]);
    document.getElementById("botonEvent2").addEventListener("click", () => {
      secuenEvento(id, seqInd + almaEvents[id].seq[seqInd][2], llaveEv);
    });
  }
  function secuenItem(id, seqInd, llaveEv) {
    if (itemBags[0] > itemBags[1].length) {
      itemBags[1].push(almaEvents[id].seq[seqInd][3]);
      secuenEvento(id, seqInd + almaEvents[id].seq[seqInd][1], llaveEv);
    } else {
      secuenEvento(id, seqInd + almaEvents[id].seq[seqInd][2], llaveEv);
    }
  }
  function secuenBorrIt(id, seqInd, llaveEv) {
    if (itemBags[1].includes(almaEvents[id].seq[seqInd][3])) {
      let n;
      for (let i = 0; i < itemBags[1].length; i++) {
        if (itemBags[1][i] == almaEvents[id].seq[seqInd][3]) {
          n = i;
          console.log(n);
        }
      }
      itemBags[1].splice(n, 1);
      secuenEvento(id, seqInd + almaEvents[id].seq[seqInd][1], llaveEv);
    } else {
      secuenEvento(id, seqInd + almaEvents[id].seq[seqInd][2], llaveEv);
    }
  }
  function virtualizarMapaFij() {
    //Esto solo se carga una vez al cargar el mapa, son colisiones inmoviles
    //Colision con borde mapa
    let bordX = almaMaps[mapatorium.mapaId].tamano[0] * 5 + 1;
    let bordY = almaMaps[mapatorium.mapaId].tamano[1] * 5 + 1;
    bordCol = [
      [0, 0],
      [bordX, bordY],
      [0, bordY],
      [bordX, 0],
    ];
    for (let i = 1; i < bordX; i++) {
      bordCol.push([i, 0]);
      bordCol.push([i, bordY]);
    }
    for (let i = 1; i < bordY; i++) {
      bordCol.push([0, i]);
      bordCol.push([bordX, i]);
    }
    //Colision de obstaculos
    obsCol = [];
    for (let i1 = 0; i1 < almaMaps[mapatorium.mapaId].obst.length; i1++) {
      let tradX = (almaMaps[mapatorium.mapaId].obst[i1][1][0] - 1) * 5 + 3;
      let tradY = (almaMaps[mapatorium.mapaId].obst[i1][1][1] - 1) * 5 + 3;
      if (almaMaps[mapatorium.mapaId].obst[i1][0] == "bloq") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            obsCol.push([tradX + x1, tradY + y1]);
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "dia-izqUp") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (y1 >= x1) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "dia-derDown") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (y1 <= x1) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "dia-derUp") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (y1 >= x1 * -1) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "dia-izqDown") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (y1 <= x1 * -1) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "line-up") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (y1 == 2) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "line-down") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (y1 == -2) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "line-der") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (x1 == 2) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "line-izq") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (x1 == -2) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "tube-x") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (y1 == -2 || y1 == 2) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "tube-y") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (x1 == -2 || x1 == 2) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "middle-y") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (x1 == 0) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "middle-x") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (y1 == 0) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "cross") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (y1 == 0 || x1 == 0) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "mini-blok") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (y1 <= 1 && x1 <= 1 && y1 >= -1 && x1 >= -1) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "anti-tube-x") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (y1 > -2 && y1 < 2) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "anti-tube-y") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (x1 > -2 && x1 < 2) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "big-cross") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (!((y1 == -2 || y1 == 2) && (x1 == -2 || x1 == 2))) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "anti-cross") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if ((y1 == -2 || y1 == 2) && (x1 == -2 || x1 == 2)) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "pixel") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (y1 == 0 && x1 == 0) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "cube") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (y1 >= -1 && x1 >= -1 && y1 <= 1 && x1 <= 1) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "l-izqDown") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (y1 == -2 || x1 == -2) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "l-izqUp") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (y1 == 2 || x1 == -2) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "l-derDown") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (y1 == -2 || x1 == 2) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "l-derUp") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (y1 == 2 || x1 == 2) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "u-down") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (y1 == 2 || x1 == 2 || x1 == -2) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "u-up") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (y1 == -2 || x1 == 2 || x1 == -2) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "u-der") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (y1 == 2 || x1 == -2 || y1 == -2) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      } else if (almaMaps[mapatorium.mapaId].obst[i1][0] == "u-izq") {
        for (let y1 = -2; y1 < 3; y1++) {
          for (let x1 = -2; x1 < 3; x1++) {
            if (y1 == 2 || x1 == 2 || y1 == -2) {
              obsCol.push([tradX + x1, tradY + y1]);
            }
          }
        }
      }
    }
    //Colision de travels
    travCol = [];
    for (let i2 = 0; i2 < almaMaps[mapatorium.mapaId].travel.length; i2++) {
      let travX = (almaMaps[mapatorium.mapaId].travel[i2][2][0] - 1) * 5 + 3;
      let travY = (almaMaps[mapatorium.mapaId].travel[i2][2][1] - 1) * 5 + 3;

      for (let y2 = -2; y2 < 3; y2++) {
        for (let x2 = -2; x2 < 3; x2++) {
          travCol.push([travX + x2, travY + y2]);
        }
      }
    }
  }
  function virtualizarMapa() {
    //Colision del player 3x3
    playerCol = [[mapatorium.coorPlay[0], mapatorium.coorPlay[1]]];
    playerCol.push([mapatorium.coorPlay[0] - 1, mapatorium.coorPlay[1] - 1]);
    playerCol.push([mapatorium.coorPlay[0] - 1, mapatorium.coorPlay[1]]);
    playerCol.push([mapatorium.coorPlay[0] - 1, mapatorium.coorPlay[1] + 1]);
    playerCol.push([mapatorium.coorPlay[0] + 1, mapatorium.coorPlay[1] - 1]);
    playerCol.push([mapatorium.coorPlay[0] + 1, mapatorium.coorPlay[1]]);
    playerCol.push([mapatorium.coorPlay[0] + 1, mapatorium.coorPlay[1] + 1]);
    playerCol.push([mapatorium.coorPlay[0], mapatorium.coorPlay[1] + 1]);
    playerCol.push([mapatorium.coorPlay[0], mapatorium.coorPlay[1] - 1]);
    //Colision de eventos 3x3
    eventCol = [];
    fisEvent.forEach((evento) => {
      eventCol.push([evento[1][0], evento[1][1]]);
      eventCol.push([evento[1][0] - 1, evento[1][1] - 1]);
      eventCol.push([evento[1][0] - 1, evento[1][1]]);
      eventCol.push([evento[1][0] - 1, evento[1][1] + 1]);
      eventCol.push([evento[1][0] + 1, evento[1][1] - 1]);
      eventCol.push([evento[1][0] + 1, evento[1][1]]);
      eventCol.push([evento[1][0] + 1, evento[1][1] + 1]);
      eventCol.push([evento[1][0], evento[1][1] + 1]);
      eventCol.push([evento[1][0], evento[1][1] - 1]);
    });
    //Colision de baddies 3x3
    baddCol = [];
    fisBaddies.forEach((baddie) => {
      baddCol.push([baddie[0][0], baddie[0][1]]);
      baddCol.push([baddie[0][0] - 1, baddie[0][1] - 1]);
      baddCol.push([baddie[0][0] - 1, baddie[0][1]]);
      baddCol.push([baddie[0][0] - 1, baddie[0][1] + 1]);
      baddCol.push([baddie[0][0] + 1, baddie[0][1] - 1]);
      baddCol.push([baddie[0][0] + 1, baddie[0][1]]);
      baddCol.push([baddie[0][0] + 1, baddie[0][1] + 1]);
      baddCol.push([baddie[0][0], baddie[0][1] + 1]);
      baddCol.push([baddie[0][0], baddie[0][1] - 1]);
    });
  }
  function crearMapa() {
    document.getElementById("virtuaMap").innerHTML = "";
    let multX = almaMaps[mapatorium.mapaId].tamano[0] * 5;
    let multY = almaMaps[mapatorium.mapaId].tamano[1] * 5;
    for (let simY = 1; simY <= multY; simY++) {
      document
        .getElementById("virtuaMap")
        .insertAdjacentHTML(
          "beforeend",
          "<div id='fila_" + simY + "' class='NavegaFila'></div>"
        );
      for (let simX = 1; simX <= multX; simX++) {
        let claesEl = "casilla";
        playerCol.forEach((playCop) => {
          if (playCop[0] == simX && playCop[1] == simY) {
            claesEl += " player";
          }
        });
        obsCol.forEach((obsCop) => {
          if (obsCop[0] == simX && obsCop[1] == simY) {
            claesEl += " obst";
          }
        });
        eventCol.forEach((evCop) => {
          if (evCop[0] == simX && evCop[1] == simY) {
            claesEl += " event";
          }
        });
        travCol.forEach((traCop) => {
          if (traCop[0] == simX && traCop[1] == simY) {
            claesEl += " travel";
          }
        });
        let elemento =
          "<div id='casilla_" +
          simX +
          "_" +
          simY +
          "' class='" +
          claesEl +
          "'></div>";
        document
          .getElementById("fila_" + simY)
          .insertAdjacentHTML("beforeend", elemento);
      }
    }
  }
  function actualizarMapa() {
    document.getElementById("player").innerHTML =
      "X:" + mapatorium.coorPlay[0] + " Y:" + mapatorium.coorPlay[1];
    document.getElementById("infoMapa").innerHTML = "Mapa:" + mapatorium.mapaId;
    let multX = almaMaps[mapatorium.mapaId].tamano[0] * 5;
    let multY = almaMaps[mapatorium.mapaId].tamano[1] * 5;

    for (let simY = 1; simY <= multY; simY++) {
      for (let simX = 1; simX <= multX; simX++) {
        let claesEl = "casilla";
        playerCol.forEach((playCop) => {
          if (playCop[0] == simX && playCop[1] == simY) {
            claesEl += " player";
          }
        });
        obsCol.forEach((obsCop) => {
          if (obsCop[0] == simX && obsCop[1] == simY) {
            claesEl += " obst";
          }
        });
        eventCol.forEach((evCop) => {
          if (evCop[0] == simX && evCop[1] == simY) {
            claesEl += " event";
          }
        });
        travCol.forEach((traCop) => {
          if (traCop[0] == simX && traCop[1] == simY) {
            claesEl += " travel";
          }
        });

        baddCol.forEach((badCop) => {
          if (badCop[0] == simX && badCop[1] == simY) {
            claesEl += " baddie";
          }
        });

        document.getElementById("casilla_" + simX + "_" + simY).className =
          claesEl;
      }
    }
  }
  function moverPlayer() {
    if (pantalla == 6) {
      let preCoor = [0, 0];
      preCoor[0] = mapatorium.coorPlay[0];
      preCoor[1] = mapatorium.coorPlay[1];
      if (key_Up) {
        preCoor[1] += +1;
      }
      if (key_Down) {
        preCoor[1] += -1;
      }
      if (key_Left) {
        preCoor[0] += -1;
      }
      if (key_Right) {
        preCoor[0] += +1;
      }
      if (
        mapatorium.coorPlay[0] != preCoor[0] ||
        mapatorium.coorPlay[1] != preCoor[1]
      ) {
        if (preCoor[1] > mapatorium.coorPlay[1]) {
          playLook = "up";
        } else if (preCoor[1] < mapatorium.coorPlay[1]) {
          playLook = "down";
        }
        if (preCoor[0] > mapatorium.coorPlay[0]) {
          playLook = "right";
        } else if (preCoor[0] < mapatorium.coorPlay[0]) {
          playLook = "left";
        }
        if (comprobarCoordenadasMovPlay([preCoor[0], preCoor[1]])) {
          mapatorium.coorPlay[0] = preCoor[0];
          mapatorium.coorPlay[1] = preCoor[1];
        } else if (
          comprobarCoordenadasMovPlay([
            mapatorium.coorPlay[0],
            mapatorium.coorPlay[1] + 1,
          ]) &&
          key_Up
        ) {
          playLook = "up";
          mapatorium.coorPlay[1] += 1;
        } else if (
          comprobarCoordenadasMovPlay([
            mapatorium.coorPlay[0],
            mapatorium.coorPlay[1] - 1,
          ]) &&
          key_Down
        ) {
          playLook = "down";
          mapatorium.coorPlay[1] += -1;
        } else if (
          comprobarCoordenadasMovPlay([
            mapatorium.coorPlay[0] - 1,
            mapatorium.coorPlay[1],
          ]) &&
          key_Left
        ) {
          playLook = "left";
          mapatorium.coorPlay[0] += -1;
        } else if (
          comprobarCoordenadasMovPlay([
            mapatorium.coorPlay[0] + 1,
            mapatorium.coorPlay[1],
          ]) &&
          key_Right
        ) {
          playLook = "right";
          mapatorium.coorPlay[0] += 1;
        }
      }
    }
  }
  function moverBaddies() {
    fisBaddies.forEach((baddie, index) => {
      if (baddie[1][1] == "" || baddie[1][1] == "help") {
        if (baddie[1][0] == "azar") {
          let dado = Math.floor(Math.random() * (4 - 0 + 1)) + 0;
          if (dado == 0) {
            fisBaddies[index][1][1] = "no";
          } else if (dado == 1) {
            fisBaddies[index][1][1] = "up";
          } else if (dado == 2) {
            fisBaddies[index][1][1] = "down";
          } else if (dado == 3) {
            fisBaddies[index][1][1] = "left";
          } else if (dado == 4) {
            fisBaddies[index][1][1] = "right";
          }
          fisBaddies[index][1][2] = 5;
        } else if (baddie[1][0] == "followX") {
          if (baddie[1][3] < 5) {
            if (
              baddie[0][0] == mapatorium.coorPlay[0] ||
              baddie[1][1] == "help"
            ) {
              if (baddie[0][1] > mapatorium.coorPlay[1]) {
                fisBaddies[index][1][1] = "down";
              } else {
                fisBaddies[index][1][1] = "up";
              }
            } else {
              if (baddie[0][0] > mapatorium.coorPlay[0]) {
                fisBaddies[index][1][1] = "left";
              } else {
                fisBaddies[index][1][1] = "right";
              }
            }
            fisBaddies[index][1][2] = 1;
          } else {
            fisBaddies[index][1][1] = "no";
            fisBaddies[index][1][2] = 5;
            fisBaddies[index][1][3] = 0;
          }
        } else if (baddie[1][0] == "followY") {
          if (baddie[1][3] < 5) {
            if (
              baddie[0][1] == mapatorium.coorPlay[1] ||
              baddie[1][1] == "help"
            ) {
              if (baddie[0][0] > mapatorium.coorPlay[0]) {
                fisBaddies[index][1][1] = "left";
              } else {
                fisBaddies[index][1][1] = "right";
              }
            } else {
              if (baddie[0][1] > mapatorium.coorPlay[1]) {
                fisBaddies[index][1][1] = "down";
              } else {
                fisBaddies[index][1][1] = "up";
              }
            }
            fisBaddies[index][1][2] = 1;
          } else {
            fisBaddies[index][1][1] = "no";
            fisBaddies[index][1][2] = 5;
            fisBaddies[index][1][3] = 0;
          }
        }
      }
    });
    for (let i = 0; i < fisBaddies.length; i++) {
      if (fisBaddies[i][1][1] != "") {
        if (fisBaddies[i][1][1] != "no") {
          let preCoor = [fisBaddies[i][0][0], fisBaddies[i][0][1]];

          if (fisBaddies[i][1][1] == "up") {
            preCoor[1] += 1;
          } else if (fisBaddies[i][1][1] == "down") {
            preCoor[1] -= 1;
          } else if (fisBaddies[i][1][1] == "left") {
            preCoor[0] -= 1;
          } else if (fisBaddies[i][1][1] == "right") {
            preCoor[0] += 1;
          }

          /*baddCol.forEach((baddCop) => {
              console.log(baddCop[1] + 1);
              console.log(fisBaddies[i][4][3]);
              if (baddCop[1] + 1 > fisBaddies[i][4][3]) {
                console.log(baddCop);
              }
            });*/

          if (comprobarCoordenadasMovBadd([preCoor[0], preCoor[1]], i)) {
            fisBaddies[i][0][0] = preCoor[0];
            fisBaddies[i][0][1] = preCoor[1];
          } else {
            if (fisBaddies[i][1][0] == "azar") {
              let otraDir = Math.floor(Math.random() * (3 - 0 + 1)) + 0;
              if (fisBaddies[i][1][1] == "up") {
                if (otraDir == 0) {
                  fisBaddies[i][1][1] = "down";
                } else if (otraDir == 1) {
                  fisBaddies[i][1][1] = "left";
                } else if (otraDir == 2) {
                  fisBaddies[i][1][1] = "right";
                }
              } else if (fisBaddies[i][1][1] == "down") {
                if (otraDir == 0) {
                  fisBaddies[i][1][1] = "up";
                } else if (otraDir == 1) {
                  fisBaddies[i][1][1] = "left";
                } else if (otraDir == 2) {
                  fisBaddies[i][1][1] = "right";
                }
              } else if (fisBaddies[i][1][1] == "left") {
                if (otraDir == 0) {
                  fisBaddies[i][1][1] = "up";
                } else if (otraDir == 1) {
                  fisBaddies[i][1][1] = "down";
                } else if (otraDir == 2) {
                  fisBaddies[i][1][1] = "right";
                }
              } else if (fisBaddies[i][1][1] == "right") {
                if (otraDir == 0) {
                  fisBaddies[i][1][1] = "up";
                } else if (otraDir == 1) {
                  fisBaddies[i][1][1] = "down";
                } else if (otraDir == 2) {
                  fisBaddies[i][1][1] = "left";
                }
              }
            } else if (
              fisBaddies[i][1][0] == "followX" ||
              fisBaddies[i][1][0] == "followY"
            ) {
              fisBaddies[i][1][1] = "help";
            }
          }
        }
        fisBaddies[i][1][2] -= 1;
        if (fisBaddies[i][1][0] == "azar") {
          if (fisBaddies[i][1][2] <= 0) {
            if (fisBaddies[i][1][1] == "no") {
              fisBaddies[i][1][1] = "";
            } else {
              fisBaddies[i][1][1] = "no";
              fisBaddies[i][1][2] = 5;
            }
          }
        } else if (
          fisBaddies[i][1][0] == "followX" ||
          fisBaddies[i][1][0] == "followY"
        ) {
          if (fisBaddies[i][1][2] <= 0 && fisBaddies[i][1][1] != "help") {
            fisBaddies[i][1][1] = "";
            fisBaddies[i][1][3] += 1;
          }
          if (fisBaddies[i][1][1] == "help") {
            fisBaddies[i][1][2] += 1;
          }
        }
      }
    }
  }
  function actuarEvento() {
    if (key_Inter && pantalla == 6) {
      let coor = [];
      let detectEv = [];
      if (playLook == "up") {
        coor[0] = mapatorium.coorPlay[0];
        coor[1] = mapatorium.coorPlay[1] + 4;
      } else if (playLook == "down") {
        coor[0] = mapatorium.coorPlay[0];
        coor[1] = mapatorium.coorPlay[1] - 4;
      } else if (playLook == "left") {
        coor[0] = mapatorium.coorPlay[0] - 4;
        coor[1] = mapatorium.coorPlay[1];
      } else if (playLook == "right") {
        coor[0] = mapatorium.coorPlay[0] + 4;
        coor[1] = mapatorium.coorPlay[1];
      }
      detectEv.push([coor[0], coor[1]]);
      detectEv.push([coor[0] - 1, coor[1] - 1]);
      detectEv.push([coor[0] - 1, coor[1]]);
      detectEv.push([coor[0] - 1, coor[1] + 1]);
      detectEv.push([coor[0] + 1, coor[1] - 1]);
      detectEv.push([coor[0] + 1, coor[1]]);
      detectEv.push([coor[0] + 1, coor[1] + 1]);
      detectEv.push([coor[0], coor[1] + 1]);
      detectEv.push([coor[0], coor[1] - 1]);

      detectEv.forEach((detcCoor) => {
        fisEvent.forEach((evCoor) => {
          if (detcCoor[0] == evCoor[1][0] && detcCoor[1] == evCoor[1][1]) {
            eventosList.push(evCoor[0]);
            llavesLis.push(evCoor[2]);
          }
        });
      });
      if (eventosList.length > 0) {
        cargarEventoLista();
      }
    }
  }
  function ponerPausa() {
    if (key_Pause) {
      console.log("Pausa");
      desactivarIntervalos();
      pantalla = 7;
      continueNavega = true;
    }
  }
  function comprobarCoordenadasMovPlay(coor, extraId = -1) {
    let aceptar = true;

    let playerColCop = [[coor[0], coor[1]]];
    playerColCop.push([coor[0] - 1, coor[1] - 1]);
    playerColCop.push([coor[0] - 1, coor[1]]);
    playerColCop.push([coor[0] - 1, coor[1] + 1]);
    playerColCop.push([coor[0] + 1, coor[1] - 1]);
    playerColCop.push([coor[0] + 1, coor[1]]);
    playerColCop.push([coor[0] + 1, coor[1] + 1]);
    playerColCop.push([coor[0], coor[1] + 1]);
    playerColCop.push([coor[0], coor[1] - 1]);

    playerColCop.forEach((coorCop) => {
      bordCol.forEach((bordCop) => {
        if (coorCop[0] == bordCop[0] && coorCop[1] == bordCop[1]) {
          aceptar = false;
        }
      });
      obsCol.forEach((obsCop) => {
        if (coorCop[0] == obsCop[0] && coorCop[1] == obsCop[1]) {
          aceptar = false;
        }
      });
      eventCol.forEach((evnCop) => {
        if (coorCop[0] == evnCop[0] && coorCop[1] == evnCop[1]) {
          aceptar = false;
        }
      });
    });

    return aceptar;
  }
  function comprobarCoordenadasMovEvent(coor, extraId = -1) {
    let aceptar = true;

    let eventColCop = [[coor[0], coor[1]]];
    eventColCop.push([coor[0] - 1, coor[1] - 1]);
    eventColCop.push([coor[0] - 1, coor[1]]);
    eventColCop.push([coor[0] - 1, coor[1] + 1]);
    eventColCop.push([coor[0] + 1, coor[1] - 1]);
    eventColCop.push([coor[0] + 1, coor[1]]);
    eventColCop.push([coor[0] + 1, coor[1] + 1]);
    eventColCop.push([coor[0], coor[1] + 1]);
    eventColCop.push([coor[0], coor[1] - 1]);

    eventColCop.forEach((coorCop) => {
      bordCol.forEach((bordCop) => {
        if (coorCop[0] == bordCop[0] && coorCop[1] == bordCop[1]) {
          aceptar = false;
        }
      });
      obsCol.forEach((obsCop) => {
        if (coorCop[0] == obsCop[0] && coorCop[1] == obsCop[1]) {
          aceptar = false;
        }
      });
      playerCol.forEach((playCop) => {
        if (coorCop[0] == playCop[0] && coorCop[1] == playCop[1]) {
          aceptar = false;
        }
      });
      eventCol.forEach((evnCop) => {
        if (coorCop[0] == evnCop[0] && coorCop[1] == evnCop[1]) {
          aceptar = false;
        }
      });
    });

    return aceptar;
  }
  function comprobarCoordenadasMovBadd(coor, extraId = 0) {
    let aceptar = true;

    let baddColCop = [[coor[0], coor[1]]];
    for (let Y = -2; Y < 3; Y++) {
      for (let X = -2; X < 3; X++) {
        baddColCop.push([coor[0] + X, coor[1] + Y]);
      }
    }

    let baddiesColCop = [];
    for (let i = 0; i < fisBaddies.length; i++) {
      for (let Y = -2; Y < 3; Y++) {
        for (let X = -2; X < 3; X++) {
          baddiesColCop.push([
            fisBaddies[i][0][0] + X,
            fisBaddies[i][0][1] + Y,
          ]);
        }
      }
    }

    baddColCop.forEach((baddCop) => {
      obsCol.forEach((obsCop) => {
        if (baddCop[0] == obsCop[0] && baddCop[1] == obsCop[1]) {
          aceptar = false;
        }
        baddiesColCop.forEach((other, index) => {
          if (Math.floor(index / 25) != extraId) {
            if (baddCop[0] == other[0] && baddCop[1] == other[1]) {
              aceptar = false;
            }
          }
        });
      });
    });
    baddColCop.forEach((baddCop) => {
      if (baddCop[0] <= fisBaddies[extraId][4][0] - 1) {
        aceptar = false;
      }
      if (baddCop[1] <= fisBaddies[extraId][4][1] - 1) {
        aceptar = false;
      }
      if (baddCop[0] >= fisBaddies[extraId][4][2] + 1) {
        aceptar = false;
      }
      if (baddCop[1] >= fisBaddies[extraId][4][3] + 1) {
        aceptar = false;
      }
    });

    return aceptar;
  }
  function procesoFinalMov() {
    virtualizarMapa();
    actualizarMapa();
    let respuestaTrav = comprobarCoordenadasTrav();
    let respuestaBadd = comprobarCoordenadasBadd();
    if (respuestaBadd > -1) {
      prepararBatalla(respuestaBadd);
    } else if (respuestaTrav > -1) {
      realizarViaje(respuestaTrav);
    }
  }
  function comprobarCoordenadasBadd() {
    let copX = mapatorium.coorPlay[0];
    let copY = mapatorium.coorPlay[1];
    let respuesta = -1;

    baddCol.forEach((baddCop, index) => {
      if (baddCop[0] >= copX - 1 && baddCop[0] <= copX + 1) {
        if (baddCop[1] >= copY - 1 && baddCop[1] <= copY + 1) {
          respuesta = Math.trunc(index / 9);
        }
      }
    });

    return respuesta;
  }
  function comprobarCoordenadasTrav() {
    let copX = mapatorium.coorPlay[0];
    let copY = mapatorium.coorPlay[1];
    let respuesta = -1;

    travCol.forEach((traCop, index) => {
      if (traCop[0] == copX && traCop[1] == copY) {
        respuesta = Math.trunc(index / 25);
      }
    });
    return respuesta;
  }
  function realizarViaje(id) {
    desactivarIntervalos();
    console.log(id);
    let nuevoId = almaMaps[mapatorium.mapaId].travel[id][0];
    let nueCoorX = (almaMaps[mapatorium.mapaId].travel[id][1][0] - 1) * 5 + 3;
    let nueCoorY = (almaMaps[mapatorium.mapaId].travel[id][1][1] - 1) * 5 + 3;
    mapatorium = { coorPlay: [nueCoorX, nueCoorY], mapaId: nuevoId };

    colocarEventosPri();
    colocarBaddiesPri();
    virtualizarMapaFij();
    virtualizarMapa();
    crearMapa();
    actualizarMapa();
    activarIntervalos();
    instantAct();
    console.log(eventosList);
  }
  function prepararBatalla(id) {
    desactivarIntervalos();

    baddiesSelectorium = [];
    recuerdoBatallaId = id;
    fisBaddies[id][3].forEach((baddie) => {
      baddiesSelectorium.push([baddie[0], baddie[1], baddie[2]]);
    });

    pantalla = 2;
    continueNavega = true;
  }
  function activarIntervalos() {
    intervalNavegaPlay2 = setInterval(() => {
      ponerPausa();
      actuarEvento();
    }, 10);
    //Velocidades 200 100 50
    intervalNavegaPlay = setInterval(() => {
      moverPlayer();
    }, velocidadMovNav * 50);

    intervalNavegaPlay3 = setInterval(() => {
      moverBaddies();
    }, velocidadMovNav * 50);
    intervalNavegaPlay4 = setInterval(() => {
      procesoFinalMov();
    }, velocidadMovNav * 50);
  }
  function desactivarIntervalos() {
    clearInterval(intervalNavegaPlay);
    clearInterval(intervalNavegaPlay2);
    clearInterval(intervalNavegaPlay3);
    clearInterval(intervalNavegaPlay4);
  }
  colocarEventosPri();
  colocarBaddiesPri();
  let intervaloPant6 = setInterval(() => {
    prepararPantallanavegaMapa();
  }, 100);
});
