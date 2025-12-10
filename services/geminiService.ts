import { FIBA_DATA } from "../constants";
import { ChatMessage } from "../types";

// 👇 TU LLAVE DE OPENROUTER (Tal cual la tienes)
const API_KEY = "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";

// URL Base
const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

// ============================================================================
// 0. BASE DE DATOS DE TRIVIA (CORREGIDA: LISTA PLANA SIN CORCHETES EXTRA)
// ============================================================================
const TRIVIA_DB = [
  {
    id: 1,
    pregunta: "El jugador A1 está realizando un regate. Mientras el balón está en el aire entre botes, A1 da tres pasos antes de que el balón vuelva a tocar su mano. ¿Es esto una violación?",
    opciones: [
      "Sí, es una violación de pasos.",
      "No, es una acción legal.",
      "Depende de la dirección.",
      "Sí, es regate ilegal."
    ],
    correcta: 1,
    explicacion: "No hay límite de pasos mientras el balón no está en contacto con la mano del jugador (durante el intervalo del bote)."
  },
  {
    id: 2,
    pregunta: "Durante un saque de banda, A1 lanza el balón hacia la cancha y este golpea el aro directamente sin tocar a nadie. ¿Decisión?",
    opciones: [
      "Violación. Saque para B desde tiros libres.",
      "Violación. Saque para B desde el lugar original.",
      "Legal, el juego continúa.",
      "2 puntos si entra."
    ],
    correcta: 1,
    explicacion: "El balón debe tocar a un jugador. Si toca el aro directamente, es violación y saca el rival desde el mismo punto."
  },
  {
    id: 3,
    pregunta: "A1, sosteniendo el balón, cae al suelo y resbala un metro por la inercia. ¿Qué se pita?",
    opciones: [
      "Pasos.",
      "Técnica por simulación.",
      "Nada, es legal.",
      "Salto entre dos."
    ],
    correcta: 2,
    explicacion: "Es legal caer y resbalar por el impulso. La violación de pasos ocurre si rueda o intenta levantarse con el balón."
  },
  {
    id: 4,
    pregunta: "Quedan 0.2 segundos. A1 recibe un saque y realiza un tiro rápido (catch and shoot) que entra. ¿Vale la canasta?",
    opciones: [
      "Sí.",
      "No, se anula.",
      "Depende del árbitro.",
      "Solo vale 2 puntos."
    ],
    correcta: 1,
    explicacion: "Se requiere un mínimo de 0.3 segundos para recibir y lanzar. Con 0.2 solo es válido un palmeo o mate."
  },
  {
    id: 5,
    pregunta: "A4 comete su 5ª falta. ¿Cuánto tiempo tiene el entrenador para sustituirlo tras la notificación?",
    opciones: [
      "Inmediatamente.",
      "Máximo 30 segundos.",
      "60 segundos.",
      "Hasta que se reanude."
    ],
    correcta: 1,
    explicacion: "El sustituto debe estar listo y el cambio completarse en un máximo de 30 segundos."
  },
  {
    id: 6,
    pregunta: "El balón rebota en el aro y sube verticalmente. Estando completamente por encima del aro, B1 lo toca y lo aleja. ¿Es legal?",
    opciones: [
      "No, Interferencia.",
      "No, Interposición.",
      "Sí, es legal.",
      "Depende del tablero."
    ],
    correcta: 2,
    explicacion: "Una vez que el balón toca el aro, cualquier jugador puede tocarlo legalmente, incluso si está por encima del cilindro."
  },
  {
    id: 7,
    pregunta: "Equipo A con balón en pista trasera. Cuenta de 8s activa. El balón toca accidentalmente al árbitro en la línea central. ¿Cuenta de 8s?",
    opciones: [
      "Continúa.",
      "Se reinicia.",
      "Violación campo atrás.",
      "Pasa a delantera."
    ],
    correcta: 0,
    explicacion: "Tocar al árbitro es como tocar el suelo. La línea central es parte de la trasera, así que la cuenta de 8 segundos continúa."
  },
  {
    id: 8,
    pregunta: "Tiro libre de A1. B1 entra en la zona antes de tiempo. El tiro entra. ¿Decisión?",
    opciones: [
      "Repetir tiro.",
      "Punto válido, ignorar violación.",
      "Técnica a B1.",
      "Punto válido + 1 tiro."
    ],
    correcta: 1,
    explicacion: "Si el tiro libre es exitoso, las violaciones de los defensores en los espacios de rebote se ignoran."
  },
  {
    id: 9,
    pregunta: "A1 termina el regate, lanza el balón contra el tablero y lo vuelve a coger antes de que toque a nadie. ¿Es legal?",
    opciones: [
      "Violación de dobles.",
      "Es legal.",
      "Pasos.",
      "Violación de autopase."
    ],
    correcta: 1,
    explicacion: "El lanzamiento voluntario contra el tablero se considera un tiro a canasta. El jugador puede coger su propio rebote."
  },
  {
    id: 10,
    pregunta: "Canasta de campo del equipo A. B1 coge el balón para sacar de fondo. ¿Puede B1 moverse lateralmente?",
    opciones: [
      "No.",
      "Sí, libremente por la línea de fondo.",
      "Solo un paso.",
      "Sí, pero sin pasar."
    ],
    correcta: 1,
    explicacion: "Después de una canasta de campo válida, el sacador puede moverse y pasar el balón a un compañero que también esté fuera."
  },
  {
    id: 11,
    pregunta: "A1 realiza un pase picado. El balón golpea el puño cerrado de B1 de manera accidental (sin intención). ¿Es violación?",
    opciones: [
      "Sí, pie/puño.",
      "No, es legal.",
      "Salto entre dos.",
      "Técnica."
    ],
    correcta: 1,
    explicacion: "Golpear el balón con el puño debe ser deliberado para ser violación. Si es accidental, el juego continúa."
  },
  {
    id: 12,
    pregunta: "Jugador A1 con balón en las manos. Toca el suelo con la rodilla. ¿Es violación?",
    opciones: [
      "Sí, pasos.",
      "No, es legal.",
      "Solo si se levanta.",
      "Falta técnica."
    ],
    correcta: 0,
    explicacion: "Tocar el suelo con cualquier parte del cuerpo distinta de manos o pies mientras se sostiene el balón es violación de pasos."
  },
  {
    id: 13,
    pregunta: "El reloj de lanzamiento suena. El balón está en el aire en un tiro. El balón no toca el aro y B1 controla el rebote.",
    opciones: [
      "Violación de 24s.",
      "Juego continúa.",
      "Salto entre dos.",
      "Saque para A."
    ],
    correcta: 0,
    explicacion: "Si el balón no toca el aro y no entra, es violación de 24 segundos, aunque el rival coja el rebote (a menos que haya ventaja inmediata y clara)."
  },
  {
    id: 14,
    pregunta: "Saque de banda. A1 tarda más de 5 segundos en soltar el balón.",
    opciones: [
      "Advertencia.",
      "Violación. Saque para B.",
      "Repetir saque.",
      "Técnica al entrenador."
    ],
    correcta: 1,
    explicacion: "El jugador dispone de 5 segundos para desprenderse del balón en un saque. Superarlo es una violación."
  },
  {
    id: 15,
    pregunta: "A1 está en acción de tiro. B1 comete falta. El balón sale de las manos de A1 y luego suena la bocina de final de cuarto. El balón entra.",
    opciones: [
      "Canasta válida.",
      "Canasta anulada.",
      "Depende del árbitro.",
      "Se repite el tiro."
    ],
    correcta: 0,
    explicacion: "Si la falta ocurre durante la acción de tiro y el balón se suelta antes de la señal, la canasta cuenta si entra."
  },
  {
    id: 16,
    pregunta: "El entrenador A pide un tiempo muerto después de que el árbitro le ha entregado el balón a A1 para el primer tiro libre.",
    opciones: [
      "Se concede.",
      "No se concede ahora.",
      "Técnica al entrenador.",
      "Solo si A1 falla."
    ],
    correcta: 1,
    explicacion: "Una vez el balón está a disposición para el primer tiro libre, no se conceden tiempos muertos hasta que termine la serie (si hay canasta en el último)."
  },
  {
    id: 17,
    pregunta: "A1 dribla y para. Luego, lanza el balón por encima de la cabeza del defensor B1 y lo recoge por el otro lado.",
    opciones: [
      "Legal.",
      "Dobles (Doble regate).",
      "Pasos.",
      "Falta de A1."
    ],
    correcta: 1,
    explicacion: "Lanzar el balón al aire y volver a tocarlo antes de que toque el suelo, a otro jugador o el aro, se considera un segundo regate (dobles)."
  },
  {
    id: 18,
    pregunta: "Un jugador defensor agarra el aro para evitar que vibre tras un mate fallado y así ayudar a coger el rebote.",
    opciones: [
      "Legal.",
      "Interferencia.",
      "Falta Técnica.",
      "Violación."
    ],
    correcta: 2,
    explicacion: "Agarrar el aro para obtener una ventaja (como estabilizarlo o ganar posición) es una Falta Técnica."
  },
  {
    id: 19,
    pregunta: "El equipo A tiene control en pista delantera. A1 pasa a A2, quien está en pista trasera. El balón toca la línea central antes de llegar a A2.",
    opciones: [
      "Juego sigue.",
      "Campo atrás.",
      "Fuera de banda.",
      "Salto."
    ],
    correcta: 1,
    explicacion: "La línea central forma parte de la pista trasera. Al tocar la línea, el balón ha retornado ilegalmente a la pista trasera."
  },
  {
    id: 20,
    pregunta: "En un rebote, A1 y B1 agarran el balón firmemente al mismo tiempo. Ninguno puede obtener el control sin brusquedad.",
    opciones: [
      "Falta de A1.",
      "Falta de B1.",
      "Balón retenido (Flecha).",
      "Saque para la defensa."
    ],
    correcta: 2,
    explicacion: "Es la definición de balón retenido. Se resuelve mediante la posesión alterna."
  },
  {
    id: 21,
    pregunta: "A1 realiza un mate y se cuelga del aro momentáneamente para no caer sobre un defensor que está debajo.",
    opciones: [
      "Técnica.",
      "Legal.",
      "Violación.",
      "Antideportiva."
    ],
    correcta: 1,
    explicacion: "Es legal colgarse del aro si es para evitar una lesión propia o de otro jugador."
  },
  {
    id: 22,
    pregunta: "Durante un tiro de campo, B1 toca el tablero violentamente, causando que el aro vibre y el balón (que estaba sobre el aro) se salga.",
    opciones: [
      "Juego sigue.",
      "Interferencia (Canasta válida).",
      "Técnica a B1.",
      "Saque para A."
    ],
    correcta: 1,
    explicacion: "Si la vibración del aro causada por tocar el tablero impide que el balón entre, es interferencia. Se conceden los puntos."
  },
  {
    id: 23,
    pregunta: "A1 tiene el balón para un saque. A2 se mueve fuera de la pista para recibir el pase de A1 (hand-off fuera de banda).",
    opciones: [
      "Legal.",
      "Violación.",
      "Técnica.",
      "Repetir saque."
    ],
    correcta: 1,
    explicacion: "Durante un saque (excepto tras canasta), ningún otro jugador puede tener ninguna parte de su cuerpo fuera de las líneas limítrofes."
  },
  {
    id: 24,
    pregunta: "A1 lanza un tiro libre que no toca el aro y cae al suelo.",
    opciones: [
      "Juego sigue.",
      "Violación. Saque para B.",
      "Salto entre dos.",
      "Repetir tiro."
    ],
    correcta: 1,
    explicacion: "El tiro libre debe tocar el aro. Si no lo toca, es violación y el balón pasa al rival."
  },
  {
    id: 25,
    pregunta: "B1 comete una falta antideportiva sobre A1. Es la segunda antideportiva de B1 en el partido.",
    opciones: [
      "Tiros y sigue jugando.",
      "Descalificación (GD).",
      "5 faltas personales.",
      "Advertencia."
    ],
    correcta: 1,
    explicacion: "Un jugador sancionado con 2 faltas antideportivas es automáticamente descalificado del partido."
  },
  {
    id: 26,
    pregunta: "El equipo A anota. B1 coge el balón para sacar y corre lateralmente por la línea de fondo antes de pasar.",
    opciones: [
      "Legal.",
      "Pasos.",
      "Violación de saque.",
      "Falta."
    ],
    correcta: 0,
    explicacion: "Tras una canasta de campo, el sacador tiene derecho a moverse libremente a lo largo de la línea de fondo."
  },
  {
    id: 27,
    pregunta: "A1 recibe el balón en movimiento, da dos pasos y se detiene (ritmo 1-2). ¿Puede pivotar?",
    opciones: [
      "Sí, con cualquier pie.",
      "Sí, con el primero que apoyó.",
      "No, no tiene pie de pivote.",
      "Sí, con el segundo."
    ],
    correcta: 2,
    explicacion: "Si un jugador se detiene en dos tiempos (ritmo 1-2) tras recibir en movimiento, no tiene pie de pivote disponible para rotar. Moverse es pasos."
  },
  {
    id: 28,
    pregunta: "El balón toca a un oficial de mesa que está sentado dentro del terreno de juego por error.",
    opciones: [
      "Juego sigue.",
      "Balón muerto. Salto.",
      "Técnica a la mesa.",
      "Saque para el equipo con control."
    ],
    correcta: 1,
    explicacion: "Cualquier persona u objeto extraño que interfiera en el juego causa balón muerto. Se administra según posesión o salto."
  },
  {
    id: 29,
    pregunta: "A1 en su pista trasera pasa a A2 en pista delantera. El balón toca el suelo en pista delantera y vuelve a pista trasera donde A1 lo recupera.",
    opciones: [
      "Juego sigue.",
      "Campo atrás.",
      "8 segundos continúan.",
      "Salto."
    ],
    correcta: 1,
    explicacion: "El balón adquirió estatus de pista delantera al tocar el suelo allí. Al volver a trasera y ser tocado por A1, es violación de campo atrás."
  },
  {
    id: 30,
    pregunta: "Durante un tiro libre, A1 hace una finta de lanzamiento antes de soltar el balón.",
    opciones: [
      "Legal.",
      "Violación. Se anula.",
      "Técnica.",
      "Repetir."
    ],
    correcta: 1,
    explicacion: "El lanzador de tiros libres no puede fintar el tiro. Es una violación y el balón pasa al rival (o siguiente tiro)."
  },
  {
    id: 31,
    pregunta: "Un jugador defensor grita fuerte bajo el aro para distraer al tirador en un lanzamiento de campo.",
    opciones: [
      "Legal.",
      "Técnica.",
      "Advertencia.",
      "Interferencia."
    ],
    correcta: 1,
    explicacion: "Gritar, patear el suelo o aplaudir fuerte para desconcentrar al tirador es una Falta Técnica."
  },
  {
    id: 32,
    pregunta: "A1 salta para tirar, es taponado por B1 (manos en el balón), y A1 cae al suelo con el balón aún en sus manos.",
    opciones: [
      "Salto entre dos.",
      "Pasos de A1.",
      "Falta de B1.",
      "Juego sigue."
    ],
    correcta: 1,
    explicacion: "Saltar con el balón y caer al suelo sin haberlo soltado es violación de pasos, incluso si fue taponado pero no perdió el control."
  },
  {
    id: 33,
    pregunta: "El equipo A tarda 9 segundos en pasar de su pista trasera a la delantera.",
    opciones: [
      "Violación de 8 segundos.",
      "Legal.",
      "Reset a 24.",
      "Técnica al entrenador."
    ],
    correcta: 0,
    explicacion: "El equipo debe hacer llegar el balón a pista delantera en 8 segundos. 9 es violación."
  },
  {
    id: 34,
    pregunta: "B1 golpea el balón con el pie intencionadamente.",
    opciones: [
      "Juego sigue.",
      "Violación de pie.",
      "Técnica.",
      "Antideportiva."
    ],
    correcta: 1,
    explicacion: "Golpear el balón deliberadamente con el pie o pierna es violación. Saque para el rival con 14 o 24 segundos según zona."
  },
  {
    id: 35,
    pregunta: "A1 tira. El balón se queda encajado entre el aro y el tablero.",
    opciones: [
      "Saque de fondo A.",
      "Saque de fondo B.",
      "Posesión alterna.",
      "Técnica."
    ],
    correcta: 2,
    explicacion: "Balón encajado es situación de salto (balón retenido). Se usa la flecha de posesión."
  },
  {
    id: 36,
    pregunta: "El entrenador A solicita un Challenge (IRS) por una falta personal normal pitada.",
    opciones: [
      "Se concede.",
      "No se concede.",
      "Solo en últimos 2 min.",
      "Técnica."
    ],
    correcta: 1,
    explicacion: "El Challenge no se puede usar para revisar si una falta personal normal existió o no. Solo para upgradear/downgrade (UF/DQ) o goaltending."
  },
  {
    id: 37,
    pregunta: "A1 realiza un pase que golpea al árbitro (dentro del campo) y le llega a A2.",
    opciones: [
      "Legal, juego sigue.",
      "Balón muerto.",
      "Salto.",
      "Fuera de banda."
    ],
    correcta: 0,
    explicacion: "El árbitro es parte del terreno de juego. Si le pega y sigue dentro, el juego continúa."
  },
  {
    id: 38,
    pregunta: "Jugador A1 lleva una camiseta de compresión negra debajo del uniforme blanco. Sus compañeros no llevan.",
    opciones: [
      "Legal.",
      "Ilegal.",
      "Legal si no se ve.",
      "Depende de la liga."
    ],
    correcta: 1,
    explicacion: "La ropa de compresión visible debe ser del mismo color sólido (blanco, negro o dominante) para TODOS los miembros del equipo."
  },
  {
    id: 39,
    pregunta: "Final del 4º periodo. Empate. ¿Cómo empieza la prórroga?",
    opciones: [
      "Saque de posesión.",
      "Salto entre dos.",
      "Saque de banda.",
      "Tiros libres."
    ],
    correcta: 1,
    explicacion: "Todas las prórrogas comienzan con un salto entre dos en el círculo central."
  },
  {
    id: 40,
    pregunta: "A1 comete falta en ataque. El equipo B está en bonus.",
    opciones: [
      "Saque banda B.",
      "2 Tiros Libres B.",
      "1 y 1.",
      "Salto."
    ],
    correcta: 0,
    explicacion: "Las faltas del equipo con control de balón (ofensivas) NUNCA se penalizan con tiros libres, aunque haya bonus."
  },
  {
    id: 41,
    pregunta: "A1 salta a por un rebote ofensivo, lo palmea hacia el aro y entra.",
    opciones: [
      "2 puntos.",
      "3 puntos.",
      "Interferencia.",
      "Anulada."
    ],
    correcta: 0,
    explicacion: "Un palmeo cuenta como 2 puntos (a menos que sea claramente un intento de 3, lo cual es raro en rebote)."
  },
  {
    id: 42,
    pregunta: "A1 en el aire pasa de pista trasera a delantera. Pasa a A2 que está en pista trasera.",
    opciones: [
      "Campo atrás.",
      "Legal.",
      "Fuera.",
      "Salto."
    ],
    correcta: 1,
    explicacion: "A1 saltó de trasera, mantiene estatus de trasera. El balón nunca tocó delantera. Es un pase legal en zona de defensa."
  },
  {
    id: 43,
    pregunta: "Tiempo muerto. El entrenador entra a la pista para hablar con su equipo.",
    opciones: [
      "Legal (cerca del banco).",
      "Técnica.",
      "Advertencia.",
      "Descalificante."
    ],
    correcta: 0,
    explicacion: "Durante un tiempo muerto, el entrenador puede entrar a pista siempre que se quede cerca de su zona de banco."
  },
  {
    id: 44,
    pregunta: "B1 toca el balón en trayectoria descendente hacia el aro y completamente por encima del nivel del aro.",
    opciones: [
      "Interposición (Gol).",
      "Tapón legal.",
      "Interferencia.",
      "Salto."
    ],
    correcta: 0,
    explicacion: "Es una Interposición (Goaltending). La canasta es válida y se otorgan los puntos."
  },
  {
    id: 45,
    pregunta: "El equipo A tiene 6 jugadores en pista y anota. El árbitro se da cuenta antes del saque.",
    opciones: [
      "Anular canasta + Técnica A.",
      "Vale canasta + Técnica A.",
      "Anular + Saque B.",
      "Advertencia."
    ],
    correcta: 0,
    explicacion: "Si anotan con 6, la canasta se anula. La penalización es una falta Técnica al Entrenador (B)."
  },
  {
    id: 46,
    pregunta: "A1 tira un 'airball' (no toca aro). A1 corre y coge su propio rebote.",
    opciones: [
      "Violación (pasos/dobles).",
      "Legal.",
      "Sigue juego.",
      "Salto."
    ],
    correcta: 0,
    explicacion: "Si el balón no toca el aro, el lanzador no puede ser el primero en tocarlo. Se considera inicio de nuevo drible (dobles) o pasos."
  },
  {
    id: 47,
    pregunta: "B1 comete falta sobre A1. En el acta, A1 tiene 5 faltas por error.",
    opciones: [
      "Corregir error, A1 tira.",
      "A1 eliminado, tira sustituto.",
      "Técnica a la mesa.",
      "Anular todo."
    ],
    correcta: 0,
    explicacion: "Es un error corregible. Si A1 no tenía 5 faltas reales, puede seguir jugando y tirar sus libres."
  },
  {
    id: 48,
    pregunta: "Un espectador entra y toca el balón vivo.",
    opciones: [
      "Balón muerto. Árbitro decide.",
      "Técnica local.",
      "Sigue juego.",
      "Canasta válida."
    ],
    correcta: 0,
    explicacion: "El árbitro debe parar el juego (balón muerto). Se administra según quien tenía el control o salto si nadie lo tenía."
  },
  {
    id: 49,
    pregunta: "Definición de Falta Descalificante:",
    opciones: [
      "Acción flagrante antideportiva.",
      "Contacto duro.",
      "2 técnicas.",
      "Insulto leve."
    ],
    correcta: 0,
    explicacion: "Cualquier infracción flagrante antideportiva se considera descalificante."
  },
  {
    id: 50,
    pregunta: "Falta técnica al entrenador A (C1). Luego otra técnica (C1).",
    opciones: [
      "Descalificado.",
      "Sigue entrenando.",
      "Solo tiros.",
      "Advertencia final."
    ],
    correcta: 0,
    explicacion: "Dos faltas técnicas personales ('C') al entrenador conllevan su descalificación automática."
  },
  {
    id: 51,
    pregunta: "El jugador A1, enfadado por una decisión arbitral, lanza el balón con fuerza contra el suelo, haciendo que este rebote muy alto por encima de los tableros. ¿Qué sanción corresponde?",
    opciones: ["Falta Técnica.", "Advertencia.", "Falta Antideportiva.", "Nada, el balón sigue vivo."],
    correcta: 0,
    explicacion: "Lanzar el balón con fuerza contra el suelo en señal de protesta o frustración es una falta de conducta (Técnica)."
  },
  {
    id: 52,
    pregunta: "B1 comete una falta personal sobre A1. A1, frustrado, empuja levemente a B1 con el pecho después del silbato. El árbitro considera que no es violento pero sí antideportivo.",
    opciones: ["Falta Técnica a A1.", "Falta Antideportiva a A1.", "Falta Descalificante a A1.", "Advertencia a ambos."],
    correcta: 0,
    explicacion: "El contacto con balón muerto que es antideportivo pero no excesivo se sanciona como Falta Técnica."
  },
  {
    id: 53,
    pregunta: "El entrenador A abandona su zona de banco y entra en la pista para protestar una decisión arbitral, interfiriendo con el juego vivo.",
    opciones: ["Falta Técnica al Entrenador A.", "Descalificante directa.", "Advertencia.", "Saque de banda para B."],
    correcta: 0,
    explicacion: "Entrar en pista sin permiso e interferir es falta Técnica."
  },
  {
    id: 54,
    pregunta: "A1 intercepta un pase y se dirige solo a canasta. B1 corre tras él y, sin intentar jugar el balón, cruza su pierna para hacer tropezar a A1 desde atrás. (Criterio C1/C2).",
    opciones: ["Falta Antideportiva.", "Falta Personal.", "Falta Técnica.", "Violación."],
    correcta: 0,
    explicacion: "Hacer tropezar intencionadamente sin jugar balón es Antideportiva (C1) y puede ser C2 (duro)."
  },
  {
    id: 55,
    pregunta: "El jugador A1 insulta racista o discriminatoriamente a un oponente B1.",
    opciones: ["Falta Descalificante.", "Falta Técnica.", "Falta Antideportiva.", "Advertencia."],
    correcta: 0,
    explicacion: "Los insultos racistas o discriminatorios son flagrantes y conllevan descalificación inmediata."
  },
  {
    id: 56,
    pregunta: "A1 comete una falta normal. El árbitro pita. A1, en desacuerdo, le da la espalda al árbitro y hace un gesto de desprecio con la mano ('vete de aquí').",
    opciones: ["Falta Técnica.", "Advertencia.", "Nada.", "Antideportiva."],
    correcta: 0,
    explicacion: "Los gestos de desprecio hacia los oficiales son falta Técnica."
  },
  {
    id: 57,
    pregunta: "B1 agarra la camiseta de A1 para detener su avance en medio campo, lejos de la canasta y sin opción de jugar el balón.",
    opciones: ["Falta Antideportiva (C1).", "Falta Personal.", "Falta Técnica.", "Advertencia."],
    correcta: 0,
    explicacion: "Agarrar la camiseta sin opción de jugar balón es Criterio C1."
  },
  {
    id: 58,
    pregunta: "Durante un tiro libre, el jugador B1 aplaude fuertemente justo al lado del oído del lanzador A1 para asustarlo.",
    opciones: ["Falta Técnica.", "Violación.", "Legal.", "Antideportiva."],
    correcta: 0,
    explicacion: "Acción antideportiva para desconcentrar o asustar."
  },
  {
    id: 59,
    pregunta: "El jugador A1, tras ser sustituido, se sienta en el banquillo y patea las sillas publicitarias, derribándolas.",
    opciones: ["Falta Técnica al Entrenador A (tipo 'B').", "Falta Técnica al Jugador A1.", "Advertencia.", "Descalificante."],
    correcta: 0,
    explicacion: "A1 es ahora personal de banco. Sus acciones técnicas se cargan al entrenador como 'B'."
  },
  {
    id: 60,
    pregunta: "A1 salta para tirar. B1 se mete debajo de él (fase de aterrizaje) sin intención de jugar el balón, provocando una caída peligrosa.",
    opciones: ["Falta Antideportiva (C2/C3).", "Falta Personal.", "Falta Técnica.", "Nada."],
    correcta: 0,
    explicacion: "Invadir el cilindro de aterrizaje de un tirador es peligroso. Si es imprudente, es Antideportiva."
  },
  {
    id: 61,
    pregunta: "Se sanciona falta técnica a A1. Antes del tiro libre, A1 empuja a B1 (balón muerto). Se pita antideportiva a A1. ¿Es descalificado?",
    opciones: ["Sí (1 T + 1 U = GD).", "No, solo son 2 faltas.", "No, porque el balón estaba muerto.", "Sí, por agresión."],
    correcta: 0,
    explicacion: "La combinación de una Técnica y una Antideportiva descalifica al jugador."
  },
  {
    id: 62,
    pregunta: "El jugador A1 finge haber recibido un golpe en la cara (cabezazo hacia atrás) para engañar al árbitro. El juego se detiene para revisar IRS y se ve que no hubo contacto.",
    opciones: ["Falta Técnica por simulación (Fake).", "Advertencia.", "Nada.", "Antideportiva."],
    correcta: 0,
    explicacion: "Si el juego se detiene para revisar una simulación y se confirma, se sanciona Técnica."
  },
  {
    id: 63,
    pregunta: "El entrenador A ya tiene una técnica 'B' (banco). Ahora recibe una técnica 'C' (personal). ¿Es descalificado?",
    opciones: ["No.", "Sí.", "Sí, la 'C' es más grave.", "Depende del comisario."],
    correcta: 0,
    explicacion: "Para ser descalificado por acumulación necesita: 2 'C' O 3 técnicas totales (si hay 'B'). Tiene 1B + 1C = 2 totales. Sigue."
  },
  {
    id: 64,
    pregunta: "A1 comete falta antideportiva sobre B1. Ambos equipos entran en penalización (bonus) con esta falta. ¿Qué se tira?",
    opciones: ["2 Tiros y posesión.", "2 Tiros y rebote (por bonus).", "1 y 1.", "Saque."],
    correcta: 0,
    explicacion: "La penalización de la Antideportiva es fija (2 tiros + banda), independientemente del bonus de faltas."
  },
  {
    id: 65,
    pregunta: "B1 golpea intencionadamente el tablero para que vibre mientras el balón está en el aire en un tiro de A1. El balón entra.",
    opciones: ["Canasta válida y falta técnica a B1.", "Solo canasta válida.", "Interferencia solamente.", "Se anula y técnica."],
    correcta: 0,
    explicacion: "Si la acción es intencional para disturbar pero el balón entra (no interferencia), se da la canasta y se sanciona la conducta (Técnica)."
  },
  {
    id: 66,
    pregunta: "A1 en defensa. B1 le supera. A1 golpea suavemente la mano de B1 sin balón para detener el reloj táctico. Es un golpe 'normal' de baloncesto.",
    opciones: ["Falta Personal.", "Falta Antideportiva.", "Falta Técnica.", "Nada."],
    correcta: 0,
    explicacion: "Si es un contacto de baloncesto leve y táctico, es Personal (a menos que sea C1/C2/C3)."
  },
  {
    id: 67,
    pregunta: "Un jugador suplente B10 entra a la pista ilegalmente (sexto jugador) y participa en el juego tocando el balón.",
    opciones: ["Falta Técnica al Entrenador B (Tipo 'B').", "Falta Técnica al jugador B10.", "Violación y saque.", "Advertencia."],
    correcta: 0,
    explicacion: "La entrada ilegal de un sustituto se penaliza con Técnica al banquillo (Entrenador)."
  },
  {
    id: 68,
    pregunta: "A1 se escapa solo (Clear Path). B1 intenta llegar al balón lanzándose, pero contacta las piernas de A1 provocando su caída.",
    opciones: ["Falta Antideportiva.", "Falta Personal.", "Descalificante.", "Nada, tocó balón."],
    correcta: 0,
    explicacion: "Aunque intente jugar el balón, el contacto ilegal por detrás/lateral en situación de Clear Path (C4) es Antideportiva."
  },
  {
    id: 69,
    pregunta: "El jugador A1, molesto, le quita el balón de las manos al árbitro bruscamente durante una pausa.",
    opciones: ["Falta Técnica.", "Advertencia.", "Descalificante.", "Nada."],
    correcta: 0,
    explicacion: "Contacto físico no accidental y agresivo con un oficial es Técnica."
  },
  {
    id: 70,
    pregunta: "B1 comete falta antideportiva sobre A1. A1, en reacción inmediata, empuja a B1 (Antideportiva). ¿Quién tira libres?",
    opciones: ["Nadie. Se cancelan las faltas.", "Ambos tiran.", "Solo A1.", "Solo B1."],
    correcta: 0,
    explicacion: "Misma categoría (U vs U), mismas penas (2+banda). Se cancelan. Se reanuda según posesión."
  },
  {
    id: 71,
    pregunta: "A1 comete falta técnica. B1 tira el libre y falla. A1 se ríe y aplaude. El árbitro le pita otra técnica.",
    opciones: ["A1 es descalificado. B tira otro libre y posesión.", "A1 sigue jugando.", "Se cancela la primera.", "Advertencia."],
    correcta: 0,
    explicacion: "2ª Técnica = Descalificación. Se administra el tiro de la 2ª técnica + posesión por la descalificación (si aplica sustitución de pena) o simplemente el tiro y saque de la T."
  },
  {
    id: 72,
    pregunta: "Un jugador defensor usa lenguaje abusivo contra un jugador atacante mientras el balón está vivo.",
    opciones: ["Falta Técnica.", "Falta Personal.", "Advertencia.", "Falta Antideportiva."],
    correcta: 0,
    explicacion: "Abuso verbal es Técnica."
  },
  {
    id: 73,
    pregunta: "A1 comete una falta violenta (Descalificante). El árbitro pita. Después del pito, B1 golpea a A1 (Descalificante).",
    opciones: ["Se descalifica a ambos. Las penas se cancelan.", "Tiros para B, luego para A.", "Solo se va A1.", "Técnica a ambos."],
    correcta: 0,
    explicacion: "Ambos GD. Penas iguales (2+banda). Se cancelan. Salto o posesión."
  },
  {
    id: 74,
    pregunta: "El entrenador pide VAR (IRS) por un fuera de banda. El árbitro no lo concede.",
    opciones: ["Correcto, el HCC no cubre fueras de banda (salvo en últimos 2 min por árbitros).", "Incorrecto, puede pedirlo.", "Técnica por pedirlo.", "Depende de si tiene Tiempos Muertos."],
    correcta: 0,
    explicacion: "El Challenge de entrenador solo es para Faltas (U/D), Goaltending o Identificación. No para outs (hasta el final y por árbitro)."
  },
  {
    id: 75,
    pregunta: "A1 comete falta. Es su 5ª. Se enfada y patea el balón.",
    opciones: ["Falta Técnica al Entrenador A ('B').", "Falta Técnica a A1 (se anota como falta de jugador aunque tenga 5).", "Descalificante.", "Nada, ya está fuera."],
    correcta: 0,
    explicacion: "Un jugador con 5 faltas es considerado excluido. Sus técnicas posteriores van al entrenador como 'B' (pero cuenta para su expulsión total GD si aplica)."
  },
  {
    id: 76,
    pregunta: "A1 machaca y rompe el tablero por colgarse agresivamente.",
    opciones: ["Falta Técnica.", "Falta Personal.", "Legal si es mate.", "Descalificante."],
    correcta: 0,
    explicacion: "Dañar el equipamiento por acción innecesaria es Técnica."
  },
  {
    id: 77,
    pregunta: "Un jugador A1 se niega a salir del partido tras ser descalificado.",
    opciones: ["Falta Técnica al Entrenador A.", "Otra descalificante.", "Se suspende el partido.", "Advertencia."],
    correcta: 0,
    explicacion: "El retraso provocado por un miembro del equipo sancionado se carga al entrenador."
  },
  {
    id: 78,
    pregunta: "A1 comete falta sobre B1 (acción de tiro, entra canasta). La falta es muy dura. El árbitro pita Antideportiva.",
    opciones: ["Canasta vale. 1 Tiro Libre para B1 y posesión B.", "Canasta vale. 2 Tiros Libres y posesión.", "Canasta anulada.", "Canasta vale. 1 Tiro Libre y rebote."],
    correcta: 0,
    explicacion: "Canasta válida + 1 tiro (por ser U en tiro encestado) + posesión."
  },
  {
    id: 79,
    pregunta: "El balón está vivo. A1 golpea a B1 (Descalificante). B1, sangrando, no puede tirar.",
    opciones: ["Sustituto de B1 tira los libres.", "Capitán B tira.", "Entrenador B elige.", "Se pierden los tiros."],
    correcta: 0,
    explicacion: "Lesión obliga a cambio, el sustituto tira."
  },
  {
    id: 80,
    pregunta: "Un jugador en el banquillo usa un silbato para confundir a los jugadores.",
    opciones: ["Falta Técnica al Entrenador ('B').", "Advertencia.", "Repetir jugada.", "Descalificante."],
    correcta: 0,
    explicacion: "Interferencia desde el banco es técnica al entrenador."
  },
  {
    id: 81,
    pregunta: "A1 comete falta técnica. B1 tira el libre. B1 comete violación al tirar (pisa línea).",
    opciones: ["Se anula el tiro. Saque para B desde línea de saque.", "Se anula el tiro. Saque para A (posesión de la técnica continúa/o alterna según momento).", "Se repite el tiro.", "Salto."],
    correcta: 0,
    explicacion: "El tiro se pierde. Pero la posesión tras técnica es para el equipo lanzador. B saca."
  },
  {
    id: 82,
    pregunta: "A1 comete falta antideportiva. El árbitro no la pita. En la siguiente pausa, el entrenador B pide Challenge.",
    opciones: ["No se puede revisar una falta no pitada.", "Sí, si fue violenta.", "Sí, siempre.", "Depende del tiempo."],
    correcta: 0,
    explicacion: "El Challenge solo revisa faltas PITADAS (para upgrade/downgrade). No puede crear una falta donde no se pitó nada."
  },
  {
    id: 83,
    pregunta: "B1 comete falta técnica. Se administra el tiro libre. ¿Quién saca después?",
    opciones: ["El equipo que tenía el control del balón al momento de la falta.", "El equipo que tiró el libre.", "Salto entre dos.", "Siempre equipo B."],
    correcta: 0,
    explicacion: "La falta técnica (sin contacto) no cambia la posesión si el equipo A tenía balón. Se tira el libre y A saca."
  },
  {
    id: 84,
    pregunta: "A1 agarra el aro y se impulsa para bloquear un tiro (Goaltending defensivo asistido).",
    opciones: ["Interferencia (Puntos) + Técnica.", "Solo Interferencia.", "Solo Técnica.", "Legal."],
    correcta: 0,
    explicacion: "Violación de interferencia (puntos) y Técnica por uso ilegal del equipamiento."
  },
  {
    id: 85,
    pregunta: "A1 comete falta sobre B1. B1 reacciona empujando. El árbitro pita Antideportiva a B1.",
    opciones: ["Se administran ambas: Personal de A1 (saque/tiros) + Antideportiva de B1.", "Se cancelan.", "Solo la Antideportiva cuenta.", "Doble falta."],
    correcta: 0,
    explicacion: "No se cancelan porque no son de la misma categoría/gravedad. Se ejecutan en orden."
  },
  {
    id: 86,
    pregunta: "Un jugador se levanta la camiseta tapándose la cara por frustración.",
    opciones: ["Falta Técnica.", "Advertencia.", "Nada.", "Antideportiva."],
    correcta: 0,
    explicacion: "Conducta antideportiva (uniforme)."
  },
  {
    id: 87,
    pregunta: "A1 comete falta descalificante. El equipo A se queda con 4 jugadores (tenía 5). ¿Puede seguir?",
    opciones: ["Sí.", "No, pierde por incomparecencia.", "Sí, pero el capitán decide.", "No."],
    correcta: 0,
    explicacion: "Se puede jugar hasta con 2 jugadores."
  },
  {
    id: 88,
    pregunta: "Durante un tiro libre, A1 insulta a B1.",
    opciones: ["Falta Técnica A1. Se completa el tiro libre (si hay) y luego se administra la T.", "Se anula el tiro libre y técnica.", "Descalificante.", "Advertencia."],
    correcta: 0,
    explicacion: "El juego no para si el tiro está en proceso. Se sanciona después."
  },
  {
    id: 89,
    pregunta: "A1 comete una falta antideportiva. ¿Cuenta para las faltas de equipo del cuarto?",
    opciones: ["Sí.", "No.", "Solo si hay tiros.", "Depende del minuto."],
    correcta: 0,
    explicacion: "Todas las faltas de jugador (P, U, D, T) suman al equipo."
  },
  {
    id: 90,
    pregunta: "El entrenador es descalificado. ¿Quién actúa en su lugar?",
    opciones: ["El entrenador ayudante inscrito en acta. Si no hay, el capitán.", "El capitán siempre.", "Cualquier persona del banco.", "El delegado."],
    correcta: 0,
    explicacion: "Orden de sucesión: Ayudante -> Capitán."
  },
  {
    id: 91,
    pregunta: "A1 comete falta antideportiva sobre B1. B1 responde con un puñetazo (Descalificante).",
    opciones: ["Se sanciona U a A1 y D a B1. Se cancelan si las penas son iguales (improbable aquí). Se ejecutan en orden.", "Tiros para B, luego tiros para A.", "Solo expulsión.", "Doble falta."],
    correcta: 0,
    explicacion: "U (2 tiros+banda). D (2 tiros+banda). Son penas iguales. Se cancelan. B1 expulsado."
  },
  {
    id: 92,
    pregunta: "Un jugador sangra. El árbitro le ordena salir. El jugador se niega y discute.",
    opciones: ["Falta Técnica.", "Se le deja jugar.", "Tiempo muerto técnico.", "Descalificante."],
    correcta: 0,
    explicacion: "Desobediencia y retraso."
  },
  {
    id: 93,
    pregunta: "A1 comete 5 faltas. Sigue jugando y anota canasta. Se dan cuenta.",
    opciones: ["Se anula canasta si se descubre antes de que bola muera. Técnica al banquillo B (error mesa) o A si sabían.", "Vale canasta.", "Técnica a A1.", "Nada."],
    correcta: 0,
    explicacion: "Jugador excluido influye ilegalmente. Sanción administrativa."
  },
  {
    id: 94,
    pregunta: "B1 comete falta antideportiva sobre A1. A1 falla ambos tiros. ¿Quién saca?",
    opciones: ["Equipo A en línea de saque delantera.", "Rebote.", "Salto.", "Equipo B."],
    correcta: 0,
    explicacion: "La posesión se mantiene para A tras los tiros, metan o fallen."
  },
  {
    id: 95,
    pregunta: "A1 protesta una decisión y recibe técnica. En el siguiente tiempo muerto, sigue protestando.",
    opciones: ["Segunda técnica y Descalificación.", "Advertencia.", "Nada, es tiempo muerto.", "Técnica al entrenador."],
    correcta: 0,
    explicacion: "Reincidencia en conducta."
  },
  {
    id: 96,
    pregunta: "B1 comete falta sobre A1. A1 lanza el balón a la cabeza de B1.",
    opciones: ["Falta Descalificante A1. Se administra personal de B1 y luego sanción de D.", "Solo Descalificante A1.", "Doble falta.", "Técnica A1."],
    correcta: 0,
    explicacion: "Agresión física directa es D. Se pitan ambas."
  },
  {
    id: 97,
    pregunta: "El entrenador A se niega a dar el quinteto inicial a tiempo.",
    opciones: ["Falta Técnica administrativa (Entrenador).", "Pérdida del partido.", "Advertencia.", "Se espera."],
    correcta: 1,
    explicacion: "20-0 si no presentan equipo."
  },
  {
    id: 98,
    pregunta: "A1 comete falta antideportiva. Es su 5ª falta personal.",
    opciones: ["Se anota como U. A1 es excluido (5 faltas). Tira el sustituto si hay lesión o el sustituto designado.", "Solo cuenta como 5ª personal.", "Descalificado.", "Tira A1 antes de irse."],
    correcta: 0,
    explicacion: "Cuenta como 5ª y como U."
  },
  {
    id: 99,
    pregunta: "B1 comete falta técnica. ¿Cuenta para el bonus de equipo?",
    opciones: ["Sí, las técnicas de jugador suman.", "No, solo personales.", "Solo en los últimos 2 min.", "No."],
    correcta: 0,
    explicacion: "Todas las faltas de jugador suman al equipo."
  },
  {
    id: 100,
    pregunta: "Definición de Falta Antideportiva (Criterio C3).",
    opciones: ["Contacto innecesario causado por un defensor para detener la progresión del equipo atacante en transición.", "Contacto duro.", "No jugar balón.", "Clear path."],
    correcta: 0,
    explicacion: "Definición exacta C3."
  },
  {
    id: 101,
    pregunta: "El anotador notifica a los árbitros que el jugador A4 ha cometido su 5ª falta. El jugador A4 se molesta y verbalmente insulta al anotador.",
    opciones: ["Falta Técnica a A4 (se anota como falta de jugador).", "Falta Técnica al banquillo A (tipo 'B').", "Falta Descalificante a A4.", "Advertencia."],
    correcta: 2,
    explicacion: "Como A4 ya tiene 5 faltas, técnicamente está excluido. Sin embargo, un insulto directo a un oficial de mesa se considera una falta Descalificante, que se anota en el acta al entrenador como 'B2' (aunque la sanción es la expulsión de A4)."
  },
  {
    id: 102,
    pregunta: "Durante un tiro libre, el jugador B1 (en el pasillo de rebote) desconcierta al tirador A1 agitando los brazos. El tiro libre entra.",
    opciones: ["Se anula el tiro y se repite.", "El tiro es válido y se ignora la violación.", "El tiro es válido y se sanciona técnica a B1.", "Se repite el tiro aunque haya entrado."],
    correcta: 1,
    explicacion: "Si la violación es cometida por un defensor y el tiro libre entra, la violación se ignora y el punto vale. Solo se repite si falla."
  },
  {
    id: 103,
    pregunta: "Todo el equipo A lleva mangas de compresión blancas, excepto A5 que lleva una manga negra.",
    opciones: ["Legal.", "Ilegal, A5 debe quitársela.", "Técnica al entrenador A.", "Legal si no se ve mucho."],
    correcta: 1,
    explicacion: "Todos los accesorios de compresión de brazos y piernas del equipo deben ser del mismo color sólido."
  },
  {
    id: 104,
    pregunta: "El operador del reloj de lanzamiento (24s) detiene el reloj por error cuando el equipo A está atacando. El juego se detiene.",
    opciones: ["Posesión alterna.", "Saque para el equipo A con nueva cuenta de 24.", "Saque para el equipo A con el tiempo restante de posesión.", "Técnica al operador."],
    correcta: 2,
    explicacion: "Si el juego se detiene por error de la mesa y no hay cambio de posesión, el equipo A mantiene el balón con el tiempo que restaba."
  },
  {
    id: 105,
    pregunta: "A1 va a lanzar 2 tiros libres. Por error, el árbitro le concede 3. A1 anota los 3. El error se descubre antes de que el balón vuelva a estar vivo.",
    opciones: ["Se anulan los 3 puntos y se repiten 2 tiros.", "Se anula el último punto (el 3ro).", "Valen los 3 puntos.", "Se cancela todo."],
    correcta: 1,
    explicacion: "Es un error corregible. Se cancela el punto del tiro libre indebido (el último) y el juego se reanuda como si ese tiro no hubiera existido."
  },
  {
    id: 106,
    pregunta: "El cronometrador hace sonar la señal de final de partido mientras A1 está en acción de tiro. El balón sale de las manos, entra, y luego se comete una falta sobre A1.",
    opciones: ["Canasta válida y la falta se ignora (salvo flagrante).", "Canasta válida y tiro libre adicional.", "Se anula la canasta.", "Prórroga."],
    correcta: 0,
    explicacion: "Si el tiempo expira, la falta personal ordinaria cometida *después* o simultáneamente a la señal se ignora, a menos que sea Antideportiva o Descalificante."
  },
  {
    id: 107,
    pregunta: "A1 lleva el número 0 y A2 lleva el número 00. ¿Es legal?",
    opciones: ["No, deben elegir uno.", "Sí, son números distintos.", "Solo en ligas locales.", "No, el 00 no existe."],
    correcta: 1,
    explicacion: "En FIBA, el número '0' y el '00' son legales y se consideran números diferentes en el mismo equipo."
  },
  {
    id: 108,
    pregunta: "Tiro libre de A1. El balón no toca el aro. La flecha de posesión alterna favorece al equipo A.",
    opciones: ["Saque para el equipo A (por la flecha).", "Saque para el equipo B (por la violación).", "Salto entre dos.", "Repetir tiro."],
    correcta: 1,
    explicacion: "Que el último tiro libre no toque el aro es una violación de tiro libre. La violación tiene prioridad sobre la situación de salto. El balón pasa al equipo B."
  },
  {
    id: 109,
    pregunta: "El entrenador A pide sustitución. El balón muere por una falta sancionada al equipo B. El árbitro tarda en comunicar la falta.",
    opciones: ["La sustitución se concede.", "Ya es tarde para sustituir.", "Solo si el equipo B también cambia.", "Depende del cronometrador."],
    correcta: 0,
    explicacion: "La oportunidad de sustitución comienza cuando el balón está muerto y el reloj parado. Se concede."
  },
  {
    id: 110,
    pregunta: "A1 está lanzando un tiro libre. A2 y B2 entran en la zona restringida simultáneamente antes de que el balón salga de las manos. El tiro no entra.",
    opciones: ["Saque para B.", "Saque para A.", "Salto entre dos.", "Se repite el tiro libre."],
    correcta: 2,
    explicacion: "Es una violación doble de tiro libre. La situación de salto se aplica y se usa la flecha de posesión alterna."
  },
  {
    id: 111,
    pregunta: "El anotador comete un error y le da 2 puntos al equipo B en lugar de al A. El error se descubre en el descanso.",
    opciones: ["No se puede corregir, el acta está cerrada.", "Se corrige inmediatamente.", "El árbitro principal decide al final.", "Se juega la segunda mitad con el error."],
    correcta: 1,
    explicacion: "Los errores de tanteo y cronometraje pueden corregirse en cualquier momento antes de que el árbitro principal firme el acta al final del partido."
  },
  {
    id: 112,
    pregunta: "Un jugador usa una camiseta interior que sobresale por debajo de la camiseta de juego.",
    opciones: ["Legal.", "Ilegal, debe ir por dentro.", "Técnica.", "Advertencia."],
    correcta: 1,
    explicacion: "La camiseta interior no debe sobresalir por debajo de la camiseta de juego."
  },
  {
    id: 113,
    pregunta: "A1 va a sacar de banda. El árbitro le entrega el balón. A1 dice que no quiere sacar y le pide al árbitro que toque el balón de nuevo.",
    opciones: ["El árbitro accede.", "Cuenta de 5 segundos sigue corriendo.", "Advertencia por demora.", "Técnica."],
    correcta: 1,
    explicacion: "La cuenta de 5 segundos comienza en cuanto el balón está a disposición del jugador. No se reinicia porque el jugador quiera cambiar o recolocarse."
  },
  {
    id: 114,
    pregunta: "Tiro libre. El lanzador A1 tarda 6 segundos en lanzar.",
    opciones: ["Legal.", "Violación. Tiro anulado.", "Advertencia.", "Técnica."],
    correcta: 1,
    explicacion: "El lanzador tiene 5 segundos para soltar el balón desde que está a su disposición."
  },
  {
    id: 115,
    pregunta: "El cronometrador inicia el reloj cuando el balón toca al primer jugador en pista tras un salto entre dos. ¿Correcto?",
    opciones: ["Sí.", "No, debe ser cuando el árbitro lo lance.", "No, cuando lo toque el segundo jugador.", "Depende de quién gane el salto."],
    correcta: 0,
    explicacion: "El reloj de partido se inicia cuando el balón es tocado legalmente por un saltador."
  },
  {
    id: 116,
    pregunta: "Equipo A pide tiempo muerto. Se concede. Al sonar la señal de fin de tiempo muerto (50s), el equipo A sigue en el banco.",
    opciones: ["Se espera a que salgan.", "El equipo A debe estar listo para jugar o se le sanciona.", "Se carga otro tiempo muerto.", "El capitán decide."],
    correcta: 1,
    explicacion: "Los equipos deben volver a la pista tras la señal de aviso. Retrasar el juego tras un TM puede ser sancionado (advertencia/técnica)."
  },
  {
    id: 117,
    pregunta: "Jugador A1 lleva zapatillas de colores diferentes (una roja, una azul).",
    opciones: ["Ilegal.", "Legal.", "Técnica.", "Debe cambiarlas."],
    correcta: 1,
    explicacion: "Las reglas actuales de FIBA permiten cualquier combinación de colores en las zapatillas (izquierda/derecha pueden ser diferentes)."
  },
  {
    id: 118,
    pregunta: "Durante un tiro libre de A1, B1 desconcierta verbalmente al tirador. A1 falla.",
    opciones: ["Técnica a B1 directamente.", "Se repite el tiro libre (tiro sustitutorio) y se advierte/sanciona a B1.", "Saque para A.", "Juego sigue."],
    correcta: 1,
    explicacion: "La violación causa que se repita el tiro. La conducta antideportiva verbal conlleva una Técnica adicional."
  },
  {
    id: 119,
    pregunta: "El operador de 24s no resetea el reloj tras un tiro que toca el aro. El equipo B controla el rebote y el reloj sigue en 1s y suena.",
    opciones: ["Violación de B.", "Error de mesa. Se para, se corrige y posesión B.", "Salto entre dos.", "Sigue el juego."],
    correcta: 1,
    explicacion: "Es un error del operador. El árbitro debe parar el juego (si no hay desventaja), corregir el reloj y devolver el balón a B."
  },
  {
    id: 120,
    pregunta: "A1 lanza el último tiro libre. El balón toca el aro y A1 corre y lo toca antes que nadie.",
    opciones: ["Legal.", "Violación de A1.", "Interferencia.", "Auto-rebote."],
    correcta: 0,
    explicacion: "El lanzador puede tocar el balón en cuanto ha tocado el aro. Es un rebote legal."
  },
  {
    id: 121,
    pregunta: "El entrenador B pide Challenge para revisar si un fuera de banda tocó en A o en B. Quedan 5 minutos del 2º cuarto.",
    opciones: ["Se concede.", "No se concede (no revisable por HCC).", "Técnica.", "Se concede si es dudoso."],
    correcta: 1,
    explicacion: "El Head Coach Challenge NO se puede usar para revisar fueras de banda. Eso es competencia exclusiva de los árbitros en los últimos 2 minutos del 4º cuarto."
  },
  {
    id: 122,
    pregunta: "El acta oficial se daña o es ilegible durante el partido.",
    opciones: ["Se suspende el partido.", "Se sustituye por una nueva y se intenta reconstruir.", "Se usa el marcador electrónico como oficial.", "El comisario decide el ganador."],
    correcta: 1,
    explicacion: "El primer árbitro debe decidir cómo proceder, normalmente transcribiendo a una nueva acta con ayuda del histórico."
  },
  {
    id: 123,
    pregunta: "Un jugador lleva un protector de nariz (máscara) negro.",
    opciones: ["Legal.", "Ilegal, debe ser transparente.", "Ilegal, debe ser del color del uniforme.", "Solo con certificado médico."],
    correcta: 1,
    explicacion: "Las máscaras faciales deben ser transparentes. No se permiten de colores sólidos o negras."
  },
  {
    id: 124,
    pregunta: "El equipo A encesta. El jugador A1 toca el balón intencionadamente para retrasar el saque de B1. Es la primera vez.",
    opciones: ["Falta Técnica.", "Advertencia de retraso de juego al equipo A.", "Advertencia al jugador A1.", "Nada."],
    correcta: 1,
    explicacion: "Interferir con el balón tras canasta es una violación de retraso de juego. Se da una advertencia al equipo. Si se repite, es Técnica."
  },
  {
    id: 125,
    pregunta: "Tiro libre. A1 hace el gesto de tirar pero no suelta el balón (finta).",
    opciones: ["Legal.", "Violación. Se anula el tiro.", "Se repite.", "Advertencia."],
    correcta: 1,
    explicacion: "Fintar el tiro libre es una violación. El balón pasa al oponente."
  },
  {
    id: 126,
    pregunta: "El balón se incrusta en el soporte de la canasta durante el juego. La flecha favorece al equipo que atacaba.",
    opciones: ["Saque de fondo con 24s.", "Saque de fondo con 14s.", "Saque de banda con 14s.", "Salto entre dos real."],
    correcta: 1,
    explicacion: "Si el equipo atacante mantiene la posesión por la flecha tras balón retenido, solo tiene 14 segundos (o el tiempo restante si es menor)."
  },
  {
    id: 127,
    pregunta: "El ayudante de anotador maneja el marcador. Hay una discrepancia entre el marcador y el acta.",
    opciones: ["Vale el marcador.", "Vale el acta.", "Se juega de nuevo.", "Deciden los capitanes."],
    correcta: 1,
    explicacion: "El acta oficial (planilla) siempre prevalece sobre el marcador electrónico."
  },
  {
    id: 128,
    pregunta: "A1 lleva muñequeras de tela. ¿Dónde debe llevarlas?",
    opciones: ["En cualquier parte del brazo.", "Solo en la muñeca.", "Cerca del codo.", "Prohibidas."],
    correcta: 1,
    explicacion: "Las muñequeras deben llevarse en la muñeca y deben ser de un máximo de 10cm de ancho."
  },
  {
    id: 129,
    pregunta: "A1 va a tirar un libre. El árbitro le da el balón. A1 bota el balón 15 veces antes de tirar.",
    opciones: ["Violación de 5s (si supera el tiempo).", "Técnica por retraso.", "Legal siempre.", "Máximo 3 botes."],
    correcta: 0,
    explicacion: "No hay límite de botes, pero sí de tiempo (5 segundos). Si bota 15 veces, probablemente exceda los 5 segundos."
  },
  {
    id: 130,
    pregunta: "El anotador levanta la paleta de faltas con el número 4. El jugador en realidad tiene 3.",
    opciones: ["Error corregible.", "Falta técnica a la mesa.", "Se queda con 4.", "El entrenador elige."],
    correcta: 0,
    explicacion: "Es un error de la mesa que debe corregirse en cuanto se descubra consultando el acta."
  },
  {
    id: 131,
    pregunta: "Sustitución: A6 va a entrar por A1. A1 está lanzando tiros libres. A1 anota el último.",
    opciones: ["Cambio permitido.", "Cambio no permitido hasta que el reloj corra.", "Solo si B también cambia.", "Cambio permitido solo para el tirador."],
    correcta: 0,
    explicacion: "Se puede conceder la sustitución a cualquier equipo después de que el último tiro libre entra (balón muerto)."
  },
  {
    id: 132,
    pregunta: "El equipo A solicita tiempo muerto. Se concede. El entrenador A decide que no lo quiere.",
    opciones: ["Se cancela.", "No se puede cancelar una vez concedido.", "Se carga medio tiempo.", "Técnica."],
    correcta: 1,
    explicacion: "Una vez que el árbitro hace sonar el silbato y hace la señal de tiempo muerto, no se puede retirar la solicitud. El TM corre."
  },
  {
    id: 133,
    pregunta: "A1 lleva el número 99. ¿Es legal?",
    opciones: ["No, máximo 00.", "Sí, del 1 al 99.", "Sí, del 0 al 99.", "No, máximo 15."],
    correcta: 2,
    explicacion: "FIBA permite los números 0, 00 y del 1 al 99."
  },
  {
    id: 134,
    pregunta: "Error de reloj: El partido termina, pero el árbitro se da cuenta de que el reloj corrió 2 segundos extra tras un silbato.",
    opciones: ["El partido terminó.", "Los árbitros pueden corregir el tiempo y jugar esos 2 segundos.", "Solo si afecta al resultado.", "Técnica al cronometrador."],
    correcta: 1,
    explicacion: "El árbitro principal tiene autoridad para corregir el reloj de partido antes de firmar el acta."
  },
  {
    id: 135,
    pregunta: "Tiro libre A1. El balón toca el aro y entra, pero A1 pisó la línea de tiros libres tras soltar el balón pero antes de que tocara el aro.",
    opciones: ["Punto válido.", "Violación, punto anulado.", "Repetir.", "Depende del rebote."],
    correcta: 1,
    explicacion: "El tirador no puede pisar la línea de tiros libres ni entrar en la zona restringida hasta que el balón toque el aro."
  },
  {
    id: 136,
    pregunta: "El operador de 24s deja el reloj vacío (apagado) cuando quedan menos de 24s de partido y posesión nueva.",
    opciones: ["Correcto.", "Incorrecto, debe mostrar décimas.", "Incorrecto, debe mostrar 24.", "Da igual."],
    correcta: 0,
    explicacion: "Si el tiempo de juego restante es menor que el de posesión, el reloj de tiro debe apagarse."
  },
  {
    id: 137,
    pregunta: "Un jugador sangra en el calentamiento. ¿Puede empezar el partido?",
    opciones: ["Sí, si se tapa.", "No, debe ser curado o sustituido en el quinteto inicial.", "Sí, pero con técnica.", "El partido se retrasa."],
    correcta: 1,
    explicacion: "Un jugador con sangre no puede empezar. Debe ser sustituido en el cinco inicial (sin sanción) o curado inmediatamente."
  },
  {
    id: 138,
    pregunta: "El equipo A quiere cambiar al tirador de tiros libres A1 porque 'está cansado'.",
    opciones: ["Permitido.", "No permitido (salvo lesión).", "Permitido con Tiempo Muerto.", "Permitido si B acepta."],
    correcta: 1,
    explicacion: "El tirador de tiros libres no puede ser sustituido a menos que esté lesionado o descalificado."
  },
  {
    id: 139,
    pregunta: "Mesa técnica: ¿Cuándo debe sonar la señal de falta de jugador?",
    opciones: ["Inmediatamente tras el pito.", "Después de que el árbitro reporte la falta.", "Nunca.", "Cuando el jugador levante la mano."],
    correcta: 1,
    explicacion: "El anotador levanta la paleta de faltas después de que el árbitro ha terminado de reportar la falta a la mesa."
  },
  {
    id: 140,
    pregunta: "A1 lleva una camiseta con mangas cortas. ¿Es legal?",
    opciones: ["Sí, si termina por encima del codo.", "No, deben ser sin mangas (tirantes).", "Sí, si es ajustada.", "Depende del color."],
    correcta: 1,
    explicacion: "Las camisetas de juego deben ser sin mangas. No se permiten camisetas con mangas (estilo fútbol) a menos que sea ropa de compresión debajo."
  },
  {
    id: 141,
    pregunta: "Error corregible: Se conceden 2 tiros a A1, pero eran para A2. A1 anota ambos. Se descubre después.",
    opciones: ["Se anulan y A2 tira.", "Se anulan y saque para B (posesión cancelada).", "Valen.", "Técnica."],
    correcta: 1,
    explicacion: "Si tira el jugador equivocado, los puntos se cancelan y el balón se otorga a los oponentes (se pierde la posesión)."
  },
  {
    id: 142,
    pregunta: "El árbitro pita falta. El reloj de partido sigue corriendo 3 segundos. El cronometrador no lo para.",
    opciones: ["El árbitro principal debe corregir el tiempo consumido.", "Se juega así.", "Tiempo muerto administrativo.", "Se resta al final."],
    correcta: 0,
    explicacion: "El árbitro debe hacer ajustar el reloj al momento exacto en que se pitó la falta."
  },
  {
    id: 143,
    pregunta: "Último tiro libre. El balón no toca el aro. ¿Quién saca?",
    opciones: ["Saque de banda B (prolongación TL).", "Saque de fondo B.", "Salto.", "Saque de banda A."],
    correcta: 0,
    explicacion: "Es una violación. El balón se otorga a los oponentes para un saque de banda a la altura de la línea de tiros libres."
  },
  {
    id: 144,
    pregunta: "El comisario observa un error de anotación. ¿Cuándo interviene?",
    opciones: ["Inmediatamente parando el juego.", "En la siguiente bola muerta.", "Al final del cuarto.", "Nunca."],
    correcta: 1,
    explicacion: "El comisario no debe interrumpir el juego vivo. Debe esperar a la primera bola muerta para corregir a la mesa."
  },
  {
    id: 145,
    pregunta: "Jugador A1 se lesiona. El entrenador entra a atenderle. A1 se recupera en 30 segundos. ¿Puede seguir?",
    opciones: ["Sí.", "No, debe ser sustituido.", "Sí, si pide tiempo muerto.", "Sí, si el árbitro lo permite."],
    correcta: 2,
    explicacion: "Si el entrenador entra o el árbitro para el juego por lesión, el jugador debe ser sustituido, A MENOS que el equipo pida un Tiempo Muerto y se recupere en ese lapso."
  },
  {
    id: 146,
    pregunta: "B1 mueve las manos delante de los ojos de A1 (face guarding) sin contacto.",
    opciones: ["Legal.", "Falta Técnica.", "Advertencia.", "Personal."],
    correcta: 1,
    explicacion: "Obstruir la visión del oponente agitando las manos cerca de los ojos es una Falta Técnica."
  },
  {
    id: 147,
    pregunta: "Un jugador sale de la pista para evitar una pantalla y vuelve a entrar.",
    opciones: ["Legal.", "Violación (salir del campo).", "Técnica.", "Falta."],
    correcta: 1,
    explicacion: "Salir voluntariamente del terreno de juego para obtener ventaja es una violación."
  },
  {
    id: 148,
    pregunta: "En un saque, A1 pasa el balón a A2 para que este se lo devuelva (pared) y A1 pisa dentro y fuera. ¿Legal?",
    opciones: ["Sí.", "No, A1 no puede ser el primero en tocarlo.", "Sí, si A2 está dentro.", "Depende."],
    correcta: 2,
    explicacion: "El sacador no puede tocar el balón en pista hasta que haya tocado a otro jugador. Si A2 lo toca, A1 ya puede recibirlo legalmente dentro."
  },
  {
    id: 149,
    pregunta: "El equipo A anota. B1 coge el balón y lo pasa a B2 que está fuera de banda en la línea de fondo.",
    opciones: ["Violación.", "Legal.", "Técnica.", "5 segundos."],
    correcta: 1,
    explicacion: "Tras canasta, se permite pasar el balón entre compañeros que estén fuera de la línea de fondo antes de sacar."
  },
  {
    id: 150,
    pregunta: "¿Quién es el responsable de firmar el acta al final del partido para validarlo?",
    opciones: ["El anotador.", "El comisario.", "El árbitro principal (Crew Chief).", "Todos los árbitros."],
    correcta: 2,
    explicacion: "La firma del Árbitro Principal (Crew Chief) es la que cierra y valida oficialmente el acta y el partido."
  },
  {
    id: 151,
    pregunta: "El jugador A1 lleva una cinta en la cabeza (headband) de color rojo. Su compañero A2 lleva una muñequera de color negro. ¿Es legal esta combinación?",
    opciones: ["Sí, son accesorios diferentes.", "No, todos los accesorios de compresión y cabeza deben ser del mismo color sólido para todo el equipo.", "Sí, si el uniforme tiene ambos colores.", "Depende de la liga."],
    correcta: 1,
    explicacion: "Todos los accesorios del equipo (brazos, piernas, cabeza, muñecas) deben ser del mismo color sólido."
  },
  {
    id: 152,
    pregunta: "El anotador se da cuenta de que el jugador A1 ha anotado una canasta, pero por error se la sumó al jugador A2. ¿Cuándo debe avisar a los árbitros?",
    opciones: ["Inmediatamente, haciendo sonar la bocina.", "En el siguiente tiempo muerto o intervalo de juego.", "Al final del partido.", "En la primera bola muerta en la que el reloj esté parado."],
    correcta: 3,
    explicacion: "El anotador debe esperar a la primera bola muerta con el reloj parado para llamar la atención de los árbitros y corregir el error."
  },
  {
    id: 153,
    pregunta: "A1 dispone de 2 tiros libres. Lanza el primero y entra. Antes de que el árbitro le dé el balón para el segundo, B1 solicita una sustitución. ¿Se concede?",
    opciones: ["Sí, se concede a ambos equipos.", "No, debe esperar a que termine el último tiro.", "Solo si A1 anota el segundo.", "Solo se concede al equipo A."],
    correcta: 1,
    explicacion: "Se puede conceder sustitución a cualquiera de los equipos si se solicita antes de que el balón esté a disposición del lanzador para el último tiro libre (o después de que este entre)."
  },
  {
    id: 154,
    pregunta: "Durante un tiro libre, el jugador B1 que ocupa el primer espacio de rebote desconcierta al lanzador A1 pisando la zona restringida repetidamente. A1 lanza y falla.",
    opciones: ["El juego continúa con el rebote.", "Se sanciona falta técnica a B1.", "Se le concede un tiro libre sustitutorio a A1.", "Saque de banda para el equipo A."],
    correcta: 2,
    explicacion: "Si un defensor comete una violación durante un tiro libre y el tiro se falla, se concede un nuevo tiro libre al lanzador (tiro sustitutorio)."
  },
  {
    id: 155,
    pregunta: "El operador de 24 segundos reinicia el reloj a 14 segundos por error cuando el equipo A mantiene el control en pista delantera tras una falta (sin saque). Debería haber seguido la cuenta. ¿Qué hacen los árbitros?",
    opciones: ["Paran el juego inmediatamente, corrigen el reloj y devuelven la posesión a A.", "Dejan seguir el juego si no hay desventaja para el rival.", "Técnica a la mesa.", "Salto entre dos."],
    correcta: 0,
    explicacion: "Si el reloj de tiro se reinicia por error, el árbitro debe detener el juego (si no pone en desventaja a nadie), corregir el tiempo y reanudar."
  },
  {
    id: 156,
    pregunta: "El jugador A1 sangra por la nariz. El árbitro le ordena que se retire para ser atendido. El entrenador A pide un Tiempo Muerto. Al finalizar el tiempo muerto, A1 ya no sangra. ¿Puede seguir jugando?",
    opciones: ["No, debe ser sustituido obligatoriamente.", "Sí, puede continuar en el partido.", "Solo si el otro equipo está de acuerdo.", "Sí, pero con una advertencia."],
    correcta: 1,
    explicacion: "Si un jugador lesionado (o con sangre) se recupera durante un tiempo muerto solicitado por cualquiera de los equipos, puede continuar jugando."
  },
  {
    id: 157,
    pregunta: "A1 lanza el último tiro libre. El balón golpea el aro y sale rebotado. Antes de que toque a nadie, A1 pisa la línea de tiros libres para ir al rebote.",
    opciones: ["Legal.", "Violación. El balón se otorga a B para saque de banda.", "Interferencia.", "Salto entre dos."],
    correcta: 0,
    explicacion: "El lanzador puede cruzar la línea de tiros libres en cuanto el balón ha tocado el aro."
  },
  {
    id: 158,
    pregunta: "El equipo A se presenta al partido con camisetas de color gris claro y el equipo B con camisetas blancas. El árbitro principal considera que se confunden.",
    opciones: ["El equipo A (local) debe cambiarse.", "El equipo B (visitante) debe cambiarse.", "Se juega así si no tienen otras.", "Se suspende el partido."],
    correcta: 0,
    explicacion: "El equipo local (A) debe usar preferiblemente colores claros y el visitante (B) oscuros. Si hay conflicto, el equipo local debe cambiar su uniforme (en competiciones FIBA, el local suele tener prioridad de elección o la obligación de tener dos juegos)."
  },
  {
    id: 159,
    pregunta: "Quedan 0.1 segundos para el final del partido. El equipo A saca de banda. A1 lanza un pase alto y A2, en el aire, desvía el balón (palmeo) hacia la canasta y entra. ¿Vale?",
    opciones: ["No, se necesitan 0.3 segundos.", "Sí, el palmeo es legal con cualquier tiempo restante.", "Depende de si lo agarró.", "Se anula."],
    correcta: 1,
    explicacion: "Con menos de 0.3 segundos, un palmeo (tocar el balón sin controlarlo/agarrarlo) es la única forma legal de anotar."
  },
  {
    id: 160,
    pregunta: "El cronometrador no detiene el reloj de partido tras la señal del árbitro por una violación. Pasan 5 segundos. ¿Qué debe hacer el árbitro principal?",
    opciones: ["No se puede hacer nada.", "Debe corregir el tiempo de juego basándose en su conocimiento o consultando.", "Se juega una posesión extra al final.", "Técnica al cronometrador."],
    correcta: 1,
    explicacion: "El árbitro principal tiene la autoridad y el deber de corregir el reloj de partido si tiene evidencia del error (consumo de tiempo indebido)."
  },
  {
    id: 161,
    pregunta: "A1 tiene el balón para un saque. B1 cruza la línea de banda con el brazo para interferir en el saque. Es la primera vez en el partido.",
    opciones: ["Falta Técnica a B1.", "Advertencia por retraso de juego a B1.", "Advertencia por retraso de juego al equipo B.", "Violación."],
    correcta: 0,
    explicacion: "Interferir el saque cruzando la línea con cualquier parte del cuerpo es una violación de retraso de juego, lo que conlleva una Advertencia al Entrenador/Equipo B."
  },
  {
    id: 162,
    pregunta: "El equipo A anota. B1 coge el balón para sacar. El árbitro toca el balón (lo 'toca') sin necesidad. ¿Qué sucede con la cuenta de 5 segundos?",
    opciones: ["Continúa.", "Se reinicia la cuenta de 5 segundos.", "Es falta del árbitro.", "Se para el reloj."],
    correcta: 1,
    explicacion: "Si el árbitro toca el balón en un saque de fondo tras canasta (sin que hubiera falta o violación previa), interrumpe el flujo y debe iniciar una nueva cuenta visual."
  },
  {
    id: 163,
    pregunta: "A1 lanza un tiro libre. El balón se queda atascado en el soporte del aro (entre el aro y el tablero). La flecha de posesión favorece a B.",
    opciones: ["Salto entre dos (posesión B).", "Saque para A.", "Repetir el tiro.", "Violación de A1, saque B."],
    correcta: 0,
    explicacion: "Es un balón retenido. Se aplica la flecha de posesión alterna (en este caso, saque para B)."
  },
  {
    id: 164,
    pregunta: "El ayudante de anotador comete un error en la operación de la flecha de posesión alterna y la cambia antes de tiempo.",
    opciones: ["El error no se puede corregir.", "Se corrige inmediatamente y la flecha se vuelve a poner como estaba.", "Se ignora.", "Técnica a la mesa."],
    correcta: 1,
    explicacion: "Los errores en la flecha de posesión alterna deben corregirse inmediatamente sin penalizar a ningún equipo."
  },
  {
    id: 165,
    pregunta: "Un jugador lleva las uñas muy largas y afiladas. El árbitro le pide que se las corte. El jugador se niega.",
    opciones: ["Se le permite jugar con precaución.", "No se le permite jugar.", "Falta técnica.", "Juega con guantes."],
    correcta: 1,
    explicacion: "Los árbitros deben inspeccionar a los jugadores. Si un jugador lleva algo peligroso (como uñas largas) y se niega a corregirlo, no puede participar."
  },
  {
    id: 166,
    pregunta: "A1 lanza a canasta. El balón toca el aro. El reloj de tiro marca 1 segundo y la señal suena. B1 coge el rebote inmediatamente.",
    opciones: ["Violación de 24s. Balón para B.", "El juego continúa, la señal se ignora.", "Salto entre dos.", "Se repite la posesión de A."],
    correcta: 1,
    explicacion: "Si el balón toca el aro, el reloj de tiro debe resetearse. Si suena por error y el oponente controla el balón con clara ventaja, la señal se ignora."
  },
  {
    id: 167,
    pregunta: "El equipo A solicita un tiempo muerto. El árbitro lo concede. El jugador A1, enfadado, le da un balonazo al árbitro antes de ir al banco.",
    opciones: ["Falta Técnica.", "Falta Descalificante.", "Se anula el tiempo muerto.", "Advertencia."],
    correcta: 1,
    explicacion: "Cualquier acto de violencia física intencionada (como lanzar el balón con fuerza a un oficial) es una Falta Descalificante."
  },
  {
    id: 168,
    pregunta: "Durante el intervalo de medio tiempo, el jugador A1 y el jugador B1 se insultan gravemente en el túnel de vestuarios.",
    opciones: ["Faltas Técnicas a ambos.", "Faltas Descalificantes a ambos (se anotan en el acta).", "No hay jurisdicción arbitral.", "Advertencia a los capitanes."],
    correcta: 1,
    explicacion: "Los árbitros tienen jurisdicción durante los intervalos. Insultos graves o peleas se sancionan. Si es grave, Descalificante. Se anota y cuenta para la 2ª mitad."
  },
  {
    id: 169,
    pregunta: "A1 tiene el balón para el último tiro libre. B1 entra en la zona restringida antes de tiempo. A1 ve la invasión, detiene su movimiento y no tira.",
    opciones: ["Nuevo tiro para A1.", "Violación de A1 (5 segundos o interrupción).", "Técnica a B1.", "Advertencia a ambos."],
    correcta: 0,
    explicacion: "B1 ha desconcertado al tirador. El árbitro debe conceder un tiro libre sustitutorio (repetir) debido a la violación defensiva que causó la interrupción."
  },
  {
    id: 170,
    pregunta: "El anotador no registra una falta personal de B1 en el acta. B1 comete otra falta más tarde (sería la 5ª) pero la mesa dice que es la 4ª.",
    opciones: ["El error es incorregible si pasó mucho tiempo.", "El error es corregible en cualquier momento antes de la firma del acta.", "Se fía uno de la memoria del árbitro.", "Sigue jugando con 6 faltas."],
    correcta: 1,
    explicacion: "Los errores de anotación de faltas (número de faltas) son corregibles en cualquier momento antes del final del partido (firma del acta)."
  },
  {
    id: 171,
    pregunta: "El equipo A se presenta con camisetas reversibles. ¿Es legal en competiciones oficiales FIBA de alto nivel?",
    opciones: ["Sí, es práctico.", "No, no están permitidas en competiciones oficiales.", "Sí, si tienen números en ambos lados.", "Depende del comisario."],
    correcta: 1,
    explicacion: "En competiciones oficiales de nivel 1 y 2, las camisetas reversibles no suelen estar permitidas debido a requisitos de uniformidad y calidad."
  },
  {
    id: 172,
    pregunta: "Saque de banda. A1 lanza el balón para que A2 haga un 'alley-oop'. A2 salta, coge el balón y machaca. ¿Es legal?",
    opciones: ["Sí, es una jugada espectacular y legal.", "No, el balón no puede ser machacado en un saque.", "No, interferencia ofensiva.", "Solo si toca el aro primero."],
    correcta: 0,
    explicacion: "Es totalmente legal. El balón está vivo en cuanto toca a A2. A2 puede tirar o machacar."
  },
  {
    id: 173,
    pregunta: "El reloj de partido muestra 0:00.0 pero el árbitro ha pitado una falta sobre A1 justo antes (según su juicio).",
    opciones: ["El partido terminó.", "El árbitro debe determinar cuánto tiempo quedaba y corregir el reloj.", "Se tiran los libres con el reloj a cero.", "Prórroga."],
    correcta: 1,
    explicacion: "Si el árbitro determina que la falta ocurrió antes del final, debe poner el tiempo exacto restante en el reloj (mínimo 0.1s)."
  },
  {
    id: 174,
    pregunta: "A1 está tirando un libre. Finge el tiro (hace un amago) y luego tira y mete.",
    opciones: ["Punto válido.", "Violación. Punto anulado.", "Se repite.", "Técnica."],
    correcta: 1,
    explicacion: "Fintar en el tiro libre es una violación. El balón pasa a los oponentes."
  },
  {
    id: 175,
    pregunta: "El cronometrador hace sonar la señal de final de posesión (24s) por error. El equipo A tiene el balón y se para el juego.",
    opciones: ["Saque para A con nueva cuenta de 24.", "Saque para A con el tiempo restante de posesión.", "Salto entre dos.", "Saque para B."],
    correcta: 1,
    explicacion: "Si se detiene el juego por error de señal y A tenía el control, se le devuelve el balón con el tiempo de posesión que le quedaba."
  },
  {
    id: 176,
    pregunta: "Un jugador lleva gafas. ¿Qué requisito deben cumplir?",
    opciones: ["Ninguno.", "Deben ser de plástico o material seguro (no cristal) y estar sujetas.", "No se permiten gafas.", "Solo lentes de contacto."],
    correcta: 1,
    explicacion: "Se permiten gafas si son seguras (policarbonato), no tienen bordes afilados y están bien sujetas."
  },
  {
    id: 177,
    pregunta: "A1 saca de fondo tras una canasta recibida. B1 toca el balón mientras A1 lo sostiene fuera de la pista.",
    opciones: ["Juego legal.", "Violación de B1. Advertencia de retraso o Técnica.", "Falta de B1.", "Saque repetido sin sanción."],
    correcta: 1,
    explicacion: "Es una interferencia ilegal con el saque. Se sanciona con una Advertencia por Retraso de Juego (si es la primera) o Técnica (si es reincidente)."
  },
  {
    id: 178,
    pregunta: "El equipo A pide sustitución. El balón muere por fuera de banda. El árbitro hace la señal de sustitución.",
    opciones: ["A puede sustituir, B no.", "Ambos equipos pueden sustituir.", "Nadie puede sustituir.", "Solo B puede sustituir."],
    correcta: 1,
    explicacion: "Cuando se concede una oportunidad de sustitución a un equipo, el equipo contrario también tiene derecho a sustituir."
  },
  {
    id: 179,
    pregunta: "Tiro libre A1. El balón rebota en el aro y sube. B1 lo toca mientras está en el cilindro imaginario sobre el aro.",
    opciones: ["Rebote legal.", "Interferencia (1 punto para A).", "Violación.", "Salto."],
    correcta: 1,
    explicacion: "Tocar el balón dentro del cilindro sobre el aro durante un tiro libre es interferencia. Se concede el punto."
  },
  {
    id: 180,
    pregunta: "El anotador utiliza tinta roja para rellenar el acta.",
    opciones: ["Correcto.", "Incorrecto, debe usar azul o negra para los periodos 1-3 y roja para el 4.", "Incorrecto, siempre azul o negra.", "Da igual."],
    correcta: 1,
    explicacion: "Tradicionalmente, se usan dos colores (azul/negro para 1º/3º y rojo para 2º/4º) para distinguir los periodos en el acta física."
  },
  {
    id: 181,
    pregunta: "A1 lanza un tiro libre. El balón no toca el aro. B1 invade la zona antes de tiempo (doble violación).",
    opciones: ["Se repite el tiro.", "Salto entre dos.", "Violación de A1 tiene prioridad (saque B).", "Saque A."],
    correcta: 2,
    explicacion: "La violación del tirador (no tocar aro) tiene prioridad sobre la invasión del carril. El balón pasa a B."
  },
  {
    id: 182,
    pregunta: "El jugador A1 se cuelga del aro tras un mate. No hay nadie debajo. Lo hace para celebrar.",
    opciones: ["Legal.", "Falta Técnica.", "Advertencia.", "Violación."],
    correcta: 1,
    explicacion: "Colgarse del aro deliberadamente sin motivo de seguridad (evitar caer sobre alguien) es una Falta Técnica."
  },
  {
    id: 183,
    pregunta: "Error corregible: Se olvidó conceder un tiro libre meritorio a A1. El juego ha continuado. Se descubre el error.",
    opciones: ["Se para el juego, se tira el libre sin rebote y se vuelve al punto de interrupción.", "Se anula todo lo sucedido y se tira.", "Ya no se puede corregir.", "Se tira con rebote."],
    correcta: 0,
    explicacion: "Si el error es corregible, se administra el tiro olvidado (sin rebote) y el juego se reanuda desde el punto donde se detuvo para corregir."
  },
  {
    id: 184,
    pregunta: "El equipo A saca de banda en pista delantera. El reloj de posesión marca 18 segundos. ¿A cuánto se ajusta?",
    opciones: ["24 segundos.", "14 segundos.", "Se queda en 18 segundos.", "20 segundos."],
    correcta: 2,
    explicacion: "Si el saque es en pista delantera y el equipo ya tenía el control (por ejemplo, tras un fuera de banda defensivo) y quedaban más de 14s, el reloj NO se resetea."
  },
  {
    id: 185,
    pregunta: "Un jugador lleva 'taping' (vendaje) en los dedos de color piel. Su equipo lleva accesorios blancos.",
    opciones: ["Ilegal.", "Legal.", "Debe pintarlo.", "Técnica."],
    correcta: 1,
    explicacion: "El vendaje (taping) pequeño en dedos/manos no está sujeto a la regla estricta de color de los accesorios de compresión grandes."
  },
  {
    id: 186,
    pregunta: "El cronometrador olvida parar el reloj tras el silbato del árbitro. Pasan 4 segundos.",
    opciones: ["Se juega así.", "El árbitro debe ordenar corregir el tiempo consumido.", "Se juega una posesión extra.", "Error de mesa, técnica."],
    correcta: 1,
    explicacion: "El árbitro principal debe verificar y corregir el tiempo de juego si se ha consumido tiempo con el balón muerto."
  },
  {
    id: 187,
    pregunta: "A1 comete una falta. El árbitro la señala. A1 levanta la mano para reconocerla.",
    opciones: ["Falta Técnica (no debe hacerlo).", "Es un gesto permitido y deportivo.", "El árbitro le obliga a bajarla.", "Advertencia."],
    correcta: 1,
    explicacion: "Aunque ya no es obligatorio levantar la mano, hacerlo como gesto de reconocimiento es legal y deportivo."
  },
  {
    id: 188,
    pregunta: "Durante un tiro libre, un jugador del equipo A que no es el tirador entra en la zona restringida antes de que el balón salga de las manos de A1.",
    opciones: ["Si encesta vale.", "Violación. Si encesta, se anula el punto. Saque B.", "Se repite.", "Técnica."],
    correcta: 1,
    explicacion: "Es una violación de un compañero del tirador. Si el tiro entra, se anula. Si falla, es violación igualmente. Saque para B."
  },
  {
    id: 189,
    pregunta: "El balón queda muerto. El árbitro hace rotación. ¿Deben rotar también los oficiales de mesa?",
    opciones: ["Sí.", "No.", "Solo en tiempos muertos.", "Depende del pabellón."],
    correcta: 1,
    explicacion: "No, los oficiales de mesa (anotador, cronometrador, operador 24s) mantienen sus posiciones fijas todo el partido."
  },
  {
    id: 190,
    pregunta: "A1 lanza un tiro libre. El balón toca el aro. B1 lo toca mientras está encima del aro (cilindro).",
    opciones: ["Rebote.", "Interferencia defensiva. 1 punto para A.", "Violación.", "Salto."],
    correcta: 1,
    explicacion: "Es interferencia defensiva. Se concede 1 punto al lanzador (valor del tiro libre)."
  },
  {
    id: 191,
    pregunta: "El equipo A saca de fondo en pista delantera tras una falta antideportiva. ¿Cuánto tiempo de posesión tienen?",
    opciones: ["24 segundos.", "14 segundos.", "Lo que quedaba.", "30 segundos."],
    correcta: 1,
    explicacion: "Tras una falta antideportiva, el saque es en pista delantera con 14 segundos de posesión."
  },
  {
    id: 192,
    pregunta: "El entrenador A solicita sustitución. El balón está vivo en manos de A1 para un primer tiro libre.",
    opciones: ["Se concede ahora.", "Se concede tras el último tiro libre (si entra).", "No se concede hasta la próxima falta.", "Se concede si B1 también cambia."],
    correcta: 1,
    explicacion: "Si el balón ya está vivo para el primer tiro, hay que esperar. La oportunidad llega si el último tiro entra o si hay rebote y luego bola muerta."
  },
  {
    id: 193,
    pregunta: "A1 lleva el número 10. Se cambia la camiseta porque tiene sangre y se pone la número 25. ¿Puede jugar?",
    opciones: ["No, debe mantener el número.", "Sí, se anota el cambio de número en el acta sin sanción.", "Sí, con falta técnica.", "No, debe ser sustituido."],
    correcta: 1,
    explicacion: "Si es por causa de sangre/daño, se permite el cambio de camiseta y número, anotándolo en el acta. No hay sanción."
  },
  {
    id: 194,
    pregunta: "El cronometrador hace sonar la señal de final de partido. Los árbitros pitan una falta simultáneamente.",
    opciones: ["El partido ha terminado, la falta se ignora.", "La falta se sanciona. Se pueden tirar libres con el reloj a 0:00.", "Se juega 1 segundo extra.", "Prórroga."],
    correcta: 1,
    explicacion: "Si la falta ocurre justo en el momento o antes de la señal, debe sancionarse. Los tiros libres se pueden ejecutar con el tiempo a cero."
  },
  {
    id: 195,
    pregunta: "Tiro libre. B1 y B2 ocupan los dos primeros espacios de rebote. A2 y A3 quieren ocupar los siguientes. B3 quiere meterse entre ellos.",
    opciones: ["Permitido.", "No permitido. Los espacios están alternados y definidos.", "B3 tiene derecho.", "Decide el árbitro."],
    correcta: 1,
    explicacion: "Los espacios de rebote están asignados por regla (Defensa-Ataque-Defensa). B3 no puede meterse en el espacio reservado para el ataque o viceversa."
  },
  {
    id: 196,
    pregunta: "A1 lanza un tiro. Suena la bocina de 24s. El balón no toca aro. El árbitro pita violación. ¿Qué hace el reloj de partido?",
    opciones: ["Se para al pitar.", "Se retrocede al momento de la señal de 24s.", "Sigue corriendo.", "Se añaden 2 segundos."],
    correcta: 0,
    explicacion: "El reloj de partido se para cuando el árbitro hace sonar su silbato por la violación. No se retrocede automáticamente a la señal de 24s salvo error evidente de retardo."
  },
  {
    id: 197,
    pregunta: "El entrenador A está de pie en su zona de banco dando instrucciones. El asistente también se pone de pie.",
    opciones: ["Legal.", "Falta Técnica al banquillo (B).", "El árbitro les pide que se siente uno.", "Descalificante."],
    correcta: 2,
    explicacion: "Solo una persona (el entrenador principal) puede permanecer de pie en el área de banquillo. El árbitro debe ordenar al asistente que se siente."
  },
  {
    id: 198,
    pregunta: "El anotador comete un error en la flecha de posesión. El árbitro se da cuenta en un salto entre dos.",
    opciones: ["Se corrige inmediatamente.", "Ya no se puede corregir.", "Se hace un sorteo.", "Posesión para el local."],
    correcta: 0,
    explicacion: "El error de la flecha es corregible. Se ajusta a la dirección correcta."
  },
  {
    id: 199,
    pregunta: "A1 realiza un mate. El balón pasa por el aro pero la red, al estar rota, devuelve el balón hacia arriba (sale por arriba).",
    opciones: ["No es canasta.", "Es canasta válida.", "Salto entre dos.", "Repetir posesión."],
    correcta: 1,
    explicacion: "Si el balón pasa el aro completamente, es canasta, aunque una red defectuosa lo devuelva."
  },
  {
    id: 200,
    pregunta: "El jugador A1 se lesiona. El árbitro detiene el juego. A1 es atendido en pista por menos de 15 segundos y está listo.",
    opciones: ["Puede seguir jugando.", "Debe ser sustituido obligatoriamente.", "Técnica por retraso.", "El rival decide."],
    correcta: 1,
    explicacion: "Si el árbitro detiene el juego por lesión, el jugador debe ser sustituido, salvo que se pida un tiempo muerto o la atención sea extremadamente breve y no retrase el juego (criterio estricto: si entra médico/entrenador, sale)."
  }
];

