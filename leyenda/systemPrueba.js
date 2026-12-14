//Pantalla 0=Titulo
//Pantalla 1=Crear tem
//Pantalla 2=batalla
//Pantalla 3=cine
//Pantalla 4=Recompensa
//Pantalla 5=GameOver
//Pantalla 6=Navegacion
//Pantalla 7=Pausa
//Pantalla 8=Configuración
let pantalla = 6;
let teamBBDD = [
  {
    nombre: "Fernando1",
    clase: 2,
    nivel: 1,
    vida: [50, 50],
    poder: [10, 10],
    atake: 5,
    defensa: 5,
    velocidad: 10,
    mente: 5,
    suerte: 5,
    post: 1,
    basicos: [5, 6],
    teknicas: [0],
    pasivas: [],
    exp: [50, 100],
    eq: [
      [0, 0, -1, 0],
      [6, 6, -1, 0],
    ],
    eqStats: [
      ["vida", 1],
      ["poder", 2],
      ["atk", 1],
      ["def", 1],
      ["vel", 1],
      ["men", 1],
      ["sue", 1],
    ],
    eqCrec: [
      ["vida", 2],
      ["poder", 1],
      ["atk", 2],
      ["def", 1],
      ["vel", 1],
      ["men", 2],
      ["sue", 1],
    ],
    alteracion: [],
    favoritos: [
      [0, 1],
      [2, 0],
    ],
  },
  {
    nombre: "Fernando2",
    clase: 0,
    nivel: 1,
    vida: [50, 50],
    poder: [10, 10],
    atake: 5,
    defensa: 5,
    velocidad: 5,
    mente: 5,
    suerte: 5,
    post: 1,
    basicos: [1, 2],
    teknicas: [],
    pasivas: [],
    exp: [25, 100],
    eq: [
      [1, 1, 1, 1, 1],
      [7, 7, 0, 1, 0],
    ],
    eqStats: [
      ["vida", 2],
      ["poder", 1],
      ["atk", 2],
      ["def", 1],
      ["vel", 1],
      ["men", 2],
      ["sue", 1],
    ],
    eqCrec: [
      ["vida", 2],
      ["poder", 1],
      ["atk", 2],
      ["def", 1],
      ["vel", 1],
      ["men", 2],
      ["sue", 1],
    ],
    alteracion: [],
    favoritos: [],
  },
  {
    nombre: "Fernando3",
    clase: 0,
    nivel: 1,
    vida: [50, 50],
    poder: [10, 10],
    atake: 5,
    defensa: 5,
    velocidad: 5,
    mente: 5,
    suerte: 5,
    post: 1,
    basicos: [1, 2],
    teknicas: [],
    pasivas: [],
    exp: [3, 100],
    eq: [
      [3, 3, -1, 0],
      [10, 10, -1, 0],
    ],
    eqStats: [
      ["vida", 1],
      ["poder", 1],
      ["atk", 1],
      ["def", 1],
      ["vel", 2],
      ["men", 1],
      ["sue", 1],
    ],
    eqCrec: [
      ["vida", 2],
      ["poder", 1],
      ["atk", 2],
      ["def", 1],
      ["vel", 1],
      ["men", 2],
      ["sue", 1],
    ],
    alteracion: [],
    favoritos: [],
  },
  {
    nombre: "Fernando4",
    clase: 0,
    nivel: 1,
    vida: [50, 50],
    poder: [10, 10],
    atake: 5,
    defensa: 5,
    velocidad: 5,
    mente: 5,
    suerte: 5,
    post: 1,
    basicos: [1, 2],
    teknicas: [],
    pasivas: [],
    exp: [57, 100],
    eq: [
      [2, 2, -1, 0],
      [8, 8, -1, 0],
      [9, 9, 1, 2, 1, 1],
    ],
    eqStats: [
      ["vida", 1],
      ["poder", 1],
      ["atk", 2],
      ["def", 1],
      ["vel", 1],
      ["men", 1],
      ["sue", 1],
    ],
    eqCrec: [
      ["vida", 2],
      ["poder", 1],
      ["atk", 2],
      ["def", 1],
      ["vel", 1],
      ["men", 2],
      ["sue", 1],
    ],
    alteracion: [],
    favoritos: [],
  },
  {
    nombre: "Fernando5",
    clase: 0,
    nivel: 1,
    vida: [50, 50],
    poder: [10, 10],
    atake: 5,
    defensa: 5,
    velocidad: 5,
    mente: 5,
    suerte: 5,
    post: 1,
    basicos: [1, 2],
    teknicas: [],
    pasivas: [],
    exp: [58, 100],
    eq: [
      [4, 4, -1, 0],
      [11, 11, -1, 0],
    ],
    eqStats: [
      ["vida", 0],
      ["poder", 0],
      ["atk", 1],
      ["def", 3],
      ["vel", 1],
      ["men", 0],
      ["sue", 1],
    ],
    eqCrec: [
      ["vida", 2],
      ["poder", 1],
      ["atk", 2],
      ["def", 0],
      ["vel", 1],
      ["men", 2],
      ["sue", 0],
    ],
    alteracion: [],
    favoritos: [],
  },
];
//0: IdBaddie 1: IdIA 2:Posicion
let baddiesSelectorium = [
  [0, 0, 1],
  [0, 0, 1],
  [0, 0, 1],
  [0, 0, 1],
];
let battleLose = true;
let cineActual = 0;
let nextPant = 0;
let money = 0;
let itemBags = [20, [0, 0, 1, 0, 1, 1, 0]];
//0:actores que no ganan 1:exp total 2:objetos
let recompensatorium = [[1], 500, [0, 1]];

let mapatorium = { coorPlay: [23, 8], mapaId: 0 };
let llavesGlobals = [0];
let tutorialComp = [1];

let baddiesVencidos = [0, 0, 0, 1, 0, 1, 1, 0, 0, 1];
