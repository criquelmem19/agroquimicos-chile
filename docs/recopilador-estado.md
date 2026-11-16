# Estado del recopilador del SAG (detalle; no se carga solo)

Sacado de CLAUDE.md el 15-11-2026 para que la memoria del proyecto pese menos; allá queda un resumen. Leerlo antes de
retomar el recopilador o si Cristóbal pregunta qué falta: aquí están la bitácora por sesión, los controles al azar, las
**preguntas abiertas** que necesitan su «sí», las etiquetas flojas y lo que falta. El relato largo de cada sesión está
en `docs/historia.md`.

## Estado al 10-11-2026, ~18:20 (después de la sesión 24), y sesión del 11-11-2026

- **11-11-2026 (sesión interactiva, revisión de la tabla de códigos):** dosis completadas con `cargar.py --completar`
  (0 valores cambiados) en 24 productos que no tenían ninguna: 12 cuya dosis se había leído pero la verificación la
  botó porque la unidad estaba en el encabezado (se agregó el encabezado a la cita; `sag/extraido_dosis/`, lote
  `2026-11-11-dosis`, 263 líneas) y 12 releídos desde la imagen por 5 subagentes Sonnet (`sag/extraido_dosis2/`, lote
  `2026-11-11-dosis2`, 322 líneas; las pastas de poda quedan con el texto «Pintar… sobre el corte»). Siguen sin dosis
  (solo en la imagen o con el OCR roto): 3 TAEX (149), Coraza (533), PODASTIK PLUS (1238), NEW CH-CFI (1126), Regalis
  Plus (1361), STATUS DP (1488), TENSCAP (1577), TRIFORM-30/35 (1651/1652). Ingredientes agregados (con cita) a 11
  productos que no tenían: Acronis, CUPROSAN EXTRA, Bravo 720, Celest XL, Cercobin M, Convey (topramezona, nueva), KEEP,
  MODDUS EVO, Serifel, TRICHO-D y TRICHODERMA PASTA (lote `2026-11-11-ingredientes`). **25 productos ocultos** con su
  «Sí, ocúltalos» (ver «Productos ocultos»). Siguen sin ingrediente 4 productos reales del SAG: Absoluto 20% SL (el
  texto de su etiqueta no trae la composición), MODDUS 250 EC (sin extracción: mismo PDF que uno de la base), GRANDEVO WG
  y BIRD SHIELD (problema del N° SAG, ver preguntas).
- Frase de Cristóbal para seguir a mano: **«Sigue con el recopilador del SAG»** → «Cómo seguir». La tarea programada está desactivada desde el
  11-11-2026 (comprobado el 15-11-2026; ver «Sesiones automáticas» en CLAUDE.md). El detalle de cada sesión va al final de `docs/historia.md` (la más nueva arriba).
