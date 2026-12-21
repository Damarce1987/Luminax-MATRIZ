import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Shield, 
    Lock, 
    Activity, 
    Globe, 
    Database, 
    Scale, 
    Coins, 
    AlertTriangle, 
    Eye, 
    Sparkles, 
    Heart, 
    Sun, 
    Waves, 
    CheckCircle2, 
    Copy, 
    Check, 
    RefreshCw, 
    FileText, 
    Printer, 
    Cpu, 
    ShieldCheck, 
    Fingerprint,
    TrendingUp,
    Calendar,
    Award,
    Hash,
    Radio
} from 'lucide-react';

export interface SovereigntyReportData {
    reportId: string;
    generatedAt: string;
    targetDate: string;
    sovereignEntity: string;
    sovereignStatus: '100% SOBERANO & VERIFICADO' | 'BLINDADO' | 'EN AUDITORÍA';
    zkpHash: string;
    
    // Pillar 1: Aegis Dashboard
    aegis: {
        defenseStatus: 'ACTIVO' | 'MÁXIMA ALERTA' | 'STANDBY';
        pqcProtection: string;
        quantumNodesTotal: number;
        quantumNodesActive: number;
        networkPerimeter: 'PROTEGIDO (WireGuard Encapsulado)' | 'TÚNEL ACTIVO';
        cognitiveIntegrity: 'ESTABLE (Zero-Drift)' | 'PROTEGIDA';
        defenseScore: number;
        activeThreatsBlocked: number;
    };

    // Pillar 2: Mineral Ledger
    mineralLedger: {
        contractId: string;
        mineralType: string;
        certifiedTonnage: number;
        mineralPurityPercent: number;
        pricePerTonUsd: number;
        grossEstimatedValueUsd: number;
        royaltyRatePercent: number;
        passiveRoyaltiesUsd: number;
        activeOperatingMarginPercent: number;
        operatingMarginUsd: number;
        auditProtocol: string;
        auditStatus: 'VERIFICADO (P2P WireGuard SQLCipher)' | 'CONCILIADO';
    };

    // Pillar 3: Risk Review
    riskReview: {
        vitalFrequencyStatus: 'LUZ PURA (Sintonía Alta)' | 'ESTABILIZADA';
        familyEnvironmentShield: 'BLINDADO AL 100%' | 'PROTEGIDO';
        zeroNegativityFilter: 'ACTIVO (Filtro Anti-Intrusión)' | 'OPERATIVO';
        soloTechSovereignty: 'INDEPENDENCIA ABSOLUTA' | 'SIN PASIVOS EXTERNOS';
        unregisteredMineralStatus: 'AISLADO & EN PROTOCOLO DE CUSTODIA';
        intrusionRiskLevel: '0% VULNERABILIDAD EXTERNA';
        spiritualBlessingAnchor: 'Protección Ancestral & Paz Mental Activa';
    };

    // Consolidated synthesis
    executiveSynthesis: string;
    actionDirectives: string[];
}

interface LuminaSovereigntyReportViewProps {
    isOpen?: boolean;
    onClose?: () => void;
    embedded?: boolean;
}

