// Base de datos de preguntas locales para la Trivia
export const TRIVIA_DB = [
  {
    id: 1,
    pregunta: "A1 lanza a canasta. El balón rebota en el aro y sube. Estando todo el balón por encima del nivel del aro, B1 lo toca para alejarlo. ¿Es legal?",
    opciones: ["Sí, es legal.", "No, es Interposición.", "No, es Interferencia."],
    correcta: 0,
    explicacion: "Es legal. Una vez que el balón toca el aro, cualquier jugador puede tocarlo, incluso si está por encima del nivel del aro (Art. 31.2.6)."
  },
  {
    id: 2,
    pregunta: "Saque de banda. A1 pasa el balón a A2. El balón se encaja entre el aro y el tablero sin tocar a nadie en pista. ¿Resolución?",
    opciones: ["Saque para el equipo B.", "Salto entre dos (posesión alterna).", "Se repite el saque."],
    correcta: 1,
    explicacion: "Es una situación de balón retenido. Se aplica la flecha de posesión alterna (Art. 12)."
  },
  {
    id: 3,
    pregunta: "A1 finaliza un regate y lanza el balón contra el tablero voluntariamente para volver a cogerlo. ¿Es legal?",
    opciones: ["Legal.", "Violación de Dobles.", "Pasos."],
    correcta: 0,
    explicacion: "Legal. El lanzamiento voluntario contra el tablero se considera un lanzamiento a canasta (Art. 24)."
  },
  {
    id: 4,
    pregunta: "Quedan 0.2 segundos. A1 recibe un saque y tira inmediatamente. El balón entra. ¿Vale?",
    opciones: ["Sí, si fue rápido.", "No, debe ser palmeo o mate.", "Depende del árbitro."],
    correcta: 1,
    explicacion: "Para un tiro normal se necesitan al menos 0.3 segundos. Con 0.2 o 0.1 solo vale palmeo o mate (Art. 16)."
  },
  {
    id: 5,
    pregunta: "A4 comete su 5ta falta. ¿Cuánto tiempo tiene el entrenador para sustituirlo?",
    opciones: ["Inmediatamente.", "30 segundos.", "1 minuto."],
    correcta: 1,
    explicacion: "El cambio debe hacerse lo más rápido posible, máximo 30 segundos (Art. 19)."
  },
  {
    id: 6,
    pregunta: "El equipo A tiene el balón en su pista trasera. El árbitro cuenta 8 segundos. ¿Cuándo termina la cuenta?",
    opciones: ["Cuando el balón toca la línea central.", "Cuando el balón y ambos pies del jugador tocan pista delantera.", "Cuando el balón cruza el aire de la línea."],
    correcta: 1,
    explicacion: "El balón pasa a pista delantera cuando el balón y ambos pies del jugador que lo bota están en pista delantera (Art. 28)."
  },
  {
    id: 7,
    pregunta: "Un jugador defensor B1 golpea el tablero con la mano mientras el balón está en un tiro de A1. El balón entra.",
    opciones: ["Canasta válida y técnica a B1.", "Canasta válida, el juego sigue.", "Interferencia, canasta válida."],
    correcta: 1,
    explicacion: "Si la vibración no impide que el balón entre, la canasta vale y el juego sigue. Solo es técnica si es para intimidar o daña el material."
  },
  {
    id: 8,
    pregunta: "A1 está en el suelo con el balón. Rueda sobre sí mismo para alejarse del defensor.",
    opciones: ["Legal.", "Pasos.", "Falta técnica."],
    correcta: 1,
    explicacion: "Es legal caer al suelo, pero rodar o intentar levantarse con el balón es violación de pasos (Art. 25.2)."
  },
  {
    id: 9,
    pregunta: "Durante un tiro libre, B1 entra en la zona restringida antes de que el balón salga de las manos del lanzador. El tiro entra.",
    opciones: ["Se repite el tiro.", "La canasta vale y la violación se ignora.", "Se anula el tiro."],
    correcta: 1,
    explicacion: "Si el tiro libre entra, las violaciones defensivas se ignoran (Art. 43)."
  },
  {
    id: 10,
    pregunta: "A1 realiza un mate y se cuelga del aro momentáneamente para evitar caer sobre un jugador que estaba debajo.",
    opciones: ["Técnica por colgarse.", "Legal.", "Violación."],
    correcta: 1,
    explicacion: "Es legal colgarse del aro si es para evitar una lesión propia o de otro jugador (Art. 36)."
  }
];