- **Sesión 9** (28-10, 13:21–~13:46): 43 etiquetas (Sumitomo) y un control; se cortó sin soltar el turno, sin commit ni
  correo (`turno.py` reemplazó el candado abandonado). **Sesión 10** (29-10, 07:57–~09:05): 80 etiquetas (75 + 5 de Codex),
  1.612 líneas, lotes `2026-10-29-10a` a `-10t` y `2026-10-29-10codex`. Uso: 5 h de 1 a 71 %, semanal de 74 a 83 %.
  **Sesión 11** (29-10, 13:22–~14:00): 34 etiquetas (29 + 5 de Codex), 1.417 líneas, lotes `2026-10-29-11a` a `-11h` y
  `2026-10-29-11codex`; paró por el límite semanal (de 85 a 89 %). **Sesión 12** (30-10, ~07:20–~08:30): 11 etiquetas
  (7 de Point + 4 de Codex), 482 líneas, lotes `2026-10-30-12a`, `-12b` y `2026-10-30-12codex`; paró en 91 % semanal.
  **Sesión 13** (01-11, ~12:30–~17:55): 56 etiquetas (55 + 1 de Codex), 5.422 líneas, lotes `2026-11-01-13a` a `-13n` y
  `2026-11-01-13codex`; Point y Albaugh terminadas. Uso: 5 h de 4 a 32 % (se renovó a mitad), semanal de 2 a 14 %.
  **Sesión 14** (02-11, ~08:00–~08:50): 72 etiquetas (Haiku), 1.993 líneas, lotes `2026-11-02-14a` a `-14q`; Solchem,
  Arysta, Acres y Sipcam terminadas. Uso: 5 h de 2 a 86 %, semanal de 14 a 26 %. **Sesión 15** (02-11, ~13:20–~14:15):
  95 etiquetas + 1 con diferencias (Haiku), 1.942 líneas, lotes `2026-11-02-15a` a `-15z`; Degesch, Gowan, AgroFresh,
  Makhteshim Agan, Summit Agro y Oscar Ham terminadas, y varias empresas chicas. Uso: 5 h de 2 a ~77 %, semanal de 27 a ~37 %. **Sesión 16** (03-11, ~13:15–~14:15): 100 etiquetas (Haiku; 2 con
  Sonnet), ~2.500 líneas, lotes `2026-11-03-16a` a `-16zc`; ~32 empresas chicas (Albaugh, Protección de Madera, Monsanto,
  Nutrien, ISK, Kerley, KPC, Trical, Urrejola, TotalEnergies…). Uso: 5 h de 2 a ~76 %, semanal de 40 a ~50 %.
  **Sesión 17** (03-11, ~15:30–~18:05): 76 etiquetas cargadas (68 Haiku/Sonnet + 8 de Codex) y 16 con diferencias
  (productos que ya estaban), ~2.160 líneas, lotes `2026-11-03-17a` a `-17w` y `2026-11-03-17codex`; se acabaron las
  vigentes nuevas fuera de UPL y se empezó con las de productos que ya estaban. Uso: 5 h de 2 a 79 %, semanal de 50 a 61 %.
  **Sesión 18** (04-11, ~11:00–~13:00): 93 etiquetas vigentes de productos que ya estaban (Haiku): 91 con diferencias
  (solo documento y diferencias anotadas) y 2 cargadas como producto nuevo (1130 NIMITZ 480 EC, 3 líneas; 714, 49 líneas),
  lotes `2026-11-04-18a` a `-18x`. Uso: 5 h de 2 a ~80 %, semanal de 61 a ~72 %.
  **Sesión 19** (04-11, ~13:20–~15:20): 94 etiquetas: 10 de Codex (UPL, 531 líneas) + 1 no es etiqueta; las últimas 23
  vigentes de productos que ya estaban (diferencias) y 56 canceladas o sin planilla cargadas (1.908 líneas, Haiku); lotes
  `2026-11-04-19a` a `-19v` y `2026-11-04-19codex`. Uso: 5 h de 12 a 74 %, semanal de 73 a 81 %.
  **Sesión 20** (05-11, ~08:12–~08:35): 36 etiquetas: 20 de Codex (UPL, 867 líneas) y 16 canceladas o sin planilla (Haiku,
  347 líneas), lotes `2026-11-05-20a` a `-20d` y `2026-11-05-20codex`, y control al azar; paró por el semanal. Uso: 5 h de 2 a
  16 %, semanal de 87 a 89 %.
  **Sesión 21** (05-11, ~13:22–~13:40): 20 etiquetas: 8 de Codex (UPL, 492 líneas) y 12 canceladas o sin planilla (Haiku,
  214 líneas), lotes `2026-11-05-21a` a `-21c`, `2026-11-05-21codex` y `-21codex2`; paró al llegar a 90 % semanal. Uso: 5 h de
  2 a 9 %, semanal de 89 a 90 %.
  **Sesión 22** (09-11, ~10:20–~12:30; Cristóbal estuvo conectado y pidió revisar BASTA): 100 etiquetas: 6 de Codex (UPL, 185
  líneas) y 94 canceladas o sin planilla (Haiku): 88 cargadas (1.557 líneas), 3 con diferencias y 3 que no son etiqueta; lotes
  `2026-11-09-22a` a `-22x` y `2026-11-09-22codex`; control al azar. Uso: 5 h de 2 a ~72 %, semanal de 0 a ~10 %.
  **BASTA 14 SL (inventario 327):** extracción nueva con Sonnet en `sag/extraido/327.json` (original `327.sonnet.json`;
  se corrigieron a mano las citas «O días» → «0 días», los cultivos de la fila del desmanche y el máximo por cultivo, filas
  1b/2b). **Hecho con el «sí» de Cristóbal (09-11):** `cargar.py --reemplazar` (lote `2026-11-09-basta`): 18 líneas
  ocultas (`rechazado`), 40 visibles, carencia en 39 (bordes de canales no trae). `--reemplazar` no llena el producto: el
  N° SAG 3328 (autorizado, vence 2030-05-18) y el glufosinato-amonio (15 % p/v, HRAC «10/H») se agregaron con la
  migración `basta_registro_e_ingrediente` (solo campos vacíos, con cita).
  **Sesión 23** (10-11, ~10:10–~11:00): 44 etiquetas (Haiku): las 29 canceladas o sin planilla que quedaban y 15 de
  Sumitomo/FMC que `lote_resto.py` excluía (ya no las excluye); 38 cargadas y 6 con diferencias, 944 líneas, lotes
  `2026-11-10-23a` a `-23j`; control al azar. Uso: 5 h de 0 a ~32 %, semanal de 28 a ~33 %.
  **Sesión 24** (10-11, ~12:40–~13:30; Cristóbal: «haz tú los de Codex… sube todo lo que quede de UPL»): 61 etiquetas de
  UPL (16 subagentes Haiku): 59 cargadas y 2 con diferencias (180, 183), 1.430 líneas, lotes `2026-11-10-24a` a `-24p` y
  `-24agregar`; tras renovarse la ventana, Cristóbal pidió seguir «sin subagentes, solo con Opus»: las 6 últimas las leyó
  el orquestador (lote `-24q`, modelo `claude-opus-5-5`, 128 líneas). **UPL terminada** (salvo 1327 RADICAL, problema). Código nuevo:
  `"objetivos_de_fila"` (celda de malezas compartida), `cargar.py --agregar`, y el cruce de `textos.py` ya no devuelve a
  «texto» una versión antigua cuando la más nueva está cargada ni le cambia el producto a una etiqueta cargada.
