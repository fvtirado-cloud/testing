document.addEventListener("DOMContentLoaded", function () {
  let continuePausa = true;
  let intervalPausa;
  function prepararPantallaPausa() {
    if (pantalla == 7 && continuePausa) {
      console.log("Pausa");
      continuePausa = false;
      document.getElementById("pantalla").innerHTML =
        "<div><div><p>Pausa</p></div><div id='visorPausa'><div id='botonesPausa'></div><div id='infoPausa'></div></div></div>";
      setTimeout(() => {
        activarIntervalosPausa();
      }, 500);
      zonaPrincipal();
    }
  }
  function zonaPrincipal() {
    document.getElementById("infoPausa").innerHTML = "";
    teamBBDD.forEach((actor) => {
      let contenido = "<div><p>" + actor.nombre + " ";
      actor.alteracion.forEach((alter) => {
        contenido += alter;
      });
      contenido +=
        "</p><p>" +
        almaClases[actor.clase].nombre +
        " Nivel:" +
        actor.nivel +
        "</p><p>Exp:<progress value='" +
        actor.exp[0] +
        "' max='" +
        actor.exp[1] +
        "'></progress></p><p>Hp:<progress value='" +
        actor.vida[0] +
        "' max='" +
        actor.vida[1] +
        "'></progress></p><p>P:<progress value='" +
        actor.poder[0] +
        "' max='" +
        actor.poder[1] +
        "'></progress></p></div>";
      document
        .getElementById("infoPausa")
        .insertAdjacentHTML("beforeend", contenido);
    });

    document.getElementById("botonesPausa").innerHTML =
      "<button id='botonStatus'>Status</button>" +
      "<button id='botonMoch'>Mochila</button>" +
      "<button id='botonEquip'>Equipamiento</button>" +
      "<button id='botonHabs'>Comandos</button>" +
      "<button id='botonBestias'>Bestiario</button>";

    document.getElementById("botonStatus").addEventListener("click", () => {
      zonaStatus();
    });
    document.getElementById("botonMoch").addEventListener("click", () => {
      zonaMoch();
    });
    document.getElementById("botonEquip").addEventListener("click", () => {
      zonaEquip();
    });
    document.getElementById("botonHabs").addEventListener("click", () => {
      zonaHabs();
    });
    document.getElementById("botonBestias").addEventListener("click", () => {
      zonaBestiario();
    });
  }
  function zonaStatus() {
    document.getElementById("botonesPausa").innerHTML =
      "<button id='backButton'>Atras</button><button id='status_1'>" +
      teamBBDD[0].nombre +
      "</button><button id='status_2'>" +
      teamBBDD[1].nombre +
      "</button><button  id='status_3'>" +
      teamBBDD[2].nombre +
      "</button><button  id='status_4'>" +
      teamBBDD[3].nombre +
      "</button><button  id='status_5'>" +
      teamBBDD[4].nombre +
      "</button>";

    document.getElementById("infoPausa").innerHTML = "";

    document.getElementById("backButton").addEventListener("click", () => {
      zonaPrincipal();
    });
    document.getElementById("status_1").addEventListener("click", () => {
      zonaStatusInfo(0);
    });
    document.getElementById("status_2").addEventListener("click", () => {
      zonaStatusInfo(1);
    });
    document.getElementById("status_3").addEventListener("click", () => {
      zonaStatusInfo(2);
    });
    document.getElementById("status_4").addEventListener("click", () => {
      zonaStatusInfo(3);
    });
    document.getElementById("status_5").addEventListener("click", () => {
      zonaStatusInfo(4);
    });
  }
  function zonaStatusInfo(id) {
    let contenido = "<div><p>" + teamBBDD[id].nombre + "</p>";
    contenido +=
      "<p>" +
      almaClases[teamBBDD[id].clase].nombre +
      " Nivel: " +
      teamBBDD[id].nivel +
      "</p>";
    contenido +=
      "<p>Exp. Para el proximo nivel: " +
      (teamBBDD[id].exp[1] - teamBBDD[id].exp[0]) +
      "</p>";
    contenido +=
      "<p>" +
      teamBBDD[id].exp[0] +
      "<progress value='" +
      teamBBDD[id].exp[0] +
      "' max='" +
      teamBBDD[id].exp[1] +
      "'></progress>" +
      teamBBDD[id].exp[1] +
      "</p>";
    contenido += "<p>HP: " + teamBBDD[id].vida[0] + "/" + teamBBDD[id].vida[1];
    if (teamBBDD[id].eqStats[0][1] > 0) {
      contenido += " +" + teamBBDD[id].eqStats[0][1];
    }
    if (teamBBDD[id].eqCrec[0][1] > 0) {
      contenido += " (+" + teamBBDD[id].eqCrec[0][1] + ")";
    }
    contenido += "</p>";
    //--------
    contenido += "<p>P: " + teamBBDD[id].poder[0] + "/" + teamBBDD[id].poder[1];
    if (teamBBDD[id].eqStats[1][1] > 0) {
      contenido += " +" + teamBBDD[id].eqStats[1][1];
    }
    if (teamBBDD[id].eqCrec[1][1] > 0) {
      contenido += " (+" + teamBBDD[id].eqCrec[1][1] + ")";
    }
    contenido += "</p>";
    contenido += "<br>";
    //--------------
    contenido += "<p>Fuerza: " + teamBBDD[id].atake;
    if (teamBBDD[id].eqStats[2][1] > 0) {
      contenido += " +" + teamBBDD[id].eqStats[2][1];
    }
    if (teamBBDD[id].eqCrec[2][1] > 0) {
      contenido += " (+" + teamBBDD[id].eqCrec[2][1] + ")";
    }
    contenido += "</p>";
    //--------------
    contenido += "<p>Defensa: " + teamBBDD[id].defensa;
    if (teamBBDD[id].eqStats[3][1] > 0) {
      contenido += " +" + teamBBDD[id].eqStats[3][1];
    }
    if (teamBBDD[id].eqCrec[3][1] > 0) {
      contenido += " (+" + teamBBDD[id].eqCrec[3][1] + ")";
    }
    contenido += "</p>";
    //--------------
    contenido += "<p>Velocidad: " + teamBBDD[id].velocidad;
    if (teamBBDD[id].eqStats[4][1] > 0) {
      contenido += " +" + teamBBDD[id].eqStats[4][1];
    }
    if (teamBBDD[id].eqCrec[4][1] > 0) {
      contenido += " (+" + teamBBDD[id].eqCrec[4][1] + ")";
    }
    contenido += "</p>";
    //--------------
    contenido += "<p>Mente: " + teamBBDD[id].mente;
    if (teamBBDD[id].eqStats[5][1] > 0) {
      contenido += " +" + teamBBDD[id].eqStats[5][1];
    }
    if (teamBBDD[id].eqCrec[5][1] > 0) {
      contenido += " (+" + teamBBDD[id].eqCrec[5][1] + ")";
    }
    contenido += "</p>";
    //--------------
    contenido += "<p>Suerte: " + teamBBDD[id].suerte;
    if (teamBBDD[id].eqStats[6][1] > 0) {
      contenido += " +" + teamBBDD[id].eqStats[6][1];
    }
    if (teamBBDD[id].eqCrec[6][1] > 0) {
      contenido += " (+" + teamBBDD[id].eqCrec[6][1] + ")";
    }
    contenido += "</p>";

    contenido += "</div>";

    document.getElementById("infoPausa").innerHTML = contenido;
  }
  function zonaMoch() {
    document.getElementById("botonesPausa").innerHTML =
      "<button id='backButton'>Atras</button>";

    let contenido = "<div class='bolsaTotal'>";
    contenido += "<p>Oro: " + money + "</p>";
    contenido +=
      "<p>Capacidad: " + itemBags[1].length + "/" + itemBags[0] + "</p>";
    contenido += "<div id='bolsaInfoItem'></div>";

    contenido += "<div class='linea'>";
    itemBags[1].forEach((idObj, index) => {
      if (index != 0) {
        if (index % 5 == 0) {
          contenido += "</div><div class='linea'>";
        }
      }
      contenido +=
        "<button id='item_" +
        index +
        "'>" +
        almaItems[idObj].nombre +
        "</button>";
    });
    contenido += "</div>";
    contenido += "</div>";
    document.getElementById("infoPausa").innerHTML = contenido;

    document.getElementById("backButton").addEventListener("click", () => {
      zonaPrincipal();
    });
    itemBags[1].forEach((idObj, index) => {
      document.getElementById("item_" + index).addEventListener("click", () => {
        zonaPrincipal();
      });
    });
  }

  function zonaEquip() {
    document.getElementById("botonesPausa").innerHTML =
      "<button id='backButton'>Atras</button><button id='equip_1'>" +
      teamBBDD[0].nombre +
      "</button><button id='equip_2'>" +
      teamBBDD[1].nombre +
      "</button><button  id='equip_3'>" +
      teamBBDD[2].nombre +
      "</button><button  id='equip_4'>" +
      teamBBDD[3].nombre +
      "</button><button  id='equip_5'>" +
      teamBBDD[4].nombre +
      "</button>";

    document.getElementById("infoPausa").innerHTML = "";

    document.getElementById("backButton").addEventListener("click", () => {
      zonaPrincipal();
    });
    document.getElementById("equip_1").addEventListener("click", () => {
      zonaEquipInfo(0);
    });
    document.getElementById("equip_2").addEventListener("click", () => {
      zonaEquipInfo(1);
    });
    document.getElementById("equip_3").addEventListener("click", () => {
      zonaEquipInfo(2);
    });
    document.getElementById("equip_4").addEventListener("click", () => {
      zonaEquipInfo(3);
    });
    document.getElementById("equip_5").addEventListener("click", () => {
      zonaEquipInfo(4);
    });
  }
  function zonaEquipInfo(id) {
    let contenido = "<div><p>Equipamiento de " + teamBBDD[id].nombre + "</p>";
    let idWea = teamBBDD[id].eq[0][1];
    let weaMat = [];

    let idArm1 = -1;
    if (teamBBDD[id].eq.length > 1) {
      idArm1 = teamBBDD[id].eq[1][1];
    }
    let idArm2 = -1;
    if (teamBBDD[id].eq.length > 2) {
      idArm2 = teamBBDD[id].eq[2][1];
    }
    //El arma inicio
    contenido += "<p>Arma: " + almaEquip[idWea].nombre + "/";
    if (almaEquip[idWea].stats.length > 0) {
      contenido += " Stats:";
      almaEquip[idWea].stats.forEach((stadis) => {
        contenido += "(+" + stadis[0] + stadis[1] + ")";
      });
    }
    if (almaEquip[idWea].crec.length > 0) {
      contenido += " Crec.:";
      almaEquip[idWea].crec.forEach((stadis) => {
        contenido += "(+" + stadis[0] + stadis[1] + ")";
      });
    }
    contenido += "</p><p>Materias:</p><p> Mat.Primaria: ";

    if (teamBBDD[id].eq[0][2] == -1) {
      contenido += "Ninguna";
    } else {
      contenido += almaItems[teamBBDD[id].eq[0][2]].nombre + "/";
      if (almaItems[teamBBDD[id].eq[0][2]].eqMat[0].length > 0) {
        contenido += " Stats:";
        almaItems[teamBBDD[id].eq[0][2]].eqMat[0].forEach((stadis) => {
          contenido += "(+" + stadis[0] + stadis[1] + ")";
        });
      }
      if (almaItems[teamBBDD[id].eq[0][2]].eqMat[1].length > 0) {
        contenido += " Crec:";
        almaItems[teamBBDD[id].eq[0][2]].eqMat[1].forEach((stadis) => {
          contenido += "(+" + stadis[0] + stadis[1] + ")";
        });
      }
    }
    contenido += "</p><p>";
    if (teamBBDD[id].eq[0][3] == 0) {
      contenido += "Sin huecos secundarios";
    } else {
      for (let i = 0; i < teamBBDD[id].eq[0][3]; i++) {
        contenido += almaItems[teamBBDD[id].eq[0][i + 4]].nombre + "/";
        if (almaItems[teamBBDD[id].eq[0][i + 4]].eqMat[0].length > 0) {
          contenido += " Stats:";
          almaItems[teamBBDD[id].eq[0][i + 4]].eqMat[0].forEach((stadis) => {
            contenido += "(+" + stadis[0] + stadis[1] + ")";
          });
        }
        if (almaItems[teamBBDD[id].eq[0][i + 4]].eqMat[1].length > 0) {
          contenido += " Crec:";
          almaItems[teamBBDD[id].eq[0][i + 4]].eqMat[1].forEach((stadis) => {
            contenido += "(+" + stadis[0] + stadis[1] + ")";
          });
        }
      }
    }
    //Fin del arma
    //La armadura1 inicio
    if (idArm1 != -1) {
      contenido += "<p>Armadura 1: " + almaEquip[idArm1].nombre + "/";
      if (almaEquip[idArm1].stats.length > 0) {
        contenido += " Stats:";
        almaEquip[idArm1].stats.forEach((stadis) => {
          contenido += "(+" + stadis[0] + stadis[1] + ")";
        });
      }
      if (almaEquip[idArm1].crec.length > 0) {
        contenido += " Crec.:";
        almaEquip[idArm1].crec.forEach((stadis) => {
          contenido += "(+" + stadis[0] + stadis[1] + ")";
        });
      }
      contenido += "</p><p>Materias:</p><p> Mat.Primaria:";

      if (teamBBDD[id].eq[1][2] == -1) {
        contenido += "Ninguna";
      } else {
        contenido += almaItems[teamBBDD[id].eq[1][2]].nombre + "/";
        if (almaItems[teamBBDD[id].eq[1][2]].eqMat[0].length > 0) {
          contenido += " Stats:";
          almaItems[teamBBDD[id].eq[1][2]].eqMat[0].forEach((stadis) => {
            contenido += "(+" + stadis[0] + stadis[1] + ")";
          });
        }
        if (almaItems[teamBBDD[id].eq[1][2]].eqMat[1].length > 0) {
          contenido += " Crec:";
          almaItems[teamBBDD[id].eq[1][2]].eqMat[1].forEach((stadis) => {
            contenido += "(+" + stadis[0] + stadis[1] + ")";
          });
        }
      }
      contenido += "</p><p>";
      if (teamBBDD[id].eq[1][3] == 0) {
        contenido += "Sin huecos secundarios";
      } else {
        for (let i = 0; i < teamBBDD[id].eq[1][3]; i++) {
          contenido += almaItems[teamBBDD[id].eq[1][i + 4]].nombre + "/";
          if (almaItems[teamBBDD[id].eq[1][i + 4]].eqMat[0].length > 0) {
            contenido += " Stats:";
            almaItems[teamBBDD[id].eq[1][i + 4]].eqMat[0].forEach((stadis) => {
              contenido += "(+" + stadis[0] + stadis[1] + ")";
            });
          }
          if (almaItems[teamBBDD[id].eq[1][i + 4]].eqMat[1].length > 0) {
            contenido += " Crec:";
            almaItems[teamBBDD[id].eq[1][i + 4]].eqMat[1].forEach((stadis) => {
              contenido += "(+" + stadis[0] + stadis[1] + ")";
            });
          }
        }
      }
    }
    //Fin de la armadura1
    //La armadura2 inicio
    if (idArm2 != -1) {
      contenido += "<p>Armadura 2: " + almaEquip[idArm2].nombre + "/";
      if (almaEquip[idArm2].stats.length > 0) {
        contenido += " Stats:";
        almaEquip[idArm2].stats.forEach((stadis) => {
          contenido += "(+" + stadis[0] + stadis[1] + ")";
        });
      }
      if (almaEquip[idArm2].crec.length > 0) {
        contenido += " Crec.:";
        almaEquip[idArm2].crec.forEach((stadis) => {
          contenido += "(+" + stadis[0] + stadis[1] + ")";
        });
      }
      contenido += "</p><p>Materias:</p><p> Mat.Primaria:";

      if (teamBBDD[id].eq[2][2] == -1) {
        contenido += "Ninguna";
      } else {
        contenido += almaItems[teamBBDD[id].eq[2][2]].nombre + "/";
        if (almaItems[teamBBDD[id].eq[2][2]].eqMat[0].length > 0) {
          contenido += " Stats:";
          almaItems[teamBBDD[id].eq[2][2]].eqMat[0].forEach((stadis) => {
            contenido += "(+" + stadis[0] + stadis[1] + ")";
          });
        }
        if (almaItems[teamBBDD[id].eq[2][2]].eqMat[1].length > 0) {
          contenido += " Crec:";
          almaItems[teamBBDD[id].eq[2][2]].eqMat[1].forEach((stadis) => {
            contenido += "(+" + stadis[0] + stadis[1] + ")";
          });
        }
      }
      contenido += "</p><p>";
      if (teamBBDD[id].eq[2][3] == 0) {
        contenido += "Sin huecos secundarios";
      } else {
        for (let i = 0; i < teamBBDD[id].eq[2][3]; i++) {
          contenido += almaItems[teamBBDD[id].eq[2][i + 4]].nombre + "/";
          if (almaItems[teamBBDD[id].eq[2][i + 4]].eqMat[0].length > 0) {
            contenido += " Stats:";
            almaItems[teamBBDD[id].eq[2][i + 4]].eqMat[0].forEach((stadis) => {
              contenido += "(+" + stadis[0] + stadis[1] + ")";
            });
          }
          if (almaItems[teamBBDD[id].eq[2][i + 4]].eqMat[1].length > 0) {
            contenido += " Crec:";
            almaItems[teamBBDD[id].eq[2][i + 4]].eqMat[1].forEach((stadis) => {
              contenido += "(+" + stadis[0] + stadis[1] + ")";
            });
          }
        }
      }
    }
    //Fin de la armadura2
    contenido += "</p></div>";
    document.getElementById("infoPausa").innerHTML = contenido;
  }
  function zonaHabs() {
    document.getElementById("botonesPausa").innerHTML =
      "<button id='backButton'>Atras</button><button id='habs_1'>" +
      teamBBDD[0].nombre +
      "</button><button id='habs_2'>" +
      teamBBDD[1].nombre +
      "</button><button  id='habs_3'>" +
      teamBBDD[2].nombre +
      "</button><button  id='habs_4'>" +
      teamBBDD[3].nombre +
      "</button><button  id='habs_5'>" +
      teamBBDD[4].nombre +
      "</button>";

    document.getElementById("infoPausa").innerHTML =
      "<p id='nombreHabs'></p><div id='tiposHabs'></div><div id='listaHabs'></div>";

    document.getElementById("backButton").addEventListener("click", () => {
      zonaPrincipal();
    });
    document.getElementById("habs_1").addEventListener("click", () => {
      zonaHabsPers(0);
    });
    document.getElementById("habs_2").addEventListener("click", () => {
      zonaHabsPers(1);
    });
    document.getElementById("habs_3").addEventListener("click", () => {
      zonaHabsPers(2);
    });
    document.getElementById("habs_4").addEventListener("click", () => {
      zonaHabsPers(3);
    });
    document.getElementById("habs_5").addEventListener("click", () => {
      zonaHabsPers(4);
    });
  }
  function zonaHabsPers(id) {
    document.getElementById("tiposHabs").innerHTML =
      "Comandos de " + teamBBDD[id].nombre + " :";

    document.getElementById("listaHabs").innerHTML = "";

    document.getElementById("nombreHabs").innerHTML =
      "<button id='habsBasic'>Basicos</button><button id='habsTek'>Teknicas</button>" +
      "<button id='habsPasiv'>Virtudes</button><button id='habsFav'>Favoritos</button>";

    document.getElementById("habsBasic").addEventListener("click", () => {
      zonaHabsInfo(id, 0);
    });
    document.getElementById("habsTek").addEventListener("click", () => {
      zonaHabsInfo(id, 1);
    });
    document.getElementById("habsPasiv").addEventListener("click", () => {
      zonaHabsInfo(id, 2);
    });
    document.getElementById("habsFav").addEventListener("click", () => {
      zonaHabsInfo(id, 3);
    });
  }
  function zonaHabsInfo(id, tipo) {
    document.getElementById("listaHabs").innerHTML =
      "<p id='info_habsList'></p><div id='info_hab'></div><div id='lista_habs'></div>";

    if (tipo == 0) {
      document.getElementById("info_habsList").innerHTML = "Basicos";

      if (teamBBDD[id].basicos.length > 0) {
        let contenido = "";
        teamBBDD[id].basicos.forEach((hId, index) => {
          contenido +=
            "<button id='basicoHab" +
            index +
            "'>" +
            almaBasicos[hId].nombre +
            "</button>";
        });
        document.getElementById("lista_habs").innerHTML = contenido;
        teamBBDD[id].basicos.forEach((hId, index) => {
          document
            .getElementById("basicoHab" + index)
            .addEventListener("click", () => {
              zonaHabsInfoBas(hId);
            });
        });
      } else {
        document.getElementById("lista_habs").innerHTML =
          "<p>No tienes basicos, imposible!!</p>";
      }
    } else if (tipo == 1) {
      document.getElementById("info_habsList").innerHTML = "Teknicas";

      if (teamBBDD[id].teknicas.length > 0) {
        let contenido = "";
        for (let i = 1; i < 8; i++) {
          contenido += "<div><p>Nivel de dominio " + i + "</p>";
          contenido += "</div>";
        }
        document.getElementById("lista_habs").innerHTML = contenido;
      } else {
        document.getElementById("lista_habs").innerHTML =
          "<p>No tienes teknicas</p>";
      }
    } else if (tipo == 2) {
      document.getElementById("info_habsList").innerHTML = "Virtudes";

      if (teamBBDD[id].pasivas.length > 0) {
        //document.getElementById("lista_habs").innerHTML = contenido;
      } else {
        document.getElementById("lista_habs").innerHTML =
          "<p>No tienes Virtudes</p>";
      }
    } else if (tipo == 3) {
      document.getElementById("info_habsList").innerHTML = "Favoritos";

      document.getElementById("lista_habs").innerHTML =
        "<div id='botonesFavs'></div><div><div id='listaFav'></div><div id='listaAltFav'></div></div>";

      document.getElementById("botonesFavs").innerHTML =
        "<button>Info comandos</button><button>Eliminar comando</button><button>Añadir basico</button>" +
        "<button>Añadir teknica</button><button>Añadir objeto</button>";

      if (teamBBDD[id].favoritos.length > 0) {
        let contenido = "";
        teamBBDD[id].favoritos.forEach((fav) => {
          if (fav[0] == 0) {
            contenido +=
              "<button>Basico: " + almaBasicos[fav[1]].nombre + "</button>";
          } else if (fav[0] == 1) {
          } else if (fav[0] == 2) {
            contenido +=
              "<button>Objeto: " +
              almaItems[fav[1]].nombre +
              " /" +
              itemBags[1].filter((numero) => numero === fav[1]).length +
              "</button>";
          }
        });
        document.getElementById("listaFav").innerHTML = contenido;
      } else {
        document.getElementById("listaFav").innerHTML =
          "<p>No tienes Favoritos</p>";
      }
    }
  }
  function zonaHabsInfoBas(id) {
    let contenido = almaBasicos[id].descrip;
    document.getElementById("info_hab").innerHTML = contenido;
  }
  function zonaBestiario() {
    document.getElementById("botonesPausa").innerHTML = "";
    document.getElementById("botonesPausa").innerHTML =
      "<button id='backButton'>Atras</button>";

    let contenido = "<div>";

    almaBaddies.forEach((baddie, index) => {
      let numero = baddiesVencidos.filter((id) => id === index).length;
      contenido +=
        "<p>" + index + ": " + baddie.nombre + ": " + numero + "</p>";
    });
    contenido += "</div>";
    document.getElementById("infoPausa").innerHTML = contenido;
    document.getElementById("backButton").addEventListener("click", () => {
      zonaPrincipal();
    });
  }
  function activarIntervalosPausa() {
    intervalPausa = setInterval(() => {
      quitarPausa();
    }, 10);
  }
  function desactivarIntervalosPausa() {
    clearInterval(intervalPausa);
  }
  function quitarPausa() {
    if (key_Pause) {
      desactivarIntervalosPausa();
      pantalla = 6;
      continuePausa = true;
    }
  }
  let intervaloPant7 = setInterval(() => {
    prepararPantallaPausa();
  }, 100);
});
