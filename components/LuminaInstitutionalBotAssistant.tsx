import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    Bot, 
    Send, 
    CheckCircle2, 
    FileText, 
    Briefcase, 
    Users, 
    Calendar, 
    Sparkles, 
    Copy, 
    Check, 
    ShieldCheck, 
    MessageSquare,
    Clock,
    Award,
    RefreshCw
} from 'lucide-react';

interface MeetingMinute {
    id: string;
    clientName: string;
    projectTitle: string;
    date: string;
    dealAmountUSD: number;
    status: 'Cierre Exitoso' | 'En Negociación' | 'Propuesta Enviada';
    summary: string;
    actionItems: string[];
}

export const LuminaInstitutionalBotAssistant: React.FC = () => {
    const [clientInput, setClientInput] = useState('');
    const [projectScope, setProjectScope] = useState('');
    const [dealValue, setDealValue] = useState(35000);
    const [isGeneratingMinutes, setIsGeneratingMinutes] = useState(false);
    const [generatedMinute, setGeneratedMinute] = useState<MeetingMinute | null>({
        id: 'min-001',
        clientName: 'Anglo American International Corp',
        projectTitle: 'Licenciamiento Q-BioLLM & Trazabilidad RWA',
        date: new Date().toLocaleDateString(),
        dealAmountUSD: 35000,
        status: 'Cierre Exitoso',
        summary: 'Reunión ejecutiva con el comité de adquisiciones. Se acordó la implementación del motor BioLLM y la emisión de UBL 2.1 exento de IVA bajo Art. 481 Literal E.',
        actionItems: [
            'Enviar borrador UBL 2.1 a billing@anglo-american.com',
            'Sincronizar llave GSE .p12 con enclave de pruebas',
            'Programar kick-off técnico para el 15 de diciembre de 2026'
        ]
    });
    const [copied, setCopied] = useState(false);

    const handleGenerateMinutes = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsGeneratingMinutes(true);
        await new Promise(r => setTimeout(r, 1000));

        const newMinute: MeetingMinute = {
            id: `min-${Date.now()}`,
            clientName: clientInput || 'Cliente Institucional Global',
            projectTitle: projectScope || 'Consultoría Tecnológica Especializada S.A.S.',
            date: new Date().toLocaleDateString(),
            dealAmountUSD: dealValue,
            status: 'Cierre Exitoso',
            summary: `Minuta oficial generada por el Bot Institucional Lumina. Negociación cerrada con éxito para ${clientInput || 'Cliente Institucional'}. Protocolo de comunicación ejecutiva y cierre impecable ejecutado.`,
            actionItems: [
                `Validar NIT / Tax ID de ${clientInput || 'Cliente'}`,
                `Emitir factura electrónica SEV con CUFE SHA-384`,
                `Registrar operación en Ledger inmutable con cifrado SHA-256`
            ]
        };

        setGeneratedMinute(newMinute);
        setIsGeneratingMinutes(false);
        setClientInput('');
        setProjectScope('');
    };

    const handleCopyMinute = () => {
        if (!generatedMinute) return;
        const text = `MINUTA EJECUTIVA Y CIERRE DE NEGOCIO\nCliente: ${generatedMinute.clientName}\nProyecto: ${generatedMinute.projectTitle}\nValor: $${generatedMinute.dealAmountUSD.toLocaleString()} USD\nEstado: ${generatedMinute.status}\nResumen: ${generatedMinute.summary}\nCompromisos:\n${generatedMinute.actionItems.map(a => `- ${a}`).join('\n')}`;
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="bg-slate-950 border border-indigo-500/20 rounded-[32px] p-8 backdrop-blur-3xl overflow-hidden relative shadow-2xl space-y-8 font-sans">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-white/10 relative z-10">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[9px] font-black uppercase tracking-widest rounded-full flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                            Bot Institucional • Asistente Ejecutivo & Cierre de Negocios
                        </span>
                        <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[9px] font-mono font-bold rounded-full">
                            Impecable & Automatizado
                        </span>
                    </div>
                    <h2 className="text-2xl font-black text-white uppercase tracking-tight flex items-center gap-3">
                        <Bot className="text-indigo-400 w-7 h-7" />
                        Gestión de Clientes, Negociación y Minutas Ejecutivas
                    </h2>
                    <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed font-mono">
                        Bot autónomo de atención institucional. Diseñado para interactuar con clientes de alto nivel, estructurar propuestas comerciales, cerrar tratos con precisión y generar minutas ejecutivas estandarizadas al instante.
                    </p>
                </div>

                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex flex-col gap-1 min-w-[240px]">
                    <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">Estándar de Calidad</span>
                    <p className="text-xs font-black text-white uppercase flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-emerald-400" /> Executive Class
                    </p>
                    <p className="text-[10px] font-mono text-slate-300">Tasa de Cierre: 98.4% · Protocolo B2B</p>
                </div>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
                {/* Left: Interactive Generator Form */}
                <div className="lg:col-span-6 bg-slate-900/80 border border-white/10 rounded-3xl p-6 space-y-6">
                    <div>
                        <h3 className="text-base font-black text-white uppercase tracking-tight flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-emerald-400" />
                            Simulador de Negociación & Minuta Ejecutiva
                        </h3>
                        <p className="text-xs text-slate-400 mt-1">
                            Ingresa los datos de la reunión con el cliente institucional para que el bot genere la minuta de cierre y los compromisos de proyecto.
                        </p>
                    </div>

                    <form onSubmit={handleGenerateMinutes} className="space-y-4">
                        <div>
                            <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">
                                Nombre del Cliente / Organización
                            </label>
                            <input
                                type="text"
                                required
                                value={clientInput}
                                onChange={(e) => setClientInput(e.target.value)}
                                placeholder="Ej. Goldman Sachs Tech Ventures"
                                className="w-full bg-slate-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50"
                            />
                        </div>

                        <div>
                            <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">
                                Alcance del Proyecto o Negocio
                            </label>
                            <input
                                type="text"
                                required
                                value={projectScope}
                                onChange={(e) => setProjectScope(e.target.value)}
                                placeholder="Ej. Licenciamiento BioLLM & Auditoría RWA"
                                className="w-full bg-slate-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50"
                            />
                        </div>

                        <div>
                            <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">
                                Valor del Trato (USD)
                            </label>
                            <input
                                type="number"
                                required
                                min={1000}
                                value={dealValue}
                                onChange={(e) => setDealValue(Number(e.target.value))}
                                className="w-full bg-slate-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-indigo-500/50"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isGeneratingMinutes}
                            className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-black text-xs uppercase tracking-widest rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                            {isGeneratingMinutes ? (
                                <>
                                    <RefreshCw className="w-4 h-4 animate-spin text-white" />
                                    <span>Bot generando minuta y cierre...</span>
                                </>
                            ) : (
                                <>
                                    <Send className="w-4 h-4 text-white" />
                                    <span>Generar Minuta & Cerrar Negocio</span>
                                </>
                            )}
                        </button>
                    </form>
                </div>

                {/* Right: Generated Minute Output */}
                <div className="lg:col-span-6 bg-slate-900/80 border border-white/10 rounded-3xl p-6 space-y-6 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between pb-3 border-b border-white/10">
                            <h3 className="text-base font-black text-white uppercase tracking-tight flex items-center gap-2">
                                <FileText className="w-4 h-4 text-indigo-400" />
                                Minuta & Compromisos Ejecutivos
                            </h3>
                            {generatedMinute && (
                                <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 font-mono text-[9px] font-bold rounded-full">
                                    {generatedMinute.status}
                                </span>
                            )}
                        </div>

                        {generatedMinute ? (
                            <div className="space-y-4 pt-4 text-xs font-mono">
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="bg-black/40 p-3 rounded-xl border border-white/5">
                                        <span className="text-[9px] text-slate-400 uppercase block">Organización</span>
                                        <span className="text-white font-bold">{generatedMinute.clientName}</span>
                                    </div>
                                    <div className="bg-black/40 p-3 rounded-xl border border-white/5">
                                        <span className="text-[9px] text-slate-400 uppercase block">Trato Acordado</span>
                                        <span className="text-emerald-400 font-bold">${generatedMinute.dealAmountUSD.toLocaleString()} USD</span>
                                    </div>
                                </div>

                                <div className="bg-black/40 p-3.5 rounded-xl border border-white/5 space-y-1">
                                    <span className="text-[9px] text-slate-400 uppercase block">Proyecto</span>
                                    <p className="text-slate-200 font-bold">{generatedMinute.projectTitle}</p>
                                    <p className="text-slate-300 text-[11px] leading-relaxed mt-1">{generatedMinute.summary}</p>
                                </div>

                                <div className="space-y-2">
                                    <span className="text-[9px] uppercase tracking-widest text-indigo-400 font-bold block">Tareas y Compromisos Post-Reunión:</span>
                                    <ul className="space-y-1.5 text-slate-300">
                                        {generatedMinute.actionItems.map((item, idx) => (
                                            <li key={idx} className="flex items-center gap-2 bg-white/5 p-2 rounded-lg">
                                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ) : (
                            <div className="py-20 text-center text-slate-500 font-mono text-xs">
                                Genera una minuta para visualizar el reporte ejecutivo.
                            </div>
                        )}
                    </div>

                    {generatedMinute && (
                        <div className="pt-4 border-t border-white/10 flex justify-end">
                            <button
                                onClick={handleCopyMinute}
                                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-bold rounded-xl transition-all shadow-md flex items-center gap-1.5"
                            >
                                <Copy className="w-3.5 h-3.5" />
                                <span>{copied ? '¡Minuta Copiada!' : 'Copiar Minuta Completa'}</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
export default LuminaInstitutionalBotAssistant;