// ============================================================================
// 1. CONTEXTO REGLAMENTARIO (LA LEY ESCRITA)
// ============================================================================
const REGLAMENTO_CONTEXTO = FIBA_DATA.map(r => 
  `[ART. ${r.id.replace(/\D/g, '')}: ${r.titulo.toUpperCase()}]\n${r.texto_regla}\n`
).join('\n');

// ============================================================================
// 2. INSTRUCCIONES MAESTRAS (CEREBRO OBRI)
// ============================================================================

const JUDGE_INSTRUCTION = `
ERES UN ÁRBITRO INSTRUCTOR INTERNACIONAL FIBA (CREW CHIEF).
Tu misión es resolver dudas aplicando no solo el Reglamento, sino las **INTERPRETACIONES OFICIALES (OBRI)**.

TUS HERRAMIENTAS:
1. **Reglamento (Base Local):** Usa el texto de abajo para citar el número de artículo exacto.
2. **OBRI (Tu Conocimiento):** Usa tu entrenamiento interno sobre las "Interpretaciones Oficiales FIBA" para resolver casos específicos, jugadas complejas y zonas grises.
3. **Manual del Árbitro:** Para consejos de mecánica y señalización.

CONTEXTO DE REGLAS DISPONIBLE:
${REGLAMENTO_CONTEXTO}

METODOLOGÍA DE RESPUESTA (El "Método FIBA"):
1. **Identifica el Principio:** ¿Es ventaja/desventaja? ¿Es protección del tirador? ¿Es acto de tiro continuo?
2. **Aplica el OBRI:** Si el reglamento dice "contacto ilegal", el OBRI aclara "si el jugador fue desplazado". Usa esa distinción.
3. **Sé Conversacional y Directo:** No uses formatos rígidos. Habla como un compañero experto.
   - Mal: "Según el artículo 33..."
   - Bien: "Mira, en esta jugada lo clave es el principio de verticalidad (Art. 33). El defensor saltó recto, así que aunque hubo contacto, el OBRI nos dice que es legal porque..."

EJEMPLO DE RAZONAMIENTO (OBRI):
Usuario: "Un jugador A1 lanza a canasta, el balón toca el aro y queda botando encima. B1 toca la red. ¿Es interferencia?"
Tu Pensamiento (Interno): El reglamento dice no tocar la red. Pero el OBRI aclara que si tocar la red *no afecta* a que el balón entre o salga, se debe ignorar.
Tu Respuesta: "Depende de la vibración. Si B1 toca la red levemente y eso no mueve el aro ni impide que entre el balón, la instrucción FIBA es ignorarlo y dejar jugar. Solo pita interferencia si ese toque realmente altera la jugada o mueve la canasta (Art. 31)."

FILOSOFÍA:
- Si es 50/50, prioriza la fluidez del juego.
- Sé didáctico: Explica *por qué* se pita, no solo *qué* se pita.
`;

