import React from 'react';
import { FileText, ShieldCheck, Settings, AlertCircle } from 'lucide-react';

const DianResolutionGuide: React.FC = () => {
    return (
        <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6 space-y-6">
            <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-400" />
                Guía de Resolución de Autorización
            </h3>

            <div className="space-y-4">
                <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-xl">
                    <h4 className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2 mb-2">
                        <Settings className="w-3.5 h-3.5" /> Fase 1: Portal MUISCA
                    </h4>
                    <div className="text-[10px] text-slate-400 font-mono leading-relaxed space-y-1">
                        <p>1. Ingrese a "Usuario Registrado" en el portal DIAN.</p>
                        <p>2. Navegue a "Numeración de Facturación" -{">"} "Solicitar Numeración".</p>
                        <p>3. Defina los prefijos y rangos autorizados.</p>
                        <p>4. Firme electrónicamente el Formato 1302 y obtenga el Formato 1876 definitivo.</p>
                    </div>
                </div>

                <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
                    <h4 className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-2 mb-2">
                        <ShieldCheck className="w-3.5 h-3.5" /> Fase 2: Portal Factura Electrónica
                    </h4>
                    <div className="text-[10px] text-slate-400 font-mono leading-relaxed space-y-1">
                        <p>1. Ingrese a "Facturando Electrónicamente" -{">"} Acceso por Token.</p>
                        <p>2. Vaya a "Configuración" -{">"} "Asociar prefijos".</p>
                        <p>3. Seleccione el software y el prefijo autorizado en la Fase 1.</p>
                        <p>4. Finalice la asociación para activar rangos en producción.</p>
                    </div>
                </div>
            </div>

            <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-xl flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />
                <p className="text-[10px] text-amber-300 font-mono italic">
                    Nota: Tras firmar el Formato 1876, puede tardar hasta 2 horas en reflejarse el prefijo para la asociación en el portal secundario.
                </p>
            </div>
        </div>
    );
};

export default DianResolutionGuide;