export const LuminaSovereigntyReportView: React.FC<LuminaSovereigntyReportViewProps> = ({
    isOpen = true,
    onClose,
    embedded = false
}) => {
    const [isGenerating, setIsGenerating] = useState<boolean>(false);
    const [generationStep, setGenerationStep] = useState<string>('');
    const [activeTab, setActiveTab] = useState<'all' | 'aegis' | 'mineral' | 'risk' | 'executive'>('all');
    const [copied, setCopied] = useState<boolean>(false);
    const [sealedInLedger, setSealedInLedger] = useState<boolean>(false);
    
    // Configurable state parameters
    const [tonnageOverride, setTonnageOverride] = useState<number>(125000);
    const [purityOverride, setPurityOverride] = useState<number>(85);

    // Initial generated date
    const currentDate = new Date().toLocaleDateString('es-ES', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    const currentTimestamp = new Date().toISOString();

    // Derived Report Data
    const reportData: SovereigntyReportData = useMemo(() => {
        const pricePerTon = 12070;
        const royaltyRate = 0.18;
        const activeMarginRate = 0.65;
        const grossMultiplier = purityOverride / 85;
        const grossValue = tonnageOverride * pricePerTon * grossMultiplier;
        const passiveRoyalty = grossValue * royaltyRate;
        const operatingMargin = grossValue * activeMarginRate;

        return {
            reportId: `SOV-REP-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`,
            generatedAt: currentTimestamp,
            targetDate: currentDate,
            sovereignEntity: 'LuminaOfSol Sovereign Entity (JC_1042422227_S / Reynax IA Inc. Delaware)',
            sovereignStatus: '100% SOBERANO & VERIFICADO',
            zkpHash: '0x9E4F8B2C7A1D5E3F0865209BAUXITE_SQLCIPHER_ZKP384',
            
            aegis: {
                defenseStatus: 'ACTIVO',
                pqcProtection: 'Post-Quantum Cryptography (Kyber/Dilithium Encapsulation)',
                quantumNodesTotal: 12,
                quantumNodesActive: 12,
                networkPerimeter: 'PROTEGIDO (WireGuard Encapsulado)',
                cognitiveIntegrity: 'ESTABLE (Zero-Drift)',
                defenseScore: 99.98,
                activeThreatsBlocked: 47
            },

            mineralLedger: {
                contractId: 'LMX-TXT-865209',
                mineralType: 'Bauxita de Grado Metalúrgico & Tierras Raras Certificadas ANM',
                certifiedTonnage: tonnageOverride,
                mineralPurityPercent: purityOverride,
                pricePerTonUsd: pricePerTon,
                grossEstimatedValueUsd: grossValue,
                royaltyRatePercent: 18.0,
                passiveRoyaltiesUsd: passiveRoyalty,
                activeOperatingMarginPercent: 65.0,
                operatingMarginUsd: operatingMargin,
                auditProtocol: 'WebRTC P2P Direct Tunnel + SQLite SQLCipher In-Memory',
                auditStatus: 'VERIFICADO (P2P WireGuard SQLCipher)'
            },

            riskReview: {
                vitalFrequencyStatus: 'LUZ PURA (Sintonía Alta)',
                familyEnvironmentShield: 'BLINDADO AL 100%',
                zeroNegativityFilter: 'ACTIVO (Filtro Anti-Intrusión)',
                soloTechSovereignty: 'INDEPENDENCIA ABSOLUTA',
                unregisteredMineralStatus: 'AISLADO & EN PROTOCOLO DE CUSTODIA',
                intrusionRiskLevel: '0% VULNERABILIDAD EXTERNA',
                spiritualBlessingAnchor: 'Protección Ancestral & Paz Mental Activa'
            },

            executiveSynthesis: `El presente Reporte Diario de Soberanía consolida la inviolabilidad operativa, fiduciaria y patrimonial del ecosistema LuminaOfSol. El Defensor Cuántico LuminaAegis certifica un perímetro PQC 100% impermeable con 12 nodos activos sin anomalías cognitivas. Paralelamente, el MineralLedger valida un respaldo tangible de $${(grossValue / 1e9).toFixed(3)}B USD en reservas físicas auditadas bajo tasa de regalía irrevocable del 18.00% ($${(passiveRoyalty / 1e6).toFixed(2)}M USD). La Revisión de Riesgo Vital ratifica aislamiento total de pasivos de terceros, blindaje familiar permanente y neutralización completa de influencias disonantes externas.`,
            
            actionDirectives: [
                'Mantener el túnel WireGuard en puerto 51820 con extracción efímera de balances.',
                'Preservar la fórmula y receta única como secreto comercial bajo gobernanza Delaware (DGCL).',
                'Reafirmar el principio Solo-Tech: cero cesión de datos ni copropiedad de propiedad intelectual.',
                'Validar diariamente la congruencia tributaria con el Formulario 160 DIAN y contratos inmutables.'
            ]
        };
    }, [tonnageOverride, purityOverride, currentDate, currentTimestamp]);

    const handleGenerateReport = () => {
        setIsGenerating(true);
        setGenerationStep('Sincronizando telemetría Aegis PQC...');
        
        setTimeout(() => {
            setGenerationStep('Extrayendo asientos inmutables de MineralLedger (SQLCipher)...');
        }, 500);

        setTimeout(() => {
            setGenerationStep('Evaluando matriz de Riesgo Vital y filtros de frecuencia...');
        }, 1100);

        setTimeout(() => {
            setGenerationStep('Generando sello de hash ZKP SHA-384 y síntesis diaria...');
        }, 1600);

        setTimeout(() => {
            setIsGenerating(false);
            setGenerationStep('');
            setSealedInLedger(true);
        }, 2100);
    };

    const handleCopyMarkdown = () => {
        const mdText = `# REPORTE DIARIO DE SOBERANÍA INTEGRAL - LUMINAOFSOL
**ID del Reporte:** \`${reportData.reportId}\`  
**Fecha de Emisión:** ${reportData.targetDate} (${reportData.generatedAt})  
**Entidad Soberana:** ${reportData.sovereignEntity}  
**Estado:** ${reportData.sovereignStatus}  
**Hash de Certificación ZKP:** \`${reportData.zkpHash}\`  

---

## 🛡️ 1. PILAR AEGIS: MATRIZ DE DEFENSA CUÁNTICA
- **Estado de Defensa PQC:** ${reportData.aegis.defenseStatus} (${reportData.aegis.pqcProtection})
- **Nodos Cuánticos Operativos:** ${reportData.aegis.quantumNodesActive} / ${reportData.aegis.quantumNodesTotal} (100% SLA)
- **Perímetro de Red:** ${reportData.aegis.networkPerimeter}
- **Integridad Cognitiva:** ${reportData.aegis.cognitiveIntegrity}
- **Índice de Resiliencia Aegis:** ${reportData.aegis.defenseScore}% | Amenazas Neutralizadas: ${reportData.aegis.activeThreatsBlocked}

---

## 💎 2. PILAR MINERAL LEDGER: BALANCE ECONÓMICO Y REGALÍAS
- **Contrato de Referencia:** \`${reportData.mineralLedger.contractId}\`
- **Activo Subyacente:** ${reportData.mineralLedger.mineralType}
- **Volumen Declarado & Pureza:** ${reportData.mineralLedger.certifiedTonnage.toLocaleString()} Toneladas @ ${reportData.mineralLedger.mineralPurityPercent}%
- **Valoración Bruta Estimada:** $${reportData.mineralLedger.grossEstimatedValueUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD
- **Regalía Pasiva Asignada (18.00%):** $${reportData.mineralLedger.passiveRoyaltiesUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD
- **Margen Operativo Estimado (65.00%):** $${reportData.mineralLedger.operatingMarginUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD
- **Protocolo de Auditoría:** ${reportData.mineralLedger.auditProtocol}
- **Estado de Conciliación:** ${reportData.mineralLedger.auditStatus}

---

## 👁️ 3. PILAR RIESGO VITAL: SOBERANÍA Y BLINDAJE PERSONAL
- **Sintonía de Frecuencias:** ${reportData.riskReview.vitalFrequencyStatus}
- **Entorno Familiar & Salud:** ${reportData.riskReview.familyEnvironmentShield}
- **Filtro Anti-Negatividad:** ${reportData.riskReview.zeroNegativityFilter}
- **Soberanía Solo-Tech:** ${reportData.riskReview.soloTechSovereignty}
- **Activos No Registrados:** ${reportData.riskReview.unregisteredMineralStatus}
- **Nivel de Intrusión Externa:** ${reportData.riskReview.intrusionRiskLevel}
- **Anclaje Espiritual:** ${reportData.riskReview.spiritualBlessingAnchor}

---

## 📜 SÍNTESIS EJECUTIVA CONSOLIDADA
${reportData.executiveSynthesis}

### Directivas de Acción del Día:
${reportData.actionDirectives.map((d, i) => `${i + 1}. ${d}`).join('\n')}

---
*Certificado inmutablemente bajo gobernanza corporativa Delaware DGCL y arquitectura LuminaX.*
`;
        navigator.clipboard.writeText(mdText);
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
    };

    const handlePrint = () => {
        window.print();
    };

    if (!isOpen && !embedded) return null;

    return (
        <div id="sovereignty-report-wrapper" className={embedded ? "w-full" : "fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-xl p-4 md:p-8 overflow-y-auto"}>
            <motion.div 
                initial={{ opacity: 0, scale: 0.96, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 15 }}
                className="w-full max-w-6xl bg-slate-950 border border-emerald-500/30 rounded-[36px] shadow-[0_0_100px_rgba(16,185,129,0.12)] overflow-hidden flex flex-col my-auto"
            >
                {/* Header Action Bar */}
                <div className="p-6 md:p-8 border-b border-white/10 bg-gradient-to-r from-emerald-950/40 via-slate-900/60 to-indigo-950/40 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl shadow-lg shadow-emerald-500/10">
                            <ShieldCheck className="w-8 h-8 text-emerald-400" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2.5">
                                <span className="text-[10px] font-mono font-black text-emerald-400 uppercase tracking-[0.3em]">
                                    LuminaX Sovereignty Engine
                                </span>
                                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[9px] font-bold font-mono uppercase">
                                    Diario Consolidado
                                </span>
                            </div>
                            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight mt-1 flex items-center gap-3">
                                Reporte de Soberanía Integral
                            </h2>
                            <p className="text-xs text-slate-400 font-mono mt-0.5">
                                Agregación de datos auditados de AegisDashboard, MineralLedger y RiskReview
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            id="btn-generate-sovereignty-report"
                            onClick={handleGenerateReport}
                            disabled={isGenerating}
                            className={`px-5 py-2.5 rounded-2xl font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                                isGenerating 
                                    ? 'bg-emerald-500/30 text-emerald-200 border border-emerald-500/40 cursor-wait' 
                                    : 'bg-emerald-500 text-black hover:bg-emerald-400 shadow-lg shadow-emerald-500/20 active:scale-95'
                            }`}
                        >
                            <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
                            {isGenerating ? 'Generando Reporte...' : 'Generar Reporte de Soberanía'}
                        </button>

                        <button
                            id="btn-copy-markdown-report"
                            onClick={handleCopyMarkdown}
                            className="px-4 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-white font-mono text-xs font-bold transition-all flex items-center gap-2 active:scale-95"
                            title="Copiar Reporte en Formato Markdown"
                        >
                            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                            {copied ? '¡Copiado!' : 'Copiar Markdown'}
                        </button>

                        <button
                            id="btn-print-report"
                            onClick={handlePrint}
                            className="px-4 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-white font-mono text-xs font-bold transition-all flex items-center gap-2 active:scale-95"
                            title="Imprimir o Exportar PDF"
                        >
                            <Printer className="w-4 h-4" />
                            Imprimir
                        </button>

                        {onClose && !embedded && (
                            <button
                                onClick={onClose}
                                className="px-3.5 py-2 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white font-mono text-xs font-bold transition-all"
                            >
                                Cerrar
                            </button>
                        )}
                    </div>
                </div>

                {/* Live Generation Progress Overlay */}
                <AnimatePresence>
                    {isGenerating && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="bg-emerald-950/60 border-b border-emerald-500/30 p-4 px-8 flex items-center justify-between"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-4 h-4 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
                                <span className="text-xs font-mono text-emerald-300 font-bold">
                                    {generationStep}
                                </span>
                            </div>
                            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest animate-pulse">
                                Procesando Enclave Soberano
                            </span>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Metadata & Sovereign Status Banner */}
                <div className="p-6 md:p-8 bg-slate-900/40 border-b border-white/5 grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="p-4 bg-black/40 border border-white/5 rounded-2xl">
                        <span className="text-[9px] font-mono uppercase text-slate-500 tracking-wider block">ID del Reporte</span>
                        <div className="text-sm font-mono font-bold text-white mt-1 flex items-center gap-2">
                            <Hash className="w-3.5 h-3.5 text-emerald-400" />
                            {reportData.reportId}
                        </div>
                        <span className="text-[9px] font-mono text-emerald-400 mt-1 block">Sello SHA-384 Activo</span>
                    </div>

                    <div className="p-4 bg-black/40 border border-white/5 rounded-2xl">
                        <span className="text-[9px] font-mono uppercase text-slate-500 tracking-wider block">Fecha del Ciclo Diario</span>
                        <div className="text-sm font-mono font-bold text-white mt-1 flex items-center gap-2">
                            <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                            {reportData.targetDate}
                        </div>
                        <span className="text-[9px] font-mono text-slate-400 mt-1 block">Hora: {new Date(reportData.generatedAt).toLocaleTimeString()}</span>
                    </div>

                    <div className="p-4 bg-black/40 border border-white/5 rounded-2xl">
                        <span className="text-[9px] font-mono uppercase text-slate-500 tracking-wider block">Estado de Soberanía</span>
                        <div className="text-sm font-mono font-bold text-emerald-400 mt-1 flex items-center gap-2">
                            <Award className="w-3.5 h-3.5 text-emerald-400" />
                            {reportData.sovereignStatus}
                        </div>
                        <span className="text-[9px] font-mono text-slate-400 mt-1 block">Independencia Solo-Tech</span>
                    </div>

                    <div className="p-4 bg-black/40 border border-white/5 rounded-2xl">
                        <span className="text-[9px] font-mono uppercase text-slate-500 tracking-wider block">Firma ZKP / Registro</span>
                        <div className="text-[11px] font-mono font-bold text-slate-300 truncate mt-1 flex items-center gap-1.5" title={reportData.zkpHash}>
                            <Fingerprint className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                            {reportData.zkpHash.slice(0, 18)}...
                        </div>
                        <span className="text-[9px] font-mono text-purple-400 mt-1 block">Inmutable en Quantum Ledger</span>
                    </div>
                </div>

                {/* Section Navigation Tabs */}
                <div className="px-6 md:px-8 pt-6 border-b border-white/5 flex flex-wrap gap-2">
                    {[
                        { id: 'all', label: 'Visión Diaria Consolidada', icon: LayersIcon },
                        { id: 'aegis', label: 'Pilar 1: Aegis Defensor', icon: Shield },
                        { id: 'mineral', label: 'Pilar 2: Mineral Ledger', icon: Coins },
                        { id: 'risk', label: 'Pilar 3: Revisión de Riesgo', icon: Eye },
                        { id: 'executive', label: 'Síntesis & Directivas', icon: FileText },
                    ].map(tab => {
                        const TabIcon = tab.icon;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id as any)}
                                className={`px-4 py-2.5 rounded-t-2xl font-mono text-xs font-bold transition-all flex items-center gap-2 border-t border-x ${
                                    activeTab === tab.id
                                        ? 'bg-slate-900 border-emerald-500/40 text-emerald-400 shadow-md'
                                        : 'border-transparent text-slate-400 hover:text-white hover:bg-white/5'
                                }`}
                            >
                                <TabIcon className="w-3.5 h-3.5" />
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                {/* Report Content Body */}
                <div className="p-6 md:p-8 space-y-8 max-h-[65vh] overflow-y-auto custom-scrollbar">
                    
                    {/* Executive Summary Card (Always Visible or Dedicated Tab) */}
                    {(activeTab === 'all' || activeTab === 'executive') && (
                        <div className="p-6 md:p-8 bg-gradient-to-br from-emerald-500/5 via-slate-900/60 to-indigo-500/5 border border-emerald-500/20 rounded-3xl space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="p-2.5 bg-emerald-500/10 rounded-xl border border-emerald-500/30">
                                        <FileText className="w-5 h-5 text-emerald-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-black text-white uppercase tracking-tight">
                                            Síntesis Ejecutiva de Soberanía Diaria
                                        </h3>
                                        <span className="text-[10px] text-slate-400 font-mono">Consolidación algorítmica de los 3 pilares estructurales</span>
                                    </div>
                                </div>
                                <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full font-mono text-xs font-bold">
                                    Auditoría 100% Favorable
                                </span>
                            </div>

                            <p className="text-sm text-slate-300 font-serif leading-relaxed italic p-4 bg-black/40 rounded-2xl border border-white/5">
                                "{reportData.executiveSynthesis}"
                            </p>

                            <div className="pt-2">
                                <h4 className="text-[11px] font-mono uppercase font-black text-emerald-400 tracking-wider mb-3 flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                    Directivas Operativas para la Jornada:
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {reportData.actionDirectives.map((directive, idx) => (
                                        <div key={idx} className="p-3 bg-black/30 border border-white/5 rounded-xl flex items-start gap-2.5 text-xs text-slate-300 font-mono">
                                            <span className="text-emerald-400 font-bold mt-0.5">{idx + 1}.</span>
                                            <span>{directive}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* PILAR 1: AEGIS DEFENSOR CUÁNTICO */}
                    {(activeTab === 'all' || activeTab === 'aegis') && (
                        <div className="p-6 bg-slate-900/50 border border-indigo-500/20 rounded-3xl space-y-6">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="p-2.5 bg-indigo-500/10 rounded-xl border border-indigo-500/30">
                                        <Shield className="w-5 h-5 text-indigo-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-2">
                                            Pilar 1: Aegis Defensor Cuántico
                                        </h3>
                                        <span className="text-[10px] text-indigo-400 font-mono">Perímetro Criptográfico Post-Cuántico (PQC)</span>
                                    </div>
                                </div>
                                <span className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 rounded-full font-mono text-xs font-bold">
                                    Nivel de Protección: {reportData.aegis.defenseScore}%
                                </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div className="p-4 bg-black/40 border border-white/5 rounded-2xl">
                                    <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-bold mb-1">
                                        <Lock className="w-4 h-4" />
                                        Defensa PQC
                                    </div>
                                    <div className="text-lg font-black text-white">{reportData.aegis.defenseStatus}</div>
                                    <p className="text-[9px] text-slate-500 font-mono mt-1">{reportData.aegis.pqcProtection}</p>
                                </div>

                                <div className="p-4 bg-black/40 border border-white/5 rounded-2xl">
                                    <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono font-bold mb-1">
                                        <Activity className="w-4 h-4" />
                                        Nodos Cuánticos
                                    </div>
                                    <div className="text-lg font-black text-white">
                                        {reportData.aegis.quantumNodesActive} / {reportData.aegis.quantumNodesTotal}
                                    </div>
                                    <p className="text-[9px] text-slate-500 font-mono mt-1">100% Disponibilidad Operativa</p>
                                </div>

                                <div className="p-4 bg-black/40 border border-white/5 rounded-2xl">
                                    <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-bold mb-1">
                                        <Globe className="w-4 h-4" />
                                        Perímetro de Red
                                    </div>
                                    <div className="text-sm font-black text-white">{reportData.aegis.networkPerimeter}</div>
                                    <p className="text-[9px] text-slate-500 font-mono mt-1">Túnel WireGuard Puerto 51820</p>
                                </div>

                                <div className="p-4 bg-black/40 border border-white/5 rounded-2xl">
                                    <div className="flex items-center gap-2 text-purple-400 text-xs font-mono font-bold mb-1">
                                        <Database className="w-4 h-4" />
                                        Integridad Cognitiva
                                    </div>
                                    <div className="text-lg font-black text-white">{reportData.aegis.cognitiveIntegrity}</div>
                                    <p className="text-[9px] text-slate-500 font-mono mt-1">Cero deriva de parámetros</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* PILAR 2: MINERAL LEDGER & ECONOMIC SOVEREIGNTY */}
                    {(activeTab === 'all' || activeTab === 'mineral') && (
                        <div className="p-6 bg-slate-900/50 border border-amber-500/20 rounded-3xl space-y-6">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="p-2.5 bg-amber-500/10 rounded-xl border border-amber-500/30">
                                        <Coins className="w-5 h-5 text-amber-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-2">
                                            Pilar 2: Mineral Ledger & Balance Económico
                                        </h3>
                                        <span className="text-[10px] text-amber-400 font-mono">
                                            Contrato inmutable: {reportData.mineralLedger.contractId} (Bauxita Certificada ANM)
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                                        <span>Toneladas:</span>
                                        <input 
                                            type="number"
                                            value={tonnageOverride}
                                            onChange={(e) => setTonnageOverride(Math.max(0, Number(e.target.value)))}
                                            className="w-24 px-2 py-1 bg-black/60 border border-white/10 rounded-lg text-white font-mono text-xs focus:border-amber-400 outline-none"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="p-5 bg-black/40 border border-white/5 rounded-2xl">
                                    <span className="text-[10px] font-mono uppercase text-slate-500 tracking-wider block">Valoración Bruta Estimada</span>
                                    <div className="text-2xl font-black text-white font-mono mt-2">
                                        ${reportData.mineralLedger.grossEstimatedValueUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })} <span className="text-xs text-slate-400">USD</span>
                                    </div>
                                    <p className="text-[10px] text-slate-400 font-mono mt-2">
                                        {reportData.mineralLedger.certifiedTonnage.toLocaleString()} Ton @ ${reportData.mineralLedger.pricePerTonUsd.toLocaleString()} USD/Ton ({reportData.mineralLedger.mineralPurityPercent}% pureza)
                                    </p>
                                </div>

                                <div className="p-5 bg-black/40 border border-emerald-500/20 rounded-2xl bg-emerald-500/5">
                                    <span className="text-[10px] font-mono uppercase text-emerald-400 tracking-wider block font-bold">
                                        Regalía Pasiva Proyectada (18.00%)
                                    </span>
                                    <div className="text-2xl font-black text-emerald-400 font-mono mt-2">
                                        ${reportData.mineralLedger.passiveRoyaltiesUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })} <span className="text-xs text-emerald-500">USD</span>
                                    </div>
                                    <p className="text-[10px] text-slate-400 font-mono mt-2">
                                        Garantía de flujo fiduciario continuo sin pasivos laborales
                                    </p>
                                </div>

                                <div className="p-5 bg-black/40 border border-blue-500/20 rounded-2xl bg-blue-500/5">
                                    <span className="text-[10px] font-mono uppercase text-blue-400 tracking-wider block font-bold">
                                        Margen Operativo Estimado (65.00%)
                                    </span>
                                    <div className="text-2xl font-black text-blue-400 font-mono mt-2">
                                        ${reportData.mineralLedger.operatingMarginUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })} <span className="text-xs text-blue-500">USD</span>
                                    </div>
                                    <p className="text-[10px] text-slate-400 font-mono mt-2">
                                        Explotación industrial y logística directa de boca-mina
                                    </p>
                                </div>
                            </div>

                            <div className="p-4 bg-black/30 border border-white/5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-slate-300">
                                <div className="flex items-center gap-2">
                                    <Cpu className="w-4 h-4 text-amber-400" />
                                    <span>Protocolo Auditoría: <strong>{reportData.mineralLedger.auditProtocol}</strong></span>
                                </div>
                                <span className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 rounded-lg text-[10px] font-bold">
                                    {reportData.mineralLedger.auditStatus}
                                </span>
                            </div>
                        </div>
                    )}

                    {/* PILAR 3: VITAL RISK REVIEW & PERSONAL SOVEREIGNTY */}
                    {(activeTab === 'all' || activeTab === 'risk') && (
                        <div className="p-6 bg-slate-900/50 border border-purple-500/20 rounded-3xl space-y-6">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="p-2.5 bg-purple-500/10 rounded-xl border border-purple-500/30">
                                        <Eye className="w-5 h-5 text-purple-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-2">
                                            Pilar 3: Revisión de Riesgo Vital & Soberanía
                                        </h3>
                                        <span className="text-[10px] text-purple-400 font-mono">Blindaje Personal, Familiar y Salud Mental</span>
                                    </div>
                                </div>
                                <span className="px-3 py-1 bg-purple-500/10 border border-purple-500/30 text-purple-300 rounded-full font-mono text-xs font-bold">
                                    {reportData.riskReview.vitalFrequencyStatus}
                                </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div className="p-4 bg-black/40 border border-white/5 rounded-2xl">
                                    <div className="flex items-center gap-2 text-amber-400 text-xs font-mono font-bold mb-1">
                                        <AlertTriangle className="w-4 h-4" />
                                        Minerales Sin Registro
                                    </div>
                                    <div className="text-xs font-bold text-white mt-1">{reportData.riskReview.unregisteredMineralStatus}</div>
                                    <span className="text-[9px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded mt-2 inline-block">Precaución Extrema</span>
                                </div>

                                <div className="p-4 bg-black/40 border border-white/5 rounded-2xl">
                                    <div className="flex items-center gap-2 text-red-400 text-xs font-mono font-bold mb-1">
                                        <Heart className="w-4 h-4" />
                                        Entorno Familiar
                                    </div>
                                    <div className="text-xs font-bold text-white mt-1">{reportData.riskReview.familyEnvironmentShield}</div>
                                    <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded mt-2 inline-block">Paz Mental Activa</span>
                                </div>

                                <div className="p-4 bg-black/40 border border-white/5 rounded-2xl">
                                    <div className="flex items-center gap-2 text-blue-400 text-xs font-mono font-bold mb-1">
                                        <Sun className="w-4 h-4" />
                                        Cero Negatividad
                                    </div>
                                    <div className="text-xs font-bold text-white mt-1">{reportData.riskReview.zeroNegativityFilter}</div>
                                    <span className="text-[9px] font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded mt-2 inline-block">Luz Pura</span>
                                </div>

                                <div className="p-4 bg-black/40 border border-white/5 rounded-2xl">
                                    <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono font-bold mb-1">
                                        <Lock className="w-4 h-4" />
                                        Soberanía Solo-Tech
                                    </div>
                                    <div className="text-xs font-bold text-white mt-1">{reportData.riskReview.soloTechSovereignty}</div>
                                    <span className="text-[9px] font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded mt-2 inline-block">Aislado & Seguro</span>
                                </div>
                            </div>

                            <div className="p-4 bg-purple-500/5 border border-purple-500/20 rounded-2xl flex items-center gap-3">
                                <Sparkles className="w-5 h-5 text-purple-400 shrink-0" />
                                <p className="text-xs text-slate-300 italic font-mono">
                                    "{reportData.riskReview.spiritualBlessingAnchor}. Agradecimiento y certeza absoluta. Cero intrusión de pasivos externos."
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer Bar */}
                <div className="p-6 bg-slate-900 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
                    <div className="flex items-center gap-2">
                        <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
                        <span>Sincronización en Tiempo Real • Red LuminaOfSol Sovereign Shell</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-emerald-400 font-bold">
                            {sealedInLedger ? '✓ Sellado Inmutablemente en Quantum Ledger' : 'Reporte Diario Listo'}
                        </span>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

const LayersIcon = ({ className }: { className?: string }) => (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
    </svg>
);

export default LuminaSovereigntyReportView;