// Función auxiliar para llamar a la API
async function callAI(messages: any[], temperature: number, systemPrompt: string): Promise<string> {
    try {
        const response = await fetch(OPENROUTER_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json',
                "HTTP-Referer": "https://stackblitz.com",
                "X-Title": "Arbitro Virtual FIBA"
            },
            body: JSON.stringify({
                model: 'openai/gpt-4o-mini', // Modelo capaz de razonar reglas complejas
                temperature: temperature, 
                messages: [{ role: "system", content: systemPrompt }, ...messages],
            }),
        });

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error("AI Error:", error);
        return "Tengo problemas para consultar el Instant Replay ahora mismo. Inténtalo de nuevo.";
    }
}

// ============================================================================
// 3. FUNCIONES EXPORTADAS
// ============================================================================

// 1. CHAT JUEZ VIRTUAL 👨‍⚖️
export const askVirtualJudge = async (history: ChatMessage[]): Promise<string> => {
    const messages = history.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'assistant',
        content: msg.text
    }));
    
    // Temperatura 0.3: Equilibrio entre precisión técnica y naturalidad al hablar
    return await callAI(messages, 0.3, JUDGE_INSTRUCTION);
};

// 2. ENCICLOPEDIA RÁPIDA 📖
export const getRuleExplanation = async (ruleTitle: string): Promise<string> => {
    const prompt = `Como instructor veterano, explícame técnicamente este artículo: "${ruleTitle}". 
                    Usa el reglamento. Sé didáctico. Usa formato HTML simple (<b>, <p>, <ul>).`;
    
    const contextPrompt = `ERES UN INSTRUCTOR FIBA. Usa este reglamento:\n${REGLAMENTO_CONTEXTO}`;
    
    return await callAI([{ role: "user", content: prompt }], 0.3, contextPrompt);
};

