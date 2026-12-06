/* MachId™ demo — language-independent geometry + fully localized mode content (ES / EN / FR) */
(function () {
  "use strict";

  // Language-independent data: images, bounding boxes and style classes.
  const MACHID_BASE = {
    distributedSystem: {
      marketClass: "market-active",
      slots: [
        {
          img: "./assets/chiller_unit_1.jpg",
          bbox1: { top: "14%", left: "48%", width: "36%", height: "54%" },
          bbox2: { top: "24%", left: "76%", width: "22%", height: "44%" }
        },
        {
          img: "./assets/chiller_pumps_2.jpg",
          bbox1: { top: "46%", left: "24%", width: "48%", height: "34%" },
          bbox2: { top: "26%", left: "52%", width: "22%", height: "42%" }
        },
        {
          img: "./assets/chiller_panel_3.jpg",
          bbox1: { top: "12%", left: "27%", width: "46%", height: "72%" },
          bbox2: { top: "39%", left: "74%", width: "10%", height: "23%" }
        }
      ]
    },
    componentOrPart: {
      marketClass: "market-active",
      slots: [
        {
          img: "./assets/5cp2120w_pump.jpg",
          bbox1: { top: "14%", left: "18%", width: "62%", height: "68%" },
          bbox2: { top: "24%", left: "46%", width: "30%", height: "28%" }
        },
        {
          img: "./assets/resorte.jpg",
          bbox1: { top: "18%", left: "22%", width: "56%", height: "64%" },
          bbox2: { top: "35%", left: "32%", width: "36%", height: "30%" }
        },
        {
          img: "./assets/chiller_panel_3.jpg",
          bbox1: { top: "39%", left: "74%", width: "10%", height: "23%" },
          bbox2: { top: "31%", left: "29%", width: "23%", height: "22%" }
        }
      ]
    },
    completeMachine: {
      marketClass: "market-active",
      slots: [
        {
          img: "./assets/chiller_unit_1.jpg",
          bbox1: { top: "26%", left: "14%", width: "32%", height: "58%" },
          bbox2: { top: "14%", left: "48%", width: "36%", height: "54%" }
        },
        {
          img: "./assets/chiller_panel_3.jpg",
          bbox1: { top: "31%", left: "29%", width: "23%", height: "22%" },
          bbox2: { top: "55%", left: "50%", width: "12%", height: "16%" }
        },
        {
          img: "./assets/chiller_pumps_2.jpg",
          bbox1: { top: "46%", left: "24%", width: "48%", height: "34%" },
          bbox2: { top: "26%", left: "52%", width: "22%", height: "42%" }
        }
      ]
    },
    financialAudit: {
      marketClass: "market-active",
      slots: [
        {
          img: "./assets/chiller_unit_1.jpg",
          bbox1: { top: "14%", left: "48%", width: "36%", height: "54%" },
          bbox2: { top: "26%", left: "14%", width: "32%", height: "58%" }
        },
        {
          img: "./assets/chiller_pumps_2.jpg",
          bbox1: { top: "46%", left: "24%", width: "48%", height: "34%" },
          bbox2: { top: "26%", left: "52%", width: "22%", height: "42%" }
        },
        {
          img: "./assets/chiller_panel_3.jpg",
          bbox1: { top: "12%", left: "27%", width: "46%", height: "72%" },
          bbox2: { top: "39%", left: "74%", width: "10%", height: "23%" }
        }
      ]
    }
  };

  const MACHID_TEXT = {
    /* ===================================================== ES ===================================================== */
    es: {
      distributedSystem: {
        chip: "MODO: MULTI-NODO (v2.0)",
        category: "SISTEMA DISTRIBUIDO HVAC / AGUA HELADA (CHILLER + BOMBAS + CONTROL NEMA)",
        title: "Chiller Scroll Enfriado por Aire YORK YLAA 100-Ton (JCI)",
        marketBadge: "● Activa (Soporte Estándar ASHRAE / Repuestos OEM)",
        confidence: "Confianza IA: 98.7% • Inferencia Morfológica Multi-Nodo + Topología Hidrónica",
        forensicText:
          "Regla Forense aplicada: se descarta el desgaste superficial de pintura exterior por intemperie. La IA correlaciona 3 nodos físicos conectados: (1) unidad chiller exterior enfriada por aire sobre losa de concreto con batería de serpentines microcanal en V (V-Bank), ventiladores axiales superiores y tubería aislada de suministro/retorno, (2) skid hidrónico en cuarto mecánico con doble bomba centrífuga acoplada a motores TEFC trifásicos, válvulas mariposa y manómetros, y (3) gabinete eléctrico NEMA 4 con controlador HMI digital, parada de emergencia, seccionador rotativo LOTO y placa metálica remachada. Identificación positiva: Sistema Chiller YORK YLAA 100-Ton (Johnson Controls).",
        specs: [
          { label: "Tipo de Sistema", val: "Chiller Scroll Enfriado por Aire + Skid Hidrónico" },
          { label: "Fabricante / Modelo", val: "YORK / JCI — Serie YLAA 100-Ton" },
          { label: "Capacidad Nominal", val: "100 TR (352 kW) • R-410A Dual Circuit" },
          { label: "Alimentación Eléctrica", val: "460V 3F (60 Hz) • Arranque Suave / VFD" },
          { label: "Bombas Hidrónicas", val: "2× Centrífugas TEFC • 240 GPM @ 65 ft TDH" },
          { label: "Normativa Aplicable", val: "ASHRAE 15 / OSHA 1910.147 (LOTO)" }
        ],
        slots: [
          { tag: "NODO 1", role: "Chiller Enfriado por Aire", hudNode: "[NODO 1: CHILLER EXTERIOR V-BANK]", hudMethod: "MORFOLOGÍA 3D HVAC", bbox1Label: "Serpentines Condensadores V-Bank + Ventiladores", bbox2Label: "Cabezal Aislado de Agua Helada (Suministro/Retorno)" },
          { tag: "NODO 2", role: "Skid de Bombas Hidrónicas", hudNode: "[NODO 2: CUARTO MECÁNICO Y BOMBAS]", hudMethod: "TOPOLOGÍA HIDRÓNICA", bbox1Label: "Doble Bomba Centrífuga + Motores TEFC 3F", bbox2Label: "Manómetro de Descarga + Válvula Mariposa" },
          { tag: "NODO 3", role: "Tablero NEMA 4 y Placa OEM", hudNode: "[NODO 3: CONTROL NEMA 4 Y LOTO]", hudMethod: "OCR + AUDITORÍA ELÉCTRICA", bbox1Label: "Gabinete NEMA 4: HMI Digital + Seccionador LOTO", bbox2Label: "Placa Metálica Remachada (OCR Activo)" }
        ],
        logs: [
          "[01] Procesando 3 fotografías con etiquetas [NODO 1: Chiller Exterior], [NODO 2: Skid Bombas] y [NODO 3: Control NEMA]...",
          "[02] Aplicando Regla Forense: ignorando desgaste por intemperie; aislando geometría 3D de serpentines V-Bank y bastidor...",
          "[03] Correlacionando circuito hidrónico: Evaporador Chiller → Colectores Aislados → Bombas Centrífugas TEFC...",
          "[04] Verificando controlador HMI (48°F en operación), seccionador rotativo con candado LOTO y placa de datos...",
          "[05] Topología Multi-Nodo consolidada y adaptador FieldOps Gen Pro™ generado para YORK YLAA 100-Ton."
        ],
        v2Title: "🔗 Desglose de Topología Multi-Nodo (DistributedNodeAnalysis v2.0)",
        v2Badge: "3 NODOS CONECTADOS",
        v2Items: [
          { head: "NODO 1 — Unidad Condensadora Chiller YORK YLAA (Losa Exterior)", status: "Operativo • Limpieza Química de Serpentines", body: "Unidad enfriada por aire de 100 TR con configuración V-Bank y 6 ventiladores axiales. Se detecta ensuciamiento leve en aletas de aluminio; se recomienda lavado químico preventivo para optimizar el COP." },
          { head: "NODO 2 — Skid de Bombas Centrífugas de Agua Helada (Cuarto Mecánico)", status: "Atención • Verificar Sellos Mecánicos y Alineación", body: "Configuración dúplex (Primaria/Respaldo) sobre bancada estructural de acero con antivibratorios. Manómetros y juntas flexibles intactos; se recomienda inspección termográfica de rodamientos." },
          { head: "NODO 3 — Tablero Eléctrico NEMA 4, Controlador HMI y Placa OEM", status: "Identificación Positiva • LOTO Verificado", body: "Gabinete intemperie NEMA 4 con seccionador principal rotativo con candado LOTO, indicador RUN activo, parada de emergencia tipo hongo y pantalla HMI operando a 48°F de agua helada." }
        ]
      },

      componentOrPart: {
        chip: "MODO: CROSS-REF OEM (v2.0)",
        category: "BOMBA TRIPLEX DE ÉMBOLOS CERÁMICOS DE ALTA PRESIÓN",
        title: "Cat Pumps 5CP2120W — Bomba Triplex de Émbolos",
        marketBadge: "● Activa (Amplio Soporte OEM y Aftermarket)",
        confidence: "Confianza IA: 98.9% • OCR Placa + Geometría de Cabezal",
        forensicText:
          "Lectura híbrida de placa metálica y morfología del cabezal de latón forjado cromado con cárter de aluminio anodizado azul. MachId™ v2.0 extrae automáticamente el número de parte OEM (5CP2120W) y genera la matriz de equivalencias Aftermarket para sellos, válvulas, resortes de retorno y bombas completas sustitutas.",
        specs: [
          { label: "Caudal Nominal", val: "4.0 GPM (15.0 L/min)" },
          { label: "Presión Máxima", val: "2,500 PSI (172 bar)" },
          { label: "Velocidad Nominal", val: "950 RPM (Eje Sólido 20 mm)" },
          { label: "Puertos Admisión/Desc.", val: "1/2 in NPTF / 3/8 in NPTF" },
          { label: "Material Cabezal", val: "Latón Forjado (Niquelado)" },
          { label: "Kit Sellos / Válvulas", val: "PN 33628 / PN 30821" }
        ],
        slots: [
          { tag: "COMPONENTE", role: "Bomba Cat Pumps 5CP2120W", hudNode: "[COMPONENTE: CAT PUMPS 5CP2120W]", hudMethod: "OCR + CROSS-REFERENCE OEM", bbox1Label: "Cabezal Triplex Latón + Cárter 5CP2120W", bbox2Label: "Placa OEM: 5CP2120W • 2500 PSI" },
          { tag: "SUB-PIEZA", role: "Resorte de Retorno / Válvula", hudNode: "[SUB-PIEZA: RESORTE HELICOIDAL INOX]", hudMethod: "MORFOLOGÍA DE ELEMENTO", bbox1Label: "Resorte Compresión Acero Inox 316", bbox2Label: "Paso constante • Extremos esmerilados" },
          { tag: "PLACA OEM", role: "Placa Remachada y HMI", hudNode: "[CONTEXTO: METROLOGÍA DE PLACA]", hudMethod: "OCR INDUSTRIAL INTEGRADO", bbox1Label: "OCR: Placa Metálica de Datos Eléctricos", bbox2Label: "Parámetros Nominales y Voltaje 460V 3F" }
        ],
        logs: [
          "[01] Analizando geometría de componente individual y placa grabada...",
          "[02] OCR positivo: fabricante CAT PUMPS — modelo exacto 5CP2120W (4.0 GPM @ 2500 PSI)...",
          "[03] Consultando catálogos de partes y kits de reparación con Google Search Grounding...",
          "[04] Generando tabla de equivalencias OEM y Aftermarket (General Pump, AR, Grainger)...",
          "[05] Ficha de repuesto v2.0 lista para solicitud de compra o inventario de furgoneta."
        ],
        v2Title: "⚙️ Matriz de Cross-Reference OEM y Repuestos Equivalentes (v2.0)",
        v2Badge: "4 EQUIVALENCIAS VERIFICADAS",
        v2Items: [
          { head: "Número de Parte Original (OEM): CAT PUMPS 5CP2120W", status: "En Producción • Entrega Inmediata", body: "Kit de Sellos OEM: #33628 | Kit de Válvulas OEM: #30821 | Aceite de Cárter: ISO VG 68 (#6107)." },
          { head: "Equivalentes Directos Aftermarket (Drop-In / Mismo Rango 4 GPM @ 2500 PSI)", status: "100% Compatibles en Caudal/Presión", body: "• General Pump (Interpump): Serie TS1511 / T1011 | • Annovi Reverberi (AR): RKA4G25N | • Comet: FW2 4025S." },
          { head: "Distribuidores Industriales Verificados (Búsqueda en Tiempo Real)", status: "Stock Confirmado EE. UU.", body: "• Grainger SKU: 2P223 / 5CP2120W | • Kleen-Rite Corp: CAT-5CP2120W | • McMaster-Carr (Sellos Viton/NBR y Resortes 316 SS)." }
        ]
      },

      completeMachine: {
        chip: "MODO: MÁQUINA COMPLETA",
        category: "MAQUINARIA INDUSTRIAL DE CLIMATIZACIÓN Y REFRIGERACIÓN COMERCIAL",
        title: "Chiller Scroll Enfriado por Aire YORK YLAA 100-Ton",
        marketBadge: "● Activa (Soporte Técnico OEM y Repuestos HVAC)",
        confidence: "Confianza IA: 98.5% • Silueta Morfológica 3D + Arquitectura V-Bank",
        forensicText:
          "Aunque la carcasa galvanizada exhibe decoloración y marcas de intemperie por operación continua a la intemperie, el motor forense de MachId™ identifica la estructura modular YORK YLAA por la geometría de los módulos de compresores herméticos scroll, los 6 ventiladores axiales superiores, la batería condensadora V-Bank y la distribución de los colectores de agua helada.",
        specs: [
          { label: "Tipo de Equipo", val: "Chiller Scroll Enfriado por Aire" },
          { label: "Fabricante / Serie", val: "YORK / JCI — Serie YLAA" },
          { label: "Capacidad Térmica", val: "100 TR (1,200,000 BTU/hr)" },
          { label: "Compresores", val: "4× Scroll Herméticos en Tándem (2 Circuitos)" },
          { label: "Refrigerante", val: "R-410A (Carga Independiente por Circuito)" },
          { label: "Normativa Aplicable", val: "ASHRAE 15 / UL 1995 / OSHA 1910" }
        ],
        slots: [
          { tag: "FRONTAL", role: "Gabinete de Fuerza y V-Bank", hudNode: "[TOMA 1: CHILLER Y GABINETE DE FUERZA]", hudMethod: "MORFOLOGÍA 3D DE CHILLER", bbox1Label: "Bahía de Compresores y Tablero Principal", bbox2Label: "Batería Condensadora V-Bank (6 Ventiladores)" },
          { tag: "CONTROL", role: "HMI Digital y Parada E-Stop", hudNode: "[TOMA 2: INTERFAZ DE CONTROL Y SEGURIDAD]", hudMethod: "INSPECCIÓN ELECTROMECÁNICA", bbox1Label: "Seccionador LOTO + Pantalla HMI (48°F)", bbox2Label: "Botón de Parada de Emergencia (E-Stop)" },
          { tag: "HIDRÓNICO", role: "Skid de Bombeo y Colectores", hudNode: "[TOMA 3: CIRCUITO HIDRÓNICO DE PLANTA]", hudMethod: "INTEGRACIÓN DE SISTEMA HVAC", bbox1Label: "Bombas Centrífugas Dúplex TEFC", bbox2Label: "Instrumentación y Válvulas de Aislamiento" }
        ],
        logs: [
          "[01] Descartando decoloración de pintura gris por intemperie (Regla Forense Anti-Repintado)...",
          "[02] Midiendo proporciones 3D del bastidor estructural y bancos condensadores inclinados en V...",
          "[03] Identificando bahía de compresores scroll, ventiladores axiales y gabinete NEMA 4 con E-Stop...",
          "[04] Verificando cumplimiento de normas ASHRAE 15, UL 1995 y procedimiento OSHA 1910.147 LOTO...",
          "[05] Expediente de Máquina Completa generado con éxito para YORK YLAA 100-Ton."
        ],
        v2Title: "🛡️ Diagnóstico de Seguridad Industrial y Mantenimiento HVAC (OSHA / ASHRAE 15)",
        v2Badge: "CUMPLIMIENTO ASHRAE 15 / OSHA",
        v2Items: [
          { head: "Procedimiento de Bloqueo y Etiquetado (OSHA 29 CFR 1910.147 — LOTO)", status: "Seccionador con Candado Verificado", body: "Seccionador rotativo principal rojo/amarillo con portacandado visible en el frente del gabinete NEMA 4. Obligatorio bloquear y verificar ausencia de tensión 460V 3F antes de intervenir compresores o ventiladores." },
          { head: "Mantenimiento Preventivo de Serpentines V-Bank y Circuito Hidrónico", status: "Limpieza Química y Prueba de Glicol Recomendadas", body: "Programar lavado de aletas condensadoras para reducir presión de descarga, verificar diferencial de presión en filtro Y de succión y calibrar transductores de temperatura de agua helada (48°F)." }
        ]
      },

      financialAudit: {
        chip: "MODO: AUDITORÍA CAPEX (v2.0)",
        category: "AUDITORÍA TÉCNICO-FINANCIERA Y VALORACIÓN DE ACTIVOS (CAPEX / OPEX)",
        title: "Dictamen CAPEX — Chiller YORK YLAA 100-Ton + Skid",
        marketBadge: "● Soporte Activo (Overhaul Altamente Rentable)",
        confidence: "Confianza IA: 97.6% • Tasación HVAC + Integridad Estructural de Bastidor",
        forensicText:
          "El módulo de Auditoría Financiera v2.0 evalúa el estado del chasis galvanizado, serpentines y skid hidrónico del sistema YORK YLAA 100-Ton. Reemplazar el conjunto completo (chiller nuevo + grúa + adecuación eléctrica/hidrónica) exige un desembolso CAPEX de ~$125,000 USD, mientras que un Overhaul mayor (reemplazo de 2 compresores scroll, motores de ventilador, sellos de bombas y retrofitting de controlador VFD/HMI) cuesta ~$24,500 USD, logrando un ahorro directo del 80% y extendiendo su vida útil de 10 a 12 años.",
        specs: [
          { label: "Tipo / Modelo", val: "YORK YLAA 100-Ton + Skid Dúplex" },
          { label: "CAPEX Equipo Nuevo", val: "$115,000 - $138,000 USD" },
          { label: "Valor Actual (As-Is)", val: "$26,000 - $34,000 USD" },
          { label: "Costo Estimado Overhaul", val: "$22,000 - $26,800 USD" },
          { label: "Vida Útil Remanente", val: "5 - 7 Años (+10 a 12 con Overhaul)" },
          { label: "Veredicto Financiero", val: "REACONDICIONAR / OVERHAUL (ROI 4.6x)" }
        ],
        slots: [
          { tag: "TASACIÓN 1", role: "Chiller Exterior y Serpentines", hudNode: "[AUDITORÍA: CHILLER Y BATERÍA V-BANK]", hudMethod: "INTEGRIDAD ESTRUCTURAL Y TÉRMICA", bbox1Label: "Serpentines V-Bank: Estructura Recuperable", bbox2Label: "Bahía Compresores: Retrofit Modular" },
          { tag: "TASACIÓN 2", role: "Skid de Bombas Hidrónicas", hudNode: "[AUDITORÍA: SKID DE BOMBEO DÚPLEX]", hudMethod: "EVALUACIÓN ELECTROMECÁNICA", bbox1Label: "Motores TEFC y Carcasas: Vida > 10 años", bbox2Label: "Colectores y Válvulas: Sin Corrosión Crítica" },
          { tag: "TASACIÓN 3", role: "Tablero NEMA 4 y Control", hudNode: "[AUDITORÍA: CONTROL NEMA Y VFD]", hudMethod: "VALOR RESIDUAL Y EFICIENCIA", bbox1Label: "Gabinete NEMA 4: Apto para Retrofit VFD", bbox2Label: "Placa OEM: Trazabilidad Verificada" }
        ],
        logs: [
          "[01] Vinculando tipología de activo industrial: Chiller Enfriado por Aire YORK YLAA 100-Ton + Skid Hidrónico...",
          "[02] Consultando base de costos HVAC en EE. UU. para reemplazo llave en mano de sistemas de 100 TR...",
          "[03] Calculando depreciación acumulada y valor residual de estructura, evaporador y cuarto de bombas...",
          "[04] Comparando CAPEX de reemplazo completo ($125,000 USD) vs. overhaul electromecánico ($24,500 USD)...",
          "[05] Dictamen CAPEX completado: RECOMENDACIÓN DE OVERHAUL (ahorro neto de capital ~$100,500 USD)."
        ],
        v2Title: "📊 Dictamen de Auditoría Financiera y Recomendación CAPEX (FinancialAuditInfo v2.0)",
        v2Badge: "VEREDICTO: REACONDICIONAR / OVERHAUL",
        v2Items: [
          { head: "Comparativa CAPEX: Reemplazo Nuevo ($125,000 USD) vs. Overhaul Integral ($24,500 USD)", status: "Ahorro Directo de Capital: 80%", body: "El bastidor estructural, los cabezales de agua helada y el skid de bombas presentan excelente integridad mecánica. Un reemplazo total con izaje en grúa no se justifica financieramente frente a un reacondicionamiento planificado." },
          { head: "Alcance Recomendado del Overhaul ($24,500 USD Estimado)", status: "Extensión de Vida Útil: +10 a 12 Años", body: "1) Sustitución preventiva de compresores scroll en circuito 1 y contactores de fuerza, 2) limpieza química profunda y recubrimiento anticorrosivo de serpentines V-Bank, 3) cambio de sellos mecánicos y rodamientos en bombas centrífugas, 4) actualización de sensores de presión/temperatura y optimización de consignas VFD (ahorro energético estimado 14% OPEX)." }
        ]
      }
    },

    /* ===================================================== EN ===================================================== */
    en: {
      distributedSystem: {
        chip: "MODE: MULTI-NODE (v2.0)",
        category: "DISTRIBUTED HVAC / CHILLED-WATER SYSTEM (CHILLER + PUMPS + NEMA CONTROL)",
        title: "YORK YLAA 100-Ton Air-Cooled Scroll Chiller (JCI)",
        marketBadge: "● Active (Standard ASHRAE Support & OEM Spares)",
        confidence: "AI Confidence: 98.7% • Multi-Node Morphological Inference + Hydronic Topology",
        forensicText:
          "Forensic Rule applied: outdoor paint weathering and surface oxidation are discarded. The AI correlates 3 connected physical nodes: (1) pad-mounted air-cooled scroll chiller with V-bank microchannel condenser coils, top axial fan array, and insulated supply/return chilled-water headers, (2) indoor mechanical-room hydronic pump skid with twin centrifugal pumps coupled to 3-phase TEFC motors, butterfly isolation valves, and pressure gauges, and (3) weathered NEMA 4 control cabinet with digital HMI, mushroom E-stop, LOTO rotary disconnect, and riveted rating nameplate. Positive engineering ID: YORK YLAA 100-Ton Chiller System (Johnson Controls).",
        specs: [
          { label: "System Type", val: "Air-Cooled Scroll Chiller + Hydronic Skid" },
          { label: "Manufacturer / Model", val: "YORK / JCI — YLAA 100-Ton Series" },
          { label: "Nominal Capacity", val: "100 TR (352 kW) • R-410A Dual Circuit" },
          { label: "Electrical Supply", val: "460V 3Ph (60 Hz) • Soft-Start / VFD Ready" },
          { label: "Hydronic Pumps", val: "2× TEFC Centrifugal • 240 GPM @ 65 ft TDH" },
          { label: "Compliance", val: "ASHRAE 15 / OSHA 1910.147 (LOTO)" }
        ],
        slots: [
          { tag: "NODE 1", role: "Air-Cooled Chiller Unit", hudNode: "[NODE 1: OUTDOOR V-BANK CHILLER]", hudMethod: "3D HVAC MORPHOLOGY", bbox1Label: "V-Bank Condenser Coils + Axial Fans", bbox2Label: "Insulated Chilled-Water Supply/Return Headers" },
          { tag: "NODE 2", role: "Hydronic Pump Skid", hudNode: "[NODE 2: MECHANICAL ROOM PUMP SKID]", hudMethod: "HYDRONIC TOPOLOGY", bbox1Label: "Twin Centrifugal Pumps + 3-Phase TEFC Motors", bbox2Label: "Discharge Pressure Gauge + Butterfly Valve" },
          { tag: "NODE 3", role: "NEMA 4 Panel & OEM Plate", hudNode: "[NODE 3: NEMA 4 CONTROL & LOTO]", hudMethod: "OCR + ELECTRICAL AUDIT", bbox1Label: "NEMA 4 Enclosure: Digital HMI + LOTO Disconnect", bbox2Label: "Riveted Aluminum Rating Plate (OCR Active)" }
        ],
        logs: [
          "[01] Processing 3 photographs tagged [NODE 1: Outdoor Chiller], [NODE 2: Pump Skid] and [NODE 3: NEMA Control]...",
          "[02] Applying Forensic Rule: ignoring outdoor paint weathering; isolating 3D V-bank coil and frame geometry...",
          "[03] Correlating hydronic loop: Chiller Evaporator → Insulated Headers → Twin TEFC Centrifugal Pumps...",
          "[04] Verifying HMI controller (48°F running), LOTO-padlocked rotary disconnect, and stamped rating plate...",
          "[05] Multi-Node topology consolidated and FieldOps Gen Pro™ adapter generated for YORK YLAA 100-Ton."
        ],
        v2Title: "🔗 Multi-Node Topology Breakdown (DistributedNodeAnalysis v2.0)",
        v2Badge: "3 CONNECTED NODES",
        v2Items: [
          { head: "NODE 1 — YORK YLAA Air-Cooled Chiller Unit (Outdoor Concrete Pad)", status: "Operational • Coil Chemical Wash Recommended", body: "100-ton air-cooled scroll chiller with V-bank aluminum coils and 6 top-mounted axial fans. Light surface fouling detected on coil fins; preventive chemical wash recommended to restore design COP." },
          { head: "NODE 2 — Duplex Chilled-Water Pump Skid (Mechanical Room)", status: "Attention • Inspect Mechanical Seals & Alignment", body: "Lead/lag duplex centrifugal pump skid on welded steel base with vibration isolators. Analog gauges and flexible connectors intact; schedule thermographic bearing inspection." },
          { head: "NODE 3 — NEMA 4 Control Cabinet, Digital HMI & Rating Plate", status: "Positive ID • LOTO Verified", body: "Weatherproof NEMA 4 enclosure featuring red/yellow lockable main disconnect, active RUN pilot light, mushroom E-stop, and digital HMI holding 48°F chilled-water setpoint." }
        ]
      },

      componentOrPart: {
        chip: "MODE: OEM CROSS-REF (v2.0)",
        category: "HIGH-PRESSURE CERAMIC-PLUNGER TRIPLEX PUMP",
        title: "Cat Pumps 5CP2120W — Triplex Plunger Pump",
        marketBadge: "● Active (Wide OEM & Aftermarket Support)",
        confidence: "AI Confidence: 98.9% • Nameplate OCR + Pump-Head Geometry",
        forensicText:
          "Hybrid reading of the metal nameplate and the morphology of the chrome-plated forged brass head with blue anodized aluminum crankcase. MachId™ v2.0 automatically extracts the OEM part number (5CP2120W) and builds the aftermarket equivalence matrix for seals, valves, return springs and complete replacement pumps.",
        specs: [
          { label: "Rated Flow", val: "4.0 GPM (15.0 L/min)" },
          { label: "Maximum Pressure", val: "2,500 PSI (172 bar)" },
          { label: "Rated Speed", val: "950 RPM (20 mm Solid Shaft)" },
          { label: "Inlet/Outlet Ports", val: "1/2 in NPTF / 3/8 in NPTF" },
          { label: "Head Material", val: "Forged Brass (Nickel-Plated)" },
          { label: "Seal / Valve Kit", val: "PN 33628 / PN 30821" }
        ],
        slots: [
          { tag: "COMPONENT", role: "Cat Pumps 5CP2120W Pump", hudNode: "[COMPONENT: CAT PUMPS 5CP2120W]", hudMethod: "OCR + OEM CROSS-REFERENCE", bbox1Label: "Brass Triplex Head + 5CP2120W Crankcase", bbox2Label: "OEM Nameplate: 5CP2120W • 2500 PSI" },
          { tag: "SUB-PART", role: "Return Spring / Valve", hudNode: "[SUB-PART: STAINLESS HELICAL SPRING]", hudMethod: "ELEMENT MORPHOLOGY", bbox1Label: "316 Stainless Steel Compression Spring", bbox2Label: "Constant pitch • Ground ends" },
          { tag: "OEM PLATE", role: "Riveted Rating Plate & HMI", hudNode: "[CONTEXT: METROLOGY INSPECTION]", hudMethod: "INTEGRATED INDUSTRIAL OCR", bbox1Label: "OCR: Riveted Electrical Rating Plate", bbox2Label: "Verified 460V 3Ph Ratings & HMI Status" }
        ],
        logs: [
          "[01] Analyzing individual component geometry and stamped nameplate...",
          "[02] Positive OCR: manufacturer CAT PUMPS — exact model 5CP2120W (4.0 GPM @ 2500 PSI)...",
          "[03] Querying parts catalogs and repair kits with Google Search Grounding...",
          "[04] Generating OEM and aftermarket equivalence table (General Pump, AR, Grainger)...",
          "[05] Spare-part sheet v2.0 ready for purchase request or van inventory."
        ],
        v2Title: "⚙️ OEM Cross-Reference Matrix & Equivalent Spare Parts (v2.0)",
        v2Badge: "4 VERIFIED EQUIVALENTS",
        v2Items: [
          { head: "Original Part Number (OEM): CAT PUMPS 5CP2120W", status: "In Production • Immediate Delivery", body: "OEM Seal Kit: #33628 | OEM Valve Kit: #30821 | Crankcase Oil: ISO VG 68 (#6107)." },
          { head: "Direct Aftermarket Equivalents (Drop-In / Same 4 GPM @ 2500 PSI Range)", status: "100% Flow/Pressure Compatible", body: "• General Pump (Interpump): TS1511 / T1011 Series | • Annovi Reverberi (AR): RKA4G25N | • Comet: FW2 4025S." },
          { head: "Verified Industrial Distributors (Real-Time Search)", status: "Stock Confirmed in the USA", body: "• Grainger SKU: 2P223 / 5CP2120W | • Kleen-Rite Corp: CAT-5CP2120W | • McMaster-Carr (Viton/NBR seals and 316 SS springs)." }
        ]
      },

      completeMachine: {
        chip: "MODE: COMPLETE MACHINE",
        category: "COMMERCIAL HVAC & INDUSTRIAL REFRIGERATION MACHINERY",
        title: "YORK YLAA 100-Ton Air-Cooled Scroll Chiller",
        marketBadge: "● Active (OEM Technical Support & HVAC Spares)",
        confidence: "AI Confidence: 98.5% • 3D Morphology + V-Bank Chiller Architecture",
        forensicText:
          "Although the galvanized steel enclosure shows outdoor weathering and faded slate paint, the MachId™ forensic engine cross-references the modular YORK YLAA frame, hermetic tandem scroll compressor bay, 6 top-discharge axial condenser fans, V-bank coil geometry, and insulated chilled-water header layout.",
        specs: [
          { label: "Equipment Type", val: "Air-Cooled Scroll Chiller" },
          { label: "Manufacturer / Series", val: "YORK / JCI — YLAA Series" },
          { label: "Cooling Capacity", val: "100 TR (1,200,000 BTU/hr)" },
          { label: "Compressors", val: "4× Tandem Hermetic Scroll (Dual Circuit)" },
          { label: "Refrigerant", val: "R-410A (Independent Dual Circuits)" },
          { label: "Standard Compliance", val: "ASHRAE 15 / UL 1995 / OSHA 1910" }
        ],
        slots: [
          { tag: "FRONT", role: "Power Bay & V-Bank Coils", hudNode: "[SHOT 1: CHILLER & POWER BAY]", hudMethod: "3D CHILLER MORPHOLOGY", bbox1Label: "Compressor & Main Electrical Bay", bbox2Label: "V-Bank Condenser Coils (6 Fans)" },
          { tag: "CONTROL", role: "Digital HMI & E-Stop", hudNode: "[SHOT 2: CONTROL INTERFACE & SAFETY]", hudMethod: "ELECTROMECHANICAL INSPECTION", bbox1Label: "LOTO Disconnect + Digital HMI (48°F)", bbox2Label: "Emergency Stop Mushroom Button" },
          { tag: "HYDRONIC", role: "Pump Skid & Headers", hudNode: "[SHOT 3: PLANT HYDRONIC LOOP]", hudMethod: "HVAC SYSTEM INTEGRATION", bbox1Label: "Duplex TEFC Centrifugal Pumps", bbox2Label: "Instrumentation & Isolation Valves" }
        ],
        logs: [
          "[01] Discarding weathered slate-gray outdoor paint (Anti-Repaint Forensic Rule)...",
          "[02] Measuring 3D proportions of structural frame and inclined V-bank condenser coils...",
          "[03] Identifying scroll compressor bay, axial fan deck, and NEMA 4 cabinet with E-Stop...",
          "[04] Verifying ASHRAE 15, UL 1995, and OSHA 1910.147 LOTO safety compliance...",
          "[05] Complete Machine dossier generated successfully for YORK YLAA 100-Ton."
        ],
        v2Title: "🛡️ Industrial Safety Diagnosis & HVAC Maintenance (OSHA / ASHRAE 15)",
        v2Badge: "ASHRAE 15 / OSHA COMPLIANT",
        v2Items: [
          { head: "Lockout/Tagout Safety Procedure (OSHA 29 CFR 1910.147 — LOTO)", status: "Padlocked Main Disconnect Verified", body: "Lockable red/yellow rotary disconnect switch located on the front of the NEMA 4 cabinet. Mandatory LOTO padlock and 460V 3-phase zero-energy verification required before servicing compressors or fan motors." },
          { head: "V-Bank Coil & Hydronic Loop Preventive Maintenance", status: "Coil Wash & Glycol Check Recommended", body: "Schedule condenser coil cleaning to lower head pressure, check differential pressure across suction Y-strainers, and calibrate chilled-water temperature transducers (48°F)." }
        ]
      },

      financialAudit: {
        chip: "MODE: CAPEX AUDIT (v2.0)",
        category: "TECHNICAL-FINANCIAL AUDIT & ASSET VALUATION (CAPEX / OPEX)",
        title: "CAPEX Audit Verdict — YORK YLAA 100-Ton Chiller + Skid",
        marketBadge: "● Active Support (Overhaul Highly Profitable)",
        confidence: "AI Confidence: 97.6% • HVAC Asset Valuation + Frame Structural Integrity",
        forensicText:
          "The v2.0 Financial Audit module assesses the structural frame, condenser banks, and mechanical-room pump skid of the YORK YLAA 100-Ton system. Procuring and rigging a brand-new 100-ton replacement chiller package requires ~$125,000 USD CAPEX, whereas a planned major overhaul (replacing 2 scroll compressors, fan motors, pump seals, and upgrading VFD/HMI controls) costs ~$24,500 USD, delivering 80% direct capital savings and extending useful life by 10–12 years.",
        specs: [
          { label: "Equipment / Model", val: "YORK YLAA 100-Ton + Duplex Skid" },
          { label: "New Equipment CAPEX", val: "$115,000 - $138,000 USD" },
          { label: "Current Value (As-Is)", val: "$26,000 - $34,000 USD" },
          { label: "Estimated Overhaul Cost", val: "$22,000 - $26,800 USD" },
          { label: "Remaining Useful Life", val: "5 - 7 Years (+10-12 with Overhaul)" },
          { label: "Financial Verdict", val: "REFURBISH / OVERHAUL (ROI 4.6x)" }
        ],
        slots: [
          { tag: "APPRAISAL 1", role: "Outdoor Chiller & Coils", hudNode: "[AUDIT: CHILLER & V-BANK COILS]", hudMethod: "STRUCTURAL & THERMAL INTEGRITY", bbox1Label: "V-Bank Coils: Salvageable Structure", bbox2Label: "Compressor Bay: Modular Retrofit" },
          { tag: "APPRAISAL 2", role: "Hydronic Pump Skid", hudNode: "[AUDIT: DUPLEX PUMP SKID]", hudMethod: "ELECTROMECHANICAL APPRAISAL", bbox1Label: "TEFC Motors & Casings: >10 yrs Life", bbox2Label: "Headers & Valves: No Critical Corrosion" },
          { tag: "APPRAISAL 3", role: "NEMA 4 Panel & Controls", hudNode: "[AUDIT: NEMA CONTROL & VFD]", hudMethod: "RESIDUAL VALUE & EFFICIENCY", bbox1Label: "NEMA 4 Cabinet: VFD Retrofit Ready", bbox2Label: "OEM Nameplate: Verified Traceability" }
        ],
        logs: [
          "[01] Linking industrial asset class: YORK YLAA 100-Ton Air-Cooled Chiller + Hydronic Pump Skid...",
          "[02] Querying U.S. commercial HVAC pricing database for turnkey 100-ton chiller replacements...",
          "[03] Calculating accumulated depreciation and residual value of frame, evaporator, and pump room...",
          "[04] Comparing full replacement CAPEX ($125,000 USD) vs. electromechanical overhaul ($24,500 USD)...",
          "[05] CAPEX verdict completed: OVERHAUL RECOMMENDED (net capital savings ~$100,500 USD)."
        ],
        v2Title: "📊 Financial Audit Verdict & CAPEX Recommendation (FinancialAuditInfo v2.0)",
        v2Badge: "VERDICT: OVERHAUL / REFURBISH",
        v2Items: [
          { head: "CAPEX Comparison: New Replacement ($125,000 USD) vs. Comprehensive Overhaul ($24,500 USD)", status: "Direct Capital Savings: 80%", body: "The heavy galvanized chassis, insulated chilled-water headers, and duplex pump skid show strong mechanical integrity. A full crane-rigged replacement is financially unviable compared to a targeted overhaul." },
          { head: "Recommended Overhaul Scope ($24,500 USD Estimated)", status: "Useful Life Extension: +10 to 12 Years", body: "1) Preventive replacement of circuit-1 scroll compressors and power contactors, 2) deep chemical cleaning and anticorrosive coating of V-bank coils, 3) mechanical seal and bearing rebuild on both centrifugal pumps, 4) pressure/temperature sensor upgrade and VFD setpoint optimization (~14% estimated OPEX energy reduction)." }
        ]
      }
    },

    /* ===================================================== FR ===================================================== */
    fr: {
      distributedSystem: {
        chip: "MODE : MULTI-NŒUDS (v2.0)",
        category: "SYSTÈME CVC / EAU GLACÉE DISTRIBUÉ (CHILLER + POMPES + ARMOIRE NEMA)",
        title: "Groupe d'Eau Glacée Scroll à Air YORK YLAA 100-Ton (JCI)",
        marketBadge: "● Actif (Support Standard ASHRAE et Pièces OEM)",
        confidence: "Confiance IA : 98.7 % • Inférence Morphologique Multi-Nœuds + Topologie Hydraulique",
        forensicText:
          "Règle Forensique appliquée : l'altération de la peinture extérieure par les intempéries est ignorée. L'IA corrèle 3 nœuds physiques connectés : (1) groupe d'eau glacée extérieur refroidi par air sur dalle béton avec batteries condenseurs en V (V-Bank), ventilateurs axiaux supérieurs et collecteurs isolés, (2) skid hydraulique en local technique équipé de deux pompes centrifuges accouplées à des moteurs TEFC triphasés, vannes papillon et manomètres, et (3) armoire électrique NEMA 4 avec écran IHM numérique, arrêt d'urgence coup-de-poing, sectionneur cadenassable LOTO et plaque constructeur rivetée. Identification positive : Système Chiller YORK YLAA 100-Ton (Johnson Controls).",
        specs: [
          { label: "Type de Système", val: "Chiller Scroll à Air + Skid Hydraulique" },
          { label: "Fabricant / Modèle", val: "YORK / JCI — Série YLAA 100-Ton" },
          { label: "Puissance Nominale", val: "100 TR (352 kW) • R-410A Double Circuit" },
          { label: "Alimentation Électrique", val: "460V 3Ph (60 Hz) • Démarreur / VFD" },
          { label: "Pompes Hydrauliques", val: "2× Centrifuges TEFC • 240 GPM @ 65 ft" },
          { label: "Conformité Normes", val: "ASHRAE 15 / OSHA 1910.147 (LOTO)" }
        ],
        slots: [
          { tag: "NŒUD 1", role: "Groupe d'Eau Glacée à Air", hudNode: "[NŒUD 1 : CHILLER EXTÉRIEUR V-BANK]", hudMethod: "MORPHOLOGIE 3D CVC", bbox1Label: "Batteries Condenseurs V-Bank + Ventilateurs", bbox2Label: "Collecteurs Eau Glacée Isolés (Départ/Retour)" },
          { tag: "NŒUD 2", role: "Skid de Pompage Hydraulique", hudNode: "[NŒUD 2 : LOCAL TECHNIQUE ET POMPES]", hudMethod: "TOPOLOGIE HYDRAULIQUE", bbox1Label: "Double Pompe Centrifuge + Moteurs TEFC 3Ph", bbox2Label: "Manomètre Refoulement + Vanne Papillon" },
          { tag: "NŒUD 3", role: "Armoire NEMA 4 et Plaque OEM", hudNode: "[NŒUD 3 : CONTRÔLE NEMA 4 ET LOTO]", hudMethod: "OCR + AUDIT ÉLECTRIQUE", bbox1Label: "Armoire NEMA 4 : IHM Numérique + Sectionneur LOTO", bbox2Label: "Plaque Constructeur Rivetée (OCR Actif)" }
        ],
        logs: [
          "[01] Traitement de 3 photographies étiquetées [NŒUD 1 : Chiller], [NŒUD 2 : Skid Pompes] et [NŒUD 3 : Armoire NEMA]...",
          "[02] Application de la Règle Forensique : peinture vieillie ignorée ; isolation de la géométrie 3D V-Bank...",
          "[03] Corrélation de la boucle hydraulique : Évaporateur → Collecteurs Isolés → Pompes Centrifuges TEFC...",
          "[04] Vérification de l'IHM (48°F en marche), du sectionneur cadenassé LOTO et de la plaque signalétique...",
          "[05] Topologie Multi-Nœuds consolidée et adaptateur FieldOps Gen Pro™ généré pour YORK YLAA 100-Ton."
        ],
        v2Title: "🔗 Détail de la Topologie Multi-Nœuds (DistributedNodeAnalysis v2.0)",
        v2Badge: "3 NŒUDS CONNECTÉS",
        v2Items: [
          { head: "NŒUD 1 — Groupe d'Eau Glacée YORK YLAA (Dalle Extérieure)", status: "Opérationnel • Nettoyage Chimique des Batteries", body: "Unité refroidie par air de 100 TR à batteries en V et 6 ventilateurs axiaux. Encrassement léger détecté sur les ailettes ; lavage chimique préventif conseillé pour optimiser le COP." },
          { head: "NŒUD 2 — Skid de Pompes Centrifuges d'Eau Glacée (Local Technique)", status: "Attention • Vérifier Garnitures et Alignement", body: "Configuration duplex (Principale/Secours) sur châssis acier avec plots antivibratiles. Manomètres et manchettes souples intacts ; contrôle thermographique des roulements recommandé." },
          { head: "NŒUD 3 — Armoire Électrique NEMA 4, IHM Numérique et Plaque OEM", status: "Identification Positive • LOTO Vérifié", body: "Armoire étanche NEMA 4 avec sectionneur principal rotatif cadenassé LOTO, voyant RUN actif, arrêt d'urgence coup-de-poing et IHM maintenant 48°F d'eau glacée." }
        ]
      },

      componentOrPart: {
        chip: "MODE : CROSS-REF OEM (v2.0)",
        category: "POMPE TRIPLEX À PISTONS CÉRAMIQUES HAUTE PRESSION",
        title: "Cat Pumps 5CP2120W — Pompe Triplex à Pistons",
        marketBadge: "● Actif (Large Support OEM et Aftermarket)",
        confidence: "Confiance IA : 98.9 % • OCR Plaque + Géométrie de la Tête",
        forensicText:
          "Lecture hybride de la plaque métallique et de la morphologie de la tête en laiton forgé chromé avec carter en aluminium anodisé bleu. MachId™ v2.0 extrait automatiquement la référence OEM (5CP2120W) et génère la matrice d'équivalences Aftermarket pour les joints, clapets, ressorts de rappel et pompes complètes de remplacement.",
        specs: [
          { label: "Débit Nominal", val: "4,0 GPM (15,0 L/min)" },
          { label: "Pression Maximale", val: "2 500 PSI (172 bar)" },
          { label: "Vitesse Nominale", val: "950 tr/min (Arbre Plein 20 mm)" },
          { label: "Orifices Aspiration/Refoulement", val: "1/2 in NPTF / 3/8 in NPTF" },
          { label: "Matériau de la Tête", val: "Laiton Forgé (Nickelé)" },
          { label: "Kit Joints / Clapets", val: "PN 33628 / PN 30821" }
        ],
        slots: [
          { tag: "COMPOSANT", role: "Pompe Cat Pumps 5CP2120W", hudNode: "[COMPOSANT : CAT PUMPS 5CP2120W]", hudMethod: "OCR + CROSS-RÉFÉRENCE OEM", bbox1Label: "Tête Triplex Laiton + Carter 5CP2120W", bbox2Label: "Plaque OEM : 5CP2120W • 2500 PSI" },
          { tag: "SOUS-PIÈCE", role: "Ressort de Rappel / Clapet", hudNode: "[SOUS-PIÈCE : RESSORT HÉLICOÏDAL INOX]", hudMethod: "MORPHOLOGIE DE L'ÉLÉMENT", bbox1Label: "Ressort de Compression Inox 316", bbox2Label: "Pas constant • Extrémités rectifiées" },
          { tag: "PLAQUE OEM", role: "Plaque Rivetée et IHM", hudNode: "[CONTEXTE : MÉTROLOGIE DE PLAQUE]", hudMethod: "OCR INDUSTRIEL INTÉGRÉ", bbox1Label: "OCR : Plaque Signalétique Rivetée", bbox2Label: "Données Électriques 460V 3Ph Vérifiées" }
        ],
        logs: [
          "[01] Analyse de la géométrie du composant et de la plaque gravée...",
          "[02] OCR positif : fabricant CAT PUMPS — modèle exact 5CP2120W (4,0 GPM @ 2500 PSI)...",
          "[03] Consultation des catalogues de pièces et kits de réparation avec Google Search Grounding...",
          "[04] Génération du tableau d'équivalences OEM et Aftermarket (General Pump, AR, Grainger)...",
          "[05] Fiche de pièce de rechange v2.0 prête pour la demande d'achat ou l'inventaire du véhicule."
        ],
        v2Title: "⚙️ Matrice de Cross-Référence OEM et Pièces Équivalentes (v2.0)",
        v2Badge: "4 ÉQUIVALENCES VÉRIFIÉES",
        v2Items: [
          { head: "Référence d'Origine (OEM) : CAT PUMPS 5CP2120W", status: "En Production • Livraison Immédiate", body: "Kit Joints OEM : #33628 | Kit Clapets OEM : #30821 | Huile de Carter : ISO VG 68 (#6107)." },
          { head: "Équivalents Directs Aftermarket (Drop-In / Même Plage 4 GPM @ 2500 PSI)", status: "100 % Compatibles en Débit/Pression", body: "• General Pump (Interpump) : Série TS1511 / T1011 | • Annovi Reverberi (AR) : RKA4G25N | • Comet : FW2 4025S." },
          { head: "Distributeurs Industriels Vérifiés (Recherche en Temps Réel)", status: "Stock Confirmé aux États-Unis", body: "• Grainger SKU : 2P223 / 5CP2120W | • Kleen-Rite Corp : CAT-5CP2120W | • McMaster-Carr (joints Viton/NBR et ressorts inox 316)." }
        ]
      },

      completeMachine: {
        chip: "MODE : MACHINE COMPLÈTE",
        category: "MACHINES INDUSTRIELLES DE CLIMATISATION ET RÉFRIGÉRATION",
        title: "Groupe d'Eau Glacée Scroll à Air YORK YLAA 100-Ton",
        marketBadge: "● Actif (Support Technique OEM et Pièces CVC)",
        confidence: "Confiance IA : 98.5 % • Morphologie 3D + Architecture Chiller V-Bank",
        forensicText:
          "Bien que le caisson galvanisé présente une usure de peinture due aux intempéries, le moteur forensique de MachId™ identifie l'architecture modulaire YORK YLAA grâce aux compresseurs scroll hermétiques en tandem, aux 6 ventilateurs axiaux supérieurs, aux batteries condenseurs en V et aux collecteurs d'eau glacée isolés.",
        specs: [
          { label: "Type d'Équipement", val: "Groupe d'Eau Glacée Scroll à Air" },
          { label: "Fabricant / Série", val: "YORK / JCI — Série YLAA" },
          { label: "Puissance Frigorifique", val: "100 TR (1 200 000 BTU/h)" },
          { label: "Compresseurs", val: "4× Scroll Hermétiques Tandem (2 Circuits)" },
          { label: "Fluide Frigorigène", val: "R-410A (Circuits Indépendants)" },
          { label: "Conformité Normes", val: "ASHRAE 15 / UL 1995 / OSHA 1910" }
        ],
        slots: [
          { tag: "FACE AVANT", role: "Baie Puissance et V-Bank", hudNode: "[PRISE 1 : CHILLER ET BAIE PUISSANCE]", hudMethod: "MORPHOLOGIE 3D DE CHILLER", bbox1Label: "Baie Compresseurs et Armoire Principale", bbox2Label: "Batteries Condenseurs V-Bank (6 Ventilateurs)" },
          { tag: "CONTRÔLE", role: "IHM Numérique et Arrêt d'Urgence", hudNode: "[PRISE 2 : INTERFACE ET SÉCURITÉ]", hudMethod: "INSPECTION ÉLECTROMÉCANIQUE", bbox1Label: "Sectionneur LOTO + Écran IHM (48°F)", bbox2Label: "Bouton d'Arrêt d'Urgence (E-Stop)" },
          { tag: "HYDRAULIQUE", role: "Skid de Pompage et Collecteurs", hudNode: "[PRISE 3 : BOUCLE HYDRAULIQUE]", hudMethod: "INTÉGRATION SYSTÈME CVC", bbox1Label: "Pompes Centrifuges Duplex TEFC", bbox2Label: "Instrumentation et Vannes d'Isolement" }
        ],
        logs: [
          "[01] Rejet de la peinture gris ardoise vieillie (Règle Forensique Anti-Repeinture)...",
          "[02] Mesure des proportions 3D du châssis structural et des batteries condenseurs en V...",
          "[03] Détection de la baie compresseurs scroll, des ventilateurs axiaux et de l'armoire NEMA 4...",
          "[04] Vérification de la conformité ASHRAE 15, UL 1995 et procédure LOTO OSHA 1910.147...",
          "[05] Dossier Machine Complète généré avec succès pour YORK YLAA 100-Ton."
        ],
        v2Title: "🛡️ Diagnostic de Sécurité Industrielle et Maintenance CVC (OSHA / ASHRAE 15)",
        v2Badge: "CONFORMITÉ ASHRAE 15 / OSHA",
        v2Items: [
          { head: "Procédure de Consignation LOTO (OSHA 29 CFR 1910.147)", status: "Sectionneur Cadenassé Vérifié", body: "Sectionneur rotatif rouge/jaune cadenassable en façade de l'armoire NEMA 4. Pose obligatoire du cadenas LOTO et VAT 460V triphasé avant toute intervention sur les compresseurs ou ventilateurs." },
          { head: "Maintenance Préventive des Batteries V-Bank et Boucle Hydraulique", status: "Lavage Chimique et Contrôle Glycol Recommandés", body: "Planifier le nettoyage des condenseurs pour réduire la pression de refoulement, vérifier la perte de charge des filtres Y et étalonner les sondes d'eau glacée (48°F)." }
        ]
      },

      financialAudit: {
        chip: "MODE : AUDIT CAPEX (v2.0)",
        category: "AUDIT TECHNICO-FINANCIER ET ÉVALUATION D'ACTIFS (CAPEX / OPEX)",
        title: "Avis d'Audit CAPEX — Chiller YORK YLAA 100-Ton + Skid",
        marketBadge: "● Support Actif (Remise à Neuf Fortement Rentable)",
        confidence: "Confiance IA : 97.6 % • Évaluation CVC + Intégrité Structurale du Châssis",
        forensicText:
          "Le module d'Audit Financier v2.0 évalue l'intégrité du châssis galvanisé, des batteries et du skid de pompage du système YORK YLAA 100-Ton. Le remplacement complet (groupe neuf + grutage + raccordements) représente un CAPEX de ~125 000 USD, tandis qu'une révision majeure (remplacement de 2 compresseurs scroll, moteurs ventilateurs, garnitures de pompes et modernisation VFD/IHM) s'élève à ~24 500 USD, soit 80 % d'économie directe de capital et +10 à 12 ans de durée de vie.",
        specs: [
          { label: "Type / Modèle", val: "YORK YLAA 100-Ton + Skid Duplex" },
          { label: "CAPEX Équipement Neuf", val: "115 000 - 138 000 USD" },
          { label: "Valeur Actuelle (En l'État)", val: "26 000 - 34 000 USD" },
          { label: "Coût Estimé de la Révision", val: "22 000 - 26 800 USD" },
          { label: "Durée de Vie Restante", val: "5 - 7 Ans (+10 à 12 avec Révision)" },
          { label: "Verdict Financier", val: "RÉVISION / OVERHAUL (ROI 4,6x)" }
        ],
        slots: [
          { tag: "ÉVALUATION 1", role: "Chiller Extérieur et Batteries", hudNode: "[AUDIT : CHILLER ET BATTERIES V-BANK]", hudMethod: "INTÉGRITÉ STRUCTURALE ET THERMIQUE", bbox1Label: "Batteries V-Bank : Structure Récupérable", bbox2Label: "Baie Compresseurs : Retrofit Modulaire" },
          { tag: "ÉVALUATION 2", role: "Skid de Pompage Hydraulique", hudNode: "[AUDIT : SKID DE POMPAGE DUPLEX]", hudMethod: "ÉVALUATION ÉLECTROMÉCANIQUE", bbox1Label: "Moteurs TEFC et Corps : Vie > 10 ans", bbox2Label: "Collecteurs et Vannes : Sans Corrosion Critique" },
          { tag: "ÉVALUATION 3", role: "Armoire NEMA 4 et Contrôle", hudNode: "[AUDIT : CONTRÔLE NEMA ET VFD]", hudMethod: "VALEUR RÉSIDUELLE ET EFFICACITÉ", bbox1Label: "Armoire NEMA 4 : Prête pour Retrofit VFD", bbox2Label: "Plaque OEM : Traçabilité Vérifiée" }
        ],
        logs: [
          "[01] Liaison de la typologie d'actif industriel : Chiller à Air YORK YLAA 100-Ton + Skid Hydraulique...",
          "[02] Consultation de la base de prix CVC aux États-Unis pour un remplacement clé en main de 100 TR...",
          "[03] Calcul de l'amortissement cumulé et de la valeur résiduelle du châssis, évaporateur et local pompes...",
          "[04] Comparaison du CAPEX de remplacement total (125 000 USD) vs. révision électromécanique (24 500 USD)...",
          "[05] Avis CAPEX terminé : RECOMMANDATION DE REMISE À NEUF (économie nette ~100 500 USD)."
        ],
        v2Title: "📊 Avis d'Audit Financier et Recommandation CAPEX (FinancialAuditInfo v2.0)",
        v2Badge: "VERDICT : RÉVISION / REMISE À NEUF",
        v2Items: [
          { head: "Comparatif CAPEX : Remplacement Neuf (125 000 USD) vs. Révision Complète (24 500 USD)", status: "Économie Directe de Capital : 80 %", body: "Le châssis galvanisé, les collecteurs d'eau glacée isolés et le skid de pompage duplex présentent une excellente intégrité mécanique. Un remplacement complet avec grutage n'est pas justifié financièrement." },
          { head: "Périmètre Recommandé de la Révision (24 500 USD Estimés)", status: "Prolongation de la Durée de Vie : +10 à 12 Ans", body: "1) Remplacement préventif des compresseurs scroll du circuit 1 et contacteurs de puissance, 2) nettoyage chimique et traitement anticorrosion des batteries V-Bank, 3) réfection des garnitures mécaniques et roulements des pompes centrifuges, 4) modernisation des capteurs et optimisation des consignes VFD (~14 % d'économie OPEX)." }
        ]
      }
    }
  };

  window.MACHID_BASE = MACHID_BASE;
  window.MACHID_TEXT = MACHID_TEXT;
})();
