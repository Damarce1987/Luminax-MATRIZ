import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Search,
  Copy,
  Check,
  ExternalLink,
  Cpu,
  Lock,
  RefreshCw,
  FileCode
} from 'lucide-react';
import { generateSHA384 } from '../services/dianCryptoUtils';

interface VerificationResult {
  isValidSha384: boolean;
  length: number;
  isHexOnly: boolean;
  documentType: 'CUFE' | 'CUDE' | 'CUNE' | 'Desconocido';
  environment: 'Habilitación (Amb 2)' | 'Producción (Amb 1)' | 'Indeterminado';
  errorMessages: string[];
  warningMessages: string[];
  qrUrlHab: string;
  qrUrlProd: string;
}

export const DianCufeCudsVerifierTool: React.FC = () => {
  const [inputHash, setInputHash] = useState<string>(
    '0d1f9c1aaa5138334049572b69deb59cf3dce0e1d7f284478726a8a87547c95ad2d30ce2ecc868de713748a9a2981e1a'
  );
  const [docCategory, setDocCategory] = useState<'CUFE' | 'CUDE' | 'CUNE'>('CUFE');
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  // Analysis function
  const analyzeHash = (rawStr: string): VerificationResult => {
    const cleaned = (rawStr || '').trim().toLowerCase();
    const length = cleaned.length;
    const isHexOnly = /^[0-9a-f]*$/.test(cleaned);
    const isValidSha384 = length === 96 && isHexOnly;

    const errorMessages: string[] = [];
    const warningMessages: string[] = [];

    if (!cleaned) {
      errorMessages.push('El campo de código CUFE/CUDE está vacío.');
    } else {
      if (length !== 96) {
        if (length === 64) {
          errorMessages.push(
            'Longitud de 64 caracteres detectada. Este es un hash SHA-256 (estándar antiguo o nota de soporte), pero la DIAN exige SHA-384 (96 caracteres) para facturas electrónicas UBL 2.1.'
          );
        } else {
          errorMessages.push(
            `Longitud inválida: tiene ${length} caracteres. El estándar DIAN SHA-384 exige exactamente 96 caracteres hexadecimales.`
          );
        }
      }
      if (!isHexOnly) {
        errorMessages.push(
          'El código contiene caracteres no hexadecimales (fuera de 0-9 y a-f). Puede incluir espacios, guiones o saltos de línea accidentales.'
        );
      }
    }

    // Determine environment heuristic or default
    const environment: 'Habilitación (Amb 2)' | 'Producción (Amb 1)' | 'Indeterminado' =
      isValidSha384 ? 'Habilitación (Amb 2)' : 'Indeterminado';

    return {
      isValidSha384,
      length,
      isHexOnly,
      documentType: docCategory,
      environment,
      errorMessages,
      warningMessages,
      qrUrlHab: `https://catalogo-vpfe-hab.dian.gov.co/document/searchqr?documentkey=${cleaned}`,
      qrUrlProd: `https://catalogo-vpfe.dian.gov.co/document/searchqr?documentkey=${cleaned}`
    };
  };

  const verificationResult = analyzeHash(inputHash);

  const handleCopy = (text: string, label: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
    }
    setCopiedLabel(label);
    setTimeout(() => setCopiedLabel(null), 2500);
  };

  const handleLoadSample = (sample: string, type: 'CUFE' | 'CUDE' | 'CUNE') => {
    setInputHash(sample);
    setDocCategory(type);
  };

  return (
    <div className="bg-[#0C1220] border border-emerald-500/30 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold uppercase">
              Herramienta de Diagnóstico Criptográfico
            </span>
            <span className="text-slate-400 font-mono text-[10px]">SHA-384 / DIAN Anexo 1.9</span>
          </div>
          <h3 className="text-lg font-bold text-white mt-1 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            Validador y Verificador de Formato CUFE / CUDE (SHA-384)
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Ingresa o pega cualquier código CUFE (Factura), CUDE (Documento Electrónico) o CUNE (Nómina) para auditar su estructura matemática, longitud de 96 caracteres y compatibilidad con los portales VPFE de la DIAN.
          </p>
        </div>

        {/* Category selector */}
        <div className="flex gap-1 bg-[#070B14] p-1 rounded-xl border border-slate-800 text-xs font-mono">
          {(['CUFE', 'CUDE', 'CUNE'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setDocCategory(cat)}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                docCategory === cat
                  ? 'bg-emerald-600 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Input box */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-xs font-mono">
          <label className="text-slate-300 font-bold uppercase">
            Código {docCategory} a Verificar (96 Hex Caracteres):
          </label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() =>
                handleLoadSample(
                  '0d1f9c1aaa5138334049572b69deb59cf3dce0e1d7f284478726a8a87547c95ad2d30ce2ecc868de713748a9a2981e1a',
                  'CUFE'
                )
              }
              className="text-[10px] text-indigo-400 hover:text-indigo-300 underline cursor-pointer"
            >
              Cargar Ejemplo Válido
            </button>
            <button
              type="button"
              onClick={() => setInputHash('')}
              className="text-[10px] text-slate-400 hover:text-white underline cursor-pointer"
            >
              Limpiar
            </button>
          </div>
        </div>

        <div className="relative">
          <textarea
            rows={3}
            value={inputHash}
            onChange={(e) => setInputHash(e.target.value)}
            placeholder="Pega aquí el hash CUFE/CUDE de 96 caracteres (ej. 0d1f9c1aaa5138...)"
            className="w-full bg-[#070B14] border border-slate-700 focus:border-emerald-500 rounded-2xl p-4 font-mono text-xs text-white placeholder-slate-600 focus:outline-none resize-none tabular-nums"
          />
        </div>
      </div>

      {/* Status Readout Banner */}
      <div
        className={`p-5 rounded-2xl border flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all ${
          verificationResult.isValidSha384
            ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300'
            : 'bg-rose-950/30 border-rose-500/40 text-rose-300'
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`p-3 rounded-xl border ${
              verificationResult.isValidSha384
                ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400'
                : 'bg-rose-500/20 border-rose-500/30 text-rose-400'
            }`}
          >
            {verificationResult.isValidSha384 ? (
              <CheckCircle2 className="w-6 h-6" />
            ) : (
              <XCircle className="w-6 h-6" />
            )}
          </div>
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase font-black">
                Estado del {docCategory}:
              </span>
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                  verificationResult.isValidSha384
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-rose-500 text-white'
                }`}
              >
                {verificationResult.isValidSha384 ? 'VERIFICADO · SHA-384 VÁLIDO' : 'NO VERIFICADO · FORMATO INVÁLIDO'}
              </span>
            </div>
            <p className="text-xs text-slate-300 font-mono">
              Longitud actual: <strong className="text-white">{verificationResult.length}</strong> / 96 caracteres · Caracteres hexadecimales: <strong className="text-white">{verificationResult.isHexOnly ? 'OK (0-9, a-f)' : 'Contiene caracteres ilegales'}</strong>
            </p>
          </div>
        </div>

        {verificationResult.isValidSha384 && (
          <div className="flex flex-wrap gap-2 shrink-0">
            <a
              href={verificationResult.qrUrlHab}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-semibold text-xs transition-colors flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Verificar en Portal DIAN Habilitación
            </a>
          </div>
        )}
      </div>

      {/* Detailed Analysis Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
        <div className="p-4 rounded-xl bg-[#070B14] border border-slate-800 space-y-1">
          <span className="text-slate-400 block">Algoritmo Criptográfico</span>
          <span className="text-white font-bold block text-sm">
            {verificationResult.length === 96 ? 'SHA-384 (Conforme DIAN)' : verificationResult.length === 64 ? 'SHA-256 (No Conforme)' : 'Desconocido'}
          </span>
          <span className="text-slate-500 text-[11px] block">
            Exigido por Resolución DIAN 000165 de 2023.
          </span>
        </div>

        <div className="p-4 rounded-xl bg-[#070B14] border border-slate-800 space-y-1">
          <span className="text-slate-400 block">Formato Hexadecimal</span>
          <span className={`font-bold block text-sm ${verificationResult.isHexOnly ? 'text-emerald-400' : 'text-rose-400'}`}>
            {verificationResult.isHexOnly ? '100% Hex (0-9, a-f)' : 'Contiene no-hexadecimales'}
          </span>
          <span className="text-slate-500 text-[11px] block">
            Sin espacios, guiones ni saltos de línea.
          </span>
        </div>

        <div className="p-4 rounded-xl bg-[#070B14] border border-slate-800 space-y-1">
          <span className="text-slate-400 block">Compatibilidad QR DIAN</span>
          <span className={`font-bold block text-sm ${verificationResult.isValidSha384 ? 'text-emerald-400' : 'text-amber-400'}`}>
            {verificationResult.isValidSha384 ? 'Listo para Consulta QR' : 'Requiere Corrección'}
          </span>
          <span className="text-slate-500 text-[11px] block">
            Genera URL directa a validador Muisca.
          </span>
        </div>
      </div>

      {/* Errors / Warnings List */}
      {(verificationResult.errorMessages.length > 0 || verificationResult.warningMessages.length > 0) && (
        <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
          <span className="text-xs font-mono font-bold text-rose-400 uppercase flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" /> Diagnóstico de Anomalías y Recomendaciones:
          </span>
          <ul className="list-disc list-inside text-xs text-slate-300 font-mono space-y-1">
            {verificationResult.errorMessages.map((err, i) => (
              <li key={i} className="text-rose-300">
                {err}
              </li>
            ))}
          </ul>
          <div className="text-[11px] text-slate-400 font-mono pt-1">
            <strong>Cómo solucionarlo:</strong> Asegúrate de copiar el CUFE directamente desde el XML generado (<code className="text-white">&lt;cbc:UUID&gt;</code>) o recalcularlo en la pestaña de Auditoría Criptográfica usando la Clave Técnica correcta de tu rango DIAN.
          </div>
        </div>
      )}
    </div>
  );
};

export default DianCufeCudsVerifierTool;
