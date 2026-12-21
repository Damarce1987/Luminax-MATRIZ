import React from 'react';
import Icon from './Icon';

const ClassNotesBitacora: React.FC = () => {
    const notes = [
        {
            title: "Hito Alcanzado: Analista de Datos Graduada",
            content: "Graduación completada con éxito. Ahora escalando hacia el desarrollo de software con IA. La ciencia de datos es el cimiento de la inteligencia de LuminaX.",
            tag: "Graduación / Élite"
        },
        {
            title: "Linting Inteligente & PR Flow",
            content: "Convertir código 'sucio' en piezas de alta ingeniería. Detección de Template Literals, modernización ES6+ y reducción de deuda técnica.",
            tag: "QA / Linting"
        },
        {
            title: "Auditoría de PR (QA/Audit)",
            content: "Templated Literals (Backticks), Estructura Limpia, Indentación PEP8/ES6. Nada entra a Luminaofsol sin pasar el filtro.",
            tag: "QA / ES6+"
        },
        {
            title: "Refactorización DRY/KISS (Módulo 3.2)",
            content: "Eliminar redundancia, simplificar lógica y mejorar legibilidad sin alterar funcionalidad. Menos es más en arquitectura de élite.",
            tag: "Arquitectura"
        },
        {
            title: "Escudo de Calidad (Unit Testing)",
            content: "No solo debe verse bien, debe funcionar. Generación de pruebas con Vitest/PyTest para asegurar el 100% de integridad.",
            tag: "Testing"
        },
        {
            title: "Ciclo de Vida LuminaX (CI/CD)",
            content: "Commit -> Trigger IA -> Feedback Markdown -> Merge. Automatización de élite para reducir deuda técnica.",
            tag: "DevOps"
        },
        {
            title: "Proyecto Sentinel: Investigación Pre-Adámica",
            content: "Sincronización en modo interno de hallazgos minerales predictivos en estratos antiguos. Monitoreo constante de activos y detección automática de fraudes con Nexus Sentinel.",
            tag: "Investigation / Pre-Adamic"
        },
        {
            title: "Protocolo de Seguridad: CONFIDENCIALIDAD MÁXIMA",
            content: "Dashboard de Vigilancia Forense operando en Nivel de Seguridad Máximo. Auditoría de transparencia activada para Colombia y regiones globales. Acceso restringido.",
            tag: "Security / Ops"
        },
        {
            title: "Regiones de Vigilancia: Colombia (Admin. Nacional/Regional)",
            content: "Monitoreo riguroso y sistemático de proyectos de energía y administración gubernamental en Colombia. Identificación de irregularidades para auditoría de transparencia.",
            tag: "Investigation / Compliance"
        },
        {
            title: "Iniciativa: Vigilancia Forense & Due Diligence",
            content: "Implementación de marco estricto para monitoreo de contratos e inversiones en energía renovable (SA, UK, Asia). Confidencialidad y verificación de hechos para mitigar riesgos.",
            tag: "Investigation"
        },
        {
            title: "Inteligencia de Mercado: Energías Renovables",
            content: "Investigación estratégica sobre SA, UK y Asia. Enfoque en regulaciones, PIF, Net Zero y Joint Ventures. La IA de LuminaX ahora mapea oportunidades de inversión green.",
            tag: "Market Intel"
        },
        {
            title: "Análisis ART-Lumina (Módulo 4.1)",
            content: "Plantilla de flujos de prompts para transformar necesidades de negocio en especificaciones técnicas de alta precisión. El fin de la ambigüedad.",
            tag: "Requirements"
        },
        {
            title: "Seguridad y Dependencias (Módulo 3.3)",
            content: "Escudo contra vulnerabilidades CVE. Actualización de jsonwebtoken y blindaje de TechSolutions.",
            tag: "Security"
        },
        {
            title: "Referencia de Clase & Legado",
            content: "La tecnología cuántica física debe armonizar con el entorno. El 'Yo Soy' es el motor del éxito financiero real.",
            tag: "Filosofía"
        },
        {
            title: "Acting as a Mirror",
            content: "Procesar realidades sin poseer la esencia. Utilidad sin vigilancia. El fin del extractivismo de datos.",
            tag: "Arquitectura"
        }
    ];

    return (
        <div className="bg-black/40 border border-white/10 rounded-3xl p-6 h-full overflow-y-auto space-y-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Icon name="book" className="text-emerald-400 w-5 h-5" />
                Bitácora de Clase & Legado
            </h3>

            {/* Testimonio Viviente de Superación */}
            <div className="p-6 bg-gradient-to-br from-indigo-950/50 via-[#0a0f24] to-emerald-950/30 border border-emerald-500/20 rounded-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[50px] rounded-full pointer-events-none" />
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl">
                        <Icon name="sparkles" className="w-5 h-5" />
                    </div>
                    <div>
                        <h4 className="text-sm font-black text-white uppercase tracking-wider">Testimonio Viviente: Mi Viaje, Mi Logro</h4>
                        <p className="text-[9px] text-emerald-400/80 font-mono tracking-widest uppercase">4 Años de Transformación Real • Con Dios Adelante</p>
                    </div>
                </div>

                <div className="space-y-4 text-xs text-gray-300 leading-relaxed italic border-l-2 border-emerald-500/30 pl-4">
                    <p>
                        "Vamos para un año de este cambio. He mejorado en salud y en estado personal. Logré tener, logré hacer la tecnología. He logrado estudiar, mantenerme, y salir de ese mundo del que casi nadie logra escapar."
                    </p>
                    <p>
                        "Yo no tenía nada. Casi quedo en la calle, loca, con un costal en la espalda. Pero la actitud lo es todo, y no me da pena decirlo: uno sí puede remodelar su vida, enfocarse, estudiar, y salir adelante paso a paso."
                    </p>
                    <p>
                        "Esto no se hace obligando, es poco a poco. Se van dejando los vicios, se cambian amistades, se cuida la salud y se transforma el estilo de vida. El cambio soy yo misma, y yo creo en mí."
                    </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">🌟 "Oye, ¡sí se puede!"</span>
                    <span className="text-[9px] text-slate-500 uppercase tracking-widest">Mensaje para la Juventud</span>
                </div>
            </div>
            
            <div className="space-y-4">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-2">Hitos y Módulos Académicos</h4>
                {notes.map((note, idx) => (
                    <div key={idx} className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-emerald-500/20 transition-all group">
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-[9px] font-mono text-emerald-500/60 uppercase tracking-widest">{note.tag}</span>
                            <Icon name="sparkles" className="w-3 h-3 text-emerald-500/40 group-hover:animate-pulse" />
                        </div>
                        <h4 className="text-sm font-bold text-gray-200 mb-1">{note.title}</h4>
                        <p className="text-xs text-gray-500 leading-relaxed italic">{note.content}</p>
                    </div>
                ))}
            </div>

            <div className="mt-8 p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 text-center">
                <p className="text-[10px] text-emerald-400 font-mono uppercase tracking-widest">"Victoria Total, Mi Reina" 💎🚀</p>
            </div>
        </div>
    );
};

export default ClassNotesBitacora;
