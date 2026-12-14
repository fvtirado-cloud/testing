//Los eventos son secuencias de acciones
//Empieza en el indice 0 y avanza la suma indicada
//Las llaves son eventos globales que evitan que suceda el evento, o que aparezca
//text: Muestra un texto y avanza con un boton con otro texto
//global: Activa/desactiva un evento, si esta en -1 es su propia llave
//text: Muestra texto con dos opciones, avanza segun la respuesta
//getItem: Obtienes un objeto, si no tienes espacio avanza una alternativa
//remItem: Borra una unidad de un objeto, si no lo tiene avanza una alternativa
const almaEvents = [
  //0
  {
    tipo: "instant",
    seq: [
      ["text", 1, "El equipo gano la batalla", "Siguiente"],
      ["text", 1, "Observan la playa tras el combate", "Siguiente"],
      [
        "text",
        1,
        "(A1) comunica al grupo que a deberían buscar un refugio.",
        "Siguiente",
      ],
      ["text", 1, "(A2) asiente, y emprendieron la busqueda", "Finalizar"],
      ["global", 1, 0, true],
    ],
  },
  //1
  {
    tipo: "activate",
    seq: [
      ["text", 1, "Es un cartel", "Leerlo"],
      [
        "text",
        1,
        "Si puedes leer esto, te aconsejo que avances todo al norte",
        "Leer más",
      ],
      [
        "text",
        1,
        "Más adelante, veras más carteles que también te ayudaran",
        "Leer más",
      ],
      ["text", 1, "Buena suerte, Raze", "Dejar de leer."],
    ],
  },
  //2
  {
    tipo: "activate",
    seq: [
      ["text", 1, "Encuentras una manzana en el suelo.", "Siguiente"],
      ["text2", 1, 5, "Quieres cojerla?", "Si", "No"],
      ["getItem", 1, 3, 0],
      ["text", 1, "Recoges la manzana.", "Finalizar"],
      ["global", 3, -1, true],
      ["text", 1, "No puedes, no te queda espacio.", "Siguiente"],
      ["text", 1, "No recoges la manzana", "Finalizar"],
    ],
  },
  //3
  {
    tipo: "activate",
    seq: [
      ["text", 1, "Es un cartel", "Leerlo"],
      [
        "text",
        1,
        "Seguramente has encontrado una puerta que te ha bloqueado el paso,",
        "Leer más",
      ],
      [
        "text",
        1,
        "para abrir la puerta necesitas una llave navio,",
        "Leer más",
      ],
      [
        "text",
        1,
        "avanza al este y luego al sur para encontrar una debajo de una estrella de mar,",
        "Leer más",
      ],
      ["text", 1, "eso es todo por ahora, Raze", "Dejar de leer"],
    ],
  },
  //4
  {
    tipo: "activate",
    seq: [
      ["text", 1, "Es una estrella de mar.", "Mirar debajo"],
      ["text", 1, "Debajo hay una llave navio.", "Siguiente"],
      ["text2", 1, 5, "Quieres cojerla?", "Si", "No"],
      ["getItem", 1, 3, 3],
      ["text", 1, "Recoges la llave.", "Finalizar"],
      ["global", 3, -1, true],
      ["text", 1, "No puedes, no te queda espacio.", "Siguiente"],
      ["text", 1, "No recoges la llave.", "Finalizar"],
    ],
  },
  //5
  {
    tipo: "activate",
    seq: [
      [
        "text",
        1,
        "Esto es una roca de un material estraño y desconocido.",
        "Moverla",
      ],
      [
        "text",
        1,
        "Es demasiado pesada, solo queda romperla, pero con que?.",
        "Finalizar",
      ],
    ],
  },
  //6
  {
    tipo: "activate",
    seq: [
      ["text", 1, "Esta puerta esta cerrada", "Siguiente"],
      ["text", 1, "Si tuvieras una llave navio podrías abrirla", "Siguiente"],
      ["text2", 1, 5, "¿Quieres abrirla?", "Si", "No"],
      ["remItem", 1, 3, 3],
      ["global", 1, -1, true],
      ["text", 3, "Abriste la puerta", "Seguir avanzando"],
      ["text", 1, "No tienes una llave navio", "Siguiente"],
      ["text", 1, "No abriste la puerta", "Finalizar"],
    ],
  },
];
