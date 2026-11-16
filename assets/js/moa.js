// Qué hacen los productos de cada grupo de modo de acción, en una frase (pedido de Cristóbal, 10-11-2026: «es muy
// importante que en las categorías de FRAC 3 o cualquiera que sea pongas esa pequeña descripción de qué hacen los
// productos»). Reescritas el 11-11-2026 para que se entiendan solas («Frena la fabricación de aminoácidos en otro
// punto no me sirve de mucho»): qué bloquean, en qué parte de la plaga y qué le pasa.
// Va en el título de cada grupo del buscador, en el texto al pasar el mouse por un código y en el inicio.
// Escrito a mano desde las listas oficiales (FRAC Code List 2024, IRAC MoA Classification 11.5 y su lista de
// nematicidas 2.2, HRAC MoA Classification 2024), no desde la base. Están todos los grupos del catálogo (11-11-2026).
// Si llega un código nuevo sin frase, el sitio no muestra descripción (nunca se inventa): agregarlo aquí.

const MULTISITIO = 'casi no genera resistencia';
const DEFENSAS = 'No ataca al hongo: activa las defensas propias de la planta';

export const QUE_HACE = {
  // ---------- Fungicidas y bactericidas ----------
  'FRAC 1': 'Impide que las células del hongo se dividan: deja de crecer',
  'FRAC 2': 'Descontrola el manejo del agua en las células del hongo: las hifas se hinchan y revientan',
  'FRAC 3': 'Impide que el hongo fabrique ergosterol, pieza clave de su membrana: la célula se deforma y muere',
  'FRAC 4': 'Frena la fabricación del ARN del mildiú, Phytophthora y Pythium: dejan de crecer',
  'FRAC 5': 'Impide que el hongo fabrique ergosterol para su membrana, en pasos distintos a los del FRAC 3',
  'FRAC 7': 'Corta la respiración del hongo en la mitocondria (complejo II): se queda sin energía',
  'FRAC 8': 'Frena la fabricación del ADN y ARN del oídio',
  'FRAC 9': 'Frena la fabricación de metionina (un aminoácido) y de las enzimas con que el hongo pudre el tejido',
  'FRAC 11': 'Corta la respiración del hongo en la mitocondria (complejo III, sitio Qo): se queda sin energía',
  'FRAC 12': 'Descontrola el manejo del agua en las células del hongo (otro punto que el FRAC 2): las hifas revientan',
  'FRAC 13': 'Bloquea las señales con que el oídio germina y entra a la hoja',
  'FRAC 14': 'Daña las grasas de la membrana del hongo (Botrytis, Rhizoctonia, Sclerotinia)',
  'FRAC 17': 'Frena la fabricación de ergosterol de la membrana en otro paso; contra Botrytis y Monilinia',
  'FRAC 20': 'Impide que las células del hongo se dividan; contra Rhizoctonia',
  'FRAC 21': 'Corta la respiración del hongo en la mitocondria (complejo III, sitio Qi, distinto del FRAC 11)',
  'FRAC 22': 'Desarma el esqueleto interno de las células del mildiú: no pueden dividirse',
  'FRAC 24': 'Antibiótico: frena la fabricación de proteínas del hongo o la bacteria',
  'FRAC 25': 'Antibiótico: frena la fabricación de proteínas de la bacteria',
  'FRAC 27': 'Detiene al mildiú y al tizón en los primeros días de la infección; FRAC no sabe del todo cómo',
  'FRAC 28': 'Daña la membrana del mildiú, Phytophthora y Pythium: sus células pierden su contenido',
  'FRAC 29': 'Desconecta la respiración del hongo: produce energía pero no la puede usar',
  'FRAC 32': 'Frena la fabricación del ADN y ARN de hongos del suelo (Pythium, Fusarium)',
  'FRAC 38': 'Corta la producción de energía del hongo del pie negro del trigo',
  'FRAC 39': 'Corta la respiración del hongo en la mitocondria (complejo I): se queda sin energía',
  'FRAC 40': 'Impide que el mildiú fabrique su pared celular: la célula revienta',
  'FRAC 41': 'Antibiótico: frena la fabricación de proteínas de la bacteria',
  'FRAC 43': 'Desarma el esqueleto interno de las células del mildiú y Phytophthora',
  'FRAC 45': 'Corta la respiración del mildiú en la mitocondria (complejo III, otro sitio): se queda sin energía',
  'FRAC 49': 'Bloquea la proteína que mueve las grasas dentro de las células del mildiú y Phytophthora',
  'FRAC 50': 'Desordena el esqueleto interno del oídio: no logra entrar a la hoja',
  'FRAC M01': `Cobre: daña muchas proteínas del hongo y la bacteria a la vez; ${MULTISITIO}`,
  'FRAC M02': `Azufre: daña la respiración del hongo en muchos puntos a la vez; ${MULTISITIO}`,
  'FRAC M03': `Ataca muchas enzimas del hongo a la vez; ${MULTISITIO}`,
  'FRAC M04': `Ataca muchas enzimas del hongo a la vez; ${MULTISITIO}`,
  'FRAC M05': `Ataca muchas enzimas del hongo a la vez; ${MULTISITIO}`,
  'FRAC M07': `Rompe las membranas del hongo en muchos puntos; ${MULTISITIO}`,
  'FRAC BM01': 'Extracto de planta: daña las membranas del hongo y activa las defensas de la planta',
  'FRAC BM02': 'Microorganismo benéfico: le quita espacio y alimento al hongo, lo ataca o produce antibióticos',
  'FRAC P01': DEFENSAS,
  'FRAC P04': DEFENSAS,
  'FRAC P05': DEFENSAS,
  'FRAC P06': DEFENSAS,
  'FRAC P07': 'Activa las defensas de la planta y frena directamente al mildiú y Phytophthora; sube por la savia',
  'FRAC U06': 'Contra oídio; FRAC aún no sabe cómo actúa',
  'FRAC U13': 'Contra oídio; FRAC aún no sabe cómo actúa',
  'FRAC NC': 'FRAC no lo clasifica (aceites, bicarbonato, ácidos y extractos naturales): actúa por contacto',
  // ---------- Insecticidas, acaricidas y nematicidas ----------
  'IRAC 1': 'Bloquea la enzima que apaga la señal de los nervios: el insecto tiembla, se paraliza y muere',
  'IRAC 2': 'Bloquea el freno de los nervios (canal de cloro): el insecto queda sobreexcitado y muere',
  'IRAC 3': 'Deja abiertos los canales de sodio de los nervios: el insecto cae al tiro (efecto de volteo)',
  'IRAC 4': 'Imita a la acetilcolina en los nervios y los satura: el insecto se paraliza; sobre todo contra chupadores',
  'IRAC 5': 'Sobreexcita los nervios por un sitio distinto al del IRAC 4: el insecto se paraliza',
  'IRAC 6': 'Abre los canales de cloro de nervios y músculos: el insecto o ácaro se paraliza y deja de comer',
  'IRAC 7': 'Imita la hormona juvenil: el insecto no llega a adulto ni se reproduce',
  'IRAC 8': 'Fumigante: ataca muchos puntos a la vez',
  'IRAC 9': 'Daña el órgano del equilibrio: el pulgón o la mosquita blanca deja de comer al tiro',
  'IRAC 10': 'Frena el desarrollo de huevos y ácaros jóvenes; no mata adultos',
  'IRAC 11': 'Toxina de Bacillus thuringiensis: perfora el intestino de la larva, que deja de comer y muere',
  'IRAC 12': 'Frena la fabricación de energía del ácaro: muere en unos días',
  'IRAC 13': 'Desconecta la respiración: el insecto produce energía pero no la puede usar',
  'IRAC 14': 'Bloquea la transmisión entre nervios: el insecto se paraliza y deja de comer',
  'IRAC 15': 'Impide que la larva fabrique quitina: muere al mudar',
  'IRAC 16': 'Impide que las ninfas de chanchitos y mosquitas blancas fabriquen quitina: mueren al mudar',
  'IRAC 17': 'Altera la muda de larvas de moscas y minadores: no llegan a adulto',
  'IRAC 18': 'Imita la hormona de la muda: la larva muda antes de tiempo y muere; contra polillas',
  'IRAC 20': 'Corta la respiración del ácaro en la mitocondria (complejo III)',
  'IRAC 21': 'Corta la respiración del ácaro o insecto en la mitocondria (complejo I)',
  'IRAC 22': 'Bloquea los canales de sodio de los nervios: el insecto se paraliza y deja de comer',
  'IRAC 23': 'Frena la fabricación de grasas: mata huevos y estados jóvenes y baja la postura de las hembras',
  'IRAC 24': 'Fosfina: gas que corta la respiración; para fumigar granos y bodegas',
  'IRAC 25': 'Corta la respiración del ácaro en la mitocondria (complejo II)',
  'IRAC 28': 'Descontrola los músculos: el insecto se contrae, deja de comer al tiro y muere',
  'IRAC 29': 'Daña el órgano del equilibrio por un sitio distinto al del IRAC 9: el insecto deja de comer',
  'IRAC 30': 'Bloquea el freno de los nervios en un sitio distinto al del IRAC 2: el insecto queda sobreexcitado',
  'IRAC 31': 'Virus que enferma solo a las larvas de ciertas polillas (ej. polilla de la manzana)',
  'IRAC UN': 'IRAC aún no sabe cómo actúa',
  'IRAC UNB': 'Bacteria (no Bt) que enferma al insecto; IRAC no sabe del todo cómo actúa',
  'IRAC UNE': 'Aceite o extracto de planta: actúa por contacto, asfixia o repele',
  'IRAC UNF': 'Hongo que infecta al insecto: germina sobre él, lo penetra y lo mata en días',
  'IRAC UNM': 'Aceite mineral: tapa los poros por donde respira el insecto o ácaro y lo asfixia',
  'IRAC N-UN': 'Nematicida; IRAC aún no sabe cómo actúa',
  'IRAC N-UNX': 'Fumigante del suelo: ataca muchos puntos a la vez (nematodos, hongos e insectos)',
  'IRAC N-UNB': 'Bacteria que enferma a los nematodos',
  'IRAC N-UNF': 'Hongo que parasita los huevos y las hembras de los nematodos',
  'IRAC N-UNE': 'Extracto de planta que daña a los nematodos',
  // ---------- Herbicidas ----------
  'HRAC 0': 'HRAC aún no sabe cómo actúa',
  'HRAC 1': 'Impide que la maleza fabrique sus grasas: solo mata gramíneas (ballica, avenilla, pasto)',
  'HRAC 2': 'Impide que la maleza fabrique 3 aminoácidos (enzima ALS): deja de crecer y muere en 1 a 3 semanas',
  'HRAC 3': 'Impide que las células de la raíz se dividan: la semilla germina pero la plántula no prospera',
  'HRAC 4': 'Imita la hormona de crecimiento: la maleza de hoja ancha se tuerce, se deforma y muere',
  'HRAC 5': 'Corta la fotosíntesis (fotosistema II): la hoja se pone amarilla y se seca',
  'HRAC 6': 'Corta la fotosíntesis (fotosistema II, otro sitio): quema la hoja en pocos días',
  'HRAC 9': 'Impide que la maleza fabrique 3 aminoácidos (enzima EPSPS): baja hasta la raíz y la mata entera',
  'HRAC 10': 'Impide que la maleza use el nitrógeno: se acumula amonio y la hoja se quema',
  'HRAC 12': 'Impide que la maleza fabrique carotenos: el sol destruye su clorofila y queda blanca',
  'HRAC 13': 'Impide que la maleza fabrique carotenos (otro paso): queda blanca y muere',
  'HRAC 14': 'Bloquea la enzima PPO: con el sol se rompen las membranas y la hoja se quema en horas',
  'HRAC 15': 'Impide que la plántula fabrique sus ceras y grasas: la semilla germina pero no logra emerger',
  'HRAC 18': 'Impide que la maleza fabrique ácido fólico: deja de crecer',
  'HRAC 22': 'Desvía la energía de la fotosíntesis (fotosistema I): quema todo el tejido verde en horas',
  'HRAC 23': 'Desordena la división de las células: la planta deja de crecer; también frena la brotación de papas',
  'HRAC 27': 'Bloquea la enzima HPPD: la maleza no fabrica carotenos, queda blanca y muere',
  'HRAC 29': 'Impide que la plántula fabrique celulosa para sus paredes: no logra emerger',
  'HRAC 32': 'Impide que la maleza fabrique carotenos (otro paso): queda blanca y muere',
  'HRAC 34': 'Impide que la maleza fabrique carotenos (otro paso): queda blanca y muere',
};

