// Modo de acción de cada grupo, en dos puntos (Cristóbal, 27-11-2026, con un ejemplo del FRAC 3: «a todos los modos de
// acción hablar así… una descripción de cómo actúa y qué es, algo simple pero que se explique bien»):
//   1. qué bloquea y qué es eso (la pieza del hongo, insecto o maleza que deja de funcionar) y qué le pasa;
//   2. cómo entra y se mueve en la planta (contacto, translaminar, sistémico) y cuándo actúa (preventivo, curativo).
// El punto 1 es también la frase corta del grupo (al pasar el mouse por un código y en el inicio). Antes (10 y 11-11-2026)
// era una sola frase por grupo.
// Escrito a mano desde las listas oficiales (FRAC Code List 2024, IRAC MoA Classification 11.5 y su lista de
// nematicidas 2.2, HRAC MoA Classification 2024) y, para el punto 2, desde lo que se sabe del grupo y de los
// ingredientes que tiene el catálogo (27-11-2026): cuando el grupo no se comporta igual, se nombra el ingrediente.
// No es un dato de la etiqueta: la forma de uso de cada producto la da su etiqueta. No desde la base.
// Si llega un código nuevo sin texto, el sitio no muestra descripción (nunca se inventa): agregarlo aquí.

const MULTI_ENZIMAS = 'Ataca muchas enzimas del hongo a la vez (se une a sus grupos tiol); por eso casi no genera resistencia';
const MULTI_CONTACTO = 'Actúa por contacto: forma una capa protectora en la superficie y no entra a la planta; es solo preventivo, porque impide que germinen las esporas, y la lluvia y los brotes nuevos lo dejan sin cubrir';
const DEFENSAS = [
  'No ataca al patógeno: activa las defensas propias de la planta, como una vacuna, que fabrica sustancias contra hongos y bacterias y refuerza sus paredes',
  'La planta tarda unos días en responder: se aplica antes de la enfermedad, en forma preventiva',
];
const ANTIBIOTICO_SISTEMICO = 'Es sistémico: penetra y se mueve dentro de la planta; se usa contra bacterias, en forma preventiva o al comienzo de la infección';
const OIDIO_SIN_SITIO = 'Frena al oídio, pero FRAC aún no conoce su punto exacto de acción';
const CAROTENOS = 'sus carotenos, los pigmentos que protegen la clorofila del sol';

