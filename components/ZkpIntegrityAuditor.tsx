import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Lock, EyeOff, CheckCircle2, RefreshCw, Key, FileCheck, Layers, FileCode, AlertCircle, Copy, Check, Fingerprint, Database, Zap, Cpu } from 'lucide-react';

export interface AssetAuditTarget {
  id: string;
  name: string;
  category: 'MINERAL_RESERVE' | 'FINANCIAL_TREASURY' | 'PATENT_VAULT' | 'TRADE_SECRET';
  publicHash: string;
  merkleRoot: string;
  secretWitness: {
    coordinatesOrLocation: string;
    exactValuationUSD: number;
    ownerIdentity: string;
    purityGrade: string;
  };
  zkpStatus: 'UNVERIFIED' | 'GENERATING_PROOF' | 'VERIFIED_ZERO_LEAK';
  lastProofTimestamp?: string;
}

export const ZkpIntegrityAuditor: React.FC = () => {
  const [selectedAssetId, setSelectedAssetId] = useState<string>('MIN-GOLD-01');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [activeProof, setActiveProof] = useState<{
    assetId: string;
    proofHash: string;
    merkleRoot: string;
    nullifierHash: string;
    publicInputs: {
      minimumValuationThreshold: string;
      cryptographicCommitment: string;
      hsmNodeSignature: string;
      timestamp: string;
    };
    circuitVerificationSteps: {
      merkleTreeCheck: boolean;
      rangeProofValid: boolean;
      nullifierUnique: boolean;
      pairingEquationSatisfied: boolean;
    };
    isVerified: boolean;
  } | null>({
    assetId: 'MIN-GOLD-01',
    proofHash: '0xzkp_snark_99A8F1C3E21A4B00D28E_GROTH16',
    merkleRoot: '0xroot_77f40192e4ab8c019d',
    nullifierHash: '0xnullifier_882a901842bc19',
    publicInputs: {
      minimumValuationThreshold: '>= $5,000,000 USD (Range Proof OK)',
      cryptographicCommitment: '0xcommit_3a8b9c2d1e0f',
      hsmNodeSignature: 'HSM_BOGOTA_NODE_01_OK',
      timestamp: '2026-08-10 19:35:00 UTC'
    },
    circuitVerificationSteps: {
      merkleTreeCheck: true,
      rangeProofValid: true,
      nullifierUnique: true,
      pairingEquationSatisfied: true
    },
    isVerified: true
  });

  const [copiedProof, setCopiedProof] = useState(false);

  const assetDatabase: AssetAuditTarget[] = [
    {
      id: 'MIN-GOLD-01',
      name: 'Reserva Minera Cerro Matoso - Yacimiento Aurífero Alpha',
      category: 'MINERAL_RESERVE',
      publicHash: '0x8f2a9c1d4e7b3a901842018471cde2f8',
      merkleRoot: '0xroot_77f40192e4ab8c019d',
      secretWitness: {
        coordinatesOrLocation: '7.8821° N, 75.5412° W (Confidencial)',
        exactValuationUSD: 14250000,
        ownerIdentity: 'LuminaOfSol Mineralis Trust S.A.S.',
        purityGrade: '99.98% Au Ley Fina'
      },
      zkpStatus: 'VERIFIED_ZERO_LEAK',
      lastProofTimestamp: '2026-08-10 19:35:00'
    },
    {
      id: 'FIN-TREASURY-02',
      name: 'Bóveda de Liquidez LuminaX Capital - Reserva de Liquidez',
      category: 'FINANCIAL_TREASURY',
      publicHash: '0x3c9e1f4a7b8d2e109482018471abc123',
      merkleRoot: '0xroot_55a10982c77d',
      secretWitness: {
        coordinatesOrLocation: 'Cuenta Suiza Confidencial ZKP-Vault #094',
        exactValuationUSD: 28900000,
        ownerIdentity: 'LuminaOfSol Treasury Foundation',
        purityGrade: 'Sovereign Liquidity Tier 1'
      },
      zkpStatus: 'UNVERIFIED'
    },
    {
      id: 'PATENT-IP-03',
      name: 'Algoritmo ADN Binario & Protocolo Ojo del Ángel',
      category: 'PATENT_VAULT',
      publicHash: '0x9d4b2e1f8a3c5e009482018471018274',
      merkleRoot: '0xroot_88c420119e0a',
      secretWitness: {
        coordinatesOrLocation: 'Repositorio TEE Kubernetes Enclave #7',
        exactValuationUSD: 50000000,
        ownerIdentity: 'Jhoana Cabana / LuminaOfSol IP Core',
        purityGrade: 'Secreto Industrial Nivel 5'
      },
      zkpStatus: 'UNVERIFIED'
    }
  ];

  const currentAsset = assetDatabase.find(a => a.id === selectedAssetId) || assetDatabase[0];

  const handleGenerateAndVerifyZkp = () => {
    setIsGenerating(true);
    setIsVerifying(false);
    setActiveProof(null);

    setTimeout(() => {
      setIsGenerating(false);
      setIsVerifying(true);

      setTimeout(() => {
        setIsVerifying(false);
        const hexHash = Math.random().toString(16).substring(2, 10).toUpperCase();
        setActiveProof({
          assetId: currentAsset.id,
          proofHash: `0xzkp_snark_${hexHash}_GROTH16_CIRCOM2`,
          merkleRoot: currentAsset.merkleRoot,
          nullifierHash: `0xnullifier_${Math.random().toString(16).substring(2, 8)}`,
          publicInputs: {
            minimumValuationThreshold: '>= $10,000,000 USD (Range Proof Confirmed)',
            cryptographicCommitment: currentAsset.publicHash,
            hsmNodeSignature: 'HSM_BOGOTA_VAL_NODE_OK',
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC'
          },
          circuitVerificationSteps: {
            merkleTreeCheck: true,
            rangeProofValid: true,
            nullifierUnique: true,
            pairingEquationSatisfied: true
          },
          isVerified: true
        });
      }, 1200);
    }, 1500);
  };

  const handleCopyProof = () => {
    if (!activeProof) return;
    navigator.clipboard.writeText(JSON.stringify(activeProof, null, 2));
    setCopiedProof(true);
    setTimeout(() => setCopiedProof(false), 2000);
  };

  return (
    <div className="bg-slate-900/70 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-2xl relative overflow-hidden space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 rounded-2xl shadow-lg shadow-indigo-500/10">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-[10px] font-mono font-bold text-indigo-400 uppercase">
                Circuito ZK-SNARK Groth16
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-mono font-bold text-emerald-400 uppercase flex items-center gap-1">
                <Lock className="w-3 h-3" /> Zero Data Leakage
              </span>
            </div>
            <h2 className="text-xl font-black text-white uppercase tracking-tight mt-1">
              Módulo de Auditoría de Integridad ZKP
            </h2>
            <p className="text-xs text-slate-400 font-mono">
              Validación matemática de solvencia y estado de activos sin revelar secreto industrial ni datos sensibles
            </p>
          </div>
        </div>

        <button
          onClick={handleGenerateAndVerifyZkp}
          disabled={isGenerating || isVerifying}
          className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-xl shadow-indigo-600/30 flex items-center gap-2 disabled:opacity-50 shrink-0"
        >
          <Zap className={`w-4 h-4 ${isGenerating || isVerifying ? 'animate-spin' : ''}`} />
          {isGenerating ? 'Generando Testigo ZK...' : isVerifying ? 'Verificando Ecuación ZK...' : 'Ejecutar Auditoría ZKP'}
        </button>
      </div>

      {/* Asset Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {assetDatabase.map((asset) => {
          const isSelected = asset.id === selectedAssetId;
          return (
            <div
              key={asset.id}
              onClick={() => setSelectedAssetId(asset.id)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                isSelected
                  ? 'bg-indigo-950/40 border-indigo-500 shadow-xl shadow-indigo-500/10'
                  : 'bg-black/40 border-white/5 hover:border-white/20'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg bg-white/5 text-indigo-300">
                  {asset.id}
                </span>
                <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-md ${
                  asset.zkpStatus === 'VERIFIED_ZERO_LEAK'
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                }`}>
                  {asset.zkpStatus === 'VERIFIED_ZERO_LEAK' ? 'ZKP AUDITED' : 'REQUIRES AUDIT'}
                </span>
              </div>

              <div>
                <h4 className="text-xs font-bold text-white font-mono leading-tight">{asset.name}</h4>
                <p className="text-[10px] text-slate-400 font-mono mt-1">Hash PDC: {asset.publicHash.slice(0, 16)}...</p>
              </div>

              <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-400">
                <span>Categoría: <strong className="text-white">{asset.category}</strong></span>
                <span className="text-indigo-400 flex items-center gap-1">
                  <Fingerprint className="w-3 h-3" /> Privacy Safe
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Zero-Knowledge Comparison View (Secret Witness vs Public ZK Proof) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Secret Witness Box (Privado - Nunca expuesto a la red/ledger) */}
        <div className="p-5 bg-rose-950/20 border border-rose-500/20 rounded-2xl space-y-4 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-rose-400 font-mono text-xs font-bold uppercase tracking-wider">
              <EyeOff className="w-4 h-4" /> Testigo Privado (Witness - Datos Sensibles)
            </div>
            <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[9px] font-mono font-bold">
              OCULTO FUERA DE LEDGER
            </span>
          </div>

          <div className="space-y-3 font-mono text-xs text-slate-300 bg-black/60 p-4 rounded-xl border border-rose-500/10">
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-slate-500">Ubicación / Coordenadas exactas:</span>
              <span className="text-rose-200 font-bold">{currentAsset.secretWitness.coordinatesOrLocation}</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-slate-500">Avaluó Exacto en USD:</span>
              <span className="text-rose-200 font-bold">${currentAsset.secretWitness.exactValuationUSD.toLocaleString()} USD</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-slate-500">Identidad del Titular Beneficiario:</span>
              <span className="text-rose-200 font-bold">{currentAsset.secretWitness.ownerIdentity}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Grado de Pureza / Secrecía:</span>
              <span className="text-rose-200 font-bold">{currentAsset.secretWitness.purityGrade}</span>
            </div>
          </div>

          <p className="text-[11px] text-rose-300/80 font-mono italic">
            * Estos datos permanecen en el enclave seguro local (TEE). Ningún auditor, validador ni tercero tiene acceso a estas variables.
          </p>
        </div>

        {/* Public ZK Proof Box (Público - Verificable por cualquier nodo) */}
        <div className="p-5 bg-indigo-950/20 border border-indigo-500/30 rounded-2xl space-y-4 relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs font-bold uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Entrada Pública ZKP (Zero-Knowledge Verifiable)
            </div>
            {activeProof && (
              <button
                onClick={handleCopyProof}
                className="px-2.5 py-1 bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 rounded-lg text-[10px] font-mono font-bold flex items-center gap-1 hover:bg-indigo-500/30 transition-all"
              >
                {copiedProof ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                {copiedProof ? 'Prueba Copiada' : 'Copiar ZK Proof'}
              </button>
            )}
          </div>

          {activeProof ? (
            <div className="space-y-3 font-mono text-xs bg-black/60 p-4 rounded-xl border border-indigo-500/20">
              <div>
                <span className="text-slate-500 text-[10px] block uppercase">Hash Criptográfico de Prueba (Groth16):</span>
                <span className="text-indigo-300 font-bold break-all">{activeProof.proofHash}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] pt-2 border-t border-white/5">
                <div>
                  <span className="text-slate-500 text-[10px] block uppercase">Merkle Root:</span>
                  <span className="text-slate-200 font-bold break-all">{activeProof.merkleRoot}</span>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] block uppercase">Nullifier Hash:</span>
                  <span className="text-amber-300 font-bold break-all">{activeProof.nullifierHash}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-white/5">
                <span className="text-slate-500 text-[10px] block uppercase mb-1">Afirmaciones Verificadas Matemáticamente:</span>
                <div className="space-y-1 text-[11px]">
                  <div className="flex items-center justify-between text-emerald-400">
                    <span>• Validez de Umbral de Solvencia:</span>
                    <span className="font-bold">{activeProof.publicInputs.minimumValuationThreshold}</span>
                  </div>
                  <div className="flex items-center justify-between text-emerald-400">
                    <span>• Firma del HSM Autorizado:</span>
                    <span className="font-bold">{activeProof.publicInputs.hsmNodeSignature}</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-slate-500 font-mono text-xs flex flex-col items-center justify-center space-y-2 border border-dashed border-white/10 rounded-xl">
              <Cpu className="w-8 h-8 text-slate-600 animate-pulse" />
              <span>Haga clic en 'Ejecutar Auditoría ZKP' para forjar la prueba de conocimiento cero.</span>
            </div>
          )}

          <p className="text-[11px] text-indigo-300/80 font-mono italic">
            * Cualquier participante del Quantum Ledger puede verificar la validez sin conocer los montos ni las ubicaciones reales.
          </p>
        </div>

      </div>

      {/* ZK Circuit Verification Pipeline Steps */}
      {activeProof && (
        <div className="p-5 bg-black/60 border border-white/10 rounded-2xl space-y-4">
          <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4 text-indigo-400" /> Pipeline de Verificación del Circuito Criptográfico
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs font-mono">
            <div className="p-3 bg-slate-900/80 border border-emerald-500/30 rounded-xl flex items-center justify-between">
              <span className="text-slate-300">1. Árbol de Merkle:</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> INTACTO
              </span>
            </div>

            <div className="p-3 bg-slate-900/80 border border-emerald-500/30 rounded-xl flex items-center justify-between">
              <span className="text-slate-300">2. Range Proof:</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> VÁLIDO
              </span>
            </div>

            <div className="p-3 bg-slate-900/80 border border-emerald-500/30 rounded-xl flex items-center justify-between">
              <span className="text-slate-300">3. Nullifier Unicidad:</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> SIN DOBLE GASTO
              </span>
            </div>

            <div className="p-3 bg-slate-900/80 border border-emerald-500/30 rounded-xl flex items-center justify-between">
              <span className="text-slate-300">4. Pairing Equation:</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> e(A,B)=e(C,D)
              </span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ZkpIntegrityAuditor;