// Versión breve (unas pocas palabras) para el título de cada grupo del buscador (Cristóbal, 11-11-2026: «una breve
// descripción de qué hacen… menos tedioso»). La frase completa sigue en QUE_HACE (al pasar el mouse por el código).
const CONTACTO = 'Ataca muchos puntos a la vez';
const DEFENSAS_BREVE = 'Activa las defensas de la planta';
const BLANQUEA = 'Blanquea la maleza';
export const BREVE = {
  'FRAC 1': 'Impide que el hongo divida sus células',
  'FRAC 2': 'Hace reventar las células del hongo',
  'FRAC 3': 'Daña la membrana del hongo',
  'FRAC 4': 'Frena al mildiú y Phytophthora',
  'FRAC 5': 'Daña la membrana del hongo (otro paso)',
  'FRAC 7': 'Corta la respiración del hongo',
  'FRAC 8': 'Frena el ADN del oídio',
  'FRAC 9': 'Frena un aminoácido y las enzimas del hongo',
  'FRAC 11': 'Corta la respiración del hongo',
  'FRAC 12': 'Hace reventar las células del hongo',
  'FRAC 13': 'Impide que el oídio entre a la hoja',
  'FRAC 14': 'Daña las grasas de la membrana del hongo',
  'FRAC 17': 'Daña la membrana de Botrytis y Monilinia',
  'FRAC 20': 'Impide que Rhizoctonia divida sus células',
  'FRAC 21': 'Corta la respiración del hongo (otro sitio)',
  'FRAC 22': 'Impide que el mildiú divida sus células',
  'FRAC 24': 'Antibiótico contra hongos y bacterias',
  'FRAC 25': 'Antibiótico contra bacterias',
  'FRAC 27': 'Detiene al mildiú recién entrado',
  'FRAC 28': 'Daña la membrana del mildiú y Pythium',
  'FRAC 29': 'Desconecta la energía del hongo',
  'FRAC 32': 'Frena el ADN de hongos del suelo',
  'FRAC 38': 'Corta la energía del pie negro del trigo',
  'FRAC 39': 'Corta la respiración del hongo (complejo I)',
  'FRAC 40': 'Impide que el mildiú arme su pared',
  'FRAC 41': 'Antibiótico contra bacterias',
  'FRAC 43': 'Desarma las células del mildiú',
  'FRAC 45': 'Corta la respiración del mildiú',
  'FRAC 49': 'Bloquea el transporte de grasas del mildiú',
  'FRAC 50': 'Impide que el oídio entre a la hoja',
  'FRAC M01': 'Cobre: ataca muchos puntos a la vez',
  'FRAC M02': 'Azufre: ataca muchos puntos a la vez',
  'FRAC M03': CONTACTO,
  'FRAC M04': CONTACTO,
  'FRAC M05': CONTACTO,
  'FRAC M07': CONTACTO,
  'FRAC BM01': 'Extracto de planta contra hongos',
  'FRAC BM02': 'Microorganismo que le gana al hongo',
  'FRAC P01': DEFENSAS_BREVE,
  'FRAC P04': DEFENSAS_BREVE,
  'FRAC P05': DEFENSAS_BREVE,
  'FRAC P06': DEFENSAS_BREVE,
  'FRAC P07': 'Activa defensas y frena al mildiú',
  'FRAC U06': 'Contra oídio; acción no conocida',
  'FRAC U13': 'Contra oídio; acción no conocida',
  'FRAC NC': 'Sin grupo FRAC: actúa por contacto',
  'IRAC 1': 'Bloquea una enzima de los nervios',
  'IRAC 2': 'Sobreexcita los nervios',
  'IRAC 3': 'Volteo rápido: altera los nervios',
  'IRAC 4': 'Satura los nervios; contra chupadores',
  'IRAC 5': 'Sobreexcita los nervios (otro sitio)',
  'IRAC 6': 'Paraliza a insectos y ácaros',
  'IRAC 7': 'No deja que llegue a adulto',
  'IRAC 8': 'Fumigante: ataca muchos puntos',
  'IRAC 9': 'Deja de comer al tiro (pulgón, mosquita)',
  'IRAC 10': 'Mata huevos y ácaros jóvenes',
  'IRAC 11': 'Toxina Bt: la larva deja de comer',
  'IRAC 12': 'Corta la energía del ácaro',
  'IRAC 13': 'Desconecta la energía del insecto',
  'IRAC 14': 'Bloquea los nervios: deja de comer',
  'IRAC 15': 'La larva muere al mudar',
  'IRAC 16': 'Las ninfas mueren al mudar',
  'IRAC 17': 'Altera la muda de moscas y minadores',
  'IRAC 18': 'Muda antes de tiempo; contra polillas',
  'IRAC 20': 'Corta la respiración del ácaro',
  'IRAC 21': 'Corta la respiración del ácaro o insecto',
  'IRAC 22': 'Bloquea los nervios: se paraliza',
  'IRAC 23': 'Mata huevos y estados jóvenes',
  'IRAC 24': 'Gas para fumigar granos y bodegas',
  'IRAC 25': 'Corta la respiración del ácaro',
  'IRAC 28': 'Descontrola los músculos: deja de comer',
  'IRAC 29': 'Deja de comer al tiro',
  'IRAC 30': 'Sobreexcita los nervios (otro sitio)',
  'IRAC 31': 'Virus de las larvas de polillas',
  'IRAC UN': 'Acción no conocida',
  'IRAC UNB': 'Bacteria que enferma al insecto',
  'IRAC UNE': 'Aceite o extracto de planta',
  'IRAC UNF': 'Hongo que infecta al insecto',
  'IRAC UNM': 'Aceite mineral: asfixia al insecto',
  'IRAC N-UN': 'Nematicida de acción no conocida',
  'IRAC N-UNX': 'Fumigante del suelo',
  'IRAC N-UNB': 'Bacteria contra nematodos',
  'IRAC N-UNF': 'Hongo contra nematodos',
  'IRAC N-UNE': 'Extracto de planta contra nematodos',
  'HRAC 0': 'Acción no conocida',
  'HRAC 1': 'Mata gramíneas',
  'HRAC 2': 'Frena 3 aminoácidos de la maleza',
  'HRAC 3': 'La raíz de la plántula no crece',
  'HRAC 4': 'Hormona: la hoja ancha se tuerce',
  'HRAC 5': 'Corta la fotosíntesis',
  'HRAC 6': 'Corta la fotosíntesis (otro sitio)',
  'HRAC 9': 'Baja hasta la raíz y mata entera',
  'HRAC 10': 'Quema la hoja',
  'HRAC 12': BLANQUEA,
  'HRAC 13': BLANQUEA,
  'HRAC 14': 'Quema la hoja con el sol',
  'HRAC 15': 'La plántula no logra emerger',
  'HRAC 18': 'Frena el crecimiento de la maleza',
  'HRAC 22': 'Quema el tejido verde en horas',
  'HRAC 23': 'Frena el crecimiento; antibrotante',
  'HRAC 27': BLANQUEA,
  'HRAC 29': 'La plántula no logra emerger',
  'HRAC 32': BLANQUEA,
  'HRAC 34': BLANQUEA,
};