export const ACCION = {
  // ---------- Fungicidas y bactericidas ----------
  'FRAC 1': [
    'Se une a la tubulina, la proteína con que el hongo arma los «andamios» que reparten sus cromosomas al dividirse: sus células no se pueden dividir y el hongo deja de crecer',
    'Es sistémico: se absorbe y sube por la savia hacia hojas y brotes nuevos; protege y también frena infecciones recién empezadas (el tiabendazol se usa sobre todo en postcosecha)',
  ],
  'FRAC 2': [
    'Altera la señal con que el hongo controla el agua y las sales dentro de sus células (señal osmótica): las hifas se hinchan y revientan',
    'La iprodiona actúa por contacto y penetra poco; la procimidona penetra y se mueve algo dentro de la planta; es mejor preventivo, sobre todo contra Botrytis, Sclerotinia y Monilinia',
  ],
  'FRAC 3': [
    'Inhibe la biosíntesis del ergosterol, un componente clave de la membrana celular de los hongos',
    'Se absorbe por la planta y se trasloca de forma sistémica para frenar el desarrollo de hongos patógenos',
  ],
  'FRAC 4': [
    'Inhibe la fabricación del ARN ribosomal (ARN polimerasa I) del mildiú, Phytophthora y Pythium: dejan de fabricar proteínas y de crecer',
    'Es muy sistémico: entra por hojas y raíces y sube por la savia, protegiendo también los brotes nuevos; frena infecciones recién empezadas y, en el follaje, va en mezcla con un fungicida de contacto por su alto riesgo de resistencia',
  ],
  'FRAC 5': [
    'Inhibe otros pasos de la biosíntesis del ergosterol (distintos a los del FRAC 3), un componente clave de la membrana celular de los hongos',
    'Es sistémico: se absorbe y sube por la savia; se usa sobre todo contra oídio y royas de cereales',
  ],
  'FRAC 7': [
    'Bloquea la succinato deshidrogenasa (complejo II), una enzima de la respiración en la mitocondria, la «central de energía» de la célula: el hongo se queda sin energía, sus esporas no germinan y deja de crecer',
    'Penetra en la hoja y se mueve dentro de ella hacia los bordes y la punta (translaminar y por la savia, más o menos según el ingrediente); actúa mejor antes de la infección o al comienzo, y algunos se usan en la semilla',
  ],
  'FRAC 8': [
    'Inhibe la adenosina desaminasa, una enzima que el oídio necesita para fabricar su ADN y ARN: deja de crecer y de formar esporas',
    'Es sistémico: se absorbe por hojas y raíces, sube por la savia y pasa al otro lado de la hoja; actúa solo contra oídio, en forma preventiva y curativa',
  ],
  'FRAC 9': [
    'Inhibe la fabricación de metionina, un aminoácido esencial, y la salida de las enzimas con que el hongo disuelve y pudre el tejido: no logra entrar ni avanzar',
    'Penetra en la hoja y pasa al otro lado (translaminar); el ciprodinilo además sube por la savia; es mejor preventivo y se usa sobre todo contra Botrytis, Monilinia y venturia',
  ],
  'FRAC 11': [
    'Bloquea la respiración en la mitocondria (complejo III, sitio Qo), la «central de energía» de la célula: el hongo se queda sin energía y sus esporas no germinan',
    'Penetra en la hoja, se reparte por su superficie y pasa al otro lado (translaminar); la azoxistrobina además sube por la savia; es sobre todo preventivo, porque frena la germinación de las esporas',
  ],
  'FRAC 12': [
    'Altera la señal con que el hongo controla el agua y las sales en sus células, en otro punto que el FRAC 2: las esporas y las hifas se hinchan y revientan',
    'Actúa por contacto: queda en la superficie, penetra muy poco y dura bastante; es preventivo y se usa en el follaje, la semilla y la fruta en postcosecha',
  ],
  'FRAC 13': [
    'Interfiere las señales con que la espora del oídio reconoce la hoja: no logra germinar ni formar la estructura con que entra (apresorio)',
    'Se reparte por la superficie de la hoja, también como vapor, y su efecto dura; es solo preventivo y solo contra oídio',
  ],
  'FRAC 14': [
    'Daña las grasas de las membranas del hongo (peroxidación de lípidos): sus células se deforman y mueren',
    'Actúa por contacto, sin moverse por la savia; el tolclofós-metilo se usa en el suelo o la semilla contra Rhizoctonia, y el diclorán contra Botrytis, Rhizopus y Sclerotinia',
  ],
  'FRAC 17': [
    'Inhibe la 3-ceto reductasa, otro paso de la biosíntesis del ergosterol de la membrana del hongo: el tubo de germinación y el micelio dejan de crecer',
    'Queda en la superficie y penetra en la cera de la hoja y la fruta, con poco movimiento por la savia; se usa contra Botrytis, Monilinia y Sclerotinia, mejor en forma preventiva',
  ],
  'FRAC 20': [
    'Frena la división de las células de Rhizoctonia (FRAC aún no conoce el punto exacto): el hongo deja de crecer',
    'Actúa por contacto, sin moverse por la savia; se aplica al tubérculo semilla de papa o al suelo contra Rhizoctonia',
  ],
  'FRAC 21': [
    'Bloquea la respiración en la mitocondria (complejo III, sitio Qi, distinto del FRAC 11): el hongo se queda sin energía y sus esporas no germinan',
    'La ciazofamida actúa por contacto, se pega a la hoja y resiste la lluvia (contra mildiú y tizón); la fenpicoxamida y la florilpicoxamida penetran en la hoja y tienen además efecto curativo',
  ],
  'FRAC 22': [
    'Se une a la tubulina y desarma los «andamios» que la célula del hongo usa para dividirse: no puede crecer',
    'La zoxamida actúa por contacto, se pega a la cera de la hoja y resiste la lluvia; el etaboxam penetra y se mueve dentro de la planta; se usan contra mildiú y Phytophthora, en forma preventiva',
  ],
  'FRAC 24': [
    'Antibiótico (kasugamicina): bloquea el ribosoma, la «fábrica» de proteínas de la bacteria o el hongo, cuando empieza a armarlas',
    'Es sistémico: se absorbe y se mueve dentro de la planta; protege y frena infecciones recién empezadas de bacterias y algunos hongos',
  ],
  'FRAC 25': [
    'Antibiótico (estreptomicina, gentamicina): bloquea el ribosoma, la «fábrica» de proteínas de la bacteria, que deja de multiplicarse',
    ANTIBIOTICO_SISTEMICO,
  ],
  'FRAC 27': [
    'Detiene al mildiú y al tizón en los primeros días de la infección; FRAC aún no sabe del todo cómo',
    'Penetra rápido en la hoja y se mueve cerca de donde cae; tiene efecto curativo (frena infecciones de 1 a 2 días) pero dura poco, por eso suele ir mezclado con un fungicida de contacto',
  ],
  'FRAC 28': [
    'Altera la membrana de las células del mildiú, Phytophthora y Pythium (es lo que propone FRAC): pierden su contenido y dejan de crecer',
    'Es sistémico: entra por raíces y hojas y sube por la savia; se aplica al riego o al suelo contra la caída de plántulas, o al follaje contra mildiú',
  ],
  'FRAC 29': [
    'Desacopla la respiración del hongo: la mitocondria trabaja, pero no logra producir energía utilizable (ATP)',
    'Actúa por contacto, sin moverse por la savia, y es preventivo; el fluazinam se usa contra tizón, Botrytis y Sclerotinia, y el meptildinocap contra oídio',
  ],
  'FRAC 32': [
    'Frena la fabricación del ADN y el ARN de hongos del suelo como Pythium, Fusarium y Aphanomyces (es lo que propone FRAC)',
    'Es sistémico: entra por la raíz y se mueve dentro de la planta; se aplica al suelo, al riego o a la semilla contra la caída de plántulas',
  ],
  'FRAC 38': [
    'Corta la producción de energía (ATP) del hongo del pie negro del trigo (es lo que propone FRAC)',
    'Se aplica a la semilla: protege la raíz de la plántula del hongo que está en el suelo',
  ],
  'FRAC 39': [
    'Bloquea la respiración en la mitocondria (complejo I, el primer paso de la cadena que produce energía): el hongo se queda sin energía',
    'Actúa por contacto, sin moverse por la savia, y es preventivo; la fenazaquina además controla ácaros (IRAC 21)',
  ],
  'FRAC 40': [
    'Inhibe la celulosa sintasa, la enzima con que el mildiú y Phytophthora arman la pared de sus células: la pared queda débil y la célula revienta',
    'Penetra en la hoja y pasa al otro lado (translaminar), y se pega a la cera, por lo que resiste la lluvia; es preventivo y con algo de efecto curativo',
  ],
  'FRAC 41': [
    'Antibiótico (oxitetraciclina): bloquea el ribosoma, la «fábrica» de proteínas de la bacteria, que deja de multiplicarse',
    ANTIBIOTICO_SISTEMICO,
  ],
  'FRAC 43': [
    'Desordena unas proteínas de soporte (tipo espectrina) de la membrana del mildiú y Phytophthora: la célula pierde su forma y se rompe',
    'Es sistémico: sube por la savia hacia los brotes nuevos y pasa al otro lado de la hoja; actúa en forma preventiva y curativa, también sobre las zoosporas',
  ],
  'FRAC 45': [
    'Bloquea la respiración del mildiú en la mitocondria (complejo III, en otro sitio que los FRAC 11 y 21): se queda sin energía',
    'Se pega a la cera de la hoja y penetra poco, por lo que resiste la lluvia; es preventivo: frena la germinación de las esporas y a las zoosporas',
  ],
  'FRAC 49': [
    'Bloquea la proteína OSBP, que reparte las grasas dentro de las células del mildiú y Phytophthora: no pueden armar sus membranas y dejan de crecer',
    'Es sistémico: penetra, sube por la savia hacia los brotes nuevos y pasa al otro lado de la hoja; actúa en dosis muy bajas, en forma preventiva y curativa',
  ],
  'FRAC 50': [
    'Desordena el esqueleto interno (actina) del oídio, según propone FRAC: sus hifas se deforman y no logra entrar a la hoja ni formar esporas',
    'Penetra en la hoja, pasa al otro lado y se reparte también como vapor; es preventivo, con algo de efecto curativo, y solo contra oídio',
  ],
  'FRAC M01': [
    'Cobre: se une a muchas proteínas y enzimas del hongo y la bacteria a la vez y las inactiva; por eso casi no genera resistencia',
    'Actúa por contacto: queda en la superficie y no entra a la planta; es solo preventivo, y la lluvia y los brotes nuevos lo dejan sin cubrir',
  ],
  'FRAC M02': [
    'Azufre: daña la respiración y otras funciones del hongo en muchos puntos a la vez; por eso casi no genera resistencia',
    'Actúa por contacto y también como vapor alrededor de la hoja (más con calor); no entra a la planta y es preventivo, sobre todo contra oídio',
  ],
  'FRAC M03': [MULTI_ENZIMAS, MULTI_CONTACTO],
  'FRAC M04': [MULTI_ENZIMAS, MULTI_CONTACTO],
  'FRAC M05': [MULTI_ENZIMAS, MULTI_CONTACTO],
  'FRAC M07': [
    'Dodina: rompe las membranas del hongo en muchos puntos, como un detergente',
    'Actúa sobre todo por contacto, con algo de penetración en la hoja; es preventivo y con algo de efecto curativo, sobre todo contra venturia',
  ],
  'FRAC BM01': [
    'Extracto de planta (como quillay, árbol de té o timol): daña la pared y las membranas del hongo y, en algunos casos, activa las defensas de la planta',
    'Actúa por contacto donde cae, sin moverse por la savia; es preventivo y dura poco en la hoja',
  ],
  'FRAC BM02': [
    'Microorganismo benéfico vivo (bacteria, hongo o levadura, como Bacillus o Trichoderma): le quita espacio y alimento al patógeno, lo parasita o produce sustancias que lo dañan; algunos activan las defensas de la planta',
    'Coloniza la superficie de la hoja, la flor, la fruta o la raíz y la protege desde ahí; es preventivo, porque necesita tiempo para instalarse antes que la enfermedad',
  ],
  'FRAC P01': DEFENSAS,
  'FRAC P04': DEFENSAS,
  'FRAC P05': DEFENSAS,
  'FRAC P06': DEFENSAS,
  'FRAC P07': [
    'Fosfonato: activa las defensas de la planta y además frena directamente el crecimiento del mildiú, Phytophthora y Pythium',
    'Es de los pocos que suben y bajan por la savia (sistémico en dos sentidos): llega a raíces, tronco y brotes nuevos; se aplica al follaje, al riego o al tronco',
  ],
  'FRAC U06': [
    OIDIO_SIN_SITIO,
    'Penetra en la hoja, pasa al otro lado y se reparte también como vapor; es preventivo y curativo, solo contra oídio',
  ],
  'FRAC U13': [
    OIDIO_SIN_SITIO,
    'Es sobre todo preventivo, con efecto largo, y solo contra oídio',
  ],
  'FRAC NC': [
    'No tiene un sitio de acción reconocido por FRAC: son ácidos orgánicos, bicarbonato, aceites y extractos cítricos que dañan al hongo por contacto (lo deshidratan, cambian la acidez o rompen sus células)',
    'Actúan solo donde caen, sin moverse dentro de la planta: necesitan buen mojamiento y su efecto dura poco',
  ],
  // ---------- Insecticidas, acaricidas y nematicidas ----------
  'IRAC 1': [
    'Inhibe la acetilcolinesterasa, la enzima que «apaga» la señal de los nervios: los nervios quedan disparando sin parar y el insecto tiembla, se paraliza y muere',
    'Actúa por contacto e ingestión, y varios también como vapor; algunos se mueven por la savia (dimetoato, acefato, oxamilo) y otros se aplican al suelo contra nematodos (cadusafós, etoprofós, fenamifós, fostiazato)',
  ],
  'IRAC 2': [
    'Bloquea el canal de cloro que funciona como «freno» de los nervios (receptor GABA): el insecto queda sobreexcitado, convulsiona y muere',
    'Actúa por contacto e ingestión; el fipronilo además se mueve algo por la savia y se usa en el suelo, la semilla o en cebos',
  ],
  'IRAC 3': [
    'Mantiene abiertos los canales de sodio de los nervios: el nervio queda descargando sin control y el insecto cae al tiro (efecto de volteo) y muere',
    'Actúa por contacto e ingestión y no se mueve dentro de la planta: controla solo donde cae, así que hay que cubrir bien la plaga',
  ],
  'IRAC 4': [
    'Se une a los receptores de acetilcolina de los nervios y los mantiene estimulados sin parar: el insecto se paraliza y muere',
    'La mayoría es sistémico: entra por hojas o raíces y sube por la savia, así que llega a los insectos chupadores (pulgones, mosquitas blancas, chanchitos) que se alimentan de ella; actúa por ingestión y contacto',
  ],
  'IRAC 5': [
    'Activa los receptores de acetilcolina de los nervios en un sitio distinto al del IRAC 4: el insecto queda sobreexcitado, se paraliza y muere',
    'Actúa sobre todo por ingestión y también por contacto; penetra en la hoja y pasa al otro lado (translaminar), por lo que alcanza a larvas de polillas, trips y minadores',
  ],
  'IRAC 6': [
    'Abre los canales de cloro de nervios y músculos: el insecto o ácaro se paraliza, deja de comer al tiro y muere en unos días',
    'Penetra en la hoja y queda guardado dentro de ella (translaminar), protegido del sol; desde ahí alcanza a ácaros, minadores y larvas que comen la hoja, sobre todo por ingestión',
  ],
  'IRAC 7': [
    'Imita la hormona juvenil del insecto: no completa su desarrollo, no llega a adulto ni se reproduce, y los huevos tratados no eclosionan',
    'Actúa por contacto e ingestión; el piriproxifeno además pasa al otro lado de la hoja (translaminar); no mata al tiro: su efecto se ve en las generaciones que vienen',
  ],
  'IRAC 8': [
    'Ataca muchos puntos del organismo a la vez (no tiene un sitio único); casi todos son fumigantes, gases que matan lo vivo que alcanzan',
    'Los fumigantes se aplican al suelo antes de plantar o en recintos cerrados: el gas se difunde y mata insectos, nematodos, hongos y semillas de malezas; la criolita, en cambio, actúa por ingestión sobre la hoja',
  ],
  'IRAC 9': [
    'Afecta los órganos del equilibrio y la audición del insecto (órganos cordotonales): pierde la coordinación, no puede clavar su estilete y deja de comer al tiro',
    'Es sistémico: se absorbe, sube por la savia y pasa al otro lado de la hoja, así que llega a pulgones y mosquitas blancas que la chupan; mueren de hambre en unos días',
  ],
  'IRAC 10': [
    'Frena el crecimiento de los ácaros (no los deja fabricar la quitina de su «cáscara»): los huevos no eclosionan y los ácaros jóvenes mueren al mudar; no mata adultos',
    'Actúa por contacto sobre huevos y ácaros jóvenes, sin moverse por la savia, y su efecto dura bastante; rinde más al comienzo del ataque, cuando hay muchos huevos',
  ],
  'IRAC 11': [
    'Proteína (toxina) de la bacteria Bacillus thuringiensis: cuando la larva la come, le perfora el intestino; deja de comer en pocas horas y muere en unos días',
    'Actúa solo por ingestión y queda en la superficie de la hoja (no entra a la planta), y el sol la degrada en pocos días; afecta a las larvas que la comen, sobre todo de polillas, según la cepa',
  ],
  'IRAC 12': [
    'Bloquea la ATP sintasa, la enzima de la mitocondria que fabrica la energía: el ácaro se queda sin energía, se paraliza y muere en unos días',
    'Actúa por contacto, sin moverse por la savia: hay que mojar bien el envés de las hojas, donde viven los ácaros',
  ],
  'IRAC 13': [
    'Desacopla la respiración: la mitocondria trabaja, pero no logra producir energía utilizable; el insecto o ácaro deja de moverse y muere',
    'Actúa por ingestión y contacto y penetra en la hoja (translaminar); se activa dentro del insecto',
  ],
  'IRAC 14': [
    'Bloquea el canal del receptor de acetilcolina en los nervios: la señal no pasa y el insecto se paraliza y deja de comer',
    'Es sistémico: se absorbe y se mueve dentro de la planta; actúa por ingestión y contacto',
  ],
  'IRAC 15': [
    'Impide que la larva fabrique quitina, el material de su «cáscara» (exoesqueleto): al mudar no logra formar la nueva y muere; también afecta a los huevos',
    'Actúa sobre todo por ingestión y queda en la superficie de la hoja, casi sin moverse en la planta; es lento, porque la larva muere en la muda siguiente, y rinde más contra larvas chicas',
  ],
  'IRAC 16': [
    'Impide que las ninfas de mosquitas blancas, chanchitos y conchuelas fabriquen quitina, el material de su «cáscara»: mueren al mudar, y las hembras tratadas ponen huevos que no nacen',
    'Actúa por contacto, ingestión y también como vapor; es lento: el efecto se ve en algunos días, cuando las ninfas mudan',
  ],
  'IRAC 17': [
    'Altera la muda de las larvas de moscas y minadores: no completan su desarrollo y no llegan a adulto',
    'Es sistémico: entra por hojas y raíces y se mueve dentro de la hoja, así que alcanza a los minadores que viven adentro',
  ],
  'IRAC 18': [
    'Imita la hormona de la muda (ecdisona): la larva de polilla empieza a mudar antes de tiempo, deja de comer en horas y muere sin completar la muda',
    'Actúa sobre todo por ingestión y queda en la superficie de la hoja, sin moverse por la savia; afecta solo a larvas de polillas',
  ],
  'IRAC 20': [
    'Bloquea la respiración en la mitocondria (complejo III): el ácaro se queda sin energía, deja de moverse y muere',
    'Actúa por contacto sobre ácaros jóvenes y adultos (y huevos, según el ingrediente), sin moverse por la savia: hay que mojar bien el envés de las hojas',
  ],
  'IRAC 21': [
    'Bloquea la respiración en la mitocondria (complejo I, el primer paso de la cadena que produce energía): el ácaro o insecto deja de moverse y de comer, y muere',
    'Actúa por contacto e ingestión, con efecto rápido y sin moverse por la savia: hay que mojar bien donde está la plaga',
  ],
  'IRAC 22': [
    'Bloquea los canales de sodio de los nervios: la señal no pasa, el insecto se paraliza, deja de comer en horas y muere',
    'Actúa sobre todo por ingestión y también por contacto; penetra en la cera de la hoja, pero no se mueve por la savia; se usa contra larvas de polillas',
  ],
  'IRAC 23': [
    'Inhibe la acetil-CoA carboxilasa, la enzima con que el insecto o ácaro fabrica sus grasas: mueren los huevos y los estados jóvenes, y las hembras ponen menos huevos',
    'El espirotetramato y la espiropidiona suben y bajan por la savia (sistémicos en dos sentidos) y llegan a raíces y brotes nuevos, contra chupadores; el espirodiclofeno y el espiromesifeno actúan por contacto, contra ácaros y mosquitas blancas',
  ],
  'IRAC 24': [
    'Fosfina: gas que bloquea la respiración en la mitocondria (complejo IV): el insecto muere por falta de energía',
    'Se usa solo para fumigar granos, bodegas y recintos cerrados: las tabletas liberan el gas con la humedad del aire; no se aplica sobre cultivos',
  ],
  'IRAC 25': [
    'Bloquea la respiración en la mitocondria (complejo II): el ácaro se queda sin energía, se paraliza y muere',
    'Actúa por contacto sobre todos los estados del ácaro, sin moverse por la savia: hay que mojar bien el envés de las hojas',
  ],
  'IRAC 28': [
    'Activa los receptores de rianodina de los músculos, que sueltan el calcio sin control: el músculo se contrae, el insecto deja de comer al tiro, se paraliza y muere',
    'Penetra en la hoja y pasa al otro lado (translaminar), y varios suben por la savia, incluso aplicados al riego (clorantraniliprol, ciantraniliprol, tetraniliprol); actúa sobre todo por ingestión',
  ],
  'IRAC 29': [
    'Afecta los órganos del equilibrio y la audición (órganos cordotonales) por un sitio distinto al del IRAC 9: el pulgón deja de comer al tiro y muere de hambre',
    'Es sistémico: se absorbe, sube por la savia y pasa al otro lado de la hoja, así que llega a pulgones, mosquitas blancas y trips que se alimentan de ella',
  ],
  'IRAC 30': [
    'Bloquea el canal de cloro que funciona como «freno» de los nervios (receptor GABA), en un sitio distinto al del IRAC 2: el insecto queda sobreexcitado, convulsiona y muere',
    'Actúa sobre todo por ingestión y también por contacto, con poco movimiento dentro de la planta',
  ],
  'IRAC 31': [
    'Virus que enferma solo a las larvas de ciertas polillas (como la polilla de la manzana): la larva lo come, el virus se multiplica dentro y la mata en unos días',
    'Actúa solo por ingestión y queda en la superficie de la hoja y la fruta; el sol lo degrada rápido, por eso se aplica cuando nacen las larvas, antes de que entren a la fruta',
  ],
  'IRAC UN': [
    'IRAC aún no conoce su sitio de acción exacto (aquí está la azadiractina, del neem, que altera la muda y le quita el apetito al insecto)',
    'La azadiractina actúa sobre todo por ingestión y es lenta: el insecto deja de comer y muere al mudar',
  ],
  'IRAC UNB': [
    'Bacteria (distinta del Bt) o sustancias que produce: enferma al insecto, le quita el apetito o le impide poner huevos; IRAC no sabe del todo cómo actúa',
    'Actúa por ingestión y contacto donde cae, sin moverse dentro de la planta',
  ],
  'IRAC UNE': [
    'Aceite o extracto de planta (aceites esenciales, capsaicina, ajo y otros): según cuál, asfixia, deshidrata, irrita o repele al insecto',
    'Actúa por contacto donde cae, sin moverse dentro de la planta; dura poco y necesita buen mojamiento',
  ],
  'IRAC UNF': [
    'Hongo que infecta al insecto: su espora germina sobre él, atraviesa la cutícula, crece dentro y lo mata en unos días',
    'Actúa por contacto: la espora tiene que caer sobre el insecto; funciona mejor con humedad y se daña con sol fuerte',
  ],
  'IRAC UNM': [
    'Aceite mineral: cubre al insecto, al ácaro o al huevo con una capa que tapa los poros por donde respira y lo asfixia (acción física)',
    'Actúa solo por contacto donde cae, sin moverse en la planta: hay que mojar bien la plaga',
  ],
  'IRAC N-UN': [
    'Nematicida cuyo sitio de acción IRAC aún no conoce: los nematodos dejan de moverse y de alimentarse y mueren',
    'Se aplica al suelo o por el riego, en la zona de las raíces, donde viven los nematodos',
  ],
  'IRAC N-UNX': [
    'Fumigante del suelo: gas que ataca muchos puntos a la vez y mata nematodos, hongos, insectos y semillas de malezas',
    'Se aplica al suelo antes de plantar: el gas se difunde entre las partículas del suelo',
  ],
  'IRAC N-UNB': [
    'Bacteria que enferma a los nematodos o daña sus huevos',
    'Se aplica al suelo o al riego: coloniza la zona de las raíces y las protege desde ahí, en forma preventiva',
  ],
  'IRAC N-UNF': [
    'Hongo que parasita los huevos y las hembras de los nematodos y los destruye',
    'Se aplica al suelo o al riego: se instala en la zona de las raíces y las protege desde ahí, en forma preventiva',
  ],
  'IRAC N-UNE': [
    'Extracto de planta que daña o repele a los nematodos',
    'Se aplica al suelo o al riego, en la zona de las raíces; actúa por contacto',
  ],
  // ---------- Herbicidas ----------
  'HRAC 0': [
    'HRAC aún no conoce su sitio de acción exacto',
    'Depende del ingrediente: los ácidos grasos (cáprico, caprílico) queman por contacto lo verde que mojan; la napropamida se aplica al suelo y frena la raíz de las semillas que germinan',
  ],
  'HRAC 1': [
    'Inhibe la ACCasa, la enzima con que la maleza fabrica sus grasas para formar membranas nuevas: los puntos de crecimiento se pudren y muere en 1 a 3 semanas; solo afecta a gramíneas (ballica, avenilla, pasto)',
    'Es sistémico: entra por las hojas y viaja por la savia hasta los puntos de crecimiento, rizomas y estolones; se aplica en postemergencia, sobre la maleza nacida y creciendo',
  ],
  'HRAC 2': [
    'Inhibe la ALS, la enzima con que la maleza fabrica 3 aminoácidos (valina, leucina e isoleucina): deja de crecer al tiro, se pone amarilla o morada y muere en 1 a 3 semanas',
    'Es sistémico: entra por hojas y raíces y viaja por la savia hasta los puntos de crecimiento; actúa en dosis muy bajas y, según el ingrediente, se usa en preemergencia o en postemergencia',
  ],
  'HRAC 3': [
    'Inhibe el armado de los microtúbulos, los «andamios» con que las células se dividen: la raíz de la plántula no crece y se hincha en la punta',
    'Actúa desde el suelo, en preemergencia: forma una capa que afecta a las semillas al germinar, pero no controla malezas ya nacidas; casi no se mueve en la planta',
  ],
  'HRAC 4': [
    'Imita a la auxina, la hormona de crecimiento de la planta, pero en exceso: la maleza de hoja ancha crece descontrolada, se tuerce, se deforma y muere',
    'Es sistémico: entra por las hojas (y algunos por la raíz) y viaja por la savia a toda la planta, también a las raíces; se aplica en postemergencia y, en general, las gramíneas lo toleran',
  ],
  'HRAC 5': [
    'Bloquea la fotosíntesis (fotosistema II): la maleza no puede transformar la luz en energía y se forman sustancias que dañan sus células; la hoja se pone amarilla desde los bordes y se seca',
    'La mayoría se aplica al suelo: entra por la raíz y sube por la savia hasta las hojas (preemergencia o postemergencia temprana); el fenmedifam y el desmedifam actúan por las hojas',
  ],
  'HRAC 6': [
    'Bloquea la fotosíntesis (fotosistema II) en otro punto que el HRAC 5: la hoja se mancha y se quema en pocos días',
    'Actúa por contacto en las hojas, con muy poco movimiento en la planta: se aplica en postemergencia sobre malezas chicas, y hay que mojarlas bien',
  ],
  'HRAC 9': [
    'Inhibe la EPSPS, la enzima con que la maleza fabrica 3 aminoácidos (fenilalanina, tirosina y triptófano): deja de crecer y muere entera en 1 a 3 semanas',
    'Es sistémico: entra por las hojas verdes y baja por la savia hasta raíces y rizomas, por eso mata la planta entera; en el suelo se inactiva, así que solo actúa sobre malezas nacidas',
  ],
  'HRAC 10': [
    'Inhibe la glutamina sintetasa, la enzima con que la maleza aprovecha el nitrógeno: se acumula amonio, se corta la fotosíntesis y la hoja se quema en pocos días',
    'Actúa sobre todo en las partes verdes que moja, con poco movimiento por la savia, así que no mata raíces ni rizomas; en el suelo no actúa',
  ],
  'HRAC 12': [
    `Inhibe la fitoeno desaturasa, una enzima con que la maleza fabrica ${CAROTENOS}: la clorofila se destruye, la maleza queda blanca y muere`,
    'Se aplica sobre todo al suelo, en preemergencia o postemergencia temprana: las plántulas nacen blancas; se mueve poco dentro de la planta',
  ],
  'HRAC 13': [
    `Inhibe la DXS, una enzima del comienzo de la fabricación de ${CAROTENOS}: la plántula nace blanca y muere`,
    'Se aplica al suelo en preemergencia: entra por la raíz y el brote al germinar y sube por la savia; la clomazona es volátil y puede blanquear plantas vecinas',
  ],
  'HRAC 14': [
    'Inhibe la PPO, una enzima con que la maleza fabrica la clorofila: se acumula una sustancia que con el sol rompe las membranas de las células, y la hoja se quema en horas o pocos días',
    'Actúa por contacto en lo verde que moja, casi sin moverse por la savia; algunos (oxifluorfeno, flumioxazina) quedan además en el suelo y controlan las malezas que van naciendo',
  ],
  'HRAC 15': [
    'Inhibe la fabricación de ácidos grasos de cadena muy larga, con que la plántula forma sus ceras y membranas: la semilla germina, pero el brote no logra emerger o sale deformado',
    'Se aplica al suelo en preemergencia: entra por el brote y la raíz de la semilla que germina y no controla malezas ya nacidas; sobre todo contra gramíneas anuales y algunas de hoja ancha',
  ],
  'HRAC 18': [
    'Inhibe la DHPS, la enzima con que la maleza fabrica ácido fólico, que necesita para dividir sus células: deja de crecer y muere lentamente',
    'Es sistémico: entra por las hojas y baja por la savia hasta raíces y rizomas; se aplica en postemergencia',
  ],
  'HRAC 22': [
    'Desvía la energía de la fotosíntesis (fotosistema I) y forma sustancias que destruyen las membranas de las células: quema todo el tejido verde en horas',
    'Actúa por contacto: no se mueve por la savia, así que no mata raíces ni rizomas y las perennes rebrotan; al tocar el suelo se inactiva',
  ],
  'HRAC 23': [
    'Desordena los microtúbulos que organizan la división de las células: la planta deja de crecer; el clorprofam también frena la brotación de papas en guarda',
    'En papas de guarda se aplica en la bodega como niebla o vapor; como herbicida va al suelo, donde entra por raíces y brotes',
  ],
  'HRAC 27': [
    `Inhibe la HPPD, una enzima que la maleza necesita para fabricar ${CAROTENOS}: la maleza se blanquea y muere en 1 a 2 semanas`,
    'Es sistémico: entra por hojas y raíces y se mueve por la savia; según el ingrediente se usa en preemergencia, en postemergencia o en ambas',
  ],
  'HRAC 29': [
    'Inhibe la fabricación de celulosa, el material de las paredes de las células: la plántula no logra formar raíz ni brote y muere al germinar',
    'Se aplica al suelo en preemergencia y su efecto dura bastante; no controla malezas ya nacidas',
  ],
  'HRAC 32': [
    `Inhibe la solanesil difosfato sintasa, una enzima que la maleza necesita para fabricar ${CAROTENOS}: la plántula se blanquea y muere`,
    'Se aplica al suelo en preemergencia: forma una capa que afecta a las plántulas al emerger',
  ],
  'HRAC 34': [
    `Inhibe la licopeno ciclasa, un paso en la fabricación de ${CAROTENOS}: la maleza se blanquea y muere`,
    'Es sistémico: entra por hojas y raíces y viaja por la savia, también hacia las raíces; se aplica en postemergencia',
  ],
};

