document.addEventListener("DOMContentLoaded", function () {
  let numActorCreaTeam = 0;
  let continueCreaTeam = true;
  let selectionClaseCreaTeam = 0;
  function prepararPantallaCrearTeam() {
    if (pantalla == 1 && continueCreaTeam) {
      teamBBDD = [];
      numActorCreaTeam = 5;
      document.getElementById("pantalla").innerHTML =
        "<div id='creaChar'></div>";
      console.log(numActorCreaTeam);
      numActorCreaTeam -= 1;
      plantillaCreacion();
      continueCreaTeam = false;
    }
  }

  function plantillaCreacion() {
    document.getElementById("creaChar").innerHTML =
      "<p id='numeroPers'>Crea al personaje nº" +
      -1 * (numActorCreaTeam - 5) +
      "</p>" +
      "<ul><li><label>Nombre:</label><input type='text' id='nombre' /></li><li><label>Clase:</label><div ><button id='botDer'>Derecha</button><p id='nombreClase'>" +
      almaClases[selectionClaseCreaTeam].nombre +
      "</p><button id='botIzq'>Izquierda</button></div></li><li><p id='descriptionClase'>" +
      almaClases[selectionClaseCreaTeam].desc +
      "</p></li><li><button id='botSubmit'>Crear</button></li></ul>";
    document.getElementById("botDer").addEventListener("click", () => {
      selectionarClase(-1);
    });
    document.getElementById("botIzq").addEventListener("click", () => {
      selectionarClase(1);
    });
    document.getElementById("botSubmit").addEventListener("click", () => {
      crearPersonaje();
    });
  }
  function selectionarClase(dir) {
    let preparaClas = selectionClaseCreaTeam;
    preparaClas += dir;
    let tamaClases = almaClases.length;
    if (preparaClas >= tamaClases) {
      preparaClas = 0;
    } else if (preparaClas <= -1) {
      preparaClas = tamaClases - 1;
    }
    selectionClaseCreaTeam = preparaClas;
    recargarFormulario();
  }
  function recargarFormulario() {
    document.getElementById("numeroPers").innerHTML =
      "Crea al personaje nº" + -1 * (numActorCreaTeam - 5);
    document.getElementById("nombreClase").innerHTML =
      almaClases[selectionClaseCreaTeam].nombre;
    document.getElementById("descriptionClase").innerHTML =
      almaClases[selectionClaseCreaTeam].desc;
  }
  function crearPersonaje() {
    let nombrePers = document.getElementById("nombre").value;
    console.log(nombrePers + " " + selectionClaseCreaTeam);
    console.log(nombrePers.length > 0);
    let listaNombres = [];
    teamBBDD.forEach((actor) => {
      listaNombres.push(actor.nombre);
    });
    if (nombrePers.length > 0) {
      if (!listaNombres.includes(nombrePers)) {
        let copVida = almaClases[selectionClaseCreaTeam].vida;
        let copPoder = almaClases[selectionClaseCreaTeam].poder;
        let copAtake = almaClases[selectionClaseCreaTeam].atake;
        let copDefensa = almaClases[selectionClaseCreaTeam].defensa;
        let copVelocidad = almaClases[selectionClaseCreaTeam].velocidad;
        let copMente = almaClases[selectionClaseCreaTeam].mente;
        let copSuerte = almaClases[selectionClaseCreaTeam].suerte;

        teamBBDD.push({
          nombre: nombrePers,
          clase: selectionClaseCreaTeam,
          nivel: 1,
          vida: [copVida, copVida],
          poder: [copPoder, copPoder],
          atake: copAtake,
          defensa: copDefensa,
          velocidad: copVelocidad,
          mente: copMente,
          suerte: copSuerte,
          post: 1,
          basicos: [],
          teknicas: [],
          pasivas: [],
          exp: [0, 100],
          eq: [],
          eqStats: [],
          eqCrec: [],
          alteracion: [],
          favoritos: [],
        });
        almaClases[selectionClaseCreaTeam].basicos.forEach((id) => {
          teamBBDD[-1 * (numActorCreaTeam - 4)].basicos.push(id);
        });
        almaClases[selectionClaseCreaTeam].teknicas.forEach((id) => {
          teamBBDD[-1 * (numActorCreaTeam - 4)].teknicas.push(id);
        });
        almaClases[selectionClaseCreaTeam].pasivas.forEach((id) => {
          teamBBDD[-1 * (numActorCreaTeam - 4)].pasivas.push(id);
        });

        //0:idOriginal 1:idActual 2:materiaPri 3:cantMateriasSec ->:materiasSecu
        let eqVida = 0;
        let eqPoder = 0;
        let eqAtk = 0;
        let eqDef = 0;
        let eqMen = 0;
        let eqVel = 0;
        let eqSue = 0;

        let crecVida = 0;
        let crecPoder = 0;
        let crecAtk = 0;
        let crecDef = 0;
        let crecMen = 0;
        let crecVel = 0;
        let crecSue = 0;

        teamBBDD[-1 * (numActorCreaTeam - 4)].eq.push([
          almaClases[selectionClaseCreaTeam].eqWea,
          almaClases[selectionClaseCreaTeam].eqWea,
          -1,
          almaEquip[almaClases[selectionClaseCreaTeam].eqWea].spac,
        ]);
        console.log(almaClases[selectionClaseCreaTeam].eqWea);
        console.log(almaEquip[almaClases[selectionClaseCreaTeam].eqWea].stats);
        almaEquip[almaClases[selectionClaseCreaTeam].eqWea].stats.forEach(
          (stat) => {
            if (stat[0] == "vida") {
              eqVida += stat[1];
            } else if (stat[0] == "poder") {
              eqPoder += stat[1];
            } else if (stat[0] == "atk") {
              eqAtk += stat[1];
            } else if (stat[0] == "def") {
              eqDef += stat[1];
            } else if (stat[0] == "vel") {
              eqVel += stat[1];
            } else if (stat[0] == "men") {
              eqMen += stat[1];
            } else if (stat[0] == "sue") {
              eqSue += stat[1];
            }
          }
        );
        almaEquip[almaClases[selectionClaseCreaTeam].eqWea].crec.forEach(
          (stat) => {
            if (stat[0] == "vida") {
              crecVida += stat[1];
            } else if (stat[0] == "poder") {
              crecPoder += stat[1];
            } else if (stat[0] == "atk") {
              crecAtk += stat[1];
            } else if (stat[0] == "def") {
              crecDef += stat[1];
            } else if (stat[0] == "vel") {
              crecVel += stat[1];
            } else if (stat[0] == "men") {
              crecMen += stat[1];
            } else if (stat[0] == "sue") {
              crecSue += stat[1];
            }
          }
        );

        if (almaClases[selectionClaseCreaTeam].eqArm1 >= 0) {
          teamBBDD[-1 * (numActorCreaTeam - 4)].eq.push([
            almaClases[selectionClaseCreaTeam].eqArm1,
            almaClases[selectionClaseCreaTeam].eqArm1,
            -1,
            almaEquip[almaClases[selectionClaseCreaTeam].eqArm1].spac,
          ]);

          almaEquip[almaClases[selectionClaseCreaTeam].eqArm1].stats.forEach(
            (stat) => {
              if (stat[0] == "vida") {
                eqVida += stat[1];
              } else if (stat[0] == "poder") {
                eqPoder += stat[1];
              } else if (stat[0] == "atk") {
                eqAtk += stat[1];
              } else if (stat[0] == "def") {
                eqDef += stat[1];
              } else if (stat[0] == "vel") {
                eqVel += stat[1];
              } else if (stat[0] == "men") {
                eqMen += stat[1];
              } else if (stat[0] == "sue") {
                eqSue += stat[1];
              }
            }
          );
          almaEquip[almaClases[selectionClaseCreaTeam].eqArm1].crec.forEach(
            (stat) => {
              if (stat[0] == "vida") {
                crecVida += stat[1];
              } else if (stat[0] == "poder") {
                crecPoder += stat[1];
              } else if (stat[0] == "atk") {
                crecAtk += stat[1];
              } else if (stat[0] == "def") {
                crecDef += stat[1];
              } else if (stat[0] == "vel") {
                crecVel += stat[1];
              } else if (stat[0] == "men") {
                crecMen += stat[1];
              } else if (stat[0] == "sue") {
                crecSue += stat[1];
              }
            }
          );
        }
        if (almaClases[selectionClaseCreaTeam].eqArm2 >= 0) {
          teamBBDD[-1 * (numActorCreaTeam - 4)].eq.push([
            almaClases[selectionClaseCreaTeam].eqArm2,
            almaClases[selectionClaseCreaTeam].eqArm2,
            -1,
            almaEquip[almaClases[selectionClaseCreaTeam].eqArm1].spac,
          ]);

          almaEquip[almaClases[selectionClaseCreaTeam].eqArm1].stats.forEach(
            (stat) => {
              if (stat[0] == "vida") {
                eqVida += stat[1];
              } else if (stat[0] == "poder") {
                eqPoder += stat[1];
              } else if (stat[0] == "atk") {
                eqAtk += stat[1];
              } else if (stat[0] == "def") {
                eqDef += stat[1];
              } else if (stat[0] == "vel") {
                eqVel += stat[1];
              } else if (stat[0] == "men") {
                eqMen += stat[1];
              } else if (stat[0] == "sue") {
                eqSue += stat[1];
              }
            }
          );
          almaEquip[almaClases[selectionClaseCreaTeam].eqArm2].crec.forEach(
            (stat) => {
              if (stat[0] == "vida") {
                crecVida += stat[1];
              } else if (stat[0] == "poder") {
                crecPoder += stat[1];
              } else if (stat[0] == "atk") {
                crecAtk += stat[1];
              } else if (stat[0] == "def") {
                crecDef += stat[1];
              } else if (stat[0] == "vel") {
                crecVel += stat[1];
              } else if (stat[0] == "men") {
                crecMen += stat[1];
              } else if (stat[0] == "sue") {
                crecSue += stat[1];
              }
            }
          );
        }
        teamBBDD[-1 * (numActorCreaTeam - 4)].eqStats.push(["vida", eqVida]);
        teamBBDD[-1 * (numActorCreaTeam - 4)].eqStats.push(["poder", eqPoder]);
        teamBBDD[-1 * (numActorCreaTeam - 4)].eqStats.push(["atk", eqAtk]);
        teamBBDD[-1 * (numActorCreaTeam - 4)].eqStats.push(["def", eqDef]);
        teamBBDD[-1 * (numActorCreaTeam - 4)].eqStats.push(["vel", eqVel]);
        teamBBDD[-1 * (numActorCreaTeam - 4)].eqStats.push(["men", eqMen]);
        teamBBDD[-1 * (numActorCreaTeam - 4)].eqStats.push(["sue", eqSue]);

        teamBBDD[-1 * (numActorCreaTeam - 4)].eqCrec.push(["vida", crecVida]);
        teamBBDD[-1 * (numActorCreaTeam - 4)].eqCrec.push(["poder", crecPoder]);
        teamBBDD[-1 * (numActorCreaTeam - 4)].eqCrec.push(["atk", crecAtk]);
        teamBBDD[-1 * (numActorCreaTeam - 4)].eqCrec.push(["def", crecDef]);
        teamBBDD[-1 * (numActorCreaTeam - 4)].eqCrec.push(["vel", crecVel]);
        teamBBDD[-1 * (numActorCreaTeam - 4)].eqCrec.push(["men", crecMen]);
        teamBBDD[-1 * (numActorCreaTeam - 4)].eqCrec.push(["sue", crecSue]);

        console.log(teamBBDD[-1 * (numActorCreaTeam - 4)].eqStats);

        numActorCreaTeam -= 1;
        document.getElementById("nombre").value = null;
        console.log(teamBBDD);
        console.log(numActorCreaTeam);

        if (numActorCreaTeam == -1) {
          pantalla = 3;
          cineActual = 1;
          continueCreaTeam = true;
        } else {
          recargarFormulario();
        }
      } else {
        console.log("Ese nombre ya existe");
      }
    }
  }

  let intervaloPant1 = setInterval(() => {
    prepararPantallaCrearTeam();
  }, 100);
});
