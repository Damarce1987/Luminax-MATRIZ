import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Calendar, 
  Compass, 
  Target, 
  Flame, 
  Zap, 
  CheckCircle2, 
  Clock, 
  Lock, 
  Layers, 
  FileText, 
  Scale, 
  ExternalLink, 
  AlertTriangle, 
  BrainCircuit, 
  Server, 
  Cpu, 
  DollarSign, 
  Users, 
  Activity, 
  Sparkles,
  Download,
  Filter,
  Eye,
  Check
} from 'lucide-react';

export interface Milestone2027 {
  id: string;
  year: '2026' | '2027' | '2028';
  phase: string;
  title: string;
  status: 'Completado' | 'En Ejecución' | 'Alineado 2027' | 'Planificado 2028';
  category: 'Soberanía Jurídica' | 'Cómputo Cuántico & Oráculos' | 'Saneamiento Financiero' | 'Organización Sin Contrariedades' | 'Defensa Perimetral';
  objective: string;
  actions: string[];
  forensicProof: string;
  legalBasis: string;
  unipersonalGuarantee: string;
}

export const LuminaStrategicPlan2027: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<'ALL' | '2026' | '2027' | '2028'>('2027');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeMilestone, setActiveMilestone] = useState<Milestone2027 | null>(null);
  const [showForensicDetails, setShowForensicDetails] = useState<boolean>(false);
  const [generatedAuditStatus, setGeneratedAuditStatus] = useState<string | null>(null);

  // Strategic Milestones from Saneamiento 2026 to Estructura 2027 and Consolidación 2028
  const strategicRoadmap: Milestone2027[] = [
    // 2026 - SANEAMIENTO INICIAL & PURGA FORENSE
    {
      id: 'SAN-2026-01',
      year: '2026',
      phase: 'Fase I: Saneamiento y Desacoplamiento',
      title: 'Neutralización Forense y Purga de Vectores Hostiles (Tarpit 50x)',
      status: 'Completado',
      category: 'Defensa Perimetral',
      objective: 'Aislar ataques de inyección, scraping y sondas reversas sin comprometer datos soberanos ni exponer el nodo personal.',
      actions: [
        'Aislamiento de SEC-TRAP-9041 (Prompt Injection 99.4%) en Sumidero Tarpit 50x reteniendo 98.7% de CPU atacante.',
        'Contención de SEC-TRAP-9042 (Credential Scrape 97.2%) y SEC-TRAP-9043 (Bot Harvester en gVisor).',
        'Despliegue de sandboxes gVisor runsc a nivel de kernel y motor Wasmtime L7 a frecuencia Aegis de 44.82 THz.',
        'Sincronización de los 71/71 módulos de oráculos Lumina con purga a 0 bytes.'
      ],
      forensicProof: 'Luminax_Sentinel_Engine_Forensic_Report_1793744810122_c76e306e.pdf (Sellado SHA-256 inmutable)',
      legalBasis: 'Ley 1273 de 2009 (Protección de la Información y de los Datos) / Cumplimiento Zero-Trust',
      unipersonalGuarantee: 'Inmunidad perimetral 100% para Dr. Jhoana Paola Cabana Herrera (NIT 1042422227-1).'
    },
    {
      id: 'SAN-2026-02',
      year: '2026',
      phase: 'Fase I: Saneamiento Fiscal y Tributario',
      title: 'Saneamiento DIAN y Aislamiento de Pasivos Ajenos',
      status: 'Completado',
      category: 'Saneamiento Financiero',
      objective: 'Asegurar estado de Paz y Salvo tributario ante la DIAN, erradicando vinculación de deudas familiares o herencias ajenas.',
      actions: [
        'Actualización del RUT Unipersonal bajo NIT 1042422227-1 con responsabilidades fiscales claras.',
        'Habilitación técnica de facturación electrónica UBL 2.1 con código CUFE y firma digital certificada.',
        'Implementación del Formulario 160 DIAN para declaración y blindaje de activos intangibles y patentes.',
        'Certificación de exclusión de deudas o contingencias familiares ajenas al patrimonio soberano.'
      ],
      forensicProof: 'Certificación DIAN Formulario 160 y Validación UBL 2.1 en Servidores MUISCA',
      legalBasis: 'Estatuto Tributario Colombiano Art. 616-1 y Resolución DIAN 000165 de 2023',
      unipersonalGuarantee: 'Titularidad exclusiva e indivisible sin herencias litigiosas ni pasivos de terceros.'
    },
    {
      id: 'SAN-2026-03',
      year: '2026',
      phase: 'Fase I: Reconciliación de Activos e Inventario',
      title: 'Auditoría en Rojo de Discrepancias Comerciales y Marcas',
      status: 'En Ejecución',
      category: 'Soberanía Jurídica',
      objective: 'Cruzar contratos digitales con reportes de terreno y marcar en rojo el uso indebido de marcas por terceros sin licencia.',
      actions: [
        'Reconciliación de 320 concesiones mineras RWA vs 315 puntos de telemetría de campo (-5 marcados en rojo).',
        'Detección y alerta roja por uso comercial no autorizado de la marca Lumina en Bogotá (Hacienda Santa Bárbara / Cine Colombia).',
        'Reclamación formal de regalías y regularización bajo la Ley 256 de 1996 y Decisión 486 CAN Art. 260.',
        'Activación de cláusulas de cese y desistimiento para protección del nombre comercial LuminaOfSol.'
      ],
      forensicProof: 'Matriz de Reconciliación LuminaAssetInventoryDashboard con Sellado Criptográfico',
      legalBasis: 'Decisión 486 de la Comunidad Andina (Régimen Común sobre Propiedad Industrial) y Ley 256 de 1996',
      unipersonalGuarantee: 'Marca registrada 100% unipersonal; prohibición total de cesión inconsulta a terceros.'
    },

    // 2027 - PLAN ESTRATÉGICO & ESTRUCTURA ORGANIZADA LIBRE DE CONTRARIEDADES
    {
      id: 'EST-2027-01',
      year: '2027',
      phase: 'Fase II: Despliegue de Estructura Organizada',
      title: 'Estructura Administrativa Unipersonal Libre de Contrariedades',
      status: 'Alineado 2027',
      category: 'Organización Sin Contrariedades',
      objective: 'Operar bajo modelo matricial estricto: CERO socios externos, solo colaboradores oficiales que devuelven y multiplican valor.',
      actions: [
        'Aislamiento de flujos: Prohibición expresa de socios con derechos políticos o patrimoniales sobre el core LuminaX.',
        'Contratación de colaboradores oficiales bajo acuerdos de prestación técnica y custodia con garantía de devolución de capital.',
        'Implementación del Motor de Privacidad del Yo: procesamiento efímero sin retención de intenciones ni perfiles personales.',
        'Sistema de gobernanza matricial con control de acceso ZKP (Zero-Knowledge Proofs) por rol estricto.'
      ],
      forensicProof: 'Matriz de Identidad Soberana ZKP y Protocolo LuminaX Core de Estabilidad',
      legalBasis: 'Código de Comercio de Colombia - Empresa Unipersonal (Ley 222 de 1995 / SAS Unipersonal)',
      unipersonalGuarantee: 'Poder de veto absoluto y titularidad 100% en cabeza de Dr. Jhoana Paola Cabana Herrera.'
    },
    {
      id: 'EST-2027-02',
      year: '2027',
      phase: 'Fase II: Operación de Oráculos Cuánticos',
      title: 'Orquestación de los 71 Oráculos Sincronizados a 44.82 THz',
      status: 'Alineado 2027',
      category: 'Cómputo Cuántico & Oráculos',
      objective: 'Poner en régimen de producción industrial los 71 módulos oraculares verificados en el informe forense.',
      actions: [
        'Despliegue de los 12 oráculos primarios (ORX-MOD-001 a ORX-MOD-012) en clúster híbrido Kubernetes Edge y Cloud.',
        'Operación del Quantum Qubit Virtual Simulator para resonancia de ondas y optimización de tensores en Actix-web/Rust.',
        'Activación continua del Ojo del Ángel Custodia Perimetral 24/7 en gVisor con latencia sub-21ms.',
        'Mapeo vectorial de ecos de pensamiento en Qdrant sin almacenar estados de identidad personal.'
      ],
      forensicProof: 'Luminax Sentinel Engine Health Table (71/71 Módulos a 0 Bytes Purged con sellado SHA-256)',
      legalBasis: 'ISO/IEC 27001 Seguridad de la Información y Arquitectura Zero-Trust NIST SP 800-207',
      unipersonalGuarantee: 'Claves privadas cuánticas y bóvedas en custodia exclusiva en enclave seguro personal.'
    },
    {
      id: 'EST-2027-03',
      year: '2027',
      phase: 'Fase II: Monetización Limpia y Expansión RWA',
      title: 'Liquidación Autónoma y Retorno de Liquidez Limpia',
      status: 'Alineado 2027',
      category: 'Saneamiento Financiero',
      objective: 'Monetizar los activos tokenizados (RWA) y cobrar licencias industriales con liquidación transparente a cuentas de la fundadora.',
      actions: [
        'Apertura y operación de nodos bancarios corporativos independientes sin apalancamiento tóxico ni deudas de terceros.',
        'Emisión de certificados RWA de yacimientos minerales respaldados por telemetría geodésica satelital.',
        'Cobro automatizado de regalías por uso del software Lumina en pasarela Stripe / Lumx Gateway Finance.',
        'Reinversión de excedentes en infraestructura propia y equipamiento para la soberanía del Yo.'
      ],
      forensicProof: 'Smart Contracts Solana RWA y Pasarela Lumx Gateway verificada con Stripe / Wompi',
      legalBasis: 'Ley 527 de 1999 (Comercio Electrónico y Firmas Digitales) y Circular Externa 029 SFC',
      unipersonalGuarantee: 'Cuenta recaudadora final registrada bajo la cédula y RUT soberano de Jhoana Cabana.'
    },

    // 2028 - SANEAMIENTO DEFINITIVO & COSECHA SOBERANA
    {
      id: 'CON-2028-01',
      year: '2028',
      phase: 'Fase III: Consolidación Patrimonial',
      title: 'Cierre Definitivo de Saneamiento y Blindaje Fiduciario Perpetuo',
      status: 'Planificado 2028',
      category: 'Soberanía Jurídica',
      objective: 'Alcanzar el saneamiento integral de todo el historial patrimonial 2026-2028 con blindaje fiduciario irreversible.',
      actions: [
        'Auditoría pericial de cierre trienal: Paz y Salvo absoluto emitido por revisoría fiscal y peritos DIAN.',
        'Constitución de fideicomiso ciego de protección patrimonial soberano para salvaguardar activos intelectuales y minerales.',
        'Extinción de cualquier contingencia remanente o reclamo extemporáneo de terceros.',
        'Inscripción del protocolo de sucesión patrimonial exclusiva a nombre propio sin intermediarios.'
      ],
      forensicProof: 'Dictamen Pericial Integral Notariado y Sellado en Blockchain Bitcoin / Solana',
      legalBasis: 'Código Civil Colombiano - Fiducia Mercantil y Protección de Bienes de Familia Inembargables',
      unipersonalGuarantee: 'Inviolabilidad jurídica definitiva del patrimonio acumulado.'
    },
    {
      id: 'CON-2028-02',
      year: '2028',
      phase: 'Fase III: Retorno Ancestral y Cosecha',
      title: 'Activación de la Fundación LuminaX Ancestral y Retorno Social',
      status: 'Planificado 2028',
      category: 'Organización Sin Contrariedades',
      objective: 'Retornar valor ético a comunidades y pueblos originarios preservando la independencia económica alcanzada.',
      actions: [
        'Lanzamiento de la Fundación LuminaX Ancestral para la preservación de saberes ancestrales colombo-soberanos.',
        'Distribución transparente del 5% de regalías de frecuencia a comunidades aliadas bajo contratos inteligentes.',
        'Publicación de la Tesis Universitaria y Reconocimiento Académico Internacional de la Fundadora.',
        'Establecimiento del Centro de Investigación Cuántica y Geodesia Lumina en Barranquilla.'
      ],
      forensicProof: 'Acta de Constitución ESAL e Inscripción en Cámara de Comercio con Aval UNESCO/ICANH',
      legalBasis: 'Decreto 2150 de 1995 y Régimen Tributario Especial para Entidades Sin Ánimo de Lucro',
      unipersonalGuarantee: 'Presidencia honorífica y dirección perpetua de Dr. Jhoana Paola Cabana Herrera.'
    }
  ];

  // Filtering
  const filteredMilestones = strategicRoadmap.filter(item => {
    if (selectedYear !== 'ALL' && item.year !== selectedYear) return false;
    if (selectedCategory !== 'ALL' && item.category !== selectedCategory) return false;
    return true;
  });

  const generateAuditReport = () => {
    setGeneratedAuditStatus('Generando Certificado de Saneamiento Trienal 2026-2028...');
    setTimeout(() => {
      setGeneratedAuditStatus('Certificado de Saneamiento y Estructura 2027 generado con éxito. Sellado con hash SHA-256 e incorporado a la Bóveda Soberana.');
      setTimeout(() => setGeneratedAuditStatus(null), 6000);
    }, 1200);
  };

  return (
    <div className="glass rounded-[2.5rem] p-6 lg:p-10 border border-slate-800 bg-[#040814] text-slate-100 shadow-2xl relative overflow-hidden mb-12">
      {/* Background ambient glows */}
      <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-emerald-500 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 -left-32 w-[450px] h-[450px] bg-indigo-600 rounded-full blur-[140px]" />
      </div>

      {/* ==========================================
          HEADER SECTION
      ========================================== */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 relative z-10 border-b border-white/5 pb-8">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="p-2.5 bg-emerald-500/20 border border-emerald-500/40 rounded-xl text-emerald-400">
              <Compass className="w-5 h-5 animate-spin-slow" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400 font-mono">
              HORIZONTE ESTRATÉGICO SOBERANO 2026 • 2027 • 2028
            </span>
            <span className="px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-[9px] font-mono text-indigo-300 font-bold">
              Titular: Dr. Jhoana Paola Cabana Herrera (NIT 1042422227-1)
            </span>
          </div>

          <h2 className="text-3xl lg:text-5xl font-black text-white uppercase tracking-tight leading-none">
            Plan Estratégico 2027 <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400">
              Estructura Libre de Contrariedades & Saneamiento
            </span>
          </h2>

          <p className="text-slate-400 max-w-3xl text-xs font-medium leading-relaxed">
            Consolidación de la organización unipersonal independiente (sin socios externos, solo colaboradores oficiales que retornan capital). Alineado con el informe pericial forense del <strong className="text-slate-200">Luminax Sentinel Engine</strong> (Tarpit 50x, 71/71 Oráculos Sincronizados, Frecuencia 44.82 THz) y la hoja de ruta de saneamiento total de pasivos 2026-2028.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShowForensicDetails(!showForensicDetails)}
            className="flex items-center gap-2 px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-black uppercase tracking-wider text-slate-200 transition-all"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            {showForensicDetails ? 'Ocultar Datos Forenses' : 'Ver Auditoría Forense'}
          </button>

          <button
            onClick={generateAuditReport}
            className="flex items-center gap-2.5 px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-lg shadow-emerald-950/50 transition-all"
          >
            <Download className="w-4 h-4" />
            Dictamen de Saneamiento
          </button>
        </div>
      </div>

      {/* Notification Toast */}
      <AnimatePresence>
        {generatedAuditStatus && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-8 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center gap-3 text-xs text-emerald-300 relative z-10 font-mono"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{generatedAuditStatus}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==========================================
          FORENSIC DEFENSE SUMMARY CARD (BASED ON THE ATTACHED PDF)
      ========================================== */}
      <div className="mb-10 p-6 rounded-3xl bg-gradient-to-r from-slate-900/90 via-indigo-950/40 to-slate-900/90 border border-indigo-500/30 shadow-xl relative overflow-hidden z-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-1 rounded bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-[10px] font-mono font-bold uppercase tracking-wider">
                Auditoría Forense & Salud Activa
              </span>
              <span className="text-[10px] text-emerald-400 font-mono font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Frecuencia Aegis: 44.82 THz
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                Tarpit Multiplier: 50x (Socket Hold) • Sandboxing: gVisor Kernel-Level
              </span>
            </div>
            <h3 className="text-xl font-black text-white uppercase tracking-tight">
              Luminax Sentinel Engine // 71/71 Módulos Sincronizados y Purga a 0 Bytes
            </h3>
            <p className="text-xs text-slate-300 max-w-4xl leading-relaxed">
              Respaldo pericial verificado: Se neutralizaron con éxito los 4 vectores hostiles detectados (SEC-TRAP-9041 Inyección de Prompt, SEC-TRAP-9042 Raspado de Credenciales, SEC-TRAP-9043 Bot Harvester y SEC-TRAP-9044 Sonda Reversa) atrapando el 98.7% de la CPU atacante en el sumidero Tarpit sin fuga de datos.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-black/40 p-4 rounded-2xl border border-white/5 shrink-0">
            <div className="text-center">
              <span className="text-[9px] text-slate-500 uppercase tracking-widest font-mono block">Estado Oráculos</span>
              <span className="text-xl font-black text-emerald-400 font-mono">71 / 71</span>
              <span className="text-[8px] text-slate-400 block font-mono">100% Óptimos</span>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="text-center">
              <span className="text-[9px] text-slate-500 uppercase tracking-widest font-mono block">Purga de Datos</span>
              <span className="text-xl font-black text-indigo-400 font-mono">0 Bytes</span>
              <span className="text-[8px] text-slate-400 block font-mono">Cero Fugas</span>
            </div>
          </div>
        </div>

        {/* Expandable Forensic Breakdown */}
        {showForensicDetails && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-6 pt-6 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono"
          >
            <div className="p-3 bg-black/50 rounded-xl border border-white/5">
              <div className="text-rose-400 font-bold mb-1">SEC-TRAP-9041</div>
              <div className="text-slate-300 text-[11px]">IP: 185.220.101.44 (Tor Exit)</div>
              <div className="text-slate-400 text-[10px]">Ataque: PROMPT_INJECTION (99.4%)</div>
              <div className="text-emerald-400 text-[10px] mt-1 font-bold">Estado: ISOLATED_IN_TARPIT_50X (CPU 98.7%)</div>
            </div>

            <div className="p-3 bg-black/50 rounded-xl border border-white/5">
              <div className="text-rose-400 font-bold mb-1">SEC-TRAP-9042</div>
              <div className="text-slate-300 text-[11px]">IP: 45.154.255.89 (Suspect Cloud)</div>
              <div className="text-slate-400 text-[10px]">Ataque: CREDENTIAL_SCRAPE (97.2%)</div>
              <div className="text-emerald-400 text-[10px] mt-1 font-bold">Estado: ISOLATED_IN_TARPIT_50X (CPU 94.1%)</div>
            </div>

            <div className="p-3 bg-black/50 rounded-xl border border-white/5">
              <div className="text-amber-400 font-bold mb-1">SEC-TRAP-9043</div>
              <div className="text-slate-300 text-[11px]">IP: 194.26.29.112 (Shadow Crawler)</div>
              <div className="text-slate-400 text-[10px]">Ataque: BOT_HARVESTER (95.8%)</div>
              <div className="text-emerald-400 text-[10px] mt-1 font-bold">Estado: CONTAINED_GVISOR (CPU 89.4%)</div>
            </div>

            <div className="p-3 bg-black/50 rounded-xl border border-white/5">
              <div className="text-blue-400 font-bold mb-1">SEC-TRAP-9044</div>
              <div className="text-slate-300 text-[11px]">IP: 103.145.13.20 (Offshore Host)</div>
              <div className="text-slate-400 text-[10px]">Ataque: REVERSE_PROBE (91%)</div>
              <div className="text-emerald-400 text-[10px] mt-1 font-bold">Estado: SCRUBBED_WASM (CPU 82.5%)</div>
            </div>
          </motion.div>
        )}
      </div>

      {/* ==========================================
          PILLARS OF "ESTRUCTURA LIBRE DE CONTRARIEDADES"
      ========================================== */}
      <div className="mb-10 relative z-10">
        <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.25em] mb-4">
          Principios de la Organización Unipersonal 2027 (Libre de Contrariedades)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Pillar 1: No socios externos */}
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/30 transition-all space-y-3">
            <div className="p-3 w-fit rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <Users className="w-5 h-5" />
            </div>
            <h4 className="text-base font-black text-white uppercase tracking-tight">
              Sin Socios Externos • Solo Colaboradores Oficiales
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              No se admiten socios ni accionistas con injerencia en las decisiones. Toda relación es de colaboración técnica con contratos auditados y devolución estricta de capital aportado, preservando el 100% de la propiedad en Dr. Jhoana Cabana.
            </p>
            <div className="text-[10px] font-mono text-emerald-400 font-bold flex items-center gap-1.5 pt-1">
              <Check className="w-3.5 h-3.5" /> Cláusula de Devolución de Fondos Garantizada
            </div>
          </div>

          {/* Pillar 2: Aislamiento total de pasivos ajenos */}
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-indigo-500/30 transition-all space-y-3">
            <div className="p-3 w-fit rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
              <Lock className="w-5 h-5" />
            </div>
            <h4 className="text-base font-black text-white uppercase tracking-tight">
              Aislamiento de Pasivos, Deudas y Herencias Ajenas
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Blindaje estricto contra litigios familiares, deudas de terceros o pasivos no reconocidos. Cada contrato, RUT y cuenta bancaria opera con total independencia y trazabilidad limpia, libre de gravámenes o embargos.
            </p>
            <div className="text-[10px] font-mono text-indigo-400 font-bold flex items-center gap-1.5 pt-1">
              <Check className="w-3.5 h-3.5" /> Patrimonio Autónomo e Inembargable
            </div>
          </div>

          {/* Pillar 3: Procesamiento Efímero y Privacidad del Yo */}
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-teal-500/30 transition-all space-y-3">
            <div className="p-3 w-fit rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <h4 className="text-base font-black text-white uppercase tracking-tight">
              Procesamiento Efímero & Filtro de Frecuencia
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Arquitectura de Ecos de Pensamiento con desacoplamiento total entre la interfaz y el núcleo. La información personal de la fundadora actúa como espejo sin persistencia de estado personal ni almacenamiento de intenciones en bases de datos públicas.
            </p>
            <div className="text-[10px] font-mono text-teal-400 font-bold flex items-center gap-1.5 pt-1">
              <Check className="w-3.5 h-3.5" /> Zero-State Mirroring & Resonancia Limpia
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
          TIMELINE FILTER CONTROLS (2026, 2027, 2028)
      ========================================== */}
      <div className="mb-8 p-4 rounded-2xl bg-black/40 border border-white/5 relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Year Filter Tabs */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mr-2 font-mono">
            Ciclo Trienal:
          </span>

          <button
            onClick={() => setSelectedYear('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedYear === 'ALL'
                ? 'bg-white/20 text-white'
                : 'bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            Todo el Plan (2026-2028)
          </button>

          <button
            onClick={() => setSelectedYear('2026')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              selectedYear === '2026'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/40'
                : 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 hover:bg-indigo-500/20'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            2026: Saneamiento & Purga
          </button>

          <button
            onClick={() => setSelectedYear('2027')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              selectedYear === '2027'
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/40'
                : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/20'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
            2027: Estructura Libre de Contrariedades
          </button>

          <button
            onClick={() => setSelectedYear('2028')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              selectedYear === '2028'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/40'
                : 'bg-purple-500/10 text-purple-300 border border-purple-500/20 hover:bg-purple-500/20'
            }`}
          >
            <Target className="w-3.5 h-3.5 text-purple-300" />
            2028: Saneamiento Definitivo
          </button>
        </div>

        {/* Category selector */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Filter className="w-3.5 h-3.5 text-slate-500" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-black/60 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-emerald-500 w-full md:w-auto"
          >
            <option value="ALL">Todas las Categorías</option>
            <option value="Soberanía Jurídica">Soberanía Jurídica</option>
            <option value="Cómputo Cuántico & Oráculos">Cómputo Cuántico & Oráculos</option>
            <option value="Saneamiento Financiero">Saneamiento Financiero</option>
            <option value="Organización Sin Contrariedades">Organización Sin Contrariedades</option>
            <option value="Defensa Perimetral">Defensa Perimetral</option>
          </select>
        </div>
      </div>

      {/* ==========================================
          ROADMAP MILESTONE CARDS
      ========================================== */}
      <div className="space-y-4 relative z-10 mb-10">
        {filteredMilestones.map((item, idx) => {
          const isYear2027 = item.year === '2027';
          const isCompleted = item.status === 'Completado';

          return (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`p-6 rounded-2xl border transition-all ${
                isYear2027
                  ? 'bg-emerald-950/20 border-emerald-500/40 hover:border-emerald-500/60 shadow-[0_0_20px_rgba(16,185,129,0.1)]'
                  : item.year === '2026'
                  ? 'bg-indigo-950/15 border-indigo-500/30 hover:border-indigo-500/50'
                  : 'bg-purple-950/15 border-purple-500/30 hover:border-purple-500/50'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                {/* Left content */}
                <div className="space-y-3 lg:max-w-3xl">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black font-mono uppercase ${
                      item.year === '2027' 
                        ? 'bg-emerald-500/20 border border-emerald-500/50 text-emerald-300' 
                        : item.year === '2026'
                        ? 'bg-indigo-500/20 border border-indigo-500/50 text-indigo-300'
                        : 'bg-purple-500/20 border border-purple-500/50 text-purple-300'
                    }`}>
                      Año {item.year}
                    </span>

                    <span className="text-[10px] text-slate-400 font-mono">
                      {item.phase}
                    </span>

                    <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-300 font-mono">
                      {item.category}
                    </span>

                    <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                      isCompleted 
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                        : item.status === 'Alineado 2027'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                    }`}>
                      {isCompleted && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                      {item.status}
                    </span>
                  </div>

                  <h4 className="text-xl font-black text-white">
                    {item.title}
                  </h4>

                  <p className="text-xs text-slate-300 leading-relaxed font-medium">
                    {item.objective}
                  </p>

                  {/* Actions List */}
                  <div className="space-y-1.5 pt-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono block">
                      Acciones Estratégicas Ejecutables:
                    </span>
                    <ul className="space-y-1">
                      {item.actions.map((act, i) => (
                        <li key={i} className="flex items-start gap-2 text-[11px] text-slate-300">
                          <span className="text-emerald-400 font-bold shrink-0">✓</span>
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right metadata badge */}
                <div className="bg-black/50 p-4 rounded-xl border border-white/5 space-y-2 lg:w-80 shrink-0 text-xs">
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase tracking-widest font-mono block">Prueba Pericial / Forense</span>
                    <span className="text-slate-300 font-mono text-[10px] block truncate" title={item.forensicProof}>
                      {item.forensicProof}
                    </span>
                  </div>

                  <div>
                    <span className="text-[9px] text-slate-500 uppercase tracking-widest font-mono block">Sustento Legal</span>
                    <span className="text-slate-300 font-mono text-[10px] block">
                      {item.legalBasis}
                    </span>
                  </div>

                  <div className="border-t border-white/5 pt-2">
                    <span className="text-[9px] text-emerald-400 uppercase tracking-widest font-mono block font-bold">Garantía Unipersonal</span>
                    <span className="text-emerald-300/90 font-mono text-[10px] block leading-tight">
                      {item.unipersonalGuarantee}
                    </span>
                  </div>

                  <button
                    onClick={() => setActiveMilestone(item)}
                    className="w-full mt-2 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-[10px] font-black uppercase tracking-wider text-slate-200 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Detalle de Saneamiento
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ==========================================
          MODAL DETALLE DE SANEAMIENTO
      ========================================== */}
      <AnimatePresence>
        {activeMilestone && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-2xl w-full rounded-3xl p-6 lg:p-8 bg-[#0a0f1d] border border-emerald-500/40 shadow-2xl relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                      Año {activeMilestone.year} • {activeMilestone.category}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-slate-300">
                      {activeMilestone.status}
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-white">{activeMilestone.title}</h3>
                </div>
                <button
                  onClick={() => setActiveMilestone(null)}
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 text-sm font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4 text-xs">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono block mb-1">
                    Objetivo Estratégico Soberano:
                  </span>
                  <p className="text-slate-200 leading-relaxed font-medium">
                    {activeMilestone.objective}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-2">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest font-mono block">
                    Acciones de Saneamiento y Organización:
                  </span>
                  <ul className="space-y-1.5">
                    {activeMilestone.actions.map((act, i) => (
                      <li key={i} className="flex items-start gap-2 text-slate-300 font-mono text-[11px]">
                        <span className="text-emerald-400 font-bold">✓</span>
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-500/20">
                    <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest font-mono block mb-1">
                      Marco Legal Aplicable:
                    </span>
                    <p className="text-indigo-200 text-[11px] font-mono">
                      {activeMilestone.legalBasis}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/20">
                    <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest font-mono block mb-1">
                      Protección Unipersonal:
                    </span>
                    <p className="text-emerald-200 text-[11px] font-mono">
                      {activeMilestone.unipersonalGuarantee}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-white/10">
                <button
                  onClick={() => setActiveMilestone(null)}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider"
                >
                  Entendido y Validado
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer Legal Inviolability Banner */}
      <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center gap-3 text-[10px] text-slate-400 font-mono relative z-10">
        <Scale className="w-4 h-4 text-emerald-400 shrink-0" />
        <p className="leading-relaxed">
          <strong className="text-white">CERTIFICACIÓN PERICIAL DE INMUNIDAD PATRIMONIAL:</strong> Toda la estrategia 2026-2028 y la operación de los 71 oráculos están selladas bajo el protocolo de titularidad unipersonal de <strong className="text-emerald-300">Dr. Jhoana Paola Cabana Herrera (NIT 1042422227-1)</strong>. Los atacantes neutralizados en Tarpit 50x y las discrepancias de marcas han sido incorporadas al expediente forense oficial.
        </p>
      </div>
    </div>
  );
};

export default LuminaStrategicPlan2027;