- **Codex:** 20 cargadas y **control al azar hecho** (30-10, `sag/control/2026-10-30_0804_revision.json`: 22 de 30 sin
  observaciones, 0 valores contradictorios, solo datos que faltan): lo suyo quedó todo cargado. **Codex ya no tiene cola** (10-11-2026: Claude tomó UPL; `encargo_codex.md` le dice que no pida más).
- **Siguiente (en este orden):** **la carga del listado del SAG está terminada salvo 13 etiquetas problema**, que
  necesitan arreglar código: **páginas de etiqueta marcadas como HDS por `textos.py`** (JSON como `<id>.pagina_hds.json`):
  932 JANUS 480 FS (Bayer, cuadro en la pág. 19), 532 y 1692 VALIS M (FMC), 509 Clorotalonil 720 SC (Point); de Anasac,
  1059/1060 METRICLAN; **páginas escaneadas de lado** que `ocr.py` no gira bien (ni Sonnet las lee): 464 CHAMP DP WG, 648
  DiTera WG, 817 GIBGRO 10LS (Sumitomo), 673 DUOMAX 425 SC, 1123 NEMATON y 602 DECCOAZOX 25 SC (JSON como
  `<id>.girada.json`/`.sin_cuadro.json`); y **1327 RADICAL (UPL)**: escaneada, el OCR (también Tesseract) no lee las dosis
  ni la carencia (`1327.sin_cuadro.json`). Todas en `PROB` de `lote_resto.py`. Después: las diferencias de los productos
  que ya estaban y el workflow mensual (ver «Falta»). **Antes de cargar cualquier etiqueta, mirar qué bota la verificación**
  (si bota filas por el nombre del cultivo o dosis porque la unidad está en el encabezado, corregir el JSON; ya cargada,
  `cargar.py --agregar`) **y comparar el N° SAG del JSON con el del inventario**: `textos.py` lee mal algunos («2.000-0023»
  de THIOPRON quedó 2000, el de MAULER; ABAMITE ME quedó 2460, el de CASORON); la planilla del SAG (`oficiales.py`) manda.
  Revisar las 5 etiquetas con N° 2000 marcadas «versión anterior» (142, 794, 878, 879, 1166): probablemente mal leído.
  **Ojo: `lote.py --help` no muestra ayuda, reserva 8 etiquetas** (soltarlas con `lote_resto.py unreserve <ids>`).
