import { RoutineDay } from './types';

export const WEEKLY_ROUTINE: RoutineDay[] = [
  {
    id: 1,
    title: "DÍA 1 – PUSH",
    subtitle: "Pecho · Hombros · Tríceps",
    type: 'WORKOUT',
    groups: [
      {
        groupName: "Pecho",
        instruction: "Elige 2 ejercicios",
        exercises: [
          {
            id: "p1",
            name: "Press plano con mancuernas",
            description: "Acuéstate con los pies firmes en el suelo. Baja las mancuernas controladamente hasta que los codos formen un ángulo de 90 grados o bajen ligeramente del torso, estirando el pectoral. Empuja con fuerza hacia arriba y junta las mancuernas sin chocarlas."
          },
          {
            id: "p2",
            name: "Press inclinado con mancuernas",
            description: "Ajusta el banco a 30-45°. Mantén los codos ligeramente metidos hacia el cuerpo (no abiertos 90°). Baja controlando el peso hasta el pecho alto y empuja hacia el techo, enfocando la tensión en las fibras superiores del pectoral."
          },
          {
            id: "p3",
            name: "Aperturas con mancuernas",
            description: "Tumbado, con una ligera flexión en los codos para proteger la articulación, abre los brazos en un movimiento de arco amplio hasta sentir un gran estiramiento en el pecho. Cierra los brazos como si estuvieras abrazando un árbol grande, apretando el pecho al final."
          },
          {
            id: "p4",
            name: "Crossover en polea",
            description: "Colócate en medio de las poleas altas. Da un paso al frente para estabilidad, inclina levemente el torso y lleva las manos hacia el centro frente a tu cadera baja. Mantén los codos casi bloqueados y enfócate en juntar las manos y apretar el pecho fuertemente."
          }
        ]
      },
      {
        groupName: "Hombros",
        instruction: "Elige 2 ejercicios",
        exercises: [
          {
            id: "h1",
            name: "Press hombro con mancuernas",
            description: "Sentado con la espalda recta y core firme. Empuja las mancuernas verticalmente desde la altura de las orejas hasta extender los brazos casi por completo. Evita arquear la espalda baja y controla el descenso para proteger los hombros."
          },
          {
            id: "h2",
            name: "Elevaciones laterales",
            description: "De pie o sentado, levanta las mancuernas hacia los lados hasta la altura de los hombros. Piensa en empujar las paredes con los codos, no solo subir las manos. Mantén el meñique ligeramente más alto que el pulgar al subir."
          },
          {
            id: "h3",
            name: "Elevaciones laterales en polea",
            description: "Coloca la polea a la altura de la muñeca. Al cruzar el brazo por delante o por detrás del cuerpo, inicia el movimiento lateralmente. La polea mantiene tensión constante incluso en la parte baja del movimiento, ideal para hipertrofia."
          },
          {
            id: "h4",
            name: "Press Arnold",
            description: "Comienza con las palmas mirando hacia tu cara. A medida que empujas hacia arriba, rota las muñecas 180 grados para que las palmas miren al frente en la cima. Al bajar, invierte el giro hasta la posición inicial."
          }
        ]
      },
      {
        groupName: "Tríceps",
        instruction: "Elige 2 ejercicios",
        exercises: [
          {
            id: "t1",
            name: "Extensión de tríceps en polea",
            description: "Mantén los codos pegados a las costillas en todo momento. Empuja la barra o agarre hacia abajo usando solo los antebrazos. Al final del movimiento, bloquea los codos y aprieta el tríceps por un segundo antes de subir lento."
          },
          {
            id: "t2",
            name: "Tríceps con cuerda",
            description: "Similar a la extensión normal, pero al llegar abajo separa las puntas de la cuerda hacia los lados (pronación). Esto incrementa la contracción en la cabeza lateral del tríceps. Controla la subida sin mover los codos."
          },
          {
            id: "t3",
            name: "Extensión por encima",
            description: "Sentado o de pie, sujeta una mancuerna con ambas manos tras la cabeza. Baja la pesa lo máximo posible doblando los codos para estirar la cabeza larga del tríceps, luego extiende los brazos hacia el techo sin mover los hombros."
          },
          {
            id: "t4",
            name: "Kickbacks con mancuernas",
            description: "Inclina el torso casi paralelo al suelo. Sube el codo por encima de la espalda y déjalo fijo ahí. Extiende el antebrazo hacia atrás hasta que el brazo esté recto. La gravedad hace el trabajo al final, así que aprieta fuerte arriba."
          }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "DÍA 2 – PULL",
    subtitle: "Espalda · Bíceps · Deltoide post.",
    type: 'WORKOUT',
    groups: [
      {
        groupName: "Espalda",
        instruction: "Elige 3 ejercicios",
        exercises: [
          {
            id: "e1",
            name: "Jalón al pecho en polea",
            description: "Agarra la barra más ancho que tus hombros. Siéntate y bloquea las piernas. Tira de la barra hacia la parte superior del pecho, imaginando que quieres meter los codos en los bolsillos traseros. No te columpies excesivamente."
          },
          {
            id: "e2",
            name: "Remo en polea sentado",
            description: "Con las rodillas semiflexionadas y espalda recta, tira del agarre hacia el abdomen bajo. Al tirar, junta las escápulas (omóplatos) atrás. Al estirar los brazos, deja que los hombros vayan un poco hacia adelante para estirar el dorsal."
          },
          {
            id: "e3",
            name: "Remo con mancuerna",
            description: "Apoya una rodilla y mano en el banco. Mantén la espalda plana como una mesa. Tira de la mancuerna hacia tu cadera (no hacia el hombro), manteniendo el codo cerrado. Siente cómo trabaja el dorsal ancho."
          },
          {
            id: "e4",
            name: "Pull-over en polea",
            description: "De pie frente a la polea alta, con brazos rectos o casi rectos. Baja la barra haciendo un arco hasta tocar tus muslos, usando solo la fuerza de la espalda. Mantén el core apretado y controla el retorno hasta que los brazos estén junto a las orejas."
          }
        ]
      },
      {
        groupName: "Bíceps",
        instruction: "Elige 2 ejercicios",
        exercises: [
          {
            id: "b1",
            name: "Curl con mancuernas",
            description: "De pie, con las palmas mirando al cuerpo. Sube las mancuernas y gira la muñeca (supinación) para que la palma mire al hombro arriba. Mantén los codos pegados al costado, sin adelantarlos para no usar el hombro."
          },
          {
            id: "b2",
            name: "Curl alterno",
            description: "Realiza el curl con un brazo a la vez. Esto permite concentrar toda tu energía en un solo bíceps y corregir desequilibrios. Evita balancear el cuerpo para subir el peso."
          },
          {
            id: "b3",
            name: "Curl en polea",
            description: "Usa la polea baja con barra recta o Z. Los codos deben estar fijos a los costados. La tensión constante de la polea desafía al bíceps en todo el rango. Aprieta un segundo en la parte alta de la contracción."
          },
          {
            id: "b4",
            name: "Curl martillo",
            description: "Sujeta las mancuernas con las palmas enfrentadas (agarre neutro) durante todo el movimiento. Sube la pesa hacia el hombro. Este ejercicio trabaja el bíceps y el braquial, dando anchura al brazo."
          }
        ]
      },
      {
        groupName: "Deltoide Posterior",
        instruction: "Elige 1 ejercicio",
        exercises: [
          {
            id: "d1",
            name: "Face pull en polea",
            description: "Usa la cuerda en polea alta. Tira del centro de la cuerda hacia tu frente o nariz, separando las manos y rotando los hombros hacia atrás. Es excelente para la salud del hombro y postura."
          },
          {
            id: "d2",
            name: "Pájaros con mancuernas",
            description: "Inclina el torso hacia adelante desde la cadera (casi paralelo al suelo). Levanta los brazos hacia los lados con los codos ligeramente flexionados, enfocándote en la parte posterior del hombro, no en la espalda media."
          },
          {
            id: "d3",
            name: "Reverse fly en máquina",
            description: "Siéntate mirando al respaldo de la máquina. Sujeta los agarres con brazos rectos y ábrelos hacia atrás. Mantén el pecho pegado al respaldo para aislar el deltoides posterior y no usar impulso."
          },
          {
            id: "d4",
            name: "Rear delt en polea",
            description: "Sin agarres, toma el cable izquierdo con mano derecha y viceversa. Abre los brazos en cruz hacia atrás y afuera. La línea de fuerza de las poleas aísla perfectamente la parte trasera del hombro."
          }
        ]
      }
    ]
  },
  {
    id: 3,
    title: "DÍA 3 – DESCANSO",
    subtitle: "Recuperación activa",
    type: 'REST',
    quote: "Dormir, comer, recuperar. El cuerpo se construye en la cocina y la cama."
  },
  {
    id: 4,
    title: "DÍA 4 – PIERNAS",
    subtitle: "Compuestos · Aislamientos · Pantorrillas",
    type: 'WORKOUT',
    groups: [
      {
        groupName: "Compuestos",
        instruction: "Elige 2 ejercicios",
        exercises: [
          {
            id: "leg1",
            name: "Sentadilla Goblet",
            description: "Sujeta una mancuerna verticalmente pegada al pecho. Separa los pies al ancho de hombros. Baja la cadera profundamente manteniendo la espalda recta y el pecho alto. Los codos deben pasar por dentro de las rodillas."
          },
          {
            id: "leg2",
            name: "Prensa de piernas",
            description: "Coloca los pies en la plataforma separados al ancho de hombros. Baja el peso controladamente hasta que las rodillas estén cerca del pecho (sin levantar la cadera del asiento). Empuja con los talones sin bloquear rodillas."
          },
          {
            id: "leg3",
            name: "Zancadas con mancuernas",
            description: "Da un paso largo hacia adelante. Baja la cadera hasta que ambas rodillas formen ángulos de 90 grados. La rodilla trasera casi toca el suelo. Empuja con el talón de la pierna delantera para volver o avanzar."
          },
          {
            id: "leg4",
            name: "Peso muerto rumano",
            description: "Con las rodillas ligeramente flexionadas (pero fijas), echa la cadera hacia atrás mientras bajas la barra o mancuernas rozando tus piernas. Baja hasta sentir un estiramiento fuerte en los femorales y sube empujando la cadera."
          }
        ]
      },
      {
        groupName: "Aislamientos",
        instruction: "Elige 2 ejercicios",
        exercises: [
          {
            id: "iso1",
            name: "Extensión de piernas",
            description: "Sentado, ajusta la máquina para que tu rodilla coincida con el eje. Extiende las piernas hasta que estén rectas y contrae los cuádriceps fuerte por un segundo. Baja lento, resistiendo el peso."
          },
          {
            id: "iso2",
            name: "Curl femoral sentado",
            description: "Asegura el cojín sobre los muslos para no levantarte. Flexiona las rodillas llevando los talones hacia abajo y atrás lo más posible. Controla el retorno para no perder tensión en los isquiosurales."
          },
          {
            id: "iso3",
            name: "Curl femoral acostado",
            description: "Tumbado boca abajo, mantén la cadera presionada contra el banco (evita arquear la espalda). Flexiona las rodillas llevando el rodillo hacia los glúteos y baja lentamente."
          },
          {
            id: "iso4",
            name: "Patada de glúteo en polea",
            description: "Con una tobillera en polea baja, inclina el cuerpo levemente adelante. Patea con la pierna hacia atrás y arriba, manteniendo la rodilla casi recta. Aprieta el glúteo en el punto máximo de extensión."
          }
        ]
      },
      {
        groupName: "Pantorrillas",
        instruction: "Elige 2 ejercicios",
        exercises: [
          {
            id: "cal1",
            name: "Elevaciones talón mancuernas",
            description: "De pie, con una mancuerna en mano o dos. Apóyate en algo para equilibrio. Sube los talones lo más alto posible y baja lentamente hasta sentir un estiramiento profundo en el gemelo."
          },
          {
            id: "cal2",
            name: "Elevaciones sentado",
            description: "En la máquina específica, coloca el cojín sobre los muslos. Al estar sentado con rodillas dobladas, trabajas el sóleo (músculo bajo el gemelo). Realiza repeticiones controladas con rango completo."
          },
          {
            id: "cal3",
            name: "Pantorrilla en prensa",
            description: "Coloca solo las puntas de los pies en el borde inferior de la plataforma. Empuja con los dedos para extender el tobillo y deja que el peso baje los talones lo máximo posible. Mantén rodillas semiflexionadas por seguridad."
          },
          {
            id: "cal4",
            name: "Máquina de pantorrilla",
            description: "En máquina de pie, mantén el cuerpo recto y core firme. Baja los talones por debajo del nivel de la plataforma para un estiramiento máximo y sube explosivamente hasta ponerte de puntillas."
          }
        ]
      }
    ]
  },
  {
    id: 5,
    title: "DÍA 5 – UPPER BODY",
    subtitle: "Pecho · Espalda · Hombros",
    type: 'WORKOUT',
    groups: [
      {
        groupName: "Pecho",
        instruction: "Elige 2 ejercicios",
        exercises: [
          { id: "u1", name: "Press con mancuernas", description: "En banco plano, enfócate en bajar profundo para estirar el pectoral y subir haciendo fuerza con el pecho, no solo con los brazos. Mantén los pies firmes." },
          { id: "u2", name: "Press inclinado", description: "Con inclinación de 30-45°, este ejercicio llena la parte superior del pecho. Baja hasta el pecho alto y sube verticalmente sin chocar mancuernas." },
          { id: "u3", name: "Aperturas", description: "Movimiento de aislamiento. Abre los brazos controlando la bajada para rasgar fibras pectorales y cierra imaginando que abrazas un barril." },
          { id: "u4", name: "Crossover", description: "Cruce de poleas para congestión final. Mantén el torso estable y cruza las muñecas al final del movimiento para una contracción máxima." }
        ]
      },
      {
        groupName: "Espalda",
        instruction: "Elige 2 ejercicios",
        exercises: [
          { id: "u5", name: "Jalón", description: "Jalón vertical para amplitud dorsal. Inicia el movimiento bajando los hombros (depresión escapular) y luego tira con los codos hacia abajo." },
          { id: "u6", name: "Remo polea", description: "Remo sentado para densidad. Mantén el pecho alto y tira hacia el ombligo, apretando la espalda media al final de cada repetición." },
          { id: "u7", name: "Remo mancuerna", description: "Apoyo tripode (mano y rodilla en banco). Tira llevando el codo hacia la cadera, sintiendo el trabajo unilateral del dorsal sin rotar el torso." },
          { id: "u8", name: "Pull-over", description: "El único ejercicio de espalda monoarticular. Mantén los brazos semirrígidos y lleva la barra de arriba a los muslos usando los dorsales como palanca." }
        ]
      },
      {
        groupName: "Hombros",
        instruction: "Elige 2 ejercicios",
        exercises: [
          { id: "u9", name: "Press hombro", description: "Press militar con mancuernas o barra. Core fuerte, empuja el peso sobre la cabeza sin arquear la espalda baja excesivamente." },
          { id: "u10", name: "Elevaciones laterales", description: "Dale amplitud al hombro. Sube los brazos hacia los lados con control, evitando el impulso de las piernas o espalda." },
          { id: "u11", name: "Elevaciones en polea", description: "Lateral en polea para tensión continua. Cruza el cable por detrás o delante y eleva hasta la horizontal del hombro." },
          { id: "u12", name: "Press Arnold", description: "Variación completa que trabaja las tres cabezas del deltoides. Inicia palmas hacia ti, termina palmas al frente." }
        ]
      }
    ]
  },
  {
    id: 6,
    title: "DÍA 6 – PIERNAS + BRAZOS",
    subtitle: "Full Leg · Bíceps · Tríceps",
    type: 'WORKOUT',
    variants: [
      {
        id: 'gym',
        label: 'GYM (PESAS)',
        groups: [
          {
            groupName: "Pierna Compuesta",
            instruction: "Elige 1 ejercicio",
            exercises: [
              { id: "pa1", name: "Sentadilla Goblet", description: "Sentadilla profunda sujetando peso al pecho. Ideal para mejorar la técnica y movilidad de cadera mientras trabajas cuádriceps y glúteos." },
              { id: "pa2", name: "Prensa", description: "Carga peso de forma segura. Coloca los pies en medio de la plataforma y baja profundo sin que se levante el sacro del respaldo." },
              { id: "pa3", name: "Zancadas", description: "Caminando o estáticas. Mantén el torso erguido y asegúrate de que la rodilla delantera no se meta hacia adentro al bajar." },
              { id: "pa4", name: "Peso muerto rumano", description: "Enfocado en isquios y glúteos. Mantén la espalda neutra y baja solo hasta donde tu flexibilidad te permita sin doblar la columna." }
            ]
          },
          {
            groupName: "Pierna Aislamiento",
            instruction: "Elige 2 ejercicios",
            exercises: [
              { id: "pa5", name: "Extensión de piernas", description: "Aísla tus cuádriceps. Sube explosivo, aguanta un segundo arriba apretando el muslo y baja en 3 segundos." },
              { id: "pa6", name: "Curl femoral", description: "Ya sea acostado o sentado, enfócate en doblar la rodilla con fuerza usando la parte posterior del muslo." },
              { id: "pa7", name: "Curl sentado", description: "La posición sentada estira más los isquios en el origen, permitiendo una contracción muy potente." },
              { id: "pa8", name: "Patada glúteo", description: "Extensión de cadera en máquina o polea. Mantén la pierna activa y aprieta el glúteo en la cima del movimiento." }
            ]
          },
          {
            groupName: "Bíceps",
            instruction: "Elige 2 ejercicios",
            exercises: [
              { id: "pa9", name: "Curl mancuernas", description: "El clásico. Evita balancear el cuerpo. Si las últimas repeticiones cuestan, hazlas alternas pero mantén la forma estricta." },
              { id: "pa10", name: "Curl alterno", description: "Concentración total en cada brazo. Gira la muñeca al subir para involucrar ambas funciones del bíceps." },
              { id: "pa11", name: "Curl polea", description: "Mantén los codos pegados a las costillas. La polea te da resistencia uniforme desde abajo hasta arriba." },
              { id: "pa12", name: "Curl martillo", description: "Agarre neutro (como sosteniendo un martillo). Trabaja el grosor del brazo y el antebrazo. Sube hacia el hombro opuesto o recto." }
            ]
          },
          {
            groupName: "Tríceps",
            instruction: "Elige 1 ejercicio",
            exercises: [
              { id: "pa13", name: "Extensión polea", description: "Codos fijos. Empuja hacia abajo y separa ligeramente las manos o cuerda al final para apretar más." },
              { id: "pa14", name: "Cuerna (Copa)", description: "Sujeta una mancuerna con dos manos tras la nuca. Extiende los brazos hacia el techo. Cuidado con no golpearte la cabeza." },
              { id: "pa15", name: "Extensión overhead", description: "En polea o máquina, extiende los brazos por encima de la cabeza. Estira la cabeza larga del tríceps para mayor volumen." },
              { id: "pa16", name: "Kickbacks", description: "Patada trasera con mancuerna o polea. Excelente para finalizar y congestionar el tríceps con poco peso y alta repetición." }
            ]
          }
        ]
      },
      {
        id: 'home',
        label: 'CASA (SIN PESAS)',
        groups: [
          {
            groupName: "Pierna Compuesta",
            instruction: "Elige 1 ejercicio",
            exercises: [
              { id: "h_leg1", name: "Sentadilla Búlgara", description: "Apoya el empeine de un pie en un sofá o silla detrás de ti. Baja la rodilla trasera hacia el suelo manteniendo el torso recto. Brutal para cuádriceps y glúteo." },
              { id: "h_leg2", name: "Sentadillas con Salto", description: "Baja en sentadilla controlada y sube con máxima potencia despegando del suelo. Amortigua la caída suavemente. Ideal para potencia." },
              { id: "h_leg3", name: "Zancadas Caminando", description: "Da pasos largos por el pasillo. La rodilla trasera casi toca el suelo. Mantén el equilibrio y el torso erguido en cada paso." },
              { id: "h_leg4", name: "Step-up (Subida a silla)", description: "Coloca un pie en una silla estable. Sube usando SOLO la fuerza de la pierna de arriba, intenta no impulsarte con la pierna del suelo." }
            ]
          },
          {
            groupName: "Pierna Aislamiento",
            instruction: "Elige 2 ejercicios",
            exercises: [
              { id: "h_iso1", name: "Puente Glúteo (1 Pierna)", description: "Tumbado boca arriba, una pierna al aire. Empuja el suelo con el talón de la otra pierna hasta alinear cadera y rodilla. Sostén 2 seg arriba." },
              { id: "h_iso2", name: "Deslizamiento Femoral", description: "Túmbate en suelo liso con calcetines (o toalla bajo pies). Levanta la cadera y desliza los talones lejos y tráelos de vuelta al glúteo." },
              { id: "h_iso3", name: "Elevación de talones (Unilateral)", description: "Apoya la punta de un pie en un escalón o libro grueso. Baja el talón al máximo para estirar y sube explosivo. Equilibrio con la pared." },
              { id: "h_iso4", name: "Patada Glúteo (Cuadrupedia)", description: "En cuatro patas, patea hacia el techo manteniendo la rodilla doblada a 90 grados. Aprieta el glúteo en el punto más alto." }
            ]
          },
          {
            groupName: "Bíceps (Casa)",
            instruction: "Elige 2 ejercicios",
            exercises: [
              { id: "h_bic1", name: "Curl con Mochila", description: "Llena una mochila con libros o botellas. Sujétala del asa superior o correas y realiza curls estrictos sin balancear." },
              { id: "h_bic2", name: "Curl Martillo (Botellas)", description: "Toma dos botellas de agua grandes (o garrafas). Sube con los pulgares apuntando arriba. Movimiento lento para compensar el menor peso." },
              { id: "h_bic3", name: "Curl Toalla (Isométrico)", description: "Pasa una toalla bajo tu pie/muslo. Tira de los extremos hacia arriba con máxima fuerza mientras tu pierna resiste hacia abajo. Aguanta 20seg." },
              { id: "h_bic4", name: "Chin-ups (o Tracción mesa)", description: "Si tienes barra, haz dominadas supinas. Si no, túmbate bajo una mesa robusta, agárrate al borde y tracciona el pecho hacia ella." }
            ]
          },
          {
            groupName: "Tríceps (Casa)",
            instruction: "Elige 1 ejercicio",
            exercises: [
              { id: "h_tri1", name: "Fondos en Silla (Dips)", description: "Manos en el borde de una silla, pies en el suelo o elevados en otra. Baja hasta que codos formen 90°. Torso cerca de la silla." },
              { id: "h_tri2", name: "Flexiones Diamante", description: "Flexiones con manos juntas formando un diamante bajo el pecho. Al bajar, los codos rozan las costillas. Enfoca todo en el tríceps." },
              { id: "h_tri3", name: "Extensión Pared", description: "Manos en la pared a la altura de la cara. Dobla codos para acercar la frente a la pared y empuja. Aléjate más para más dificultad." },
              { id: "h_tri4", name: "Patada Tríceps (Botella)", description: "Inclínate apoyado en mesa. Con una botella, extiende el brazo hacia atrás bloqueando el codo y aprieta fuerte." }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 7,
    title: "DÍA 7 – DESCANSO",
    subtitle: "Relax Total",
    type: 'REST',
    quote: "El músculo crece cuando descansas 💪. Hidrátate y prepárate para la próxima semana."
  }
];