// Productos sin código de FRAC, IRAC ni HRAC: qué son (moa_clasificacion.tipo). corto: lo que dice el chip; el orden
// es el de los grupos al final de la tabla.
export const TIPOS = {
  regulador: { corto: 'Regulador', breve: 'Actúa sobre la planta, no sobre plagas', nombre: 'Reguladores de crecimiento', texto: 'Actúan sobre la planta (cuaja, calibre, raleo, brotación o madurez); no tienen código de rotación' },
  feromona: { corto: 'Feromona', breve: 'Confunde a los machos o atrae a la plaga', nombre: 'Feromonas y atrayentes', texto: 'Confunden a los machos para que no encuentren a las hembras (confusión sexual) o atraen a la plaga' },
  biologico: { corto: 'Biológico', breve: 'Organismo que parasita a la plaga', nombre: 'Control biológico', texto: 'Organismo benéfico que parasita y mata a la plaga' },
  molusquicida: { corto: 'Molusquicida', breve: 'Contra caracoles y babosas', nombre: 'Molusquicidas', texto: 'Daña las glándulas de mucus de caracoles y babosas: se deshidratan' },
  rodenticida: { corto: 'Anticoagulante', breve: 'Contra ratas y ratones', nombre: 'Rodenticidas anticoagulantes', texto: 'Impiden que la sangre coagule: el roedor muere a los pocos días' },
  desinfectante: { corto: 'Desinfectante', breve: 'Destruye hongos y bacterias por contacto', nombre: 'Desinfectantes', texto: 'Oxidan y destruyen hongos y bacterias por contacto' },
  postcosecha: { corto: 'Postcosecha', breve: 'Evita el escaldado en guarda', nombre: 'Antioxidantes de postcosecha', texto: 'Evitan el escaldado de manzanas y peras en guarda' },
  bioestimulante: { corto: 'Bioestimulante', breve: 'Ayuda a la planta; no controla plagas', nombre: 'Nutrientes y bioestimulantes', texto: 'Ayudan a la planta a crecer o a defenderse; no controlan plagas' },
  coadyuvante: { corto: 'Coadyuvante', breve: 'Mejora el mojado y la adherencia', nombre: 'Coadyuvantes', texto: 'Mejoran el mojado, la adherencia o la penetración del producto que acompañan' },
  protector: { corto: 'Protector', breve: 'Protege al cultivo del herbicida', nombre: 'Protectores del cultivo', texto: 'Evitan que el herbicida dañe al cultivo; no controlan malezas' },
  aditivo: { corto: 'Aditivo', breve: 'Parte de la fórmula', nombre: 'Aditivos', texto: 'Parte de la fórmula (amargante o sinergista); no controlan plagas' },
  preservante: { corto: 'Preservante', breve: 'Protege la madera', nombre: 'Preservantes de madera', texto: 'Impiden que hongos e insectos dañen la madera' },
  biocida: { corto: 'Biocida', breve: 'Para aguas y productos industriales', nombre: 'Biocidas industriales', texto: 'Evitan hongos y bacterias en aguas y productos industriales' },
  no_clasificado: { corto: 'Sin código', breve: 'Ningún comité lo clasifica', nombre: 'Sin código oficial', texto: 'Ningún comité (FRAC, IRAC, HRAC) lo clasifica' },
};
export const ORDEN_TIPOS = Object.keys(TIPOS);