// Versión breve (unas pocas palabras) para el título de cada grupo del buscador (Cristóbal, 11-11-2026: «una breve
// descripción de qué hacen… menos tedioso»). La frase completa es el primer punto de ACCION (al pasar el mouse por el código).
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
  regulador: { corto: 'Regulador', breve: 'Actúa sobre la planta, no sobre plagas', nombre: 'Reguladores de crecimiento', accion: [
    'Actúa sobre la planta, no sobre plagas: imita o frena sus hormonas para cambiar la cuaja, el calibre, el raleo, la brotación o la madurez',
    'Se absorbe por hojas, frutos o yemas (el 1-MCP, como gas en la cámara de frío); el momento de aplicación es clave y lo indica la etiqueta',
  ] },
  feromona: { corto: 'Feromona', breve: 'Confunde a los machos o atrae a la plaga', nombre: 'Feromonas y atrayentes', accion: [
    'Copia el olor (feromona) con que las hembras atraen a los machos de su especie: no mata, cambia el comportamiento de la plaga',
    'Se libera desde difusores o trampas en el huerto: los machos no encuentran a las hembras y no hay apareamiento (confusión sexual), o caen en la trampa',
  ] },
  biologico: { corto: 'Biológico', breve: 'Organismo que parasita a la plaga', nombre: 'Control biológico', accion: [
    'Organismo benéfico vivo, como un nematodo que entra al cuerpo de las larvas, que parasita a la plaga y la mata',
    'Se aplica al suelo o al cultivo y busca a la plaga por sí mismo; necesita humedad y se daña con sol fuerte',
  ] },
  molusquicida: { corto: 'Molusquicida', breve: 'Contra caracoles y babosas', nombre: 'Molusquicidas', accion: [
    'Daña las glándulas que producen la baba de caracoles y babosas: dejan de comer y se deshidratan',
    'Se usa como cebo en el suelo: el caracol o la babosa lo come al pasar',
  ] },
  rodenticida: { corto: 'Anticoagulante', breve: 'Contra ratas y ratones', nombre: 'Rodenticidas anticoagulantes', accion: [
    'Anticoagulante: impide que la sangre del roedor coagule (bloquea la vitamina K)',
    'Se usa como cebo en estaciones cerradas: el roedor lo come y muere a los pocos días, sin que el resto asocie el cebo con el peligro',
  ] },
  desinfectante: { corto: 'Desinfectante', breve: 'Destruye hongos y bacterias por contacto', nombre: 'Desinfectantes', accion: [
    'Oxida y destruye las células de hongos y bacterias por contacto (cloro y sus derivados)',
    'Actúa solo donde cae y no deja protección: se usa en agua, herramientas, superficies o fruta, según la etiqueta',
  ] },
  postcosecha: { corto: 'Postcosecha', breve: 'Evita el escaldado en guarda', nombre: 'Antioxidantes de postcosecha', accion: [
    'Antioxidante: evita el escaldado superficial de manzanas y peras en guarda',
    'Se aplica a la fruta después de la cosecha, antes de guardarla en frío',
  ] },
  bioestimulante: { corto: 'Bioestimulante', breve: 'Ayuda a la planta; no controla plagas', nombre: 'Nutrientes y bioestimulantes', accion: [
    'Nutriente o sustancia (algas, quitosano, extractos) que ayuda a la planta a crecer, enraizar o tolerar el estrés; no controla plagas',
    'Se aplica al follaje, al riego o a la semilla, según la etiqueta',
  ] },
  coadyuvante: { corto: 'Coadyuvante', breve: 'Mejora el mojado y la adherencia', nombre: 'Coadyuvantes', accion: [
    'No controla plagas: mejora cómo trabaja el producto que acompaña (moja mejor, se pega más, penetra mejor o corrige el agua)',
    'Se agrega al estanque junto con el producto, en la dosis de su etiqueta',
  ] },
  protector: { corto: 'Protector', breve: 'Protege al cultivo del herbicida', nombre: 'Protectores del cultivo', accion: [
    'Protege al cultivo del herbicida: hace que el cultivo lo descomponga más rápido, sin proteger a la maleza',
    'Viene en la misma fórmula del herbicida o en la semilla; no controla malezas por sí solo',
  ] },
  aditivo: { corto: 'Aditivo', breve: 'Parte de la fórmula', nombre: 'Aditivos', accion: [
    'Parte de la fórmula que no controla plagas: amargante, para que nadie lo trague por error, o sinergista, que potencia al ingrediente activo',
    'Va dentro del producto; no se aplica por separado',
  ] },
  preservante: { corto: 'Preservante', breve: 'Protege la madera', nombre: 'Preservantes de madera', accion: [
    'Protege la madera de los hongos que la pudren y de los insectos que la comen',
    'Se aplica a la madera (impregnación, inmersión o pincel), no a cultivos',
  ] },
  biocida: { corto: 'Biocida', breve: 'Para aguas y productos industriales', nombre: 'Biocidas industriales', accion: [
    'Evita que crezcan hongos y bacterias en aguas y productos industriales',
    'Se agrega al agua o al producto que se quiere proteger; no se usa en cultivos',
  ] },
  no_clasificado: { corto: 'Sin código', breve: 'Ningún comité lo clasifica', nombre: 'Sin código oficial', accion: [
    'Ningún comité (FRAC, IRAC, HRAC) lo clasifica',
    'Cómo actúa depende del producto: revisa su etiqueta',
  ] },
};
export const ORDEN_TIPOS = Object.keys(TIPOS);

// Clave de grupo para un producto sin código: «tipo:regulador».
export const claveTipo = (t) => `tipo:${t}`;
export const tipoDeClave = (k) => (String(k).startsWith('tipo:') ? String(k).slice(5) : null);

// Códigos que algunas etiquetas escriben raro y que son el mismo grupo. Desde el 11-11-2026 la base los une
// (moa_equivalencias); queda por si llega otro antes de agregarlo allí.
const ALIAS = { 'FRAC F-49': 'FRAC 49', 'HRAC 29 L': 'HRAC 29', 'HRAC I18': 'HRAC 18', 'FRAC M3': 'FRAC M03' };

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

// Los dos puntos del modo de acción de un código o tipo («FRAC 3», «IRAC 4A», «tipo:regulador»), o null.
export function modoDeAccion(clave) {
  const t = tipoDeClave(clave);
  if (t) return TIPOS[t] ? TIPOS[t].accion : null;
  const f = familiaMoa(clave);
  return ACCION[f] || ACCION[ALIAS[f]] || null;
}

// Frase corta (el primer punto: qué hace), para el texto al pasar el mouse y el inicio.
export function queHace(clave) {
  const m = modoDeAccion(clave);
  return m ? m[0] : null;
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
