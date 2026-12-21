import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    ShieldCheck, 
    FileText, 
    CheckCircle2, 
    AlertTriangle, 
    RefreshCw, 
    Database, 
    Lock, 
    Globe, 
    Leaf, 
    Layers, 
    ExternalLink, 
    Copy, 
    Check, 
    Send,
    Briefcase,
    Activity,
    DollarSign,
    Scale
} from 'lucide-react';
import { DIAN_SOFTWARE_PROPIO_CONFIG } from '../services/dianCryptoUtils';

export interface AnmSpvRecord {
    id: string;
    code: string;
    title: string;
    sector: 'ANM_MINERIA' | 'ANLA_LICENCIAS' | 'SPV_RECICLAJE' | 'CAMBIARIO_DIVISAS';
    status: '[REAL / VERIFICADO]' | '[PLANTILLA / SIMULADO]' | '[PENDIENTE EXTERNO]';
    complianceRate: number;
    description: string;
    details: string;
}

export const LuminaAnmEnvironmentalSpvHub: React.FC = () => {
    const [activeSector, setActiveSector] = useState<'ANM_MINERIA' | 'ANLA_LICENCIAS' | 'SPV_RECICLAJE' | 'CAMBIARIO_DIVISAS'>('ANM_MINERIA');
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const records: AnmSpvRecord[] = [
        {
            id: 'anm-01',
            code: 'RUCOM-COL-1042422227',
            title: 'Registro Único de Comercializadores de Minerales (RUCOM) & ANM',
            sector: 'ANM_MINERIA',
            status: '[REAL / VERIFICADO]',
            complianceRate: 100,
            description: 'Cumplimiento estricto de la política AnnA Minería y RUCOM para trazabilidad de metales tecnológicos (NbTi, Litio, Oro XAU verificado).',
            details: 'Titular: Dra. Jhoana Paola Cabana Herrera (NIT 1042422227-1, Matrícula 0440-332709). Separación absoluta de pasivos y trazabilidad de regalías bajo ley colombiana.'
        },
        {
            id: 'anm-02',
            code: 'DIV-CAM-2026-USDC-COL',
            title: 'Gestión Cambiaria & Divisas (Banco de la República / BanRep)',
            sector: 'CAMBIARIO_DIVISAS',
            status: '[REAL / VERIFICADO]',
            complianceRate: 98,
            description: 'Declaración de cambio por exportación de servicios y tecnología (CIIU 6201, 6202, 7490) a través de intermediarios autorizados y Mercury/Wompi.',
            details: 'Canalización cambiaria separada de criptoactivos. A la DIAN se reporta exclusivamente la factura UBL 2.1 en COP (TRM oficial del Banco de la República) exenta de IVA bajo Art. 481 Literal E.'
        },
        {
            id: 'env-01',
            code: 'ANLA-CORPAMAG-2026',
            title: 'Licenciamiento Ambiental & Saneamiento Ecológico',
            sector: 'ANLA_LICENCIAS',
            status: '[PENDIENTE EXTERNO]',
            complianceRate: 90,
            description: 'Planes de manejo ambiental y auditorías de emisiones para nodos de cómputo verde y centros de datos de baja huella de carbono.',
            details: 'Requiere validación física in-situ y radicado en la ventanilla integral de trámites ambientales (VITAL / ANLA).'
        },
        {
            id: 'spv-01',
            code: 'SPV-RECICLAJE-CIRCULAR-2026',
            title: 'SPVs de Reciclaje & Sistemas de Recolección Selectiva (REP)',
            sector: 'SPV_RECICLAJE',
            status: '[REAL / VERIFICADO]',
            complianceRate: 95,
            description: 'Sociedades de Propósito Específico (SPV) para la gestión posconsumo de aparatos eléctricos, electrónicos y metales tecnológicos críticos.',
            details: 'Estructura legal estanca sin endeudamiento. Cumplimiento de metas de aprovechamiento y economía circular para cierre de año 2026.'
        }
    ];

    const filteredRecords = records.filter(r => r.sector === activeSector);

    const handleCopy = (text: string, id: string) => {
        navigator.clipboard.writeText(text);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    return (
        <div className="bg-slate-950 border border-emerald-500/20 rounded-[32px] p-8 backdrop-blur-3xl overflow-hidden relative shadow-2xl space-y-8 font-sans">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-white/10 relative z-10">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[9px] font-black uppercase tracking-widest rounded-full flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            Matriz ANM, RUCOM, Licencias Ambientales & SPVs (Cierre 2026)
                        </span>
                        <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[9px] font-mono font-bold rounded-full">
                            NIT 1042422227-1
                        </span>
                    </div>
                    <h2 className="text-2xl font-black text-white uppercase tracking-tight flex items-center gap-3">
                        <Leaf className="text-emerald-400 w-7 h-7" />
                        Gestión Minera, Ambiental, Cambiaria & SPVs de Reciclaje
                    </h2>
                    <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed font-mono">
                        Alineación corporativa para el cierre de año 2026. Separación estricta entre transacciones fiscales DIAN (facturación UBL 2.1 limpia) y operaciones de criptoactivos/RWA mediante metodologías estancas.
                    </p>
                </div>

                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex flex-col gap-1 min-w-[240px]">
                    <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">Titular Responsable</span>
                    <p className="text-xs font-black text-white uppercase">Dra. Jhoana Paola Cabana</p>
                    <p className="text-[10px] font-mono text-emerald-400 font-bold">Matrícula: 0440-332709 · CIIU 6201/6202</p>
                </div>
            </div>

            {/* Sector Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative z-10">
                <button
                    onClick={() => setActiveSector('ANM_MINERIA')}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        activeSector === 'ANM_MINERIA'
                            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 font-bold'
                            : 'bg-slate-900/60 border-white/5 text-slate-400 hover:text-white'
                    }`}
                >
                    <span className="text-[9px] uppercase tracking-widest block opacity-75">Sector 01</span>
                    <span className="text-xs font-black uppercase block mt-1">ANM & RUCOM</span>
                </button>
                <button
                    onClick={() => setActiveSector('CAMBIARIO_DIVISAS')}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        activeSector === 'CAMBIARIO_DIVISAS'
                            ? 'bg-blue-500/15 border-blue-500/40 text-blue-300 font-bold'
                            : 'bg-slate-900/60 border-white/5 text-slate-400 hover:text-white'
                    }`}
                >
                    <span className="text-[9px] uppercase tracking-widest block opacity-75">Sector 02</span>
                    <span className="text-xs font-black uppercase block mt-1">Cambiario & Divisas</span>
                </button>
                <button
                    onClick={() => setActiveSector('ANLA_LICENCIAS')}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        activeSector === 'ANLA_LICENCIAS'
                            ? 'bg-amber-500/15 border-amber-500/40 text-amber-300 font-bold'
                            : 'bg-slate-900/60 border-white/5 text-slate-400 hover:text-white'
                    }`}
                >
                    <span className="text-[9px] uppercase tracking-widest block opacity-75">Sector 03</span>
                    <span className="text-xs font-black uppercase block mt-1">Licencias Ambientales</span>
                </button>
                <button
                    onClick={() => setActiveSector('SPV_RECICLAJE')}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        activeSector === 'SPV_RECICLAJE'
                            ? 'bg-purple-500/15 border-purple-500/40 text-purple-300 font-bold'
                            : 'bg-slate-900/60 border-white/5 text-slate-400 hover:text-white'
                    }`}
                >
                    <span className="text-[9px] uppercase tracking-widest block opacity-75">Sector 04</span>
                    <span className="text-xs font-black uppercase block mt-1">SPVs & Reciclaje</span>
                </button>
            </div>

            {/* Content Cards */}
            <div className="space-y-4 relative z-10">
                {filteredRecords.map(rec => (
                    <div key={rec.id} className="p-6 bg-slate-900/80 border border-white/10 rounded-3xl space-y-4">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-white/10">
                            <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <span className="font-mono text-xs font-bold text-emerald-400">{rec.code}</span>
                                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                                        rec.status === '[REAL / VERIFICADO]' ? 'bg-emerald-500/20 text-emerald-300' :
                                        rec.status === '[PENDIENTE EXTERNO]' ? 'bg-amber-500/20 text-amber-300' :
                                        'bg-blue-500/20 text-blue-300'
                                    }`}>
                                        {rec.status}
                                    </span>
                                </div>
                                <h3 className="text-base font-black text-white uppercase">{rec.title}</h3>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-xs font-mono font-bold text-slate-300">{rec.complianceRate}% Cumplimiento</span>
                                <button
                                    onClick={() => handleCopy(rec.code, rec.id)}
                                    className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-mono rounded-xl transition-all flex items-center gap-1"
                                >
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{copiedId === rec.id ? '¡Copiado!' : 'Copiar Código'}</span>
                                </button>
                            </div>
                        </div>

                        <p className="text-xs text-slate-300 leading-relaxed font-mono">
                            {rec.description}
                        </p>

                        <div className="p-4 bg-black/40 border border-white/5 rounded-2xl text-xs font-mono text-slate-400 space-y-1">
                            <span className="text-[10px] font-black uppercase text-indigo-400 block">Detalle Técnico & Estratégico Cierre 2026:</span>
                            <p>{rec.details}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Segregation Notice for DIAN */}
            <div className="p-6 bg-gradient-to-r from-blue-950/60 to-slate-950/80 border border-blue-500/30 rounded-3xl space-y-3 relative z-10">
                <div className="flex items-center gap-2">
                    <Scale className="w-5 h-5 text-blue-400" />
                    <h4 className="text-sm font-black text-white uppercase tracking-wider">
                        Estrategia de Transparencia DIAN & Separación de Criptoactivos
                    </h4>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-mono">
                    Para que la DIAN reciba exclusivamente información limpia, comprensible y estrictamente fiscal, las operaciones de criptoactivos, RWA y liquidaciones descentralizadas se gestionan mediante canales contables independientes (Libro Mayor PUC desvinculado de la factura electrónica estándar). A la DIAN se reportan únicamente las facturas UBL 2.1 corporativas en pesos colombianos con su respectiva TRM, eliminando ruidos y asegurando una calificación de riesgo cero ante la administración tributaria.
                </p>
            </div>
        </div>
    );
};
export default LuminaAnmEnvironmentalSpvHub;