// Clave de grupo para un producto sin código: «tipo:regulador».
export const claveTipo = (t) => `tipo:${t}`;
export const tipoDeClave = (k) => (String(k).startsWith('tipo:') ? String(k).slice(5) : null);

// Códigos que algunas etiquetas escriben raro y que son el mismo grupo. Desde el 11-11-2026 la base los une
// (moa_equivalencias); queda por si llega otro antes de agregarlo allí.
const ALIAS = { 'FRAC F-49': 'FRAC 49', 'HRAC 29 L': 'HRAC 29', 'HRAC I18': 'HRAC 18' };

// Familia del grupo, para agrupar, para las alertas de rotación y para los links a un código: en IRAC el modo de acción
// es el número y la letra es el subgrupo químico («IRAC 4A» e «IRAC 4D» son el grupo 4; «IRAC 3» = «IRAC 3A»).
// La regla está escrita solo aquí (15-11-2026; antes había una copia en db.js y otra en ui.js).
export const familiaMoa = (k) => String(k || '').replace(/^(IRAC \d+)[A-Z]$/, '$1');

// Comité de un código: «FRAC 3» → 'frac'. null si no es de FRAC, IRAC ni HRAC (tipos sin código, vacío).
// Para los colores, los dibujos y las secciones de cada comité.
export function comiteDe(clave) {
  const s = String(clave || '').split(' ')[0].toLowerCase();
  return s === 'frac' || s === 'irac' || s === 'hrac' ? s : null;
}

