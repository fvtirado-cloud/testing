document.addEventListener("DOMContentLoaded", function () {
  let segundos = 0;
  let continueBattle = true;
  let selector = [0, 0];
  let agendaDeMensaje = [];
  //Clases 0.Pugilista{tatoos} 1.Jurasico{Salvage} 2.Artillero{Municion} 3.Espectro{Alma} 4.Chaman{Semillas} 5.Oraculo
  let battleGroup = [
    {
      nombre: "Fernando",
      clase: 0,
      nivel: 1,
      vida: [50, 50],
      poder: [10, 10],
      atake: 5,
      defensa: 5,
      velocidad: 5,
      mente: 5,
      suerte: 3,
      dadoArm: [1, 12],
      basicos: [1, 2],
      alteracion: [],
      dominio: 0,
      position: 1,
      iniciativa: 0,
      bloqueo: 0,
      extra: { tatoo: 1 },
    },
    {
      nombre: "Tomas",
      clase: 1,
      nivel: 1,
      vida: [60, 60],
      poder: [10, 10],
      atake: 4,
      defensa: 6,
      velocidad: 4,
      mente: 4,
      suerte: 2,
      dadoArm: [1, 18],
      basicos: [3, 4],
      alteracion: [],
      dominio: 0,
      position: 1,
      iniciativa: 0,
      bloqueo: 0,
      extra: { salvage: false },
    },
    {
      nombre: "Dario",
      clase: 2,
      nivel: 1,
      vida: [30, 30],
      poder: [10, 10],
      atake: 6,
      defensa: 3,
      velocidad: 6,
      mente: 4,
      suerte: 4,
      dadoArm: [1, 6],
      basicos: [5],
      alteracion: [],
      dominio: 0,
      position: 2,
      iniciativa: 0,
      bloqueo: 0,
      extra: { municion: [6, 6] },
    },
  ];
  //IAs 0.movimiento y objetivo ramdom
  let battleBaddies = [
    {
      nombre: "Gex1",
      IA: 0,
      nivel: 1,
      vida: [35, 35],
      atake: 3,
      defensa: 3,
      velocidad: 4,
      mente: 2,
      suerte: 2,
      dadoArm: [1, 8],
      basicos: [0],
      alteracion: [],
      dominio: 0,
      position: 1,
      iniciativa: 0,
      bloqueo: 0,
    },
    {
      nombre: "Gex2",
      IA: 0,
      nivel: 1,
      vida: [35, 35],
      atake: 3,
      defensa: 3,
      velocidad: 4,
      mente: 2,
      suerte: 2,
      dadoArm: [1, 8],
      basicos: [0],
      alteracion: [],
      dominio: 0,
      position: 1,
      iniciativa: 0,
      bloqueo: 0,
    },
    {
      nombre: "Gex3",
      IA: 0,
      nivel: 1,
      vida: [35, 35],
      atake: 3,
      defensa: 3,
      velocidad: 4,
      mente: 2,
      suerte: 2,
      dadoArm: [1, 8],
      basicos: [0],
      alteracion: [],
      dominio: 0,
      position: 1,
      iniciativa: 0,
      bloqueo: 0,
    },
  ];
  //Tipos 1.Regular hit 2. Bloquear
  //Partes 0.Cuerpo
  //Elemento 0.Ninguno
  //Efecto 0.Golpe 1.Corte 2.Triturar
  //Obj(Bloquear) 0.Propio

  let turnos = [];

  function actualizarInterfaz() {
    console.log("actualizar");
    let positionesAl = [];
    let positionesEn = [];
    let visualAl = "";
    let visualEn = "";
    let contenidoAl = "<div>";
    let contenidoEn = "<div>";
    let contenidoTur = "<div>";
    battleGroup.forEach((actor, index) => {
      positionesAl.push(actor.position);
      contenidoAl += "<div id='select-pers-1-" + index + "'";
      if (selector[0] == 1 && selector[1] == index) {
        contenidoAl += " class='selector-target'";
      } else {
        contenidoAl += " class='selector'";
      }
      contenidoAl += "><p>" + actor.nombre;

      actor.alteracion.forEach((alter) => {
        contenidoAl += " " + alter + " ";
      });
      contenidoAl +=
        " NV:" +
        actor.nivel +
        " HP:" +
        actor.vida[0] +
        "/" +
        actor.vida[1] +
        "<progress max='" +
        actor.vida[1] +
        "' value='" +
        actor.vida[0] +
        "' ></progress>";
      if (actor.bloqueo > 0) {
        contenidoAl += " B:" + actor.bloqueo;
      }
      contenidoAl +=
        " P:" +
        actor.poder[0] +
        "/" +
        actor.poder[1] +
        " D:" +
        actor.dominio +
        "</p></div>";
    });
    console.log(positionesAl);
    for (let i = 3; i > 0; i--) {
      visualAl += "<div class='visPos-" + i + "' id='visPos-" + i + "'>";
      positionesAl.forEach((pos, index) => {
        if (i == pos) {
          visualAl += "<div id='selectVis-pers-1-" + index + "'";
          if (selector[0] == 1 && selector[1] == index) {
            visualAl += " class='selector-target'";
          } else {
            visualAl += " class='selector'";
          }
          visualAl += "><p>";
          if (turnos[0][0] == 1 && turnos[0][1] == index) {
            visualAl += ") ";
          }
          visualAl +=
            battleGroup[index].nombre +
            "</p>" +
            "<progress max='" +
            battleGroup[index].vida[1] +
            "' value='" +
            battleGroup[index].vida[0] +
            "' ></progress>" +
            "</div>";
        }
      });
      visualAl += "</div>";
    }
    battleBaddies.forEach((actor, index) => {
      positionesEn.push(actor.position);
      contenidoEn += "<div id='select-pers-2-" + index + "'";
      if (selector[0] == 2 && selector[1] == index) {
        contenidoEn += " class='selector-target'";
      } else {
        contenidoEn += " class='selector'";
      }
      contenidoEn += "><p>" + actor.nombre;
      actor.alteracion.forEach((alter) => {
        contenidoEn += " " + alter + " ";
      });

      contenidoEn +=
        " NV:" +
        actor.nivel +
        " HP:" +
        actor.vida[0] +
        "/" +
        actor.vida[1] +
        "<progress max='" +
        actor.vida[1] +
        "' value='" +
        actor.vida[0] +
        "' ></progress>";
      if (actor.bloqueo > 0) {
        contenidoEn += " B:" + actor.bloqueo;
      }
      contenidoEn += " D:" + actor.dominio + "</p></div>";
    });
    console.log(positionesEn);
    for (let i = 1; i < 4; i++) {
      visualEn += "<div class='visPos-" + i + "' id='visPos-" + i + "'>";
      positionesEn.forEach((pos, index) => {
        if (i == pos) {
          visualEn += "<div id='selectVis-pers-2-" + index + "'";
          if (selector[0] == 2 && selector[1] == index) {
            visualEn += " class='selector-target'";
          } else {
            visualEn += " class='selector'";
          }
          visualEn += "><p>";
          if (turnos[0][0] == 2 && turnos[0][1] == index) {
            visualEn += ") ";
          }
          visualEn +=
            battleBaddies[index].nombre +
            "</p>" +
            "<progress max='" +
            battleBaddies[index].vida[1] +
            "' value='" +
            battleBaddies[index].vida[0] +
            "' ></progress>" +
            "</div>";
        }
      });
      visualEn += "</div>";
    }
    turnos.forEach((actor, index) => {
      if (index != 0) {
        contenidoTur += "/";
      }
      if (actor[0] == 1) {
        contenidoTur += battleGroup[actor[1]].nombre;
      } else if (actor[0] == 2) {
        contenidoTur += battleBaddies[actor[1]].nombre;
      }
    });
    contenidoAl += "</div>";
    contenidoEn += "</div>";
    contenidoTur += "</div>";

    document.getElementById("visAl").innerHTML = visualAl;
    document.getElementById("visEn").innerHTML = visualEn;
    document.getElementById("aliados").innerHTML = contenidoAl;
    document.getElementById("enemigos").innerHTML = contenidoEn;
    document.getElementById("turnos").innerHTML = contenidoTur;
    //document.getElementById("list-mov").innerHTML = "";
    battleGroup.forEach((actor, index) => {
      document
        .getElementById("select-pers-1-" + index)
        .addEventListener("click", () => {
          seleccion(1, index);
        });
      document
        .getElementById("selectVis-pers-1-" + index)
        .addEventListener("click", () => {
          seleccion(1, index);
        });
    });
    battleBaddies.forEach((actor, index) => {
      document
        .getElementById("select-pers-2-" + index)
        .addEventListener("click", () => {
          seleccion(2, index);
        });
      document
        .getElementById("selectVis-pers-2-" + index)
        .addEventListener("click", () => {
          seleccion(2, index);
        });
    });
  }
  function desactivarInterfaz() {
    document.getElementById("botones").innerHTML = "";
    document.getElementById("list-mov").innerHTML = "";
  }
  function activarInterfaz() {
    document.getElementById("botones").innerHTML =
      "<button id='favoritos'>Favorito</button><button id='basicos'>Basico</button><button id='teks'>Téknica D:" +
      battleGroup[turnos[0][1]].dominio +
      "</button><button id='objetos'>Objetos</button>" +
      "<button id='skip'>Pasar</button><button>Posición</button><button>Huir</button>";
    document.getElementById("basicos").addEventListener("click", () => {
      listarBasicos();
    });
    document.getElementById("teks").addEventListener("click", () => {
      listarTeknicas();
    });
    document.getElementById("objetos").addEventListener("click", () => {
      listarObjetos();
    });
    document.getElementById("skip").addEventListener("click", () => {
      selector = [0, 0];
      desactivarInterfaz();
      pasarTurno();
      actualizarInterfaz();
    });
    document.getElementById("favoritos").addEventListener("click", () => {
      listarFavor();
    });
    listarFavor();
  }
  function actualizarSegundos() {
    segundos++;
  }
  function ponerTutorialBatalla(id, num = 0) {
    if (almaTutos[id][1].length > num) {
      let contenido = "<h3>" + almaTutos[id][0] + "</h3>";
      contenido +=
        "<p id='tutorMess'>" +
        almaTutos[id][1][num] +
        "<button id='tutoBot'>Siguiente</button></p>";

      document.getElementById("tutorial").innerHTML = contenido;
      document.getElementById("tutoBot").addEventListener("click", () => {
        console.log("next");
        ponerTutorialBatalla(id, num + 1);
      });
    } else {
      document.getElementById("tutorial").innerHTML = "";
      activarInterfaz();
    }
  }
  function seleccion(team, obj) {
    if (team == 1) {
      if (!battleGroup[obj].alteracion.includes("Muerto")) {
        selector = [team, obj];
        console.log(selector);
      }
    }
    if (team == 2) {
      if (!battleBaddies[obj].alteracion.includes("Muerto")) {
        selector = [team, obj];
        console.log(selector);
      }
    }
    actualizarInterfaz();
  }
  function barajarTurnos() {
    let iniciativas;
    let lista;
    while (turnos.length < 8) {
      iniciativas = detectarIniciativas();
      if (iniciativas.length != 0) {
        //Primer caso, solo uno supera los 100 de iniciativa
        if (iniciativas.length == 1) {
          turnos.push([iniciativas[0][0], iniciativas[0][1]]);
          if (iniciativas[0][0] == 1) {
            battleGroup[iniciativas[0][1]].iniciativa -= 100;
          } else if (iniciativas[0][0] == 2) {
            battleBaddies[iniciativas[0][1]].iniciativa -= 100;
          }
        } else {
          lista = [];
          iniciativas.forEach((element) => {
            if (element[0] == 1) {
              lista.push(battleGroup[element[1]].iniciativa);
            } else if (element[0] == 2) {
              lista.push(battleBaddies[element[1]].iniciativa);
            }
          });
          initMax = Math.max(...lista);
          let contaLista = 0;
          for (let i = 0; i < lista.length; i++) {
            if (lista[i] == initMax) {
              contaLista++;
            }
          }
          //Segundo caso, varios que superan 100 pero uno sobresalen
          if (contaLista == 1) {
            indice = lista.indexOf(initMax);
            turnos.push([iniciativas[indice][0], iniciativas[indice][1]]);
            if (iniciativas[indice][0] == 1) {
              battleGroup[iniciativas[indice][1]].iniciativa -= 100;
            } else if (iniciativas[indice][0] == 2) {
              battleBaddies[iniciativas[indice][1]].iniciativa -= 100;
            }
            //Tercer caso, varios superan 100 varios con en maximo de
          } else {
            let randomNum =
              Math.floor(Math.random() * (contaLista - 1 - 0 + 1)) + 0;

            let indices = [];
            indices = indicesInit(lista, initMax);

            turnos.push([
              iniciativas[indices[randomNum]][0],
              iniciativas[indices[randomNum]][1],
            ]);
            if (iniciativas[indices[randomNum]][0] == 1) {
              battleGroup[iniciativas[indices[randomNum]][1]].iniciativa -= 150;
            } else if (iniciativas[indices[randomNum]][0] == 2) {
              battleBaddies[
                iniciativas[indices[randomNum]][1]
              ].iniciativa -= 100;
            }
          }
        }
      } else {
        for (let i = 0; i < battleGroup.length; i++) {
          if (!battleGroup[i].alteracion.includes("Muerto")) {
            let continu = true;
            let dadoTemp;
            let ramdVel = Math.floor(Math.random() * (20 - 1 - 1 + 1) + 1);
            let suerteTemp = battleGroup[i].suerte;
            if (ramdVel != 20) {
              while (continu) {
                dadoTemp = Math.floor(Math.random() * (100 - 1 - 1 + 1) + 1);
                if (dadoTemp <= suerteTemp) {
                  suerteTemp = Math.floor(suerteTemp / 2);
                  ramdVel = Math.floor(Math.random() * (20 - 1 - 1 + 1) + 1);
                  if (ramdVel != 20) {
                    continu = false;
                  }
                } else {
                  continu = false;
                }
              }
            }

            battleGroup[i].iniciativa +=
              10 +
              0.1 * battleGroup[i].velocidad +
              0.01 * ramdVel * battleGroup[i].velocidad;
          }
        }

        for (let i = 0; i < battleBaddies.length; i++) {
          if (!battleBaddies[i].alteracion.includes("Muerto")) {
            let continu = true;
            let dadoTemp;
            let ramdVel = Math.floor(Math.random() * (20 - 1 - 1 + 1) + 1);
            let suerteTemp = battleBaddies[i].suerte;
            if (ramdVel != 20) {
              while (continu) {
                dadoTemp = Math.floor(Math.random() * (100 - 1 - 1 + 1) + 1);
                if (dadoTemp <= suerteTemp) {
                  suerteTemp = Math.floor(suerteTemp / 2);
                  ramdVel = Math.floor(Math.random() * (20 - 1 - 1 + 1) + 1);
                  if (ramdVel != 20) {
                    continu = false;
                  }
                } else {
                  continu = false;
                }
              }
            }

            battleBaddies[i].iniciativa +=
              10 +
              0.1 * battleBaddies[i].velocidad +
              0.01 * ramdVel * battleBaddies[i].velocidad;
          }
        }
      }
    }
    console.log(turnos);
    controlTurnos();
  }
  function pasarTurno() {
    if (detectKill() != 0) {
      battleGroup.forEach((actor, index) => {
        teamBBDD[index].vida[0] = actor.vida[0];
        if (teamBBDD[index].vida[0] - teamBBDD[index].eqStats[0][1] < 0) {
          teamBBDD[index].vida[0] = 1;
        } else {
          teamBBDD[index].vida[0] -= teamBBDD[index].eqStats[0][1];
        }
        teamBBDD[index].poder[0] = actor.poder[0];
        if (teamBBDD[index].poder[0] - teamBBDD[index].eqStats[1][1] < 0) {
          teamBBDD[index].poder[0] = 1;
        } else {
          teamBBDD[index].poder[0] -= teamBBDD[index].eqStats[1][1];
        }
      });
      if (detectKill() == 2) {
        victoria();
      } else if (detectKill() == 1) {
        derrota();
      }
    } else {
      eliminarMensaje();
      turnos.shift();
      barajarTurnos();
      actualizarInterfaz();
    }
  }
  function controlTurnos() {
    if (turnos[0][0] == 1) {
      activarInterfaz();
      ponerMensaje("Turno de " + battleGroup[turnos[0][1]].nombre + ":");
      if (!tutorialComp.includes(1)) {
        tutorialComp.push(1);
        if (tutorialActiv) {
          console.log("tutorial");

          desactivarInterfaz();
          ponerTutorialBatalla(1);
        }
      }
    } else if (turnos[0][0] == 2) {
      ponerMensaje("Turno de " + battleBaddies[turnos[0][1]].nombre + ":");
      usarIA(turnos[0][1]);
    }
  }
  function detectKill() {
    let groupCount = 0;
    let baddiesCount = 0;
    battleGroup.forEach((actor) => {
      if (actor.alteracion.includes("Muerto")) {
        groupCount += 1;
      }
    });
    battleBaddies.forEach((actor) => {
      if (actor.alteracion.includes("Muerto")) {
        baddiesCount += 1;
      }
    });
    if (battleGroup.length == groupCount) {
      return 1;
    } else if (battleBaddies.length == baddiesCount) {
      return 2;
    } else {
      return 0;
    }
  }
  function victoria() {
    console.log("Victoria");
    //Personajes muertos
    recompensatorium[0] = [];
    //Experiencia total
    recompensatorium[1] = 0;
    //Objetos ganados
    recompensatorium[2] = [];

    battleGroup.forEach((char, index) => {
      if (char.alteracion.includes("Muerto")) {
        recompensatorium[0].push(index);
      }
    });
    battleBaddies.forEach((baddie) => {
      if (baddie.alteracion.includes("Muerto")) {
        recompensatorium[1] += baddie.experiencia;
        baddiesVencidos.push(baddie.id);
        if (baddie.dropeo[0][2] == "") {
          let ramdom =
            Math.floor(Math.random() * (baddie.dropeo[0][1][0] - 1 + 1)) + 1;
          if (ramdom <= baddie.dropeo[0][1][1]) {
            recompensatorium[2].push(baddie.dropeo[0][0]);
          }
        }
      }
    });
    console.log(baddiesVencidos);
    if (recuerdoBatallaId > -1) {
      fisBaddies.splice(recuerdoBatallaId, 1);
    }

    eliminarMensaje();
    ponerMensaje("El equipo de " + battleGroup[0].nombre + " salió victorioso");
    console.log(recompensatorium);
    setTimeout(() => {
      pantalla = 4;
      continueBattle = true;
    }, 2000);
  }
  function derrota() {
    console.log("Derrota");
    if (battleLose) {
      console.log("Fin del juego");
      eliminarMensaje();
      ponerMensaje(
        "El equipo de " + battleGroup[0].nombre + " murió en batalla."
      );
      console.log(recompensatorium);
      setTimeout(() => {
        pantalla = 5;
        continueBattle = true;
      }, 2000);
    } else {
      console.log("Continua");
    }
  }
  function indicesInit(array, num) {
    let indices = [];
    let idx = array.indexOf(num);
    while (idx != -1) {
      indices.push(idx);
      idx = array.indexOf(num, idx + 1);
    }
    return indices;
  }
  function detectarIniciativas() {
    let iniciativas = [];
    battleGroup.forEach((element, index) => {
      if (element.iniciativa >= 100) {
        iniciativas.push([1, index]);
      }
    });
    battleBaddies.forEach((element, index) => {
      if (element.iniciativa >= 100) {
        iniciativas.push([2, index]);
      }
    });
    return iniciativas;
  }
  function usarIA(idPers) {
    let IABaddie = battleBaddies[idPers].IA;
    let basicoBad = battleBaddies[idPers].basicos;
    if (IABaddie == 0) {
      let ramdBas =
        Math.floor(Math.random() * (basicoBad.length - 1 + 1)) + 1 - 1;
      let objePos = battleGroup.length;
      let ramdObj = Math.floor(Math.random() * (objePos - 1 + 1)) + 1 - 1;
      while (battleGroup[ramdObj].alteracion.includes("Muerto")) {
        ramdObj = Math.floor(Math.random() * (objePos - 1 + 1)) + 1 - 1;
      }
      console.log("IA ataca a:" + ramdObj + " con " + ramdBas);
      hacerBasico(
        battleBaddies[idPers].basicos[ramdBas],
        [2, idPers],
        [1, ramdObj]
      );
    }
  }
  function controlDeBasicos(preIdBas, preIdPers, preSelec) {
    let control = true;
    //Debes seleccionar objetivo en los movimientos necesarios
    if (preSelec[0] == 0 && ![0, 2].includes(almaBasicos[preIdBas].obj)) {
      control = false;
      eliminarMensaje();
      ponerMensajeSin("Debes elegir un objetivo al que atacar.");
    }

    //Debe alcanzar al objetivo, si es un ataque
    if ([1].includes(almaBasicos[preIdBas].tipo)) {
      if (preSelec[0] == 1) {
        if (
          !almaBasicos[preIdBas].alcance.includes(
            battleGroup[preSelec[1]].position
          )
        ) {
          control = false;
          eliminarMensaje();
          ponerMensajeSin(
            "No puedes hacer el " +
              almaBasicos[preIdBas].nombre +
              " a ese objetivo"
          );
        }
      } else if (preSelec[0] == 2) {
        if (
          !almaBasicos[preIdBas].alcance.includes(
            battleBaddies[preSelec[1]].position
          )
        ) {
          control = false;
          eliminarMensaje();
          ponerMensajeSin(
            "No puedes hacer el " +
              almaBasicos[preIdBas].nombre +
              " a ese objetivo"
          );
        }
      }
    }

    //Debe estar en la posicion correcta
    if (
      !almaBasicos[preIdBas].position.includes(
        battleGroup[preIdPers[1]].position
      )
    ) {
      control = false;
      eliminarMensaje();
      ponerMensajeSin(
        "No puedes hacer el " +
          almaBasicos[preIdBas].nombre +
          " desde esta posición"
      );
    }

    if (control && almaBasicos[preIdBas].consume[0] == "municion") {
      if (
        battleGroup[preIdPers[1]].extra.municion[0] >=
        almaBasicos[preIdBas].consume[1]
      ) {
        battleGroup[preIdPers[1]].extra.municion[0] -=
          almaBasicos[preIdBas].consume[1];
        if (almaBasicos[preIdBas].consume[1] >= 2) {
          ponerMensaje(
            battleGroup[preIdPers[1]].nombre +
              " ha gastado " +
              almaBasicos[preIdBas].consume[1] +
              " balas."
          );
        } else {
          ponerMensaje(
            battleGroup[preIdPers[1]].nombre + " ha gastado una bala."
          );
          ponerMensaje(
            battleGroup[preIdPers[1]].extra.municion[0] +
              " de " +
              battleGroup[preIdPers[1]].extra.municion[1]
          );
        }
      } else {
        control = false;
        eliminarMensaje();
        ponerMensajeSin(
          battleGroup[preIdPers[1]].nombre + " necesita más municion."
        );
        ponerMensaje(
          battleGroup[preIdPers[1]].extra.municion[0] +
            " de " +
            battleGroup[preIdPers[1]].extra.municion[1]
        );
      }
    }

    if (control) {
      hacerBasico(preIdBas, preIdPers, preSelec);
    }
  }
  function controlDeItem(preIdItm, preSelec, ind = -1) {
    console.log("hola");
    let control = true;

    //Si pertenece a un tipo usable
    if ([0].includes(almaItems[preIdItm].tipo)) {
      control = false;
      eliminarMensaje();
      ponerMensajeSin("No puedes usar " + almaItems[preIdItm].nombre);
    }
    //Debes seleccionar objetivo en los movimientos necesarios
    if (preSelec[0] == 0 && ![0].includes(almaItems[preIdItm].tipo)) {
      control = false;
      eliminarMensaje();
      ponerMensajeSin(
        "Debes elegir un objetivo para usar " + almaItems[preIdItm].nombre
      );
    }

    //Si esta muerto no permitir
    if (preSelec[0] == 1) {
      if (
        [1].includes(almaItems[preIdItm].tipo) &&
        battleGroup[preSelec[1]].alteracion.includes("Muerto")
      ) {
        control = false;
        eliminarMensaje();
        ponerMensajeSin(
          "No puedes usar " +
            almaItems[preIdItm].nombre +
            " en " +
            battleGroup[preSelec[1]].nombre +
            " porque esta muerto."
        );
      }
    } else if (preSelec[0] == 2) {
      if (
        [1].includes(almaItems[preIdItm].tipo) &&
        battleBaddies[preSelec[1]].alteracion.includes("Muerto")
      ) {
        control = false;
        eliminarMensaje();
        ponerMensajeSin(
          "No puedes usar " +
            almaItems[preIdItm].nombre +
            " en " +
            battleBaddies[preSelec[1]].nombre +
            " porque esta muerto."
        );
      }
    }

    if (control) {
      if (ind > -1) {
        eliminarItem(ind);
      } else {
        eliminarItemUlt(preIdItm);
      }
      hacerItem(preIdItm, preSelec);
    }
  }
  function controlDeTeknicas(preIdTek, preIdPers, preSelec) {
    let control = true;
    //Debes seleccionar objetivo en los movimientos necesarios
    if (preSelec[0] == 0 && ![0, 2].includes(almaTeks[preIdTek].obj)) {
      control = false;
      eliminarMensaje();
      ponerMensajeSin("Debes elegir un objetivo al que atacar.");
    }

    //Debe alcanzar al objetivo, si es un ataque
    if ([1].includes(almaTeks[preIdTek].tipo)) {
      if (preSelec[0] == 1) {
        if (
          !almaTeks[preIdTek].alcance.includes(
            battleGroup[preSelec[1]].position
          )
        ) {
          control = false;
          eliminarMensaje();
          ponerMensajeSin(
            "No puedes hacer el " +
              almaTeks[preIdTek].nombre +
              " a ese objetivo"
          );
        }
      } else if (preSelec[0] == 2) {
        if (
          !almaTeks[preIdTek].alcance.includes(
            battleBaddies[preSelec[1]].position
          )
        ) {
          control = false;
          eliminarMensaje();
          ponerMensajeSin(
            "No puedes hacer el " +
              almaTeks[preIdTek].nombre +
              " a ese objetivo"
          );
        }
      }
    }

    //Debe estar en la posicion correcta
    if (
      !almaTeks[preIdTek].position.includes(battleGroup[preIdPers[1]].position)
    ) {
      control = false;
      eliminarMensaje();
      ponerMensajeSin(
        "No puedes hacer el " +
          almaTeks[preIdTek].nombre +
          " desde esta posición"
      );
    }

    //No tienes suficientes Ps
    if (almaTeks[preIdTek].costeP > battleGroup[preIdPers[1]].poder[0]) {
      control = false;
      eliminarMensaje();
      ponerMensajeSin("No tienes suficiente P%·!&%");
    }

    if (control) {
      battleGroup[preIdPers[1]].poder[0] -= almaTeks[preIdTek].costeP;
      if (battleGroup[preIdPers[1]].poder[0] <= 0) {
        battleGroup[preIdPers[1]].poder[0] = 0;
      }
      actualizarInterfaz();
    }
  }

  function eliminarItem(ind) {
    tempoBag = [];

    itemBags[1].forEach((item, index) => {
      if (index != ind) {
        tempoBag.push(item);
      }
    });
    itemBags[1] = [];
    tempoBag.forEach((item) => {
      itemBags[1].push(item);
    });
  }

  function eliminarItemUlt(id) {
    let tempoBag = [];
    let ind;

    itemBags[1].forEach((item, index) => {
      if (item == id) {
        ind = index;
      }
    });

    itemBags[1].forEach((item, index) => {
      if (index != ind) {
        tempoBag.push(item);
      }
    });
    itemBags[1] = [];
    tempoBag.forEach((item) => {
      itemBags[1].push(item);
    });
  }
  function hacerBasico(idBas, idPers, selec) {
    let espera = 1000;
    let mensajePost = "";
    if (almaBasicos[idBas].tipo == 0) {
      let objetivo = [selec[0], selec[1]];
      if (almaBasicos[idBas].accion[0] == "municion") {
        if (almaBasicos[idBas].accion[1] == "suma") {
          if (almaBasicos[idBas].obj == 0) {
            objetivo = [idPers[0], idPers[1]];
          }

          //Hacer la suma
          if (
            !battleGroup[objetivo[1]].extra.municion[1] ==
            battleGroup[objetivo[1]].extra.municion[0]
          ) {
            battleGroup[objetivo[1]].extra.municion[0] +=
              almaBasicos[idBas].accion[2];
            if (
              battleGroup[objetivo[1]].extra.municion[0] >=
              battleGroup[objetivo[1]].extra.municion[1]
            ) {
              battleGroup[objetivo[1]].extra.municion[0] =
                battleGroup[objetivo[1]].extra.municion[1];
            }
          }
        }
      }
    } else if (almaBasicos[idBas].tipo == 1) {
      let danos = [];
      let atake = 0;
      let suerteA = 0;
      let defensa = 0;
      let suerteD = 0;
      let dadoD = [];
      let mensaje = "";
      let nombreP = "";
      let nombreS = "";
      let objetivo = [];

      //Recoge los datos iniciales
      if (idPers[0] == 1) {
        atake = battleGroup[idPers[1]].atake;
        suerteA = battleGroup[idPers[1]].suerte;
        nombreP = battleGroup[idPers[1]].nombre;
      } else if (idPers[0] == 2) {
        atake = battleBaddies[idPers[1]].atake;
        suerteA = battleBaddies[idPers[1]].suerte;
        nombreP = battleBaddies[idPers[1]].nombre;
      }
      if (selec[0] == 1) {
        defensa = battleGroup[selec[1]].defensa;
        nombreS = battleGroup[selec[1]].nombre;
        dadoD = [1, 20];
        suerteD = battleGroup[selec[1]].suerte;
      } else if (selec[0] == 2) {
        defensa = battleBaddies[selec[1]].defensa;
        nombreS = battleBaddies[selec[1]].nombre;
        dadoD = [1, 20];
        suerteD = battleBaddies[selec[1]].suerte;
      }
      let poder = almaBasicos[idBas].poder;
      let mensajeBas = almaBasicos[idBas].mensaje;
      let dadoA = [almaBasicos[idBas].dado[0], almaBasicos[idBas].dado[1]];
      let veces = almaBasicos[idBas].cont;
      console.log("ataque");
      mensajePost = nombreP + mensajeBas + nombreS + ":";

      for (let i = 0; i < veces; i++) {
        let ramdomA =
          Math.floor(Math.random() * (dadoA[1] - dadoA[0] + 1)) + dadoA[0];

        if (almaBasicos[idBas].obj == 0) {
          objetivo = [idPers[0], idPers[1]];
        } else if (almaBasicos[idBas].obj == 1) {
          objetivo = [selec[0], selec[1]];
        }

        console.log("Tirada original:" + ramdomA);
        let dadoTemp;
        let continu = true;
        //Formula del atributo suerte
        if (ramdomA != dadoA[1]) {
          while (continu) {
            dadoTemp = Math.floor(Math.random() * (100 - 1 + 1)) + 1;
            console.log("Suerte:" + dadoTemp + "/" + suerteA);
            if (dadoTemp <= suerteA) {
              console.log("Reroll");
              suerteA = Math.floor(suerteA / 2);
              let ramdomTemp =
                Math.floor(Math.random() * (dadoA[1] - dadoA[0] + 1)) +
                dadoA[0];
              console.log("Intento:" + ramdomTemp);
              if (ramdomTemp > ramdomA) {
                ramdomA = ramdomTemp;
              }
              if (ramdomA == dadoA[1]) {
                continu = false;
              }
            } else {
              continu = false;
            }
          }
        }
        console.log("Tirada final:" + ramdomA);
        let ramdomD =
          Math.floor(Math.random() * (dadoD[1] - dadoD[0] + 1)) + dadoD[0];
        console.log("Tirada original:" + ramdomD);
        continu = true;

        //Formula del atributo suerte
        if (ramdomD != dadoD[1]) {
          while (continu) {
            dadoTemp = Math.floor(Math.random() * (100 - 1 + 1)) + 1;
            console.log("Suerte" + dadoTemp + "/" + suerteD);
            if (dadoTemp <= suerteD) {
              console.log("Reroll");
              suerteD = Math.floor(suerteD / 2);
              let ramdomTemp =
                Math.floor(Math.random() * (dadoD[1] - dadoD[0] + 1)) +
                dadoA[0];
              console.log("Intento:" + ramdomTemp);
              if (ramdomTemp > ramdomD) {
                ramdomD = ramdomTemp;
              }
              if (ramdomD == dadoD[1]) {
                continu = false;
              }
            } else {
              continu = false;
            }
          }
        }
        console.log("Tirada final:" + ramdomD);

        //Formula de daño
        let total = Math.round(
          (ramdomA * (atake * 0.25) + atake * poder) * 0.25 -
            (defensa * 0.25 + defensa) * 0.25 +
            1
        );
        if (total <= 0) {
          total = 1;
        } else if (total > 999) {
          total = 999;
        }

        console.log("total: " + total);

        danos.push(total);
      }

      danos.forEach((dano, index) => {
        setTimeout(
          (
            selecCop = [selec[0], selec[1]],
            idPersCop = [idPers[0], idPers[1]]
          ) => {
            hacerDano(selecCop, idPersCop, dano);
            actualizarInterfaz();
          },
          1000 * (index + 1)
        );
        espera = 1000 * (index + 1) + 1000;
        //Pausa
        /*if (selec[0] == 1) {
          battleGroup[selec[1]].vida[0] -= dano;
        } else if (selec[0] == 2) {
          battleBaddies[selec[1]].vida[0] -= dano;
        }*/
      });

      /*if (selec[0] == 1) {
        if (battleGroup[selec[1]].vida[0] <= 0) {
          battleGroup[selec[1]].vida[0] = 0;
          if (!battleGroup[selec[1]].alteracion.includes("Muerto")) {
            console.log("Muerto");
            eliminarPers(selec[0], selec[1]);
          }
        }
       } else if (selec[0] == 2) {
        if (battleBaddies[selec[1]].vida[0] <= 0) {
          battleBaddies[selec[1]].vida[0] = 0;
          if (!battleBaddies[selec[1]].alteracion.includes("Muerto")) {
            console.log("Muerto");
            eliminarPers(selec[0], selec[1]);
          }
        }
       }*/

      //Basico 2: Bloquear
    } else if (almaBasicos[idBas].tipo == 2) {
      let nombreP = "";
      let sumBloq = almaBasicos[idBas].bloqueo;

      if (idPers[0] == 1) {
        nombreP = battleGroup[idPers[1]].nombre;
      } else if (idPers[0] == 2) {
        nombreP = battleBaddies[idPers[1]].nombre;
      }
      mensajePost = nombreP + almaBasicos[idBas].mensaje;

      if (almaBasicos[idBas].obj == 0) {
        setTimeout(() => {
          let mensajeExtra = "";
          if (idPers[0] == 1) {
            if (battleGroup[idPers[1]].bloqueo <= sumBloq) {
              battleGroup[idPers[1]].bloqueo = sumBloq;
              mensajeExtra =
                battleGroup[idPers[1]].nombre +
                " obtuvo " +
                sumBloq +
                " bloqueos.";
            }
          } else if (idPers[0] == 2) {
            if (battleBaddies[idPers[1]].bloqueo <= sumBloq) {
              battleBaddies[idPers[1]].bloqueo = sumBloq;
              mensajeExtra =
                battleBaddies[idPers[1]].nombre +
                " obtuvo " +
                sumBloq +
                " bloqueos.";
            }
          }

          ponerMensaje(mensajeExtra);
          actualizarInterfaz();
        }, 1000);
        espera = espera + 1000;
      }
    }
    //Añade dominio
    if (idPers[0] == 1) {
      if (battleGroup[idPers[1]].bloqueo > 0) {
        battleGroup[idPers[1]].dominio += 1;
      } else {
        battleGroup[idPers[1]].dominio += 2;
      }
      if (battleGroup[idPers[1]].dominio > 7) {
        battleGroup[idPers[1]].dominio = 7;
      }
    } else if (idPers[0] == 2) {
      if (battleBaddies[idPers[1]].bloqueo > 0) {
        battleBaddies[idPers[1]].dominio += 1;
      } else {
        battleBaddies[idPers[1]].dominio += 2;
      }
      if (battleBaddies[idPers[1]].dominio > 7) {
        battleBaddies[idPers[1]].dominio = 7;
      }
    }

    ponerMensaje(mensajePost);
    selector = [0, 0];
    //Si es jugador se previenen acciones
    if (idPers[0] == 1) {
      desactivarInterfaz();
    }
    setTimeout(() => {
      pasarTurno();
      actualizarInterfaz();
    }, espera);
  }
  function hacerDano(
    selecCop,
    idPersCop,
    dano,
    effect = 0,
    parte = 0,
    elemento = 0
  ) {
    console.log(selecCop);
    let mensajeExtra = "";
    if (selecCop[0] == 1) {
      if (battleGroup[selecCop[1]].bloqueo > 0) {
        battleGroup[selec[1]].bloqueo -= 1;
        dano -= Math.floor(battleGroup[selecCop[1]].vida[1] / 2);
        console.log(dano);
        if (dano < 0) {
          dano = 0;
        }
        mensajeExtra = "Rompe un bloqueo, ";
      } else {
        battleGroup[selecCop[1]].dominio -= 1;
        if (battleGroup[selecCop[1]].dominio < 0) {
          battleGroup[selecCop[1]].dominio = 0;
        }
      }
      if (dano <= 0) {
        mensajeExtra += "Lo bloquea";
      } else {
        mensajeExtra += "Pierde " + dano + " de vida";
      }
      battleGroup[selecCop[1]].vida[0] -= dano;
    } else if (selecCop[0] == 2) {
      console.log("Hola");
      if (battleBaddies[selecCop[1]].bloqueo > 0) {
        battleBaddies[selecCop[1]].bloqueo -= 1;
        dano -= Math.floor(battleBaddies[selecCop[1]].vida[1] / 2);
        console.log(dano);
        if (dano < 0) {
          dano = 0;
        }
        mensajeExtra = "Rompe un bloqueo, ";
      } else {
        battleBaddies[selecCop[1]].dominio -= 1;
        if (battleBaddies[selecCop[1]].dominio < 0) {
          battleBaddies[selecCop[1]].dominio = 0;
        }
      }
      if (dano <= 0) {
        mensajeExtra += "Lo bloquea";
      } else {
        mensajeExtra += "Pierde " + dano + " de vida";
      }
      battleBaddies[selecCop[1]].vida[0] -= dano;
    }

    if (selecCop[0] == 1) {
      if (battleGroup[selecCop[1]].vida[0] <= 0) {
        battleGroup[selecCop[1]].vida[0] = 0;
        if (!battleGroup[selecCop[1]].alteracion.includes("Muerto")) {
          console.log("Muerto");
          eliminarPers(selecCop[0], selecCop[1]);
          mensajeExtra += ", Ha muerto";
        } else {
          mensajeExtra = "No recibio daño ya que está muerto";
        }
      }
    } else if (selecCop[0] == 2) {
      if (battleBaddies[selecCop[1]].vida[0] <= 0) {
        battleBaddies[selecCop[1]].vida[0] = 0;
        if (!battleBaddies[selecCop[1]].alteracion.includes("Muerto")) {
          console.log("Muerto");
          eliminarPers(selecCop[0], selecCop[1]);
          mensajeExtra += ", Ha muerto";
        } else {
          mensajeExtra = "Dejalo, ya está muerto";
        }
      }
    }

    ponerMensaje(mensajeExtra);
  }
  function hacerItem(idItem, selec) {
    let espera = 1000;
    let mensajePost = "";
    if (almaItems[idItem].tipo == 1) {
      if (almaItems[idItem].effect[0] == "heal") {
        let cura = almaItems[idItem].effect[1];
        let copNom = "";
        let vida = 0;
        if (selec[0] == 1) {
          vida = battleGroup[selec[1]].vida[0];
          copNom = battleGroup[selec[1]].nombre;
        }
        if (selec[0] == 2) {
          vida = battleBaddies[selec[1]].vida[0];
          copNom = battleBaddies[selec[1]].nombre;
        }
        setTimeout(() => {
          let mensajeExtra = "";
          if (selec[0] == 1) {
            if (vida + cura >= battleGroup[selec[1]].vida[1]) {
              mensajeExtra = copNom + " se ha curado por completo.";
              battleGroup[selec[1]].vida[0] = battleGroup[selec[1]].vida[1];
            } else {
              mensajeExtra = copNom + " se ha curado " + cura + " de vida.";
              battleGroup[selec[1]].vida[0] = vida + cura;
            }
          } else if (selec[0] == 2) {
            if (vida + cura >= battleBaddies[selec[1]].vida[1]) {
              mensajeExtra = copNom + " se ha curado por completo.";
              battleBaddies[selec[1]].vida[0] = battleBaddies[selec[1]].vida[1];
            } else {
              mensajeExtra = copNom + " se ha curado " + cura + " de vida.";
              battleBaddies[selec[1]].vida[0] = vida + cura;
            }
          }

          ponerMensaje(mensajeExtra);
          actualizarInterfaz();
        }, 1000);
        espera = espera + 1000;
        mensajePost = copNom + almaItems[idItem].mensaje;
      }
    }
    ponerMensaje(mensajePost);
    selector = [0, 0];
    //Si es jugador se previenen las acciones, Que lo es
    desactivarInterfaz();

    setTimeout(() => {
      pasarTurno();
      actualizarInterfaz();
    }, espera);
  }
  function ponerMensaje(mens) {
    document
      .getElementById("info")
      .insertAdjacentHTML("beforeend", "<p>" + mens + "</p>");
    agendaDeMensaje.push(mens);
    console.log(agendaDeMensaje);
  }
  function ponerMensajeSin(mens) {
    document
      .getElementById("info")
      .insertAdjacentHTML("beforeend", "<p>" + mens + "</p>");
  }
  function eliminarMensaje() {
    document.getElementById("info").innerHTML = "";
  }
  function eliminarPers(idSel, idPers) {
    console.log("Muerto:" + idSel + idPers);
    if (idSel == 1) {
      battleGroup[idPers].alteracion.push("Muerto");
      battleGroup[idPers].iniciativa = 0;
      console.log("Muerto");
    } else if (idSel == 2) {
      battleBaddies[idPers].alteracion.push("Muerto");
      battleBaddies[idPers].iniciativa = 0;
      console.log("Muerto");
    }

    let copiaTur = [];
    for (let i = 0; i < turnos.length; i++) {
      console.log(turnos[i][0] !== idSel || turnos[i][1] !== idPers);
      if (turnos[i][0] !== idSel || turnos[i][1] !== idPers) {
        console.log([turnos[i][0], turnos[i][1]]);
        copiaTur.push([turnos[i][0], turnos[i][1]]);
      }
    }
    turnos = copiaTur;
  }
  function listarBasicos() {
    document.getElementById("list-mov").innerHTML = "";
    battleGroup[turnos[0][1]].basicos.forEach((movi, index) => {
      let contenido =
        "<button id='lista-" +
        index +
        "'>" +
        almaBasicos[movi].nombre +
        "</button>";
      document
        .getElementById("list-mov")
        .insertAdjacentHTML("beforeend", contenido);

      document
        .getElementById("lista-" + index)
        .addEventListener("click", () => {
          controlDeBasicos(
            movi,
            [turnos[0][0], turnos[0][1]],
            [selector[0], selector[1]]
          );
        });
    });
  }
  function listarTeknicas() {
    document.getElementById("list-mov").innerHTML = "";
    dominioMax = battleGroup[turnos[0][1]].dominio;
    if (dominioMax > 0) {
      for (let i = 1; i < dominioMax + 1; i++) {
        let contenido =
          "<button id='nDom-" + i + "'>De nivel " + i + "</button>";
        document
          .getElementById("list-mov")
          .insertAdjacentHTML("beforeend", contenido);

        document.getElementById("nDom-" + i).addEventListener("click", () => {
          listarTeknNiv(i);
        });
      }
    } else {
      document.getElementById("list-mov").innerHTML =
        "No posees nivel de dominio, no hay teknicas";
    }
  }
  function listarTeknNiv(nivel) {
    console.log(nivel);
    let contenido =
      "<p>----Téknicas de nivel " +
      nivel +
      ":----</p><button id='back2List'>Atras</button>";

    document.getElementById("list-mov").innerHTML = contenido;
    document.getElementById("back2List").addEventListener("click", () => {
      listarTeknicas();
    });
    let contenido2;
    let contador = 0;
    battleGroup[turnos[0][1]].teknicas.forEach((id) => {
      if (almaTeks[id].dominio == nivel) {
        contador++;
        contenido2 =
          "<button id='tekn_" +
          contador +
          "'>" +
          almaTeks[id].nombre +
          ": " +
          almaTeks[id].costeP +
          "P</button>";
        document
          .getElementById("list-mov")
          .insertAdjacentHTML("beforeend", contenido2);
        document
          .getElementById("tekn_" + contador)
          .addEventListener("click", () => {
            controlDeTeknicas(
              id,
              [turnos[0][0], turnos[0][1]],
              [selector[0], selector[1]]
            );
          });
      }
    });
    if (contador == 0) {
      document
        .getElementById("list-mov")
        .insertAdjacentHTML(
          "beforeend",
          "No tienes ninguna téknica de nivel " + nivel
        );
    }
  }
  function listarObjetos() {
    document.getElementById("list-mov").innerHTML = "";
    itemBags[1].forEach((itm, index) => {
      let contenido =
        "<button id='lista-" +
        index +
        "'>" +
        almaItems[itm].nombre +
        "</button>";
      document
        .getElementById("list-mov")
        .insertAdjacentHTML("beforeend", contenido);

      document
        .getElementById("lista-" + index)
        .addEventListener("click", () => {
          controlDeItem(itm, [selector[0], selector[1]], index);
        });
    });
  }
  function listarFavor() {
    document.getElementById("list-mov").innerHTML = "";
    let contenido = "";
    battleGroup[turnos[0][1]].favoritos.forEach((movi, index) => {
      if (movi[0] == 0) {
        //Basico
        contenido =
          "<button id='lista-" +
          index +
          "'>" +
          almaBasicos[movi[1]].nombre +
          "</button>";

        document
          .getElementById("list-mov")
          .insertAdjacentHTML("beforeend", contenido);

        document
          .getElementById("lista-" + index)
          .addEventListener("click", () => {
            controlDeBasicos(
              movi[1],
              [turnos[0][0], turnos[0][1]],
              [selector[0], selector[1]]
            );
          });
      } else if (movi[0] == 2) {
        //Objeto
        let conteo = itemBags[1].filter((numero) => numero === movi[1]).length;
        contenido =
          "<button id='lista-" +
          index +
          "'>" +
          almaItems[movi[1]].nombre +
          "/" +
          conteo +
          "</button>";

        document
          .getElementById("list-mov")
          .insertAdjacentHTML("beforeend", contenido);

        if (conteo > 0) {
          document
            .getElementById("lista-" + index)
            .addEventListener("click", () => {
              controlDeItem(movi[1], [turnos[0][0], turnos[0][1]]);
            });
        }
      }
    });
  }
  function prepararPantallaBattle() {
    if (pantalla == 2 && continueBattle) {
      document.getElementById("pantalla").innerHTML =
        "<div id='battleZone'><div id='tutorial'></div>" +
        "<div class='areaVis' id='areaVis'><div class='visAl' id='visAl'></div>" +
        "<div class='visEn' id='visEn'></div></div><div class='infoAlEn'>" +
        "<div><h3>Aliados</h3><div id='aliados'></div></div>" +
        "<div><h3>Enemigos</h3><div id='enemigos'></div></div></div>" +
        "<div><div id='turnos'></div></div>" +
        "<div><div id='botones'><button id='basicos'>Basico</button><button>Téknica</button><button>Objetos</button><button>huir</button></div><div id='list-mov'></div></div>" +
        "<div><div id='info'></div></div>" +
        "</div>";

      continueBattle = false;
      selector = [0, 0];
      agendaDeMensaje = [];
      turnos = [];

      battleGroup = [];

      for (let i = 0; i < teamBBDD.length; i++) {
        battleGroup.push({
          nombre: teamBBDD[i].nombre,
          clase: teamBBDD[i].clase,
          nivel: teamBBDD[i].nivel,
          vida: [
            teamBBDD[i].vida[0] + teamBBDD[i].eqStats[0][1],
            teamBBDD[i].vida[1] + teamBBDD[i].eqStats[0][1],
          ],
          poder: [
            teamBBDD[i].poder[0] + teamBBDD[i].eqStats[1][1],
            teamBBDD[i].poder[1] + teamBBDD[i].eqStats[1][1],
          ],
          atake: teamBBDD[i].atake + teamBBDD[i].eqStats[2][1],
          defensa: teamBBDD[i].defensa + teamBBDD[i].eqStats[3][1],
          velocidad: teamBBDD[i].velocidad + teamBBDD[i].eqStats[4][1],
          mente: teamBBDD[i].mente + teamBBDD[i].eqStats[5][1],
          suerte: teamBBDD[i].suerte + teamBBDD[i].eqStats[6][1],
          dadoArm: [1, 12],
          basicos: [],
          teknicas: [],
          alteracion: [],
          favoritos: [],
          dominio: 2,
          position: 1,
          iniciativa: 0,
          bloqueo: 0,
        });
        battleGroup[i].position = teamBBDD[i].post;

        teamBBDD[i].basicos.forEach((id) => {
          battleGroup[i].basicos.push(id);
        });

        teamBBDD[i].teknicas.forEach((id) => {
          battleGroup[i].teknicas.push(id);
        });

        teamBBDD[i].alteracion.forEach((alter) => {
          battleGroup[i].alteracion.push(alter);
        });
        //Mecanicas extras
        if (teamBBDD[i].clase == 0) {
          battleGroup[i].extra = { tatoo: 3 };
        } else if (teamBBDD[i].clase == 1) {
          battleGroup[i].extra = { salvage: false };
        } else if (teamBBDD[i].clase == 2) {
          battleGroup[i].extra = { municion: [6, 6] };
        } else if (teamBBDD[i].clase == 3) {
          battleGroup[i].extra = { alma: [0, 0] };
        } else if (teamBBDD[i].clase == 4) {
          battleGroup[i].extra = { semilla: [3, 3] };
        } else if (teamBBDD[i].clase == 5) {
          battleGroup[i].extra = { elemento: 0 };
        }

        teamBBDD[i].favoritos.forEach((favor) => {
          battleGroup[i].favoritos.push([favor[0], favor[1]]);
        });
      }
      console.log(battleGroup);

      battleBaddies = [];
      let memoNomb = [[], []];
      let multiplNomb = [];
      let maxMultiNomb = [];

      for (let i = 0; i < baddiesSelectorium.length; i++) {
        if (!memoNomb[0].includes(baddiesSelectorium[i][0])) {
          memoNomb[0].push(baddiesSelectorium[i][0]);
          memoNomb[1].push(1);
        } else {
          memoNomb[1][memoNomb[0].indexOf(baddiesSelectorium[i][0])] += 1;
          if (!multiplNomb.includes(baddiesSelectorium[i][0])) {
            multiplNomb.push(baddiesSelectorium[i][0]);
          }
        }
      }
      memoNomb[1].forEach((num) => {
        maxMultiNomb.push(num);
      });
      console.log(memoNomb);

      for (let i = 0; i < baddiesSelectorium.length; i++) {
        let copNombre = almaBaddies[baddiesSelectorium[i][0]].nombre;
        if (multiplNomb.includes(baddiesSelectorium[i][0])) {
          copNombre +=
            -1 *
            (memoNomb[1][memoNomb[0].indexOf(baddiesSelectorium[i][0])] -
              maxMultiNomb[multiplNomb.indexOf(baddiesSelectorium[i][0])] -
              1);
          memoNomb[1][memoNomb[0].indexOf(baddiesSelectorium[i][0])] -= 1;
        }
        battleBaddies.push({
          nombre: copNombre,
          id: baddiesSelectorium[i][0],
          IA: baddiesSelectorium[i][1],
          nivel: almaBaddies[baddiesSelectorium[i][0]].nivel,
          vida: [
            almaBaddies[baddiesSelectorium[i][0]].vida,
            almaBaddies[baddiesSelectorium[i][0]].vida,
          ],
          atake: almaBaddies[baddiesSelectorium[i][0]].atake,
          defensa: almaBaddies[baddiesSelectorium[i][0]].defensa,
          velocidad: almaBaddies[baddiesSelectorium[i][0]].velocidad,
          mente: almaBaddies[baddiesSelectorium[i][0]].mente,
          suerte: almaBaddies[baddiesSelectorium[i][0]].suerte,
          dadoArm: [
            almaBaddies[baddiesSelectorium[i][0]].dadoArm[0],
            almaBaddies[baddiesSelectorium[i][0]].dadoArm[1],
          ],
          basicos: [],
          alteracion: [],
          dominio: 2,
          position: baddiesSelectorium[i][2],
          iniciativa: 0,
          bloqueo: 0,
          experiencia: almaBaddies[baddiesSelectorium[i][0]].exp,
          dropeo: [],
        });

        almaBaddies[baddiesSelectorium[i][0]].basicos.forEach((id) => {
          battleBaddies[i].basicos.push(id);
        });

        almaBaddies[baddiesSelectorium[i][0]].itDrop.forEach((it) => {
          battleBaddies[i].dropeo.push([it[0], [it[1][0], it[1][1]], it[2]]);
        });
      }

      document.getElementById("basicos").addEventListener("click", () => {
        console.log("Hola");
        document.getElementById("list-mov").innerHTML = "";
        battleGroup[0].basicos.forEach((movi, index) => {
          let contenido =
            "<button id='lista-" +
            index +
            "'>" +
            almaBasicos[movi].nombre +
            "</button>";
          document
            .getElementById("list-mov")
            .insertAdjacentHTML("beforeend", contenido);

          document
            .getElementById("lista-" + index)
            .addEventListener("click", () => {
              controlDeBasicos(movi, [1, 0], [selector[0], selector[1]]);
            });
        });
      });

      ponerMensaje("Comienza la batalla!!!");
      barajarTurnos();
      actualizarInterfaz();
    }
  }

  /*document.getElementById("basicos").addEventListener("click", () => {
    document.getElementById("list-mov").innerHTML = "";
    battleGroup[0].basicos.forEach((movi, index) => {
      let contenido =
        "<button id='lista-" +
        index +
        "'>" +
        basicos[movi].nombre +
        "</button>";
      document
        .getElementById("list-mov")
        .insertAdjacentHTML("beforeend", contenido);

      document
        .getElementById("lista-" + index)
        .addEventListener("click", () => {
          hacerBasico(movi, [1, 0], [selector[0], selector[1]]);
        });
    });
  });*/

  const intervaloSeconds = setInterval(actualizarSegundos, 1000);
  const intervaloPant2 = setInterval(() => {
    prepararPantallaBattle();
  }, 100);
  /*ponerMensaje("Comienza la batalla!!!");
  barajarTurnos();
  actualizarInterfaz();*/
});
