
import { Rule, Signal } from './types';

export const APP_NAME = "Árbitro Virtual FIBA";

// --- SEÑALES DE LOS ÁRBITROS (APÉNDICE A) ---
export const FIBA_SIGNALS: Signal[] = [
  // A. RELOJ DEL PARTIDO
  {
    id: "sig_stop_clock",
    nombre: "Detener el reloj",
    categoria: "reloj",
    descripcion: "Palma abierta. Brazo derecho arriba.",
    imagen_url: "https://i.postimg.cc/65PJ7MBf/671c582c-b119-431c-a9da-b2604a9817a5.png"
  },
  {
    id: "sig_stop_clock_foul",
    nombre: "Detener reloj por falta",
    categoria: "reloj",
    descripcion: "Puño cerrado. Brazo derecho arriba.",
    imagen_url: "https://i.postimg.cc/gj94F6pX/5ed9105b-5173-4f66-949d-40e8fa52b1f1.png"
  },
  {
    id: "sig_start_clock",
    nombre: "Iniciar el reloj",
    categoria: "reloj",
    descripcion: "Cortar con la mano hacia abajo.",
    imagen_url: "https://i.postimg.cc/V6Pbz9St/1dbdb2c0-2b38-48ae-ae46-e03decf3badf.png"
  },
  {
    id: "sig_reset_24",
    nombre: "Nueva cuenta (24 o 14 seg)",
    categoria: "reloj",
    descripcion: "Rotar la mano/dedo índice en el aire.",
    imagen_url: "https://i.postimg.cc/8z3knm8M/fbbe3c89-bba1-4f64-b84b-4f7fd1ef79f2.png"
  },

  // B. TANTEO
  {
    id: "sig_1_point",
    nombre: "1 Punto",
    categoria: "tanteo",
    descripcion: "Un dedo, mover la muñeca hacia abajo (tiro libre).",
    imagen_url: "https://i.postimg.cc/ZqJ77NH4/bf1f8293-6156-4de9-b499-918fb1d8cab2.png"
  },
  {
    id: "sig_2_points",
    nombre: "2 Puntos",
    categoria: "tanteo",
    descripcion: "Dos dedos, mover la muñeca hacia abajo.",
    imagen_url: "https://i.postimg.cc/DzW9dLyD/5f446225-5e46-4508-adcf-15ceb8876d1e.png"
  },
  {
    id: "sig_3_attempt",
    nombre: "Intento de 3 puntos",
    categoria: "tanteo",
    descripcion: "Tres dedos extendidos. Un brazo.",
    imagen_url: "https://i.postimg.cc/JhcbFdn5/df9333dc-67f5-469d-b7ed-626484f8b4be.png"
  },
  {
    id: "sig_3_valid",
    nombre: "Canasta de 3 válida",
    categoria: "tanteo",
    descripcion: "Tres dedos extendidos. Ambos brazos arriba.",
    imagen_url: "https://i.postimg.cc/JhcbFdn5/df9333dc-67f5-469d-b7ed-626484f8b4be.png"
  },
  {
    id: "sig_cancel_score",
    nombre: "Anular canasta / Juego anulado",
    categoria: "tanteo",
    descripcion: "Mover los brazos en tijera sobre el pecho una vez.",
    imagen_url: "https://i.postimg.cc/rmhcfMLK/a996f875-853e-4d12-8821-736f62e24cf0.png"
  },

  // C. ADMINISTRATIVAS
  {
    id: "sig_sub",
    nombre: "Sustitución",
    categoria: "administrativa",
    descripcion: "Cruzar los antebrazos (X).",
    imagen_url: "https://i.postimg.cc/PJWqK0KS/b349e91c-b1b9-4b0d-83c4-e2bd947663e5.png"
  },
  {
    id: "sig_timeout",
    nombre: "Tiempo muerto",
    categoria: "administrativa",
    descripcion: "Formar una T con la palma y el índice.",
    imagen_url: "https://i.postimg.cc/XJxFxGJp/56a32d66-90a2-4c7c-a928-12d0ee2e8833.png"
  },
  {
    id: "sig_visible_count",
    nombre: "Cuenta visible",
    categoria: "administrativa",
    descripcion: "Mover el brazo contando segundos (5 u 8).",
    imagen_url: "https://i.postimg.cc/8CpLvmpx/111f1021-d4db-4ba8-82c9-448c35529ec0.png"
  },
  {
    id: "sig_beckoning",
    nombre: "Autorización para entrar (Beckoning-in)",
    categoria: "administrativa",
    descripcion: "Mano abierta, mover hacia el cuerpo.",
    imagen_url: "https://i.postimg.cc/y8hnLv32/3ee49f7e-230f-4b26-a710-26b07e2befbb.png"
  },
  {
    id: "sig_communication",
    nombre: "Comunicación entre árbitros",
    categoria: "administrativa",
    descripcion: "Pulgar hacia arriba.",
    imagen_url: "https://i.postimg.cc/fRg72pT5/0bd233dd-c56b-41ea-b324-3aac5f85143c.png"
  },

  // F. NÚMEROS DE JUGADORES
  {
    id: "sig_num_00",
    nombre: "No. 00 y 0",
    categoria: "numeros",
    descripcion: "Ambas manos muestran 0 (00) / Mano derecha muestra 0 (0).",
    imagen_url: "https://i.postimg.cc/htPYZ7c9/9f7a269c-8e44-461f-b771-792c681e3b28.png"
  },
  {
    id: "sig_num_1_5",
    nombre: "Números 1 - 5",
    categoria: "numeros",
    descripcion: "Mano derecha muestra dedos del 1 al 5.",
    imagen_url: "https://i.postimg.cc/L8nTZkmN/535121e2-e70d-4355-9ce6-93495723c832.png"
  },
  {
    id: "sig_num_6_10",
    nombre: "Números 6 - 10",
    categoria: "numeros",
    descripcion: "Mano derecha muestra 5, mano izquierda muestra 1 a 5.",
    imagen_url: "https://i.postimg.cc/htLGs64z/2e86e442-082e-4745-a574-0f60b7efd20d.png"
  },
  {
    id: "sig_num_11_15",
    nombre: "Números 11 - 15",
    categoria: "numeros",
    descripcion: "Mano derecha puño cerrado, mano izquierda muestra 1 a 5.",
    imagen_url: "https://i.postimg.cc/Bb7mdmq1/ebf37945-aa9b-4f21-8608-c64ab641743b.png"
  },
  {
    id: "sig_num_16",
    nombre: "Número 16",
    categoria: "numeros",
    descripcion: "Primero reverso de la mano (1) para la decena, luego palmas abiertas (6) para unidad.",
    imagen_url: "https://i.postimg.cc/zB6j7Vpg/a0c29ff6-8182-482e-971a-88120608abbf.png"
  },
  {
    id: "sig_num_24",
    nombre: "Número 24",
    categoria: "numeros",
    descripcion: "Primero reverso de la mano (2) para la decena, luego palmas abiertas (4) para unidad.",
    imagen_url: "https://i.postimg.cc/jqyNmgjR/cec1176c-299d-4797-a108-fe3041954e60.png"
  },
  {
    id: "sig_num_40",
    nombre: "Número 40",
    categoria: "numeros",
    descripcion: "Primero reverso de la mano (4) para la decena, luego palma cerrada (0).",
    imagen_url: "https://i.postimg.cc/Tw62D9vw/a8ef2ba5-57c0-4337-b76f-19bfece4b7e3.png"
  },
  {
    id: "sig_num_99",
    nombre: "Número 99",
    categoria: "numeros",
    descripcion: "Reverso de la mano (9) para decena, palmas abiertas (9) para unidad.",
    imagen_url: "https://i.postimg.cc/5NTVz3w0/deb8a715-6121-44fa-be87-2347eb077eba.png"
  },

  // D. VIOLACIONES
  {
    id: "sig_travel",
    nombre: "Pasos (Avance ilegal)",
    categoria: "violacion",
    descripcion: "Rotar los puños uno alrededor del otro.",
    imagen_url: "https://i.postimg.cc/hvfMnVZ9/774a31e4-1eca-454a-ab93-d93991830895.png"
  },
  {
    id: "sig_dribble",
    nombre: "Regate ilegal (Dobles)",
    categoria: "violacion",
    descripcion: "Mover las manos arriba y abajo (palmeo).",
    imagen_url: "https://i.postimg.cc/5tD8zDsd/f39ba1da-9f63-4367-aecf-26dd0f3e9ece.png"
  },
  {
    id: "sig_3_sec",
    nombre: "3 Segundos",
    categoria: "violacion",
    descripcion: "Brazo extendido mostrando 3 dedos.",
    imagen_url: "https://i.postimg.cc/G2qrVn6w/5142242c-e3ad-4b1e-91ef-0d3d4b224fa4.png"
  },
  {
    id: "sig_carry",
    nombre: "Acompañamiento de balón",
    categoria: "violacion",
    descripcion: "Media rotación hacia adelante con la palma.",
    imagen_url: "https://i.postimg.cc/hGWvt12r/d47fceea-a3da-44d1-a1f8-12a0f836b69b.png"
  },
  {
    id: "sig_5_sec",
    nombre: "5 Segundos",
    categoria: "violacion",
    descripcion: "Mostrar 5 dedos.",
    imagen_url: "https://i.postimg.cc/Zn3RzfNF/ac3c400e-4def-4747-bcbd-fd6e34f5da08.png"
  },
  {
    id: "sig_8_sec",
    nombre: "8 Segundos",
    categoria: "violacion",
    descripcion: "Mostrar 8 dedos.",
    imagen_url: "https://i.postimg.cc/kXKV05F8/5d74b58a-b453-4fd9-b43f-4f21c26ca41c.png"
  },
  {
    id: "sig_24_sec",
    nombre: "24 Segundos",
    categoria: "violacion",
    descripcion: "Tocar el hombro con los dedos.",
    imagen_url: "https://i.postimg.cc/xd09Ffgg/5799c0de-b768-4105-abbc-944d1e81d79a.png"
  },
  {
    id: "sig_backcourt",
    nombre: "Campo atrás",
    categoria: "violacion",
    descripcion: "Mover el brazo con el índice extendido de lado a lado.",
    imagen_url: "https://i.postimg.cc/2jX3bZT4/250a50e2-78f7-4839-bed3-ba8152eddb6b.png" 
  },
  {
    id: "sig_foot",
    nombre: "Pie intencionado",
    categoria: "violacion",
    descripcion: "Señalar el pie con el dedo.",
    imagen_url: "https://i.postimg.cc/3r9mLNBV/d467e5ee-a501-4ffc-841e-a9a3d1a2c5a1.png"
  },
  {
    id: "sig_interference_goaltending",
    nombre: "Interposición / Interferencia",
    categoria: "violacion",
    descripcion: "Girar el dedo índice extendido trazando un círculo sobre la otra mano.",
    imagen_url: "https://i.postimg.cc/wB6XXHP4/79adb24d-f9c2-4caf-a1ab-ce4fa73a5a69.png"
  },

  // ==========================================
  // E. TIPOS DE FALTAS (LO QUE FALTABA)
  // ==========================================
  {
    id: "sig_holding",
    nombre: "Agarrar (Holding)",
    categoria: "falta",
    descripcion: "Agarrar la muñeca hacia abajo.",
    imagen_url: "https://i.postimg.cc/hG6c4LK4/5080b756-a3c6-468f-8bdc-a6e7ee97281c.png"
  },
  {
    id: "sig_blocking",
    nombre: "Bloqueo / Pantalla ilegal",
    categoria: "falta",
    descripcion: "Ambas manos en las caderas.",
    imagen_url: "https://i.postimg.cc/K8syQPkZ/b40657d1-f8ad-45c2-a857-8e74d6555822.png"
  },
  {
    id: "sig_pushing",
    nombre: "Empujar (Pushing)",
    categoria: "falta",
    descripcion: "Imitar un empujón con las palmas.",
    imagen_url: "https://i.postimg.cc/L8Wrjmwx/1fecb145-7235-4aa9-be32-ab5e25eea873.png"
  },
  {
    id: "sig_charging",
    nombre: "Carga con balón (Falta en ataque)",
    categoria: "falta",
    descripcion: "Golpear la palma abierta con el puño.",
    imagen_url: "https://i.postimg.cc/X77hhZ0B/72c17c1d-f792-4ab3-a47c-b5cf4160b805.png"
  },
  {
    id: "sig_illegal_hands",
    nombre: "Uso ilegal de manos",
    categoria: "falta",
    descripcion: "Golpear la muñeca.",
    imagen_url: "https://i.postimg.cc/gjcMf716/510af70a-f897-408e-a310-314d734fc28c.png"
  },
  {
    id: "sig_technical",
    nombre: "Falta Técnica",
    categoria: "falta",
    descripcion: "Formar una 'T' con las palmas mostradas.",
    imagen_url: "https://i.postimg.cc/xC1MYSTS/1ea33150-d3c3-4235-adc1-67a7ae37d97a.png"
  },
  {
    id: "sig_unsportsmanlike",
    nombre: "Falta Antideportiva",
    categoria: "falta",
    descripcion: "Agarrar la muñeca en alto.",
    imagen_url: "https://i.postimg.cc/cJ4B13Xb/c0dbaa0c-6a64-403b-a5b6-1c106deb5c16.png"
  },
  {
    id: "sig_disqualifying",
    nombre: "Falta Descalificante",
    categoria: "falta",
    descripcion: "Dos puños cerrados arriba.",
    imagen_url: "https://i.postimg.cc/FFJgKNgp/551b3de4-4233-4f08-bfc6-d32111c50e60.png"
  },

  // ==========================================
  // F. FALTAS ESPECIALES (FALTABAN TODAS ESTAS)
  // ==========================================
  {
    id: "sig_double",
    nombre: "Doble Falta",
    categoria: "falta",
    descripcion: "Agitar los puños cerrados sobre la cabeza.",
    imagen_url: "https://i.postimg.cc/vHCczYXJ/414ccb36-3d0b-47f3-b20d-6979c90bf3c7.png"
  },
  {
    id: "sig_technical",
    nombre: "Falta Técnica",
    categoria: "falta",
    descripcion: "Formar una 'T' con las palmas mostradas.",
    imagen_url: "https://i.postimg.cc/xC1MYSTS/1ea33150-d3c3-4235-adc1-67a7ae37d97a.png"
  },
  {
    id: "sig_unsportsmanlike",
    nombre: "Falta Antideportiva",
    categoria: "falta",
    descripcion: "Agarrar la muñeca en alto.",
    imagen_url: "https://i.postimg.cc/cJ4B13Xb/c0dbaa0c-6a64-403b-a5b6-1c106deb5c16.png"
  },
  {
    id: "sig_disqualifying",
    nombre: "Falta Descalificante",
    categoria: "falta",
    descripcion: "Dos puños cerrados arriba.",
    imagen_url: "https://i.postimg.cc/FFJgKNgp/551b3de4-4233-4f08-bfc6-d32111c50e60.png"
  },
  {
    id: "sig_flopping",
    nombre: "Simulación (Flopping)",
    categoria: "falta",
    descripcion: "Levantar el antebrazo dos veces (señal de 'levántate').",
    imagen_url: "https://i.postimg.cc/VsBrzPfZ/a3b78e68-db64-4116-a700-2fa61ba65468.png"
  },
  {
    id: "sig_irs",
    nombre: "Revisión IRS",
    categoria: "administrativa",
    descripcion: "Rotar el dedo índice con el brazo extendido horizontalmente.",
    imagen_url: "https://i.postimg.cc/Y9xWn5hK/0928145c-306b-43ad-9b71-0deb155b0393.png"
  },

  // ==========================================
  // G. ADMINISTRACIÓN TIROS LIBRES (FALTABAN TODAS ESTAS)
  // ==========================================
  {
    id: "sig_ft_1_in",
    nombre: "1 Tiro Libre (Dentro zona)",
    categoria: "tanteo",
    descripcion: "Un dedo horizontal.",
    imagen_url: "https://i.postimg.cc/BQzq0mKY/3748dfb9-1b78-4744-8159-00929951b731.png"
  },
  {
    id: "sig_ft_2_in",
    nombre: "2 Tiros Libres (Dentro zona)",
    categoria: "tanteo",
    descripcion: "Dos dedos horizontales.",
    imagen_url: "https://i.postimg.cc/Xqz0nvpy/6f3cf88a-4065-4672-8813-021e06405043.png"
  },
  {
    id: "sig_ft_3_in",
    nombre: "3 Tiros Libres (Dentro zona)",
    categoria: "tanteo",
    descripcion: "Tres dedos horizontales.",
    imagen_url: "https://i.postimg.cc/bNmRNtym/c66c6275-e705-45e5-bc5d-59603d64cb3f.png"
  },
  {
    id: "sig_ft_1_out",
    nombre: "1 Tiro Libre (Fuera zona)",
    categoria: "tanteo",
    descripcion: "Dedo índice hacia arriba.",
    imagen_url: "https://i.postimg.cc/RFnMqKxn/49e4a7f5-202d-4818-9d27-e147ea8764b4.png"
  },
  {
    id: "sig_ft_2_out",
    nombre: "2 Tiros Libres (Fuera zona)",
    categoria: "tanteo",
    descripcion: "Dedos juntos hacia arriba.",
    imagen_url: "https://i.postimg.cc/xd5fWnyT/3987cb8e-6584-4f8c-9a62-ebb56fd91c7f.png"
  },
  {
    id: "sig_ft_3_out",
    nombre: "3 Tiros Libres (Fuera zona)",
    categoria: "tanteo",
    descripcion: "Tres dedos extendidos hacia arriba.",
    imagen_url: "https://i.postimg.cc/63Dphzf4/20337484-5a11-433b-83f1-872d69662ed0.png"
  }
];