export function queHace(clave) {
  const t = tipoDeClave(clave);
  if (t) return TIPOS[t] ? TIPOS[t].texto : null;
  const f = familiaMoa(clave);
  return QUE_HACE[f] || QUE_HACE[ALIAS[f]] || null;
}

// Texto del chip y nombre del grupo, para códigos y tipos.
export function nombreClave(clave) {
  const t = tipoDeClave(clave);
  return t ? (TIPOS[t] ? TIPOS[t].corto : t) : clave;
}

// Frase breve de un código o tipo (título de grupo); si no hay, la completa.
export function breve(clave) {
  const t = tipoDeClave(clave);
  if (t) return TIPOS[t] ? TIPOS[t].breve : null;
  const f = familiaMoa(clave);
  return BREVE[f] || BREVE[ALIAS[f]] || queHace(clave);
}

// Sitio de acción (va en «Detalle»), según las listas oficiales: FRAC Code List 2024, IRAC MoA 11.5 y HRAC 2024.
// Va en la página de cada grupo (#/grupo/…).
const MULTI = 'Multisitio: actúa por contacto en muchos puntos';
const INDUCTOR = 'Inducción de las defensas de la planta';
export const SITIO = {
  'FRAC 1': 'β-tubulina (armado de microtúbulos en la mitosis)',
  'FRAC 2': 'Transducción de señal osmótica (MAP/histidina quinasa)',
  'FRAC 3': 'C14-desmetilasa de esteroles (CYP51): inhibidores de la desmetilación (DMI)',
  'FRAC 4': 'ARN polimerasa I',
  'FRAC 5': 'Δ14-reductasa y Δ8→Δ7-isomerasa de esteroles',
  'FRAC 7': 'Succinato deshidrogenasa (complejo II): SDHI',
  'FRAC 8': 'Adenosina desaminasa',
  'FRAC 9': 'Biosíntesis de metionina (propuesto)',
  'FRAC 11': 'Citocromo bc1, sitio Qo (complejo III): QoI',
  'FRAC 12': 'Transducción de señal osmótica (MAP/histidina quinasa)',
  'FRAC 13': 'Transducción de señales (sitio no conocido)',
  'FRAC 14': 'Peroxidación de lípidos (propuesto)',
  'FRAC 17': '3-ceto reductasa (desmetilación C4 de esteroles)',
  'FRAC 20': 'División celular (sitio no conocido)',
  'FRAC 21': 'Citocromo bc1, sitio Qi (complejo III): QiI',
  'FRAC 22': 'β-tubulina (armado de microtúbulos en la mitosis)',
  'FRAC 24': 'Síntesis de proteínas (ribosoma, inicio)',
  'FRAC 25': 'Síntesis de proteínas (ribosoma, término)',
  'FRAC 27': 'No conocido',
  'FRAC 28': 'Permeabilidad de la membrana celular (propuesto)',
  'FRAC 29': 'Desacoplante de la fosforilación oxidativa',
  'FRAC 32': 'Síntesis de ADN y ARN (propuesto)',
  'FRAC 38': 'Producción de ATP (propuesto)',
  'FRAC 39': 'Complejo I (NADH oxidorreductasa)',
  'FRAC 40': 'Celulosa sintasa',
  'FRAC 41': 'Síntesis de proteínas (ribosoma)',
  'FRAC 43': 'Proteínas tipo espectrina (deslocalización)',
  'FRAC 45': 'Complejo III, sitio Qo de unión de estigmatelina: QoSI',
  'FRAC 49': 'Proteína de unión a oxisterol (OSBP)',
  'FRAC 50': 'Actina y miosina (propuesto)',
  'FRAC M01': MULTI, 'FRAC M02': MULTI, 'FRAC M03': MULTI, 'FRAC M04': MULTI, 'FRAC M05': MULTI, 'FRAC M07': MULTI,
  'FRAC BM01': 'Extractos de plantas: varios efectos',
  'FRAC BM02': 'Microorganismos: competencia, parasitismo, antibiosis y defensas de la planta',
  'FRAC P01': INDUCTOR, 'FRAC P04': INDUCTOR, 'FRAC P05': INDUCTOR, 'FRAC P06': INDUCTOR,
  'FRAC P07': 'Inducción de defensas y acción directa sobre oomicetos (fosfonatos)',
  'FRAC U06': 'No conocido', 'FRAC U13': 'No conocido',
  'FRAC NC': 'No clasificado por FRAC',
  'IRAC 1': 'Acetilcolinesterasa',
  'IRAC 2': 'Canal de cloro activado por GABA (bloqueadores)',
  'IRAC 3': 'Canal de sodio (moduladores)',
  'IRAC 4': 'Receptor nicotínico de acetilcolina (moduladores competitivos)',
  'IRAC 5': 'Receptor nicotínico de acetilcolina (sitio alostérico I)',
  'IRAC 6': 'Canal de cloro activado por glutamato (moduladores alostéricos)',
  'IRAC 7': 'Receptor de hormona juvenil (mímicos)',
  'IRAC 8': 'Inhibidores no específicos (multisitio)',
  'IRAC 9': 'Canales TRPV del órgano cordotonal',
  'IRAC 10': 'Inhibidores del crecimiento de ácaros (CHS1)',
  'IRAC 11': 'Membranas del intestino medio (toxinas de Bacillus thuringiensis)',
  'IRAC 12': 'ATP sintasa mitocondrial',
  'IRAC 13': 'Desacoplante del gradiente de protones',
  'IRAC 14': 'Bloqueadores del canal del receptor nicotínico',
  'IRAC 15': 'Quitina sintasa 1 (CHS1)',
  'IRAC 16': 'Biosíntesis de quitina tipo 1 (hemípteros)',
  'IRAC 17': 'Disruptores de la muda (dípteros)',
  'IRAC 18': 'Receptor de ecdisona (agonistas)',
  'IRAC 20': 'Complejo III mitocondrial',
  'IRAC 21': 'Complejo I mitocondrial',
  'IRAC 22': 'Canal de sodio dependiente de voltaje (bloqueadores)',
  'IRAC 23': 'Acetil-CoA carboxilasa',
  'IRAC 24': 'Complejo IV mitocondrial',
  'IRAC 25': 'Complejo II mitocondrial',
  'IRAC 28': 'Receptor de rianodina (moduladores)',
  'IRAC 29': 'Órgano cordotonal (sitio no definido)',
  'IRAC 30': 'Canal de cloro activado por GABA (moduladores alostéricos)',
  'IRAC 31': 'Baculovirus: intestino medio de larvas de lepidópteros',
  'IRAC UN': 'No conocido', 'IRAC UNB': 'No conocido (bacterias)', 'IRAC UNE': 'No conocido (extractos y aceites)',
  'IRAC UNF': 'No conocido (hongos)', 'IRAC UNM': 'Acción física o mecánica',
  'IRAC N-UN': 'No conocido', 'IRAC N-UNX': 'Multisitio (fumigantes)', 'IRAC N-UNB': 'No conocido (bacterias)',
  'IRAC N-UNF': 'No conocido (hongos)', 'IRAC N-UNE': 'No conocido (extractos)',
  'HRAC 0': 'No conocido',
  'HRAC 1': 'Acetil-CoA carboxilasa (ACCasa)',
  'HRAC 2': 'Acetolactato sintasa (ALS)',
  'HRAC 3': 'Armado de microtúbulos',
  'HRAC 4': 'Mímicos de auxina',
  'HRAC 5': 'Fotosistema II, unión a serina 264',
  'HRAC 6': 'Fotosistema II, unión a histidina 215',
  'HRAC 9': 'EPSP sintasa',
  'HRAC 10': 'Glutamina sintetasa',
  'HRAC 12': 'Fitoeno desaturasa (PDS)',
  'HRAC 13': 'Desoxi-D-xilulosa fosfato sintasa (DXS)',
  'HRAC 14': 'Protoporfirinógeno oxidasa (PPO)',
  'HRAC 15': 'Síntesis de ácidos grasos de cadena muy larga (VLCFA)',
  'HRAC 18': 'Dihidropteroato sintasa (DHPS)',
  'HRAC 22': 'Desvío de electrones del fotosistema I',
  'HRAC 23': 'Organización de microtúbulos',
  'HRAC 27': 'Hidroxifenilpiruvato dioxigenasa (HPPD)',
  'HRAC 29': 'Síntesis de celulosa',
  'HRAC 32': 'Solanesil difosfato sintasa',
  'HRAC 34': 'Licopeno ciclasa',
};

export function sitio(clave) {
  const f = familiaMoa(clave);
  return SITIO[f] || SITIO[ALIAS[f]] || null;
}
