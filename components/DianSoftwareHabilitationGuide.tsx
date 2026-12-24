import React from 'react';
import { Code, Server, CheckCircle, RefreshCw } from 'lucide-react';

const DianSoftwareHabilitationGuide: React.FC = () => {
    return (
        <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6 space-y-6 mt-6">
            <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                <Code className="w-5 h-5 text-indigo-400" />
                Habilitación de Software Propio
            </h3>

            <div className="space-y-4">
                <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-xl">
                    <h4 className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2 mb-2">
                        <Server className="w-3.5 h-3.5" /> 1. Registro del Software
                    </h4>
                    <div className="text-[10px] text-slate-400 font-mono leading-relaxed space-y-1">
                        <p>1. Ingrese a "Facturando Electrónicamente" en la DIAN.</p>
                        <p>2. Vaya a "Configuración" -{">"} "Asociar software".</p>
                        <p>3. Tipo de proveedor: "Software Propio".</p>
                        <p>4. Nombre y PIN: Defina su nombre comercial y PIN de 5 dígitos.</p>
                        <p>5. Obtenga "Software ID" y "TestSetID".</p>
                    </div>
                </div>

                <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
                    <h4 className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-2 mb-2">
                        <CheckCircle className="w-3.5 h-3.5" /> 2. Transmisión del Protocolo de Homologación Fiscal
                    </h4>
                    <div className="text-[10px] text-slate-400 font-mono leading-relaxed space-y-1">
                        <p>1. SoftwareID (UUID 8-4-4-4-12) + PIN (5 dígitos privados) generan &lt;sts:SoftwareSecurityCode&gt; = SHA-384(SoftwareID + PIN + NumFac).</p>
                        <p>2. CUFE = SHA-384(NumFac + FecFac + HorFac(-05:00) + ... + ClTec + TipoAmb). En Set de Pruebas TipoAmb = "2" y ClTec es la Clave Técnica del rango (NO el PIN).</p>
                        <p>3. TestSetID (UUID 8-4-4-4-12 completo de 36 chars) se envía al método SOAP SendTestSetAsync en vpfe-hab.dian.gov.co.</p>
                        <p>4. Firma XML UBL 2.1 XAdES-EPES con certificado GSE RSA-SHA256/384.</p>
                    </div>
                </div>
            </div>

            <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-xl flex items-start gap-3">
                <RefreshCw className="w-5 h-5 text-indigo-400 shrink-0" />
                <p className="text-[10px] text-indigo-300 font-mono italic">
                    Una vez completado el protocolo de homologación, el software cambia automáticamente a estado "Approved" y queda habilitado para solicitar resolución de numeración en producción.
                </p>
            </div>
        </div>
    );
};

export default DianSoftwareHabilitationGuide;