- **Cola:** 13 en «texto», todas etiquetas problema.
- Inventario: 1.634 filas; 13 en «texto», 1.360 cargadas, 159 diferencias, 68 no son etiqueta, 8 versiones
  anteriores, 14 sin PDF, 5 ilegibles, 5 duplicados, 2 ya en la base.
- Base: 1.509 productos (1.469 con N° SAG), 44.283 líneas visibles; dosis 93,8 %, carencia 90,2 %; 137 MB.
- Control al azar de la sesión 24: no tocaba (59 cargadas desde el último); el próximo, con las de UPL de esta sesión.
- Último control al azar: 10-11-2026 10:31, de la sesión 23 (`sag/control/2026-11-10_1031_revision.json`): 29 de 30 sin
  observaciones (24 de FLECHA 9.6 EC, 747); falta la dosis de papa de ACECLAN 70 WP (167: 90–110 g/ha, el OCR de la pág. 2
  está revuelto). El siguiente, con lo nuevo de Codex.
- Antes: 09-11-2026 12:19, con 1.256 cargadas (`sag/control/2026-11-09_1219_revision.json`): 21 de 30 sin
  observaciones; faltan intervalos (4), mojamientos (4), 2 carencias (1152 guindo 1 día, 201 cerezo «no se considera»);
  865 almendro con el intervalo de cerezo (20–30 días: ¿quitar?), 1607 TITAN SG objetivo «#», 1648 TRIFLUREX repollo
  guarda solo la dosis de suelo pesado.
- Antes: 05-11-2026 08:15, de la sesión 19 (`sag/control/2026-11-05_0815_revision.json`): 19 de 30 sin
  observaciones; 9 líneas con datos que faltan (dosis, carencia, máximos, intervalos, mojamiento) y 2 con objetivo «#» que la
  etiqueta no trae (CARFEX, 438).
- Antes: 03-11-2026 17:55, de las sesiones 16 y 17 (`sag/control/2026-11-03_1755_revision.json`): 18 de
  30 sin observaciones, 0 valores que contradigan la etiqueta; faltan 6 dosis (o sin unidad), 4 carencias, 2 máximos, 1
  mojamiento. Antes: 03-11-2026 10:15, de la sesión 15
  (`sag/control/2026-11-03_1015_revision.json`): 14 de 30 sin observaciones, 0 valores que contradigan la etiqueta. Antes: 02-11-2026 14:05, con ~840 cargadas, 30 líneas de la sesión 14
  (`sag/control/2026-11-02_1405_revision.json`): 20 sin observaciones, 3 valores que no calzan (ver preguntas), el resto
  datos que faltan. Antes: 02-11 08:34 (sesión 13, 21 de
  30 sin observaciones). Antes: 01-11 12:34
  (sesión 10, 16 de 30 sin observaciones, faltan mojamientos). Anterior: 29-10 08:48, con ~545 cargadas, 30 líneas de la sesión 8
  (`sag/control/2026-10-29_0848_revision.json`): 20 sin observaciones, 0 valores que contradigan la etiqueta; faltan datos
  (6 dosis, 4 carencias, 1 intervalo, 2 objetivos, 1 método). El de la sesión 9 (28-10 13:23, `…_1323_revision.json`): 14 de
  30 sin observaciones, casi todo datos que faltan, y 3 valores dudosos (ver preguntas). Ojo con Haiku: pone máx. = mín.
  cuando la etiqueta dice «mínimo X» (mojamiento, intervalo): revisarlo en el JSON antes de cargar.