// ============================================================================
// BIBLIOTECA OFICIAL: LOS 50 ARTÍCULOS DEL REGLAMENTO FIBA
// ============================================================================
export const FIBA_DATA: Rule[] = [
  // --- REGLA 1: EL JUEGO ---
  {
    id: 'art-1',
    titulo: 'Art. 1: Definiciones',
    categoria: 'general',
    palabras_clave: ['juego', 'objetivo', 'vencedor', 'baloncesto'],
    texto_regla: `
1.1 El juego del baloncesto
El baloncesto lo juegan 2 equipos de 5 jugadores cada uno. El objetivo de cada equipo es encestar en la canasta del adversario e impedir que el equipo adversario enceste.
El partido lo dirigen los árbitros, oficiales de mesa y un comisario, si lo hubiera.

1.2 Cesto: propio/adversario
La canasta en la que ataca un equipo es la canasta de los adversarios y la canasta que defiende es su propia canasta.

1.3 Vencedor de un partido
El vencedor será el equipo que haya logrado mayor número de puntos de partido al final del tiempo de juego.
    `
  },

  // --- REGLA 2: PISTA Y EQUIPAMIENTO ---
  {
    id: 'art-2',
    titulo: 'Art. 2: Pista',
    categoria: 'equipamiento',
    palabras_clave: ['cancha', 'dimensiones', 'lineas', 'terreno'],
    texto_regla: 'El terreno de juego será una superficie plana y dura, libre de obstáculos, con unas dimensiones de 28 m de largo y 15 m de ancho, medidas desde el borde interior de las líneas limítrofes.'
  },
  {
    id: 'art-3',
    titulo: 'Art. 3: Equipamiento',
    categoria: 'equipamiento',
    palabras_clave: ['balon', 'reloj', 'acta', 'tablero'],
    texto_regla: 'Se necesita el siguiente equipamiento: Unidades de contención (tableros), balones, reloj de partido, marcador, reloj de lanzamiento, cronómetro y acta.'
  },

  // --- REGLA 3: LOS EQUIPOS ---
  {
    id: 'art-4',
    titulo: 'Art. 4: Equipos y Jugadores',
    categoria: 'equipos',
    palabras_clave: ['jugador', 'sustituto', 'elegible', 'uniforme'],
    texto_regla: `
4.1.1 Un miembro del equipo es apto para jugar cuando se le ha autorizado para jugar con un equipo de acuerdo a las normativas del organizador de la competición.

4.1.3 Durante el tiempo de juego, un miembro del equipo es:
• Jugador: cuando está en el terreno de juego y está facultado para jugar.
• Sustituto: cuando no está en el terreno de juego pero está facultado para jugar.
• Jugador excluido: cuando ha cometido 5 faltas y ya no está facultado para jugar.

4.4.1 Todos los jugadores del equipo deben llevar la camiseta por dentro del pantalón.
    `
  },
  {
    id: 'art-5',
    titulo: 'Art. 5: Jugadores: Lesión',
    categoria: 'administracion',
    palabras_clave: ['sangre', 'lesionado', 'asistencia', 'medico'],
    texto_regla: `
5.1 Los árbitros pueden detener el juego en caso de lesión de uno o varios jugadores.
5.2 Si el balón está vivo cuando se produce una lesión, los árbitros no harán sonar su silbato hasta que el equipo con control del balón haya lanzado a canasta, perdido el control del balón, se abstenga de jugarlo o el balón quede muerto.
5.3 Si un jugador lesionado no puede continuar jugando inmediatamente (aprox. 15 segundos) o si recibe asistencia, debe ser sustituido.
5.6 Todo jugador que sangre o presente una herida abierta debe ser sustituido. Podrá volver al terreno de juego cuando el sangrado se haya detenido y la herida esté cubierta.
    `
  },
  {
    id: 'art-6',
    titulo: 'Art. 6: Capitán: Obligaciones y derechos',
    categoria: 'equipos',
    palabras_clave: ['representante', 'capitan', 'firma'],
    texto_regla: 'El capitán es un jugador designado por su entrenador para representar a su equipo en el terreno de juego. Puede dirigirse a los árbitros de manera educada para obtener información, pero solo cuando el balón esté muerto y el reloj de partido parado.'
  },
  {
    id: 'art-7',
    titulo: 'Art. 7: Entrenadores: Obligaciones y derechos',
    categoria: 'equipos',
    palabras_clave: ['entrenador', 'banco', 'quinteto'],
    texto_regla: `
7.1 Al menos 40 minutos antes de la hora programada para el inicio del partido, cada entrenador o su representante proporcionará al anotador la lista con los nombres y números de los miembros del equipo.
7.2 Al menos 10 minutos antes de la hora de inicio, confirmarán los 5 jugadores iniciales y firmarán el acta.
7.5 Solo el entrenador principal puede permanecer de pie durante el partido.
    `
  },

  // --- REGLA 4: REGLAMENTACIÓN DEL JUEGO ---
  {
    id: 'art-8',
    titulo: 'Art. 8: Tiempo de juego, tanteo empatado y prórroga',
    categoria: 'reloj',
    palabras_clave: ['cuartos', 'minutos', 'empate', 'extra', 'intervalo'],
    texto_regla: `
8.1 El partido constará de 4 cuartos de 10 minutos cada uno.
8.2 Habrá un intervalo de juego de 20 minutos antes de la hora programada para el inicio del partido.
8.3 Habrá intervalos de juego de 2 minutos entre el primer y segundo cuarto (primera parte), entre el tercer y cuarto cuarto (segunda parte) y antes de cada prórroga.
8.4 Habrá un intervalo de juego en la mitad del partido de 15 minutos.
8.7 Si el tanteo está empatado al final del tiempo de juego del cuarto cuarto, el partido continuará con tantas prórrogas de 5 minutos como sean necesarias para deshacer el empate.
8.8 Si se comete una falta cerca del final de un cuarto o de la prórroga, el árbitro determinará el tiempo de juego restante. Se mostrará un mínimo de 0.1 (una décima de segundo) en el reloj de juego.
    `
  },
  {
    id: 'art-9',
    titulo: 'Art. 9: Comienzo y final de un cuarto o partido',
    categoria: 'reloj',
    palabras_clave: ['inicio', 'salto', 'final', 'bocina'],
    texto_regla: `
9.1 El primer cuarto comienza cuando el balón sale de la(s) mano(s) del árbitro principal en el salto entre dos.
9.2 Los demás cuartos comienzan cuando el balón está a disposición del jugador para efectuar el saque.
9.3 El partido finaliza cuando suena la señal del reloj de partido indicando el final del tiempo de juego.
    `
  },
  {
    id: 'art-10',
    titulo: 'Art. 10: Estado del balón',
    categoria: 'general',
    palabras_clave: ['vivo', 'muerto', 'balon'],
    texto_regla: `
10.2 El balón pasa a estar vivo cuando:
• Durante el salto entre dos, el balón abandona la(s) mano(s) del árbitro principal en dicho lanzamiento.
• Durante un tiro libre, el balón está a disposición del lanzador.
• Durante un saque, el balón está a disposición del jugador que lo efectúa.

10.3 El balón queda muerto cuando:
• Se convierte cualquier tiro de campo o tiro libre.
• Un árbitro hace sonar su silbato estando el balón vivo.
• Resulta evidente que el balón no entrará en el cesto durante un tiro libre que debe ser seguido por otro tiro o posesión.
• Suena la señal del reloj de partido indicando el final de un cuarto o de una prórroga.
• Suena la señal del reloj de tiro mientras un equipo tiene el control del balón.
• Un jugador de cualquier equipo toca el balón mientras está en el aire en un tiro a canasta después de que un árbitro haga sonar su silbato o suene la señal del reloj.
    `
  },
  {
    id: 'art-11',
    titulo: 'Art. 11: Posición de un jugador y de un árbitro',
    categoria: 'general',
    palabras_clave: ['ubicacion', 'suelo', 'aire'],
    texto_regla: `
11.1 La posición de un jugador se determina por el lugar donde está tocando el suelo.
Cuando está en el aire, mantiene la misma posición que tenía cuando tocó el suelo por última vez. Esto incluye las líneas limítrofes, la línea central, la línea de 3 puntos, la línea de tiros libres y las líneas que delimitan la zona restringida.
11.2 La posición de un árbitro se determina de la misma manera que la de un jugador.
    `
  },
  {
    id: 'art-12',
    titulo: 'Art. 12: Salto entre dos y posesión alterna',
    categoria: 'administracion',
    palabras_clave: ['flecha', 'lucha', 'salto inicial', 'retencion'],
    texto_regla: `
12.1.2 Se produce un balón retenido cuando uno o más jugadores de equipos contrarios tienen una o ambas manos firmemente sobre el balón, de modo que ninguno puede obtener el control del mismo sin emplear una brusquedad excesiva.
12.2.2 Los jugadores de un mismo equipo no pueden ocupar posiciones contiguas alrededor del círculo si un oponente desea ocupar una de esas posiciones.
12.4.1 El método de posesión alterna es un método para que el balón pase a estar vivo mediante un saque en lugar de un salto entre dos.
12.6.1 En todas las situaciones de salto, los equipos alternarán la posesión del balón para efectuar un saque desde el punto más cercano a donde se produjo la situación de salto, excepto directamente detrás del tablero.
    `
  },
  {
    id: 'art-13',
    titulo: 'Art. 13: Cómo se juega el balón',
    categoria: 'general',
    palabras_clave: ['manos', 'pie', 'puño'],
    texto_regla: `
13.1 Definición
El balón se juega con la(s) mano(s).

13.2 Regla
Es una violación:
• Correr con el balón.
• Golpearlo con el pie o bloquearlo con cualquier parte de la pierna intencionadamente.
• Golpearlo con el puño.

No es violación si el contacto con el pie o la pierna es accidental.
    `
  },
  {
    id: 'art-14',
    titulo: 'Art. 14: Control del balón',
    categoria: 'general',
    palabras_clave: ['control', 'equipo', 'vivo'],
    texto_regla: `
14.1 El control del equipo comienza cuando un jugador de ese equipo tiene el control de un balón vivo sosteniéndolo o botándolo, o tiene un balón vivo a su disposición.
14.2 El control del equipo continúa cuando:
• Un jugador de ese equipo tiene el control de un balón vivo.
• Los compañeros de equipo se pasan el balón.
14.3 El control del equipo finaliza cuando:
• Un oponente obtiene el control.
• El balón queda muerto.
• El balón ha abandonado la(s) mano(s) del jugador en un lanzamiento a canasta o tiro libre.
    `
  },
  {
    id: 'art-15',
    titulo: 'Art. 15: Jugador en acción de tiro',
    categoria: 'general',
    palabras_clave: ['tiro', 'lanzamiento', 'acto de tiro', 'continuo'],
    texto_regla: `
15.1.2 La acción de tiro:
• Comienza cuando el jugador inicia el movimiento continuo que precede normalmente al lanzamiento del balón y, a juicio del árbitro, ha comenzado un intento de encestar lanzando, palmeando o hundiendo el balón hacia la canasta de los oponentes.
• Finaliza cuando el balón ha abandonado la(s) mano(s) del jugador y, si el jugador está en el aire, ambos pies han regresado al suelo.
    `
  },
  {
    id: 'art-16',
    titulo: 'Art. 16: Canasta: Cuándo se marca y su valor',
    categoria: 'tanteo',
    palabras_clave: ['puntos', 'gol', 'valor', 'triple', 'doble'],
    texto_regla: `
16.2.1 Se concede una canasta al equipo que ataca el cesto de los oponentes en el que ha entrado el balón de la siguiente manera:
• Una canasta lanzada desde el tiro libre vale 1 punto.
• Una canasta lanzada desde la zona de tiro de 2 puntos vale 2 puntos.
• Una canasta lanzada desde la zona de tiro de 3 puntos vale 3 puntos.
Si un jugador anota accidentalmente en su propia canasta, la canasta vale 2 puntos y se anotará al capitán en pista del equipo contrario. Si lo hace intencionadamente, es una violación y la canasta no vale.
    `
  },
  {
    id: 'art-17',
    titulo: 'Art. 17: Saque',
    categoria: 'administracion',
    palabras_clave: ['banda', 'fondo', 'linea', '5 segundos'],
    texto_regla: `
17.3.1 El jugador que realiza el saque:
• No tardará más de 5 segundos en lanzar el balón.
• No pisará el terreno de juego mientras tenga el balón en su(s) mano(s).
• No provocará que el balón toque fuera de los límites del terreno de juego tras haber sido lanzado en el saque.
• No tocará el balón dentro del terreno de juego antes de que haya tocado a otro jugador.
• No provocará que el balón entre directamente en la canasta.
    `
  },
  {
    id: 'art-18',
    titulo: 'Art. 18: Tiempo muerto',
    categoria: 'administracion',
    palabras_clave: ['minuto', 'entrenador', 'tiempo'],
    texto_regla: `
18.2.3 Se pueden conceder:
• 2 tiempos muertos a cada equipo en cualquier momento durante la primera parte.
• 3 tiempos muertos a cada equipo en cualquier momento durante la segunda parte.
• 1 tiempo muerto a cada equipo en cualquier momento durante cada prórroga.
18.2.5 Un tiempo muerto dura 60 segundos.
    `
  },
  {
    id: 'art-19',
    titulo: 'Art. 19: Sustituciones',
    categoria: 'administracion',
    palabras_clave: ['cambio', 'reserva', 'mesa'],
    texto_regla: 'Un equipo puede sustituir a uno o varios jugadores durante una oportunidad de sustitución. Una oportunidad de sustitución comienza cuando el balón está muerto y el reloj de partido está parado.'
  },
  {
    id: 'art-20',
    titulo: 'Art. 20: Partido perdido por incomparecencia',
    categoria: 'administracion',
    palabras_clave: ['20-0', 'abandono', 'no presentacion'],
    texto_regla: 'Un equipo pierde el partido por incomparecencia si no se presenta o no tiene 5 jugadores listos 15 minutos después de la hora programada. Se adjudica el partido al oponente con un tanteo de 20-0.'
  },
  {
    id: 'art-21',
    titulo: 'Art. 21: Partido perdido por inferioridad',
    categoria: 'administracion',
    palabras_clave: ['menos de 2', 'inferioridad'],
    texto_regla: 'Un equipo pierde el partido por inferioridad si, durante el mismo, el número de jugadores de ese equipo listos para jugar en el terreno de juego es inferior a 2.'
  },

  // --- REGLA 5: VIOLACIONES ---
  {
    id: 'art-22',
    titulo: 'Art. 22: Violaciones',
    categoria: 'violacion',
    palabras_clave: ['infraccion', 'definicion'],
    texto_regla: 'Una violación es una infracción de las reglas. Penalización: El balón se concede a los adversarios para un saque desde el lugar más cercano a la infracción.'
  },
  {
    id: 'art-23',
    titulo: 'Art. 23: Jugador fuera del terreno de juego y balón fuera',
    categoria: 'violacion',
    palabras_clave: ['fuera', 'linea', 'limites'],
    texto_regla: 'Un jugador está fuera del terreno de juego cuando cualquier parte de su cuerpo está en contacto con el suelo o con cualquier objeto, que no sea un jugador, que esté sobre, encima o fuera de las líneas limítrofes.'
  },
  {
    id: 'art-24',
    titulo: 'Art. 24: Regate (Dribling)',
    categoria: 'dribling',
    palabras_clave: ['dobles', 'acompañamiento', 'palming', 'bote', 'fumble'],
    texto_regla: `
24.1.1 Un regate es el movimiento de un balón vivo causado por un jugador con control de ese balón y que lo lanza, palmea, rueda o lo bota en el suelo.
24.1.2 Un regate comienza cuando un jugador, tras haber obtenido el control de un balón vivo, lo lanza, palmea, rueda o lo bota y lo vuelve a tocar antes de que toque a otro jugador.
Un regate finaliza cuando el jugador toca el balón con ambas manos a la vez o permite que descanse en una o ambas manos.
Durante un regate se puede lanzar el balón al aire a condición de que toque el suelo o a otro jugador antes de que el que lo lanzó vuelva a tocarlo con las manos.
24.2 Regla: Un jugador no debe realizar un segundo regate después de haber concluido el primero a menos que haya perdido el control de un balón vivo entre ambos regates a consecuencia de: un tiro, un toque de un adversario o un pase/fumble que haya tocado a otro jugador.
    `
  },
  {
    id: 'art-25',
    titulo: 'Art. 25: Avance ilegal (Pasos)',
    categoria: 'violacion',
    palabras_clave: ['caminar', 'pivot', 'pie de pivote', 'salida', 'resbalar', 'caer'],
    texto_regla: `
25.2.1 Establecimiento del pie de pivote por un jugador que coge un balón vivo en el terreno de juego:
• Si tiene ambos pies en el suelo: En el momento en que levante un pie, el otro pasa a ser el pie de pivote. Para iniciar un regate, el pie de pivote no puede levantarse antes de que el balón salga de la(s) mano(s). Para pasar o lanzar, puede saltar sobre el pie de pivote, pero ninguno puede volver a tocar el suelo antes de soltar el balón.
• Si está en movimiento: Si un pie está en contacto con el suelo, ese pie es el pivote. Si ambos pies están en el aire y cae sobre un pie, ese es el pivote. Si cae sobre ambos a la vez, cualquiera puede ser el pivote.

25.2.2 Jugador que cae, está tumbado o sentado en el suelo:
• Es legal que un jugador caiga al suelo y resbale mientras sostiene el balón, o que obtenga el control mientras esté tumbado.
• Es una violación si el jugador rueda o intenta levantarse mientras sostiene el balón.
    `
  },
  {
    id: 'art-26',
    titulo: 'Art. 26: 3 Segundos',
    categoria: 'violacion',
    palabras_clave: ['zona', 'pintura', 'tiempo'],
    texto_regla: 'Un jugador no permanecerá más de 3 segundos consecutivos en la zona restringida de los oponentes mientras su equipo tenga el control del balón en pista delantera y el reloj de partido esté en marcha.'
  },
  {
    id: 'art-27',
    titulo: 'Art. 27: Jugador estrechamente marcado',
    categoria: 'violacion',
    palabras_clave: ['5 segundos', 'marcado'],
    texto_regla: 'Un jugador que sostiene un balón vivo en el terreno de juego está estrechamente marcado cuando un contrario está en posición legal de defensa activa a una distancia no superior a 1 m. Debe pasar, lanzar o botar en menos de 5 segundos.'
  },
  {
    id: 'art-28',
    titulo: 'Art. 28: 8 Segundos',
    categoria: 'violacion',
    palabras_clave: ['pista trasera', 'tiempo', 'cruzar'],
    texto_regla: 'Cuando un jugador obtiene el control de un balón vivo en su pista trasera, su equipo debe hacer que el balón pase a su pista delantera en menos de 8 segundos.'
  },
  {
    id: 'art-29',
    titulo: 'Art. 29: 24 Segundos',
    categoria: 'reloj',
    palabras_clave: ['posesion', 'reloj de tiro', 'shot clock', 'infraccion', 'toque de aro'],
    texto_regla: `
29.1.1 Cuando un jugador obtiene el control de un balón vivo, su equipo debe realizar un lanzamiento antes de 24 segundos.
Para que se considere lanzamiento: El balón debe abandonar la mano antes de la señal Y debe tocar el aro o entrar.
29.1.2 Cuando suena la señal con el balón en el aire:
• Si entra, canasta válida.
• Si toca el aro pero no entra, el juego continúa (se ignora la señal).
• Si no toca el aro, es violación. Sin embargo, si los oponentes obtienen un control inmediato y claro, se ignora la señal y continúa el juego.
    `
  },
  {
    id: 'art-30',
    titulo: 'Art. 30: Balón devuelto a pista trasera',
    categoria: 'violacion',
    palabras_clave: ['campo atras', 'linea central', 'retorno', 'pista trasera', 'control'],
    texto_regla: `
30.1.1 Un equipo tiene el control de un balón vivo en su pista delantera si:
• Un jugador de ese equipo tiene ambos pies en su pista delantera mientras sostiene, coge o bota el balón en su pista delantera, o
• El balón se pasa entre jugadores de ese equipo en su pista delantera.

30.1.2 Un equipo ha hecho que el balón vuelva ilegalmente a su pista trasera cuando un jugador de ese equipo es el último en tocar el balón en su pista delantera y, a continuación, el primero en tocar el balón es un jugador de ese equipo:
• Que tiene parte de su cuerpo en contacto con su pista trasera, o
• Después de que el balón haya tocado la pista trasera de ese equipo.

Esta restricción se aplica a todas las situaciones que se produzcan en la pista delantera de un equipo, incluidos los saques. No obstante, no se aplica cuando un jugador salta desde su pista delantera, establece un nuevo control de balón para su equipo en el aire y luego cae con el balón en su pista trasera.

30.2 Regla
Un equipo que tiene el control de un balón vivo en su pista delantera no puede hacer que el balón vuelva ilegalmente a su pista trasera.

30.3 Penalización
Se concederá un saque a los oponentes en su pista delantera desde el lugar más cercano a la infracción.
    `
  },
  {
    id: 'art-31',
    titulo: 'Art. 31: Interposiciones e Interferencias',
    categoria: 'violacion',
    palabras_clave: ['goaltending', 'barrido', 'tablero', 'red', 'ilegal'],
    texto_regla: `
31.2.1 Se produce una interposición cuando un jugador toca el balón durante un tiro de campo mientras está completamente por encima del nivel del aro y:
• Está en trayectoria descendente hacia la canasta, o
• Después de haber tocado el tablero.

31.2.4 Se produce una interferencia cuando:
• Un jugador toca la canasta o el tablero mientras el balón está en contacto con el aro.
• Un jugador mete la mano por debajo de la canasta y toca el balón.
• Un jugador hace vibrar la canasta o el tablero de tal modo que, a juicio del árbitro, impide que el balón entre en la canasta.
    `
  },

  // --- REGLA 6: FALTAS ---
  {
    id: 'art-32',
    titulo: 'Art. 32: Faltas',
    categoria: 'falta',
    palabras_clave: ['definicion', 'contacto', 'conducta'],
    texto_regla: 'Una falta es una infracción de las reglas que implica un contacto personal ilegal con un adversario y/o un comportamiento antideportivo.'
  },
  {
    id: 'art-33',
    titulo: 'Art. 33: Contacto: Principios Generales',
    categoria: 'contacto',
    palabras_clave: ['cilindro', 'verticalidad', 'posicion legal', 'carga', 'bloqueo', 'pantalla'],
    texto_regla: `
33.1 Principio del cilindro: Espacio dentro de un cilindro imaginario ocupado por un jugador. Incluye el espacio por encima de él.
33.2 Principio de verticalidad: Cada jugador tiene derecho a ocupar cualquier posición (cilindro) en el suelo que no esté ocupada. Si salta verticalmente desde ese lugar, tiene derecho a caer en el mismo lugar. El jugador que abandona su cilindro y contacta con un adversario que estableció el suyo es responsable del contacto.
33.3 Posición legal de defensa: Un defensor la ha establecido cuando encara a su oponente y tiene ambos pies en el suelo. Puede moverse lateralmente o hacia atrás, pero no hacia el jugador con balón.
33.4 Defensa a jugador con balón: No se aplican los elementos de tiempo y distancia. El jugador con balón debe esperar ser defendido.
33.6 Jugador en el aire: Un jugador que ha saltado tiene derecho a volver a caer en el mismo lugar. No debe interponerse en la trayectoria de un adversario después de que este haya saltado. Colocarse debajo (undercutting) suele ser falta antideportiva.
    `
  },
  {
    id: 'art-34',
    titulo: 'Art. 34: Falta Personal',
    categoria: 'falta',
    palabras_clave: ['contacto', 'agarrar', 'empujar'],
    texto_regla: `
    34.1 Definición
    34.1.1 Una falta personal es un contacto ilegal de un jugador con un oponente, esté el balón vivo o muerto.
    Un jugador no agarrará, bloqueará, empujará, cargará, zancadilleará ni impedirá el avance de un oponente 
    extendiendo las manos, brazos, codos, hombros, caderas, piernas, rodillas ni pies, ni doblará su cuerpo en 
    una posición “anormal” (fuera de su cilindro), ni incurrirá en juego brusco o violento.
    34.1.2 Una falta de saque es una falta personal que se produce cuando el reloj de juego indica 2:00 minutos o 
    menos en el cuarto cuarto y en cada prórroga, y que se comete por un defensor sobre un adversario en el 
    terreno de juego mientras que el balón todavía está en manos del árbitro o a disposición del jugador que 
    efectúa el saque fuera de las líneas limítrofes.
    34.2 Penalización
    Se anotará una falta personal al infractor.
    34.2.1 Si se comete la falta sobre un jugador que no está en acción de tiro:
    • El juego se reanudará mediante un saque del equipo no infractor en el punto más cercano a la 
    infracción.
    • Si el equipo infractor está en situación de penalización por faltas de equipo, se aplicará el Artículo 41.
    34.2.2 Si se comete la falta sobre un tirador, se concederá a ese jugador el siguiente número de tiros libres:
    • Si el tiro desde el terreno de juego se convierte, será válido y, además, se concederá 1 tiro libre.
    • Si el tiro desde la zona de 2 puntos no se convierte, se concederán 2 tiros libres.
    • Si el tiro desde la zona de 3 puntos no se convierte, se concederán 3 tiros libres.
    34.2.3 Si la falta es una falta de saque:
    • El jugador objeto de la falta dispondrá de 1 tiro libre, independientemente de si el equipo infractor está 
    en situación de penalización por faltas de equipo. El juego se reanudará mediante un saque del equipo 
    no infractor en el punto más cercano a la infracción.
    `
  },
  {
    id: 'art-35',
    titulo: 'Art. 35: Doble Falta',
    categoria: 'falta',
    palabras_clave: ['cancelacion', 'mismo tiempo'],
    texto_regla: `
35.1.1 Una doble falta es una situación en la que 2 oponentes cometen faltas personales, uno contra otro, aproximadamente al mismo tiempo.
35.2 Penalización
Se anotará una falta personal o antideportiva/descalificante a cada jugador infractor. No se concederán 
tiros libres y el juego se reanudará del siguiente modo:
Si, aproximadamente al mismo tiempo que la falta doble:
• Se logra un tiro de campo válido, o se convierte el último tiro libre, se concederá el balón al equipo 
que lo recibió para que realice un saque desde cualquier lugar detrás de la línea de fondo de ese 
equipo.
• Un equipo tenía el control del balón o derecho a él, se le concederá el balón para que realice un saque 
desde el punto más cercano al de la infracción.
• Ningún equipo tenía el control del balón ni derecho al mismo, se produce una situación de salto.
    `
  },
  {
    id: 'art-36',
    titulo: 'Art. 36: Falta Técnica',
    categoria: 'conducta',
    palabras_clave: ['respeto', 'insulto', 'simulacion', 'flopping', 'retraso'],
    texto_regla: `
36.2.1 Una falta técnica es una falta de jugador que no implica contacto y es de carácter conductual, incluyendo:
• Hacer caso omiso de advertencias.
• Tratar irrespetuosamente a los árbitros u oficiales.
• Utilizar lenguaje o gestos ofensivos.
• Molestar o provocar a un oponente (ej: agitar manos cerca de los ojos).
• Retrasar el juego tocando el balón tras canasta.
• Simular haber recibido una falta (flopping).
• Colgarse del aro (salvo para evitar lesión).
36.3 Penalización: 1 tiro libre para los oponentes. El juego se reanuda desde el punto de interrupción.
    `
  },
  {
    id: 'art-37',
    titulo: 'Art. 37: Falta Antideportiva',
    categoria: 'falta',
    palabras_clave: ['violencia', 'contacto duro', 'transicion', 'ultimo hombre', 'c1', 'c2', 'c3', 'c4', 'c5'],
    texto_regla: `
37.1.1 Una falta antideportiva es una falta de jugador que implica contacto y que, a juicio del árbitro:
• C1: No es un esfuerzo legítimo de jugar directamente el balón dentro del espíritu y la intención de las reglas.
• C2: Es un contacto excesivo y duro causado por un jugador en un esfuerzo por jugar el balón.
• C3: Es un contacto innecesario causado por un defensor para detener la progresión del equipo atacante en transición.
• C4 (Clear Path): Es un contacto ilegal por la espalda o lateralmente sobre un oponente que avanza hacia la canasta rival y no hay otros jugadores entre él, el balón y la canasta.
• C5: Es un contacto causado por un defensor sobre un oponente en el terreno de juego durante los últimos 2 minutos del 4º cuarto (o prórroga) cuando el balón está fuera para un saque y aún en manos del árbitro o a disposición.
    `
  },
  {
    id: 'art-38',
    titulo: 'Art. 38: Falta Descalificante',
    categoria: 'falta',
    palabras_clave: ['agresion', 'flagrante', 'expulsion', 'pelea'],
    texto_regla: `
38.1.1 Una falta descalificante es cualquier infracción antideportiva flagrante cometida por jugadores, sustitutos, entrenadores o acompañantes.
38.2.3 Cualquier persona responsable de actos de agresión flagrantes debe ser descalificada. El árbitro debe informar del incidente.
Penalización: El infractor debe irse al vestuario. Se conceden 2 tiros libres (o 1 si es técnica descalificante) + posesión.
    `
  },
  {
    id: 'art-39',
    titulo: 'Art. 39: Enfrentamientos',
    categoria: 'conducta',
    palabras_clave: ['pelea', 'banca'],
    texto_regla: 'Cualquier acción de violencia física entre dos o más personas (jugadores, suplentes, entrenadores). Los sustitutos que entren a la pista durante una pelea serán descalificados automáticamente.'

  },

  // --- REGLA 7: DISPOSICIONES GENERALES ---
  {
    id: 'art-40',
    titulo: 'Art. 40: 5 Faltas por jugador',
    categoria: 'administracion',
    palabras_clave: ['expulsion', 'limite'],
    texto_regla: 'Un jugador que haya cometido 5 faltas (personales y/o técnicas) será informado y deberá abandonar el partido inmediatamente. Debe ser sustituido en 30 segundos.'
  },
  {
    id: 'art-41',
    titulo: 'Art. 41: Faltas de equipo: Penalización',
    categoria: 'administracion',
    palabras_clave: ['bonus', 'tiros libres'],
    texto_regla: 'Un equipo se encuentra en situación de penalización (bonus) cuando ha cometido 4 faltas en un cuarto. Las siguientes faltas personales defensivas sobre un jugador que no esté en acción de tiro se penalizarán con 2 tiros libres.'
  },
  {
    id: 'art-42',
    titulo: 'Art. 42: Situaciones especiales',
    categoria: 'administracion',
    palabras_clave: ['cancelacion', 'orden', 'falta'],
    texto_regla: 'Cuando se cometen múltiples faltas en el mismo periodo de reloj parado, se administran en el orden en que ocurrieron. Las penalizaciones iguales contra ambos equipos se cancelan.'
  },
  {
    id: 'art-43',
    titulo: 'Art. 43: Tiros libres',
    categoria: 'administracion',
    palabras_clave: ['tiro libre', 'procedimiento', 'rebote', 'violacion', 'pasillo'],
    texto_regla: `
43.1.1 Un tiro libre es una oportunidad concedida a un jugador para que consiga 1 punto, sin oposición, desde una posición detrás de la línea de tiros libres y dentro del semicírculo.

43.2.3 El tirador de los tiros libres:
• Ocupará una posición detrás de la línea de tiros libres y dentro del semicírculo.
• Utilizará cualquier método para lanzar el tiro libre de tal forma que el balón entre en la canasta por su parte superior o toque el aro.
• Lanzará el balón antes de 5 segundos desde que el árbitro ponga el balón a su disposición.
• No tocará la línea de tiros libres ni entrará en la zona restringida hasta que el balón haya entrado en la canasta o haya tocado el aro.
• No amagará el tiro libre.

43.2.4 Los jugadores situados en el pasillo de tiros libres:
• No ocuparán posiciones del pasillo de tiros libres a las que no tengan derecho.
• No entrarán en la zona restringida, en la zona neutral ni abandonarán su posición en el pasillo de tiros libres hasta que el balón haya abandonado la(s) mano(s) del tirador.
• No desconcertarán al tirador con sus acciones.

43.2.5 Los jugadores que no están situados en el pasillo de tiros libres permanecerán por detrás de la prolongación de la línea de tiros libres y de la línea de tiro de 3 puntos hasta que concluya el tiro libre.

43.3 Penalización
Si se convierte el tiro libre y la violación la comete el tirador: el punto no será válido. El balón se concederá a los oponentes para un saque.
Si se convierte el tiro libre y la violación la comete cualquier otro jugador: el punto será válido y la violación se ignorará.
Si no se convierte el tiro libre y la violación la comete:
• Un compañero del tirador en el último tiro libre: saque para los oponentes.
• Un adversario del tirador: se le concederá un nuevo tiro libre al tirador.
• Ambos equipos: situación de salto.
    `
  },
  {
    id: 'art-44',
    titulo: 'Art. 44: Error corregible',
    categoria: 'administracion',
    palabras_clave: ['correccion', 'tiempo', 'puntos', 'error'],
    texto_regla: 'Los árbitros pueden corregir errores (puntos, tiempos, faltas, tiros libres) si se descubren antes de que el balón esté vivo después de la primera bola muerta tras el reloj.'
    
  },

  // --- REGLA 8: ÁRBITROS ---
  {
    id: 'art-45',
    titulo: 'Art. 45: Árbitros, oficiales de mesa y comisario',
    categoria: 'administracion',
    palabras_clave: ['equipo arbitral', 'poder'],
    texto_regla: `
45.1 Los árbitros serán un árbitro principal (Crew Chief) y 1 o 2 árbitros auxiliares (Umpires). Serán ayudados por los oficiales de mesa y un comisario.
45.4 Los árbitros no tienen autoridad para llegar a un acuerdo y cambiar las reglas.
    `
  },
  {
    id: 'art-46',
    titulo: 'Art. 46: Árbitro principal: Obligaciones y facultades',
    categoria: 'administracion',
    palabras_clave: ['crew chief', 'jefe', 'decision'],
    texto_regla: 'El Árbitro Principal inspecciona el equipamiento, lanza el salto inicial, tiene poder para detener el partido y toma la decisión final en caso de desacuerdo.'
  },
  {
    id: 'art-47',
    titulo: 'Art. 47: Árbitros: Obligaciones y facultades',
    categoria: 'administracion',
    palabras_clave: ['autoridad', 'silbato'],
    texto_regla: 'Los árbitros tienen autoridad para decidir sobre cualquier infracción de las reglas cometida, tanto en el interior como en el exterior de las líneas de demarcación. Sus decisiones son definitivas.'
  },
  {
    id: 'art-48',
    titulo: 'Art. 48: El Anotador y el Ayudante',
    categoria: 'mesa',
    palabras_clave: ['acta', 'puntos', 'faltas'],
    texto_regla: 'El anotador lleva el acta oficial, registra puntos, faltas y tiempos muertos. Usa la flecha de posesión alterna. El ayudante opera el marcador.'
  },
  {
    id: 'art-49',
    titulo: 'Art. 49: El Cronometrador',
    categoria: 'mesa',
    palabras_clave: ['reloj', 'tiempo de juego'],
    texto_regla: 'El cronometrador controla el reloj de partido y los tiempos muertos. Avisa de los últimos minutos y final de cuarto con su señal acústica.'
  },
  {
    id: 'art-50',
    titulo: 'Art. 50: El Operador del reloj de lanzamiento',
    categoria: 'mesa',
    palabras_clave: ['24 segundos', '14 segundos'],
    texto_regla: 'Maneja el reloj de 24 segundos. Lo detiene y reinicia a 24 (si el balón toca el aro y lo controla la defensa) o 14 (falta en pista delantera) según corresponda.'
  }
];
// ============================================================================
// INTERPRETACIONES OFICIALES (OBRI) - CEREBRO EXPERTO
// ============================================================================
export const FIBA_OBRI: Rule[] = [
  {
    id: 'obri-37',
    titulo: 'OBRI 37: Criterios Antideportiva (Detalle)',
    categoria: 'falta',
    texto_regla: `
    37.1 Definición
37.1.1 Una falta antideportiva es una falta de jugador que implica contacto y que, a juicio del árbitro, es:
Contacto con un oponente y no en un intento legítimo de jugar directamente el balón dentro del espíritu y la intención de las reglas.
Contacto excesivo y duro causado por un jugador en un esfuerzo por jugar el balón o sobre un oponente.
Un contacto innecesario causado por el jugador defensivo para detener el progreso del equipo ofensivo en transición. Esto se aplica hasta que el jugador ofensivo comienza su acción de tiro.
Un contacto ilegal causado por un jugador por detrás o lateralmente sobre un oponente que avanza hacia la canasta de los oponentes y no hay otros jugadores entre el jugador atacante, el balón y la canasta. Esto se aplica hasta que el jugador ofensivo comienza su acción de tiro.
Contacto por un jugador defensivo sobre un oponente en el terreno de juego cuando el reloj del partido muestra 2:00 minutos o menos en el cuarto periodo y en cada prórroga, cuando el balón está fuera de banda para un saque y aún está en manos del árbitro o a disposición del jugador que realiza el saque.
37.1.2 El árbitro debe interpretar las faltas antideportivas de manera consistente durante todo el partido y juzgar solo la acción.
37.2 Penalización
37.2.1 Se anotará una falta antideportiva al infractor.
37.2.2 Se concederán tiro(s) libre(s) al jugador que recibió la falta, seguidos de:
Un saque desde la línea de saque en la pista delantera del equipo.
Un salto entre dos en el círculo central para comenzar el primer periodo.
El número de tiros libres será el siguiente:
Si la falta se comete sobre un jugador que no está en acción de tiro: 2 tiros libres.
Si la falta se comete sobre un jugador en acción de tiro: la canasta, si se convierte, será válida y, además, 1 tiro libre.
Si la falta se comete sobre un jugador en acción de tiro y la canasta no se convierte: 2 o 3 tiros libres.
37.2.3 Un jugador será descalificado por el resto del partido cuando sea sancionado con 2 faltas antideportivas o con 1 falta técnica y 1 falta antideportiva.
37.2.4 Si un jugador es descalificado bajo el Art. 37.2.3, la falta antideportiva será la única falta que se penalizará y no se administrará ninguna penalización adicional por la descalificación.
    `
  },
  {
    id: 'obri-25-2-2',
    titulo: 'OBRI 25.2.2: Jugador que cae, yace o se sienta en el suelo',
    categoria: 'violacion',
    palabras_clave: ['caer', 'resbalar', 'rodar', 'levantarse', 'suelo', 'pasos'],
    texto_regla: `
    25.1 Definición

    25.1.1 El avance ilegal es el movimiento ilegal de uno o ambos pies más allá de los límites definidos en este artículo, en cualquier dirección, mientras se sostiene un balón vivo en el terreno de juego.
    
    25.1.2 Un pivote es el movimiento legal en el que un jugador que sostiene un balón vivo en el terreno de juego da uno o más pasos en cualquier dirección con el mismo pie, mientras el otro pie, llamado pie de pivote, permanece en su punto de contacto con el suelo.
    
    25.2 Regla
    
    25.2.1 Establecimiento del pie de pivote para un jugador que recibe el balón:
    
    Mientras está parado con ambos pies en el suelo:
    
    El momento en que levanta un pie, el otro pie se convierte en el pie de pivote.
    
    Para iniciar un regate, el pie de pivote no puede levantarse antes de que el balón abandone la(s) mano(s).
    
    Para pasar o lanzar a canasta, el jugador puede saltar sobre el pie de pivote, pero ninguno de los pies puede volver al suelo antes de que el balón abandone la(s) mano(s).
    
    Mientras está en movimiento o al finalizar un regate:
    
    Si un pie está tocando el suelo, ese pie se convierte en el pie de pivote.
    
    Si ambos pies están en el aire y el jugador aterriza simultáneamente sobre ambos pies, el momento en que levanta un pie, el otro pie se convierte en el pie de pivote.
    
    Si ambos pies están en el aire y el jugador aterriza sobre un pie, entonces ese pie se convierte en el pie de pivote. Si un jugador salta sobre ese pie y aterriza simultáneamente sobre ambos pies, entonces ninguno de los pies es un pie de pivote.
    
    Un jugador que controla el balón mientras está en movimiento y tiene un pie en el suelo o que, estando en el aire, aterriza con un pie en el suelo puede dar dos pasos para detenerse, pasar o lanzar a canasta:
    
    
    Primer paso: ocurre cuando un pie, o ambos pies simultáneamente, tocan el suelo después de haber obtenido el control del balón.
    
    
    Segundo paso: ocurre después del primer paso cuando el otro pie toca el suelo, o ambos pies tocan el suelo simultáneamente.
    
    
    Para iniciar un regate, el pie de pivote no puede levantarse antes de que el balón abandone la(s) mano(s).
    
    Para pasar o lanzar a canasta, el jugador puede saltar sobre el pie de pivote y aterrizar sobre uno o ambos pies simultáneamente. Posteriormente, uno o ambos pies pueden levantarse del suelo, pero ninguno de los pies puede volver al suelo antes de que el balón abandone la(s) mano(s).
    
    Si un jugador se detiene en su primer paso y tiene ambos pies en el suelo, o si aterriza simultáneamente sobre ambos pies en su primer paso, puede pivotar usando cualquiera de los pies como pie de pivote. Si luego salta sobre ambos pies, ninguno de los pies puede volver al suelo antes de que el balón abandone la(s) mano(s).
    
    
    Si un jugador aterriza con un pie en su primer paso, solo puede pivotar sobre ese pie.
    
    Si un jugador da un primer paso y luego salta sobre ese pie y aterriza simultáneamente sobre ambos pies en su segundo paso, no tiene pie de pivote. Si luego salta sobre ambos pies, ninguno de los pies puede volver al suelo antes de que el balón abandone la(s) mano(s).
    
    25.2.2 Un jugador que cae, yace o se sienta en el suelo:
    
    Es legal que un jugador, mientras sostiene el balón, caiga al suelo y se deslice, o que, mientras yace o está sentado en el suelo, obtenga el control del balón.
    
    Es una violación si el jugador luego rueda o intenta levantarse mientras sostiene el balón.
    `
  },
  {
    id: 'art-44-full',
    titulo: 'Art. 44: Errores corregibles (Texto Oficial)',
    categoria: 'administracion',
    palabras_clave: ['error', 'corregible', 'tiros libres', 'puntos', 'reloj', 'anotador', 'tiempo muerto'],
    texto_regla: `
Artículo 44 - Errores corregibles

44.1 Definición
Los árbitros pueden corregir un error si se ha aplicado incorrectamente una regla exclusivamente en las siguientes situaciones:

Categoría 1:
• Conceder uno o varios tiros libres a los que no se tenía derecho.
• No conceder uno o varios tiros libres a los que se tenía derecho.
• Permitir que el jugador equivocado lance uno o varios tiros libres.
• Ordenar al jugador equivocado que lance uno o varios tiros libres.
• Conceder o anular puntos por error.
• El oficial de mesa concede un tiempo muerto al equipo equivocado.
• El oficial de mesa indica una falta al jugador, entrenador o equipo equivocado.
• Errores de anotador, que incluyen fallos de funcionamiento del reloj del partido, al poner en marcha o parar el reloj del partido correctamente o al ajustar el tiempo correcto en el reloj del partido.

Categoría 2:
• Errores del reloj de tiro, que incluyen fallos de funcionamiento del reloj de tiro, al poner en marcha o parar el reloj de tiro o al ajustar el tiempo correcto en el reloj de tiro.

44.2 Procedimiento
Para ser corregible, el error debe ser identificado por los árbitros, el comisario, si está presente, o los oficiales de mesa, y corregido como sigue:
• El error ocurre durante el tiempo de juego.
• El error ocurre durante un intervalo de juego, antes de que el balón pase a estar vivo tras el primer saque después del error.

Si el error se descubre durante el partido:
• El partido debe detenerse inmediatamente, a menos que un jugador se encuentre en acción de tiro, en cuyo caso el partido se detendrá inmediatamente después de que el lanzamiento haya finalizado, siempre que ninguno de los equipos sea puesto en desventaja.
• Si el árbitro descubre el error mientras el balón está vivo, el partido se detendrá, el error se corregirá y el partido se reanudará en el punto en el que se interrumpió para corregir el error, a menos que se especifique lo contrario en estas reglas.
• Si el árbitro descubre el error mientras el balón está muerto, el error se corregirá y el partido se reanudará como después de cualquier balón muerto normal.
• Si el error se descubre después de que el balón ha pasado a estar vivo, el error no es corregible.

Si el error es un error de la Categoría 2, el error ya no es corregible después de que el balón ha tocado el aro en un lanzamiento a canasta.

Los errores de la Categoría 1 que ocurran durante un periodo o una prórroga solo pueden corregirse antes de que el balón pase a estar vivo para comenzar el siguiente periodo o prórroga, o antes de que el árbitro principal firme el acta, lo que ocurra primero.

Los errores de la Categoría 2 que ocurran durante un periodo o una prórroga solo pueden corregirse antes de que el balón pase a estar vivo tras la primera interrupción del juego después del error, siempre que el equipo que tenía el control del balón o tenía derecho al balón cuando ocurrió el error todavía tenga el control del balón o tenga derecho al balón. Si el balón ha cambiado de control, el error ya no es corregible.

Si el error constituye un error de la Categoría 1 y no se corrige antes de que el balón pase a estar vivo para comenzar el siguiente periodo o prórroga, el error ya no es corregible. Sin embargo, el acta puede corregirse en cualquier momento antes de que el árbitro principal firme el acta.

44.3 Regla
44.3.1 Si el error consiste en conceder tiros libres a los que no se tenía derecho, los tiros libres lanzados como resultado del error serán anulados y el partido se reanudará como sigue:
• Si el reloj del partido no se ha puesto en marcha después del error, el balón se concederá al equipo al que se le anularon los tiros libres para un saque desde la prolongación de la línea de tiros libres.
• Si el reloj del partido se ha puesto en marcha después del error y:
— El equipo que controlaba el balón en el momento del error todavía tiene el control del balón, el balón se concederá a ese equipo para un saque desde el lugar donde el partido se detuvo para corregir el error.
— El equipo que controlaba el balón en el momento del error ha perdido el control del balón, el balón se concederá al equipo que ahora tiene el control del balón para un saque desde el lugar donde el partido se detuvo para corregir el error.

44.3.2 Si el error consiste en no conceder tiros libres a los que se tenía derecho:
• Si la posesión del balón no ha cambiado desde que ocurrió el error, el partido se reanudará después de la corrección del error como después de cualquier tiro libre normal.
• Si la posesión del balón ha cambiado después de que ocurrió el error, el error se corregirá, los tiros libres se lanzarán y el partido se reanudará como después de cualquier tiro libre normal, a menos que se haya cometido una falta antideportiva o descalificante antes de que se descubriera el error, en cuyo caso se administrarán los tiros libres por la falta antideportiva o descalificante y el partido se reanudará como después de cualquier falta antideportiva o descalificante.

44.3.3 Si el error consiste en permitir que el jugador equivocado lance tiros libres, los tiros libres lanzados como resultado del error serán anulados y el balón se concederá a los oponentes para un saque desde la prolongación de la línea de tiros libres.

44.3.4 Si el error consiste en ordenar al jugador equivocado que lance tiros libres, los tiros libres lanzados como resultado del error serán anulados y el jugador correcto lanzará los tiros libres. El partido se reanudará como después de cualquier tiro libre normal.

44.3.5 Si el error consiste en conceder o anular puntos por error, el error se corregirá y el partido se reanudará desde el punto en el que se interrumpió para corregir el error, a menos que el error se descubra durante un intervalo de juego, en cuyo caso el error se corregirá y el partido se reanudará como después de cualquier intervalo de juego normal.

44.3.6 Si el error consiste en que el oficial de mesa concede un tiempo muerto al equipo equivocado, el error se corregirá y el tiempo muerto se cargará al equipo correcto.

44.3.7 Si el error consiste en que el oficial de mesa indica una falta al jugador, entrenador o equipo equivocado, el error se corregirá y la falta se cargará al jugador, entrenador o equipo correcto.

44.3.8 Si el error consiste en un error del anotador, que incluye fallos de funcionamiento del reloj del partido, al poner en marcha o parar el reloj del partido correctamente o al ajustar el tiempo correcto en el reloj del partido, el error se corregirá y el partido se reanudará en el punto en el que se interrumpió para corregir el error, a menos que el error se descubra durante un intervalo de juego, en cuyo caso el error se corregirá y el partido se reanudará como después de cualquier intervalo de juego normal.
    `
  },
  {
    id: 'art-31-full',
    titulo: 'Art. 31: Interposición e interferencia (Texto Oficial)',
    categoria: 'violacion',
    palabras_clave: ['goaltending', 'interferencia', 'barrido', 'tablero', 'aro', 'red'],
    texto_regla: `
Artículo 31 - Interposición e interferencia

31.1 Definición
31.1.1 Un lanzamiento a canasta o un tiro libre:
• Comienza cuando el balón abandona la(s) mano(s) del jugador en acción de tiro.
• Termina cuando el balón:
— Entra en la canasta directamente desde arriba y permanece dentro o atraviesa la canasta.
— Ya no tiene posibilidad de entrar en la canasta.
— Toca el aro.
— Toca el suelo.
— Queda muerto.

31.2 Regla
31.2.1 Se produce interposición cuando un jugador toca el balón cuando está en el aire, está completamente por encima del nivel del aro y:
• Está en su trayectoria descendente hacia la canasta.
• Después de haber tocado el tablero.

31.2.2 Se produce interferencia cuando:
• Después de un lanzamiento de campo o del último tiro libre, un jugador toca la canasta (aro o red) o el tablero mientras el balón está en contacto con el aro.
• Un jugador toca el balón después de que ha tocado el aro y todavía tiene posibilidad de entrar en la canasta. Esto no se aplica si el balón está en un tiro libre y es tocado por un jugador en un espacio de rebote.
• Un jugador agarra la canasta (aro o red) para jugar el balón.
• Un jugador agarra la canasta (aro o red) de tal manera que hace vibrar la canasta, lo que causa que el balón rebote de manera no natural o cambie de dirección, impidiendo que el balón entre en la canasta o provocando que entre en la canasta.

31.2.3 Cuando el balón está en el aire en un lanzamiento a canasta y después de que el árbitro ha hecho sonar su silbato o ha sonado la señal del reloj de partido o del reloj de tiro, se aplicarán todas las disposiciones relacionadas con la interposición y la interferencia.

31.3 Penalización
31.3.1 Si un jugador atacante comete la violación, no se anotarán puntos. El balón se concederá a los oponentes para un saque desde la prolongación de la línea de tiros libres, a menos que se especifique lo contrario en estas reglas.

31.3.2 Si un jugador defensor comete la violación, se concederán al equipo atacante los puntos que habría anotado si el balón hubiera entrado en la canasta.
• Si es un tiro libre: 1 punto.
• Si es un lanzamiento de campo de 2 puntos: 2 puntos.
• Si es un lanzamiento de campo de 3 puntos: 3 puntos.

El partido se reanudará como después de cualquier canasta válida.
    `
  },
  {
    id: 'obri-26-full',
    titulo: 'OBRI 26: 3 Segundos (Texto Oficial)',
    categoria: 'violacion',
    palabras_clave: ['3 segundos', 'zona restringida', 'pintura', 'tiempo', 'abandonar', 'tiro'],
    texto_regla: `
Artículo 26 - 3 segundos

26.1 Regla
26.1.1 Un jugador no debe permanecer en el área restringida de los oponentes durante más de 3 segundos consecutivos mientras su equipo tiene el control de un balón vivo en su pista delantera y el reloj de partido está en marcha.

26.1.2 Se deben hacer concesiones para un jugador que:
• Intenta abandonar el área restringida.
• Está en el área restringida cuando él/ella o su compañero de equipo está en acción de tiro y el balón está saliendo o acaba de salir de la(s) mano(s) del jugador en un lanzamiento a canasta.
• Regatea en el área restringida para lanzar a canasta después de haber estado allí durante menos de 3 segundos consecutivos.

26.1.3 Para establecerse fuera del área restringida, el jugador debe colocar ambos pies en el suelo fuera del área restringida.
    `
  },
  {

    id: 'obri-30-full',
    titulo: 'OBRI 30: Balón devuelto a pista trasera (Texto Oficial)',
    categoria: 'violacion',
    palabras_clave: ['campo atras', 'pista trasera', 'control', 'retorno', '8 segundos'],
    texto_regla: `
Artículo 30 - Balón devuelto a pista trasera

30.1 Definición
30.1.1 Un equipo tiene el control de un balón vivo en su pista delantera si:
• Un jugador de ese equipo está tocando su pista delantera con ambos pies mientras sostiene, agarra o regatea el balón en su pista delantera, o
• El balón es pasado entre jugadores de ese equipo en su pista delantera.

30.1.2 Un equipo con control de un balón vivo en la pista delantera ha causado que el balón sea devuelto ilegalmente a su pista trasera, si un jugador de ese equipo es el último en tocar el balón en su pista delantera y el balón es tocado luego por primera vez por un jugador de ese equipo:
• Que tiene parte de su cuerpo en contacto con su pista trasera, o
• Después de que el balón haya tocado la pista trasera de ese equipo.

30.2 Regla
Un equipo que tiene el control de un balón vivo en su pista delantera no puede hacer que el balón vuelva ilegalmente a su pista trasera.

30.3 Penalización
Se concederá el balón a los oponentes para un saque en su pista delantera en el lugar más cercano a la infracción, excepto directamente detrás del tablero.
    `
  },
  {
    id: 'obri-29-full',
    titulo: 'OBRI 29: 24 Segundos (Texto Oficial)',
    categoria: 'reloj',
    palabras_clave: ['24 segundos', '14 segundos', 'reloj de tiro', 'reinicio', 'toque de aro', 'detencion del juego', 'saque', 'lanzamiento'],
    texto_regla: `
Artículo 29 - 24 Segundos

29.1 Regla
29.1.1 Cuando un jugador obtiene el control de un balón vivo en el terreno de juego, su equipo debe intentar un lanzamiento a canasta dentro de los 24 segundos.

Para constituir un lanzamiento a canasta dentro de los 24 segundos:
• El balón debe abandonar la(s) mano(s) del jugador antes de que suene la señal del reloj de tiro, y
• Después de que el balón haya abandonado la(s) mano(s) del jugador, el balón debe tocar el aro o entrar en la canasta.

29.1.2 Cuando se intenta un lanzamiento a canasta cerca del final del periodo de 24 segundos y suena la señal del reloj de tiro mientras el balón está en el aire:
• Si el balón entra en la canasta, no se produce ninguna violación, la señal se ignorará y la canasta será válida.
• Si el balón toca el aro pero no entra en la canasta, no se produce ninguna violación, la señal se ignorará y el juego continuará.
• Si el balón no toca el aro, se produce una violación. Sin embargo, si los oponentes obtienen un control inmediato y claro del balón, la señal se ignorará y el juego continuará.

Cuando el tablero está equipado con iluminación amarilla a lo largo de su perímetro en la parte superior, la iluminación tiene prioridad sobre la señal sonora del reloj de tiro.
Todas las restricciones relacionadas con la interferencia y la interposición se aplicarán.

29.2 Procedimiento
29.2.1 El reloj de tiro se reiniciará a 24 segundos cada vez que un saque sea concedido a un equipo, ya sea en su pista trasera o en su pista delantera, como resultado de:
• Una canasta de campo o un último tiro libre convertido por el equipo oponente.
• Una falta o una violación cometida por el equipo oponente.
• El juego se detiene debido a una acción no relacionada con el equipo que tenía el control del balón.
• El juego se detiene debido a una acción no relacionada con ninguno de los equipos, a menos que los oponentes sean puestos en desventaja.

29.2.2 El reloj de tiro se reiniciará a 14 segundos cada vez que un saque sea concedido a un equipo en su pista delantera como resultado de:
• Una falta o una violación cometida por el equipo oponente.
• El juego se detiene debido a una acción no relacionada con el equipo que tenía el control del balón.
• El juego se detiene debido a una acción no relacionada con ninguno de los equipos, a menos que los oponentes sean puestos en desventaja.

29.2.3 El reloj de tiro se reiniciará a 24 segundos cada vez que un saque sea concedido al equipo oponente después de que el partido se detenga por cualquier motivo, siempre que ese equipo haya ganado el control del balón.

29.2.4 El reloj de tiro se reiniciará a 24 segundos y se pondrá en marcha tan pronto como un jugador obtenga el control de un balón vivo en el terreno de juego. Después de un saque, el reloj de tiro se pondrá en marcha tan pronto como el balón toque o sea tocado legalmente por cualquier jugador en el terreno de juego.

29.2.5 El reloj de tiro se detendrá, pero no se reiniciará, cuando el mismo equipo que tenía el control del balón antes de la detención deba realizar un saque como resultado de:
• Un balón que sale fuera de banda.
• Un jugador del mismo equipo lesionado.
• Una situación de salto.
• Una falta doble.
• Una cancelación de penalizaciones iguales contra ambos equipos.

29.2.6 Si el reloj de tiro se detiene y el marcador muestra 14 segundos o más, no se reiniciará y continuará desde el tiempo en que se detuvo.

29.2.7 Si el reloj de tiro se detiene y el marcador muestra 13 segundos o menos, se reiniciará a 14 segundos.
Sin embargo, si en el juicio del árbitro, el reinicio del reloj de tiro pondría a los oponentes en desventaja, el reloj de tiro continuará desde el tiempo en que se detuvo.

29.2.8 Si suena la señal del reloj de tiro por error mientras un equipo tiene el control del balón o ningún equipo tiene el control del balón, la señal se ignorará y el juego continuará.
Sin embargo, si en el juicio del árbitro, el equipo en control del balón ha sido puesto en desventaja, el juego se detendrá, el reloj de tiro se corregirá y el balón se concederá a ese equipo para un saque.
    `
  },
  {
    id: 'obri-43-3-3',
    titulo: 'OBRI 43.3.3: Violaciones en el Último Tiro Libre',
    categoria: 'administracion',
    palabras_clave: ['tiro libre', 'ultimo tiro', 'violacion', 'salto', 'doble falta'],
    texto_regla: `
    43.1.1 Un tiro libre es una oportunidad concedida a un jugador para anotar 1 punto, sin oposición, desde una posición detrás de la línea de tiros libres y dentro del semicírculo.

    43.1.2 Una serie de tiros libres se define como todos los tiros libres y la posible posesión del balón resultantes de una sola penalización de falta.
    
    43.2 Regla
    
    43.2.1 Cuando se sanciona una falta personal, falta técnica o falta antideportiva, el tiro o tiros libres serán lanzados por:
    
    El jugador sobre el que se cometió la falta.
    
    Si hay una solicitud de sustitución para un jugador sobre el que se cometió la falta, dicho jugador debe lanzar el tiro o tiros libres antes de abandonar el partido.
    
    Si el jugador designado para lanzar el tiro o tiros libres debe abandonar el partido debido a una lesión, haber cometido 5 faltas o haber sido descalificado, su sustituto lanzará el tiro o tiros libres. Si no hay ningún sustituto disponible, cualquier compañero de equipo designado por su primer entrenador lanzará el tiro o tiros libres.
    
    43.2.2 Cuando se sanciona una falta técnica, cualquier jugador del equipo oponente designado por su primer entrenador lanzará el tiro o tiros libres.
    
    43.2.3 El lanzador de tiros libres deberá:
    
    Ocupar una posición detrás de la línea de tiros libres y dentro del semicírculo.
    
    Usar cualquier método para lanzar el balón de tal manera que entre en la canasta desde arriba o toque el aro.
    
    Soltar el balón en un plazo de 5 segundos desde el momento en que el árbitro lo pone a su disposición.
    
    No tocar la línea de tiros libres ni pisar el terreno de juego más allá de la línea de tiros libres hasta que el balón haya entrado en la canasta o haya tocado el aro.
    
    No fingir un tiro libre.
    
    43.2.4 Los jugadores en los espacios de rebote de tiros libres tendrán derecho a ocupar posiciones alternas en dichos espacios, que se consideran de 1 metro de profundidad (Diagrama 6).
    
    Durante los tiros libres, estos jugadores no deben:
    
    Ocupar espacios de rebote de tiros libres a los que no tienen derecho.
    
    Entrar en el área restringida, en la zona neutral o abandonar el espacio de rebote de tiros libres hasta que el balón haya abandonado las manos del lanzador de tiros libres.
    
    Distraer al lanzador de tiros libres con sus acciones.
    
    43.2.5 Los jugadores que no estén en los espacios de rebote de tiros libres permanecerán detrás de la prolongación de la línea de tiros libres y detrás de la línea de 3 puntos hasta que el balón concluya el tiro libre.
    
    43.2.6 Durante un tiro o tiros libres a ser seguidos por otra(s) serie(s) de tiros libres o por un saque, todos los jugadores permanecerán detrás de la prolongación de la línea de tiros libres y detrás de la línea de 3 puntos.
    
    43.3 Penalización
    
    43.3.1 Si un tiro libre es convertido y la violación es cometida por el lanzador de tiros libres, el punto no será válido.
    
    Cualquier otra violación cometida por cualquier otro jugador inmediatamente antes, aproximadamente al mismo tiempo o después de la violación cometida por el lanzador de tiros libres será ignorada.
    
    El balón será concedido a los oponentes para un saque desde la prolongación de la línea de tiros libres, a menos que haya otra serie de tiros libres a ser administrada.
    
    43.3.2 Si un tiro libre es convertido y la violación es cometida por cualquier jugador distinto del lanzador de tiros libres:
    
    El punto será válido.
    
    La(s) violación(es) será(n) ignorada(s).
    
    En caso de ser el último tiro libre, el balón será concedido a los oponentes para un saque desde cualquier lugar detrás de la línea de fondo.
    
    43.3.3 Si un tiro libre no es convertido y la violación es cometida por:
    
    Un compañero de equipo del lanzador de tiros libres en el último tiro libre, el balón será concedido a los oponentes para un saque desde la prolongación de la línea de tiros libres, a menos que ese equipo tenga derecho a una posesión posterior.
    
    Un oponente del lanzador de tiros libres, se concederá un tiro libre sustituto al lanzador de tiros libres.
    
    Ambos equipos, en el último tiro libre, se produce una situación de salto.
    `
  },
  {
    id: 'obri-33',
    titulo: 'OBRI 33: Principio de Verticalidad y Cilindro',
    categoria: 'contacto',
    texto_regla: `
    El defensor tiene derecho a saltar verticalmente dentro de su cilindro. Si el atacante choca contra un defensor que saltó recto y cayó en su lugar, el contacto es legal o falta en ataque.
    Si el defensor baja los brazos o salta hacia adelante invadiendo el cilindro del atacante, es falta defensiva.
    `
  },
  {
    id: 'obri-24',
    titulo: 'OBRI 24: Regate',
    categoria: 'violacion',
    texto_regla: `
    24.1 Declaración

No se considera un regate si un jugador lanza deliberadamente el balón contra el tablero de los oponentes o el de su propio equipo.

24.2 Ejemplo

A1 aún no ha regateado y está parado cuando lanza deliberadamente el balón contra el tablero y atrapa o toca el balón nuevamente antes de que toque a otro jugador.

Interpretación: Es una jugada legal de A1. Después de atrapar el balón, A1 puede tirar, pasar o iniciar un regate.

24.3 Ejemplo

Después de finalizar un regate, ya sea en movimiento continuo o parado, A1 lanza deliberadamente el balón contra el tablero. A1 atrapa o toca el balón de nuevo: (a) después de que rebotó en el suelo y comienza un regate. (b) antes de que toque a cualquier otro jugador.


Interpretación: (a) Es una violación de doble regate de A1. A1 no debe regatear por segunda vez después de que el primer regate haya terminado. (b) Es una jugada legal de A1. Después de atrapar o tocar el balón, A1 puede tirar o pasar, pero no iniciará un nuevo regate.


24.4 Ejemplo

El lanzamiento a canasta de A1 no toca el aro. A1 atrapa el balón y lo lanza deliberadamente contra el tablero, después de lo cual A1 atrapa o toca el balón nuevamente antes de que toque a otro jugador.

Interpretación: Es una jugada legal de A1. Después de atrapar el balón, A1 puede tirar, pasar o iniciar un regate.

24.5 Ejemplo

A1 regatea y se detiene legalmente. (a) A1 luego pierde el equilibrio y, sin mover el pie de pivote, toca el suelo con el balón una o dos veces mientras sostiene el balón en las manos. (b) A1 luego lanza el balón de una mano a otra sin mover el pie de pivote.


Interpretación: En ambos casos, es una jugada legal de A1. A1 no movió el pie de pivote.

24.6 Ejemplo

A1 inicia un regate lanzando el balón: (a) por encima del oponente. (b) a unos metros de distancia de un oponente. El balón toca el suelo, después de lo cual A1 continúa regateando.



Interpretación: En ambos casos, es una jugada legal de A1. El balón tocó el suelo antes de que A1 lo tocara nuevamente en un regate.

24.7 Ejemplo

A1 finaliza un regate y lanza deliberadamente el balón contra la pierna de B1. A1 atrapa el balón y comienza a regatear de nuevo.

Interpretación: Es una violación de doble regate de A1. El regate de A1 terminó ya que el balón no fue tocado por B1 (fue el balón el que tocó a B1). A1 no puede volver a regatear.

24.8 Ejemplo

A1 finaliza un regate y pasa el balón a A2. El balón toca accidentalmente el cuerpo de B2. Después de eso, el balón toca el suelo, A1 lo atrapa y comienza a regatear de nuevo.

Interpretación: Es una jugada legal. A1 puede volver a regatear ya que, después del primer regate, el balón ha tocado a otro jugador.
    `
  },
   {
    id: 'obri-17-full',
    titulo: 'OBRI 17: Saque (Interpretaciones Oficiales)',
    categoria: 'administracion',
    palabras_clave: ['saque', 'linea', 'interferencia', 'ultimos 2 minutos', 'entrenador', 'pista delantera'],
    texto_regla: `
17.1 Definición
17.1.1 Un saque se produce cuando el balón es pasado al terreno de juego por un jugador fuera de banda que realiza el saque.

17.2 Procedimiento
17.2.1 El árbitro debe entregar o poner el balón a disposición del jugador que va a realizar el saque. También puede lanzar o rebotar el balón hacia el jugador siempre que:
• El árbitro no esté a más de 4 metros del jugador que va a realizar el saque.
• El jugador que va a realizar el saque esté en el lugar correcto designado por el árbitro.

17.2.2 El jugador realizará el saque desde el lugar más cercano a la infracción o donde el juego fue detenido por el árbitro, excepto directamente detrás del tablero.

17.2.3 En las siguientes situaciones, el saque posterior se efectuará desde la línea de saque en la pista delantera del equipo, en el lado opuesto a la mesa de oficiales:
• Después de una falta antideportiva o descalificante.
• Después de una pelea, cuando los árbitros determinen que un equipo tiene derecho a un saque.
El jugador realizará el saque con un pie a cada lado de la línea de saque en la pista delantera y pasará el balón a un compañero de equipo en cualquier lugar del terreno de juego.

17.2.4 Después de un tiempo muerto concedido al equipo que tiene derecho a la posesión del balón en su pista trasera cuando el reloj de partido muestra 2:00 minutos o menos en el cuarto periodo o en cada prórroga, el primer entrenador de ese equipo tiene derecho a decidir si el partido se reanudará con un saque en su pista delantera o en su pista trasera.
• Si el saque se administra desde la pista delantera, el jugador que realiza el saque se posicionará en la línea de saque del lado de la mesa de oficiales o del lado opuesto, según la decisión del primer entrenador.
• Si el saque se administra desde la pista trasera, el jugador que realiza el saque se posicionará en la línea de saque de su pista trasera (para saques desde la línea lateral) o en la línea de fondo, dependiendo de la ubicación original del saque.

17.2.5 Después de que el primer entrenador haya comunicado su decisión a los árbitros, esta es final e irreversible.

17.2.6 Cuando un jugador realiza el saque desde la línea de saque en su pista delantera, pasará el balón a un compañero de equipo en cualquier lugar del terreno de juego.

17.2.7 Después de una canasta de campo exitosa o un último tiro libre exitoso:
• Cualquier jugador del equipo que recibió la canasta realizará el saque desde cualquier lugar detrás de su línea de fondo. Esto también se aplica después de que un árbitro entregue el balón o lo ponga a disposición del jugador que realiza el saque después de un tiempo muerto o de cualquier interrupción del juego después de una canasta de campo exitosa o un último tiro libre exitoso.
• El jugador que realiza el saque puede moverse lateralmente y/o hacia atrás y el balón puede ser pasado entre compañeros de equipo detrás de la línea de fondo, pero la cuenta de 5 segundos comienza cuando el balón está a disposición del primer jugador fuera de banda.

17.3 Regla
17.3.1 El jugador que realiza el saque no debe:
• Tardar más de 5 segundos en soltar el balón.
• Pisar el terreno de juego mientras tiene el balón en su(s) mano(s).
• Hacer que el balón toque fuera de banda, después de haber sido soltado en el saque.
• Tocar el balón en el terreno de juego antes de que haya tocado a otro jugador.
• Hacer que el balón entre directamente en la canasta.
• Moverse desde el lugar designado para el saque detrás de la línea limítrofe lateralmente en una o ambas direcciones, excediendo una distancia total de 1 metro antes de soltar el balón. Sin embargo, se le permite moverse directamente hacia atrás desde la línea limítrofe tanto como las circunstancias lo permitan.

17.3.2 Durante el saque, otros jugadores no deben:
• Tener ninguna parte de sus cuerpos sobre la línea limítrofe antes de que el balón haya sido lanzado a través de la línea limítrofe.
• Estar a menos de 1 metro del jugador que realiza el saque cuando el saque es desde su pista delantera y hay menos de 2 metros de distancia entre la línea limítrofe y cualquier obstáculo.

17.4 Penalización
Se concede el balón a los oponentes para un saque desde el lugar del saque original.
    `
  }
];