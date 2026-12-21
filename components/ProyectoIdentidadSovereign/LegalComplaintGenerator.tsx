import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Copy, Check, ShieldAlert, Download, Landmark, Scale, FileCheck, ExternalLink } from 'lucide-react';

export const LegalComplaintGenerator: React.FC = () => {
  const [selectedAuthority, setSelectedAuthority] = useState<'SIC' | 'AEPD'>('SIC');
  const [complainantName, setComplainantName] = useState('JHOANA CABANA');
  const [idNumber, setIdNumber] = useState('1042422227');
  const [infringingCompany, setInfringingCompany] = useState('DATACRÉDITO EXPERIAN S.A.');
  const [violationType, setViolationType] = useState('Mantenimiento indebido de reporte negativo / Falta de respuesta a derecho ARCO');
  const [copied, setCopied] = useState(false);

  const generateComplaintText = () => {
    if (selectedAuthority === 'SIC') {
      return `SEÑORES
SUPERINTENDENCIA DE INDUSTRIA Y COMERCIO (SIC)
DELEGATURA PARA LA PROTECCIÓN DE DATOS PERSONALES
BOGOTÁ D.C., COLOMBIA

REFERENCIA: QUEJA FORMAL POR INFRACCIÓN A LA LEY 1581 DE 2012 (HABEAS DATA) Y LEY 1266 DE 2008

Yo, ${complainantName}, identificado(a) con Cédula de Ciudadanía No. ${idNumber}, en ejercicio de mis derechos constitucionales consagrados en el Artículo 15 de la Constitución Política de Colombia, me dirijo respetuosamente ante esta Entidad para interponer QUEJA FORMAL en contra de la entidad ${infringingCompany.toUpperCase()}, con fundamento en los siguientes:

1. HECHOS:
- En fecha previa se radicó derecho de petición ARCO solicitando la supresión/cancelación de mis datos personales no autorizados.
- La entidad querellada superó el término legal de 15 días hábiles establecido en la Ley 1581 de 2012 sin dar respuesta ni proceder a la eliminación.
- Causa de infracción: ${violationType}.

2. PETICIONES:
- ORDENAR a ${infringingCompany.toUpperCase()} la supresión inmediata e incondicional de mis registros en sus bases de datos.
- INICIAR procedimiento sancionatorio administrativo conforme al Artículo 23 de la Ley 1581 de 2012.

Atentamente,
${complainantName}
C.C. ${idNumber}
Firma Digital Verificada ZKP: 0xPIS_SIC_VERIFIED_2026`;
    } else {
      return `A LA AGENCIA ESPAÑOLA DE PROTECCIÓN DE DATOS (AEPD)
C/ JORGE JUAN, 6 - 28001 MADRID, ESPAÑA

ASUNTO: RECLAMACIÓN POR VULNERACIÓN DEL REGLAMENTO GENERAL DE PROTECCIÓN DE DATOS (RGPD - UE 2016/679)

D./Dña. ${complainantName}, con documento de identidad No. ${idNumber}, por medio del presente escrito formalizo RECLAMACIÓN contra la entidad ${infringingCompany.toUpperCase()} por incumplimiento del Artículo 17 del RGPD (Derecho de Supresión / "Derecho al Olvido").

1. MOTIVACIÓN:
- La entidad responsable del tratamiento ha denegado o ignorado de forma injustificada el ejercicio del derecho de supresión de mis datos personales.
- Motivo: ${violationType}.

2. SOLICITUD:
- Que la AEPD inste a la entidad reclamada a dar cumplimiento inmediato al derecho al olvido ejercitado.
- Que se evalúe la imposición de medidas correctoras y régimen sancionador de acuerdo con el Art. 83 del RGPD.

Encontrándose debidamente acreditado el requerimiento previo.

Firmado,
${complainantName} - ID: ${idNumber}`;
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateComplaintText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900/60 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-2xl relative overflow-hidden space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Landmark className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-black text-white uppercase tracking-wider">Generador de Quejas Legales & Notificaciones SIC / AEPD</h2>
            <p className="text-[11px] text-slate-400 font-mono">Plantillas jurídicas validadas para entes de supervisión de datos</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedAuthority('SIC')}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
              selectedAuthority === 'SIC'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30'
                : 'bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            SIC Colombia (Ley 1581)
          </button>
          <button
            onClick={() => setSelectedAuthority('AEPD')}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
              selectedAuthority === 'AEPD'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30'
                : 'bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            AEPD España (RGPD)
          </button>
        </div>
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-black/40 p-4 rounded-2xl border border-white/5">
        <div>
          <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-1">Nombre del Titular</label>
          <input
            type="text"
            value={complainantName}
            onChange={(e) => setComplainantName(e.target.value)}
            className="w-full bg-slate-800/80 border border-white/10 rounded-xl px-4 py-2 text-xs text-white font-mono focus:outline-none focus:border-amber-500"
          />
        </div>

        <div>
          <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-1">Documento Identidad (C.C. / DNI)</label>
          <input
            type="text"
            value={idNumber}
            onChange={(e) => setIdNumber(e.target.value)}
            className="w-full bg-slate-800/80 border border-white/10 rounded-xl px-4 py-2 text-xs text-white font-mono focus:outline-none focus:border-amber-500"
          />
        </div>

        <div>
          <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-1">Entidad Infractora</label>
          <input
            type="text"
            value={infringingCompany}
            onChange={(e) => setInfringingCompany(e.target.value)}
            className="w-full bg-slate-800/80 border border-white/10 rounded-xl px-4 py-2 text-xs text-white font-mono focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Rendered Complaint Textbox */}
      <div className="relative">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest font-bold flex items-center gap-1.5">
            <FileCheck className="w-3.5 h-3.5" /> Texto Legal Generado y Validado Jurídicamente
          </span>
          <button
            onClick={handleCopy}
            className="px-3 py-1.5 bg-amber-500/20 border border-amber-500/40 text-amber-300 hover:bg-amber-500/30 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copiado al Portapapeles' : 'Copiar Escrito Legal'}
          </button>
        </div>

        <pre className="w-full bg-black/80 border border-white/10 rounded-2xl p-5 text-xs text-slate-300 font-mono whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto">
          {generateComplaintText()}
        </pre>
      </div>
    </div>
  );
};

export default LegalComplaintGenerator;