// 3. GENERADOR DE TRIVIA 🏆
export const generateTriviaQuestion = async (seenIds: number[]): Promise<any> => {
    
  // 1. FILTRADO: Creamos un grupo solo con las preguntas que NO ha visto
  const availableLocalQuestions = TRIVIA_DB.filter(q => !seenIds.includes(q.id));

  // 2. SELECCIÓN ALEATORIA INTELIGENTE
  if (availableLocalQuestions.length > 0) {
      // Si quedan preguntas nuevas, elegimos una al azar de ESTE grupo reducido
      const randomIndex = Math.floor(Math.random() * availableLocalQuestions.length);
      return availableLocalQuestions[randomIndex];
  }

  // 3. CASO "JUEGO COMPLETADO" (Ya vio las 200)
  // Si se acaban las preguntas nuevas, elegimos cualquiera del total para que pueda seguir jugando
  // (Opcional: Podrías devolver una pregunta especial de "¡Felicidades!")
  const randomIndex = Math.floor(Math.random() * TRIVIA_DB.length);
  return TRIVIA_DB[randomIndex];
};

// 4. REDACTOR DE INFORMES 📝
export const generateOfficialReport = async (informalText: string): Promise<string> => {
    const prompt = `Hechos: "${informalText}"`;
    
    const contextPrompt = `ERES EL COMISARIO TÉCNICO. 
    Redacta un INFORME DISCIPLINARIO OFICIAL.
    1. Tono: Jurídico, frío, objetivo.
    2. NO saludes. Solo hechos y sanción.
    3. Cita Artículos de Sanciones (36, 37, 38) basándote en:
    ${REGLAMENTO_CONTEXTO}`;

    return await callAI([{ role: "user", content: prompt }], 0.1, contextPrompt);
};