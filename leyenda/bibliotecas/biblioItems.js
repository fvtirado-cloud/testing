//Tipo: 0:SoloMaterialTirable 1:UsableMaterialTirable 2:SoloEventoNoTirable
const almaItems = [
  //0
  {
    nombre: "Manzana",
    descr: "Una simple fruta que cura 20 de vida.",
    tipo: 1,
    effect: ["heal", 20],
    eqMat: [[["vida", 5]], []],
    mensaje: " se ha comido la manzana.",
  },
  //1
  {
    nombre: "Escama fragil",
    descr: "Arrancada de un reptil.",
    tipo: 0,
    eqMat: [
      [
        ["atk", 1],
        ["def", 1],
      ],
      [["def", 1]],
    ],
  },
  //2
  {
    nombre: "Cerebro de coco",
    descr: "A pesar de ser un organo, es resistente.",
    tipo: 0,
    eqMat: [
      [
        ["atk", 1],
        ["def", 1],
      ],
      [["def", 1]],
    ],
  },
  //3
  {
    nombre: "Llave navio",
    descr: "Esta llave puede abrir una puerta de un barco.",
    tipo: 2,
    eqMat: [[], []],
  },
];