- Preguntas abiertas para Cristóbal: **GLIFOGLEX 480 SL (821)** (tabla por grupo de malezas: ¿`--reemplazar`?);
  **vaciar el método «Aplicación terrestre»** de ALION 500 SC, ESPLANADE 500 SC y AGRITOX 750 (arroz) (no está en la
  etiqueta); **KNOCKOUT (964) kiwi**: mojamiento 1.500–2.000 en la base y 1.500–2.500 en la etiqueta (¿corregir?);
  **MCPA 750 SL (1043)**: objetivo «#» (¿quitar?); **761 Remolacha** (la etiqueta dice 113 días y también «no corresponde»:
  quedó sin carencia); **1401 RUKARB** (¿50 WP u 85 WP?); del control del 02-11 14:05: **825 GLIFOSATO 75,7 % SG**
  (objetivo «#»), **1579 TERBUTILAZINA 75 DF** (nogal con «Siete venas» y «Chinilla», de la fila de avellano), **1154
  NUZOLE** (granado, dosis «60» sin unidad: cc/100 L); **1465/1467** (1-MCP: ¿«no aplica» por «no deja residuos
  detectables»?); ACTELLIC AGRO (188); Agrocup (207); revisar
  `recopilador_revision`; del control del 03-11: **855 HARVISTA** (peral, máx. 1 aplicación que la etiqueta no dice:
  ¿quitar?), **1009 MAGISTER** (pomelo y tangerina, dosis sin unidad: cc/100 L), **447 CAVALIER** (carencia «no aplica»);
  de la sesión 16: **1456** (carencia 120 días en el cuadro y «60 días» en una nota), **382** (0 días y «hasta 14 días antes»);
  de la sesión 17: **1243 POKER 240 EC remolacha** (113 días y también «no corresponde», igual que 761: quedó sin carencia),
  **1363** (Botrytis: «hasta 3» y «hasta 4» aplicaciones; se cargó 3), **coadyuvantes, preservantes de madera y trampas sin
  cultivo** (901, 1365, 1673, 1208, 1210: quedan con 0 líneas; ¿cómo mostrarlos?); de la sesión 20: **1551 TAMENKILL** (0 líneas:
  el subagente puso cada cultivo con su paréntesis y la verificación los botó; arreglar el JSON y `--reemplazar`), **438 CARFEX**
  (objetivo «#»: ¿quitar?), **1590** (autorización «2.747-O», cargada 2747); de la sesión 22: **1667** (la «carencia» de 7 días es hasta el pastoreo; la etiqueta la titula «Período de
  carencia»), **1580 TERCEL 50 WP** (iprodiona con «FRAC F1» en la etiqueta: no está en `moa_equivalencias`); de la sesión 23:
  **284** (carencia «N.C.» sin leyenda en la etiqueta: quedó sin carencia; ¿«no aplica»?), **646 DIPEL WG** melón y sandía
  (dosis 250–500 y 500 de una celda: se cargó 250–500 para los dos).; de la sesión 24: **BIRD SHIELD
  con el N° SAG 1880, que es de ACRAMITE 480 SC** (su etiqueta, 378, no trae número y el cargador tomó el del inventario, que
  estaba mal): ACRAMITE 480 SC (180) quedó como «diferencias» de BIRD SHIELD y no entró como producto; ¿quitarle el número a
  BIRD SHIELD y cargar ACRAMITE 480 SC (10 usos ya leídos en `extraido/180.json`)?; **OXUS (1181), RAPTOR (1344) y RIPPER
  FULL SL (1380)** sin malezas por fila (celda compartida): ¿volver a leerlas y `--reemplazar`?; **SEMPRA y SEMPRA WG (1424,
  1425)**: «No se establece período de carencia» (¿«no aplica»?); **productos que juntan etiquetas distintas** porque
  `sag_inventario.registro_sag` estaba mal (el número no está en el texto de 51 de 1.379 etiquetas): 1880 BIRD SHIELD + SULTAN
  (1516) + ACRAMITE, 3590 TIGER 700 EC + ASULOX (274), 1615 RIMON + NIMITZ + PEDESTAL, 2857 RAPIZENT + CADILAC, 1591 DIAZOL +
  ETANIS, 2426 ORIUS + ATLAS, 2756 AZUFRE FLO + AZUFRE FLOABLE AN: revisar uno por uno con él (y que `cargar.py` no use el
  número del inventario si no está escrito en la etiqueta); **N° SAG con «-O»** guardados como «1648-» o «2460-0»: no
  calzan con la planilla del SAG y el producto queda «no figura» (unos 40 productos): ¿normalizarlos?
- Etiquetas flojas: COLT 45 WP (515); BACIFRUIT SC (315); AQUILES 24 EC (261); TOXIMOL (1620, segundo cuadro pág. 4); 591;
  RANGO 480 SL (1337); NEXUS 50 SL (1129); 1717; 542; de la sesión 8: 828/829/830 GLIFOSPEC, 1382 RIPPER MAX, 1148 NUMEK,
  1176 OVERKILL (cuadro aéreo), 1452 SIMAZINA, 640, 940, 647, 1699; de la sesión 10: 197 y 1708 VERPEZU (0 líneas), 639,
  1163/1164 ORIUS, 1107, 1736 VYDATE L, 288 AVENUE, 831 GLYPHOGAN; de la sesión 11: 1133 (1 línea), 1354 (2), 1610 TOPGUARD
  (3), 1725 VINCIT FLO (1 uso), 755, 1398, 1399, 1400 (dosis sin unidad); de la sesión 12: 1237 (Codex, 0 líneas), 1542
  (dosis de tomate), 157; de la sesión 13: 832 y 873 (0 líneas), 176 ACIGIB (falta uva de mesa), 470, 1621, 1351,
  888, 1386; de la sesión 14: 951 (0 líneas), 1010, 1000, 1306, 629, 1012, 507; de la sesión 15: 631, 632, 1171, 1297,
  1691, 1741, 1743, 1004, 1209, 1211 (0 líneas: raticidas, madera, trampas), 523 («Uha»), 986,
  1567, 1648; de la sesión 16: 1650, 1446, 339, 1522, 1390 y 1218 (cientos de líneas), y las de madera, raticidas y
  coadyuvantes con 0–2 líneas (ver `docs/historia.md`); de la sesión 17: 1651 y 1652 TRIFORM (1 línea sin dosis), 1577
  TENSCAP (sin dosis), 1636 (0 líneas), 1605 (fila 15 sin cargar), 306, 1389 y 1391 (faltan filas de malezas), 277 (cereales
  sin dosis); de la sesión 20: 1551 y 378 (0 líneas), 1432 (dosis de 3 filas: el OCR no trae «1,0»), 1589 y 1590 (cuadros
  desordenados), 1523 (dosis sin unidad); de la sesión 23: 1331 RAK Pomáceas (0 líneas: feromona en
  cápsulas/ha), 1488 STATUS DP (sin dosis: la segunda lectura tampoco lee «2,0 – 2,5 kg/ha»; en `PROB`), 167 ACECLAN 70 WP
  (OCR revuelto: varias filas sin dosis), 166 (misma etiqueta sin cuadro, quedó como diferencias), 1464 SIZER 70 WG (sin dosis:
  el OCR lee «25» por «2,5»), 1612 (dosis «15a2,0»), 747 FLECHA 9.6 EC (568 líneas, revisada en el control: bien).; de la sesión 24 (UPL): 1585 TERWEED (38 de 60 líneas sin dosis: celda combinada),
  444 CASORON 4G (sin dosis: g/m² solo en la imagen), 583 CYANAMIDA 50% (OCR dañado: solo vides con dosis), 564 CUPROBORDOLES
  (6 sin dosis), 1188 PANTERA 12 EC (dosis por zona en observaciones), 785 FUNGICUP WG (sin carencia), 866 HIDROXICOBRE 50% WG
  (20 sin objetivo), 319 BALEAR 720 SC y 1072 MICROTHIOL (falta el cuadro aéreo), 558 CRUSADER (vides sin dosis), 1083 MIXER y
  1684 UNIFILM 707 (coadyuvantes, 0 líneas), 1236/1238/1240 PODASTIK (pasta para cortes, sin dosis numérica), 212 ALIADO
  (faltan cereales), 155 ABAMITE ME (47 de 89 líneas sin dosis: esas cifras solo se leen en la imagen), 1495 STIK
  (coadyuvante, 0 líneas).
- **CUPROFORTE (569), 02-11-2026, con el «sí» de Cristóbal:** sus 59 líneas de la carga original eran texto OCR revuelto
  (ningún cultivo real); `cargar.py --reemplazar --forzar` las ocultó y cargó 21 de la etiqueta del SAG (lote
  `2026-11-02-cuproforte`). En `569.json` se separaron cultivos («Naranjo Limonero» → Naranjo y Limonero, «Nectarines y
  Durazneros») y se agregaron a la cita las dosis de nogal y nectarines y la de avellano en cc/100 L, todas escritas en
  la página (original en `569.antes.json`). Faltan olivo y berries: el PDF trae dos capas de texto revueltas
  («AOrláivnodanos») y la verificación no los encuentra.
- Falta: las diferencias de los productos que ya estaban (incluido ACABAN, inventario 161) y, al terminar, el
  workflow mensual.
