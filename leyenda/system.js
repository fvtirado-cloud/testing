//Pantalla 0=Titulo
//Pantalla 1=Crear tem
//Pantalla 2=batalla
//Pantalla 3=cine
//Pantalla 4=Recompensa
//Pantalla 5=GameOver
//Pantalla 6=Navegacion
//Pantalla 7=Pausa
//Pantalla 8=Config
let pantalla = 0;
let teamBBDD = [];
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
let itemBags = [20, [0, 0, 0, 0, 0]];
//0:actores que no ganan 1:exp total 2:objetos
let recompensatorium = [[], 0, []];

let mapatorium = { coorPlay: [23, 8], mapaId: 0 };
let llavesGlobals = [];

let baddiesVencidos = [];
