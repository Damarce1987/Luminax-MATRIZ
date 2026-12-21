import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Cpu, Lock, Database, Eye, Terminal, Key, RefreshCw, CheckCircle2, AlertTriangle, FileCode, Layers, Activity, Share2, Server, ArrowUpRight, ShieldCheck, Zap, Fingerprint } from 'lucide-react';
import ZkpIntegrityAuditor from './ZkpIntegrityAuditor';

export interface QuantumBlock {
  blockIndex: number;
  hash: string;
  previousHash: string;
  timestamp: string;
  txCount: number;
  validator: string;
  zkpSignature: string;
  assetType: 'MINERAL' | 'FINANCIAL' | 'IP_PATENT' | 'HSM_KEY';
  status: 'COMMITTED' | 'VERIFIED';
}

export const LuminaxQuantumLedgerDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ledger' | 'zkpAudit' | 'aegis' | 'adn' | 'eye' | 'roadmap'>('ledger');
  const [isSimulatingBlock, setIsSimulatingBlock] = useState(false);
  const [obfuscationLevel, setObfuscationLevel] = useState(98.4);
  const [frequencyFilterActive, setFrequencyFilterActive] = useState(true);
  const [adnBufferInput, setAdnBufferInput] = useState('{"assetId":"MIN-2026-009","deposit":"CerroMatoso_Gold_Reserve","purity":0.9999}');
  const [adnSerializedOutput, setAdnSerializedOutput] = useState('ADN_BIN_0x9A4F_88C1_00E4_7B1C');

  const [blocks, setBlocks] = useState<QuantumBlock[]>([
    {
      blockIndex: 10482,
      hash: '0x8f2a9c1d4e7b3a901842018471cde2f8',
      previousHash: '0x3c9e1f4a7b8d2e109482018471abc123',
      timestamp: '2026-08-08 12:45:10',
      txCount: 14,
      validator: 'HSM-Node-Alpha-Bogota',
      zkpSignature: 'ZKP_SIG_99A81C04F2',
      assetType: 'MINERAL',
      status: 'VERIFIED'
    },
    {
      blockIndex: 10481,
      hash: '0x3c9e1f4a7b8d2e109482018471abc123',
      previousHash: '0x9d4b2e1f8a3c5e009482018471018274',
      timestamp: '2026-08-08 12:30:00',
      txCount: 8,
      validator: 'HSM-Node-Beta-Medellin',
      zkpSignature: 'ZKP_SIG_88B72D11E3',
      assetType: 'FINANCIAL',
      status: 'COMMITTED'
    },
    {
      blockIndex: 10480,
      hash: '0x9d4b2e1f8a3c5e009482018471018274',
      previousHash: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d',
      timestamp: '2026-08-08 12:15:22',
      txCount: 22,
      validator: 'HSM-Node-Gamma-Zurich',
      zkpSignature: 'ZKP_SIG_77C63E22D4',
      assetType: 'IP_PATENT',
      status: 'VERIFIED'
    }
  ]);

  const handleSimulateNewBlock = () => {
    setIsSimulatingBlock(true);
    setTimeout(() => {
      const newBlockIndex = blocks[0].blockIndex + 1;
      const prevHash = blocks[0].hash;
      const newHash = `0x${Math.random().toString(16).slice(2, 10)}${Math.random().toString(16).slice(2, 10)}`;
      const newBlock: QuantumBlock = {
        blockIndex: newBlockIndex,
        hash: newHash,
        previousHash: prevHash,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        txCount: Math.floor(Math.random() * 15) + 5,
        validator: 'HSM-Node-Alpha-Bogota',
        zkpSignature: `ZKP_SIG_${Math.random().toString(16).toUpperCase().slice(2, 10)}`,
        assetType: ['MINERAL', 'FINANCIAL', 'IP_PATENT', 'HSM_KEY'][Math.floor(Math.random() * 4)] as any,
        status: 'VERIFIED'
      };
      setBlocks([newBlock, ...blocks]);
      setIsSimulatingBlock(false);
    }, 1500);
  };

  const handleSerializeAdn = () => {
    const raw = adnBufferInput;
    let hashNum = 0;
    for (let i = 0; i < raw.length; i++) {
      hashNum = (hashNum << 5) - hashNum + raw.charCodeAt(i);
      hashNum |= 0;
    }
    const hex = Math.abs(hashNum).toString(16).toUpperCase();
    setAdnSerializedOutput(`ADN_BIN_0x${hex}_${Date.now().toString().slice(-4)}`);
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12 font-sans selection:bg-indigo-500/30">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 rounded-2xl shadow-xl shadow-indigo-500/10">
                <Shield className="w-8 h-8" />
              </div>
              <div className="h-8 w-px bg-white/10" />
              <span className="text-[10px] font-mono font-black text-indigo-400 uppercase tracking-[0.4em]">Luminax Quantum Ledger Ecosystem</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black tracking-tighter text-white">
              Arquitectura Soberana de Alta Seguridad
            </h1>
            <p className="text-sm text-slate-400 font-medium mt-1">
              Gestión de Activos, Secreto Industrial & Blindaje Criptográfico ZKP
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest">Aegis Shield: ACTIVE</span>
            </div>
            <div className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-center gap-2">
              <Lock className="w-4 h-4 text-indigo-400" />
              <span className="text-xs font-mono font-bold text-indigo-300 uppercase tracking-widest">ZKP HSM Validated</span>
            </div>
          </div>
        </div>

        {/* Global Key Metrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-5 bg-slate-900/60 border border-white/10 rounded-2xl flex flex-col justify-between">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Ledger Height</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-black font-mono text-white">{blocks[0]?.blockIndex}</span>
              <span className="text-[10px] font-mono text-emerald-400">Blocks</span>
            </div>
          </div>

          <div className="p-5 bg-slate-900/60 border border-white/10 rounded-2xl flex flex-col justify-between">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Aegis Obfuscation</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-black font-mono text-indigo-400">{obfuscationLevel}%</span>
              <span className="text-[10px] font-mono text-slate-500">Anti-Reverse Eng</span>
            </div>
          </div>

          <div className="p-5 bg-slate-900/60 border border-white/10 rounded-2xl flex flex-col justify-between">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Ojo del Ángel Sentinel</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-black font-mono text-emerald-400">0 Leaks</span>
              <span className="text-[10px] font-mono text-slate-500">Monitoreo 24/7</span>
            </div>
          </div>

          <div className="p-5 bg-slate-900/60 border border-white/10 rounded-2xl flex flex-col justify-between">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">ADN Binario Status</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-black font-mono text-amber-400">Encrypted</span>
              <span className="text-[10px] font-mono text-slate-500">PDC Private Collections</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-4">
          <button
            onClick={() => setActiveTab('ledger')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === 'ledger' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            <Database className="w-4 h-4" /> Quantum Ledger Inmutable
          </button>

          <button
            onClick={() => setActiveTab('zkpAudit')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === 'zkpAudit' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            <Fingerprint className="w-4 h-4" /> Auditoría ZKP de Integridad
          </button>

          <button
            onClick={() => setActiveTab('aegis')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === 'aegis' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-4 h-4" /> Aegis Shield & Filtro
          </button>

          <button
            onClick={() => setActiveTab('adn')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === 'adn' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            <Cpu className="w-4 h-4" /> ADN Binario Serializador
          </button>

          <button
            onClick={() => setActiveTab('eye')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === 'eye' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            <Eye className="w-4 h-4" /> Ojo del Ángel (Anti-Exfiltración)
          </button>

          <button
            onClick={() => setActiveTab('roadmap')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === 'roadmap' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            <Zap className="w-4 h-4" /> Roadmap Soberano 2026-2030
          </button>
        </div>

        {/* Tab ZKP Audit */}
        {activeTab === 'zkpAudit' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <ZkpIntegrityAuditor />
          </motion.div>
        )}

        {/* Tab 1: Quantum Ledger Viewer */}
        {activeTab === 'ledger' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-slate-900/60 border border-white/10 rounded-3xl">
              <div>
                <h3 className="text-base font-black text-white uppercase tracking-wider font-mono">Hyperledger Fabric Private Data Collection Ledger</h3>
                <p className="text-xs text-slate-400 mt-1">Registros inmutables firmados mediante Hardware Security Modules (HSM) y ZKP</p>
              </div>

              <button
                onClick={handleSimulateNewBlock}
                disabled={isSimulatingBlock}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl text-xs font-mono font-bold transition-all shadow-lg shadow-emerald-600/20 flex items-center gap-2 disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${isSimulatingBlock ? 'animate-spin' : ''}`} />
                {isSimulatingBlock ? 'Minando & Validando Bloque ZKP...' : 'Validar & Forjar Nuevo Bloque'}
              </button>
            </div>

            <div className="space-y-4">
              {blocks.map((b) => (
                <div key={b.blockIndex} className="p-6 bg-black/40 border border-white/10 rounded-2xl space-y-4 hover:border-indigo-500/40 transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/5">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 rounded-xl font-mono text-xs font-bold">
                        Bloque #{b.blockIndex}
                      </span>
                      <span className="text-xs font-mono font-bold text-white">{b.validator}</span>
                      <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold">
                        {b.status}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-slate-400">{b.timestamp}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                    <div className="bg-slate-900/80 p-3 rounded-xl border border-white/5">
                      <span className="text-[10px] text-slate-500 uppercase block mb-1">Hash Actual de Bloque (SHA3-256)</span>
                      <span className="text-indigo-300 font-bold break-all">{b.hash}</span>
                    </div>

                    <div className="bg-slate-900/80 p-3 rounded-xl border border-white/5">
                      <span className="text-[10px] text-slate-500 uppercase block mb-1">Firma Criptográfica ZKP (Zero-Knowledge Proof)</span>
                      <span className="text-amber-300 font-bold break-all">{b.zkpSignature}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-2">
                    <span>Transacciones en PDC: <strong className="text-white">{b.txCount} TXs</strong></span>
                    <span>Tipo de Activo Resguardado: <strong className="text-indigo-400">{b.assetType}</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Tab 2: Aegis Shield */}
        {activeTab === 'aegis' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="p-6 bg-slate-900/60 border border-white/10 rounded-3xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-indigo-500/20 text-indigo-400 rounded-2xl">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-white uppercase tracking-wider font-mono">Aegis Shield: Capa de Ofuscación & Filtro de Frecuencia</h3>
                    <p className="text-xs text-slate-400">Protección contra ingeniería inversa, exfiltración de memoria y análisis estático</p>
                  </div>
                </div>

                <button
                  onClick={() => setFrequencyFilterActive(!frequencyFilterActive)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                    frequencyFilterActive ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                  }`}
                >
                  Filtro de Frecuencia: {frequencyFilterActive ? 'ACTIVO (Invisibilidad)' : 'INACTIVO'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 bg-black/40 border border-white/5 rounded-2xl space-y-4">
                  <h4 className="text-xs font-bold text-white uppercase font-mono">Control de Nivel de Ofuscación de Código</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-400">Cifrado de Flujo:</span>
                      <span className="text-indigo-400 font-bold">{obfuscationLevel}%</span>
                    </div>
                    <input
                      type="range"
                      min="80"
                      max="100"
                      step="0.1"
                      value={obfuscationLevel}
                      onChange={(e) => setObfuscationLevel(parseFloat(e.target.value))}
                      className="w-full accent-indigo-500"
                    />
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Aplica la tecnología de transpilación Rust WASM y fragmentación de flujos para prevenir descompilación de lógica industrial.
                  </p>
                </div>

                <div className="p-5 bg-black/40 border border-white/5 rounded-2xl space-y-3">
                  <h4 className="text-xs font-bold text-white uppercase font-mono">Módulos de Seguridad Perimetral</h4>
                  <div className="space-y-2 text-xs font-mono">
                    <div className="flex items-center justify-between p-2.5 bg-white/5 rounded-xl">
                      <span>Aislamiento de Red por Aegis-Filtro</span>
                      <span className="text-emerald-400 font-bold">HABILITADO</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 bg-white/5 rounded-xl">
                      <span>Detección de Intercepción de Memoria (TEE)</span>
                      <span className="text-emerald-400 font-bold">PROTEGIDO</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 bg-white/5 rounded-xl">
                      <span>Procesamiento Efímero sin Fugas</span>
                      <span className="text-indigo-400 font-bold">ZERO-TRUST</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Tab 3: ADN Binario */}
        {activeTab === 'adn' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="p-6 bg-slate-900/60 border border-white/10 rounded-3xl space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                <div className="p-3 bg-amber-500/20 text-amber-400 rounded-2xl">
                  <Cpu className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-black text-white uppercase tracking-wider font-mono">ADN Binario: Serialización Propietaria de Datos</h3>
                  <p className="text-xs text-slate-400">Transformación binaria ofuscada para protección de activos mineros y financieros</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-xs font-mono text-slate-300 uppercase font-bold">Objeto de Datos sin Serializar (JSON Buffer)</label>
                  <textarea
                    value={adnBufferInput}
                    onChange={(e) => setAdnBufferInput(e.target.value)}
                    rows={4}
                    className="w-full bg-slate-800/80 border border-white/10 rounded-2xl p-4 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    onClick={handleSerializeAdn}
                    className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-lg shadow-indigo-600/30"
                  >
                    Codificar ADN Binario Criptográfico
                  </button>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-mono text-amber-400 uppercase font-bold">Payload Binario Ofuscado Resultante</label>
                  <div className="p-4 bg-black/80 border border-amber-500/30 rounded-2xl text-xs font-mono text-amber-300 break-all space-y-2">
                    <div>{adnSerializedOutput}</div>
                    <div className="text-[10px] text-slate-500 pt-2 border-t border-white/5">
                      Firma ZKP: 0xZKP_SERIALIZED_HYPERLEDGER_FABRIC_PDC
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Tab 4: Ojo del Ángel */}
        {activeTab === 'eye' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="p-6 bg-slate-900/60 border border-white/10 rounded-3xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-purple-500/20 text-purple-400 rounded-2xl">
                    <Eye className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-white uppercase tracking-wider font-mono">Protocolo 'Ojo del Ángel': Monitoreo Ético de Propiedad Intelectual</h3>
                    <p className="text-xs text-slate-400">Escaneo activo de exfiltración y auditoría de secrecía en tiempo real</p>
                  </div>
                </div>

                <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl text-xs font-mono font-bold">
                  0 INTENTOS DE EXFILTRACIÓN DETECTADOS
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-black/40 border border-white/5 rounded-2xl space-y-2">
                  <span className="text-[10px] font-mono text-slate-500 uppercase">Monitoreo de Artefactos</span>
                  <p className="text-sm font-bold text-white">Patentes & Software Core</p>
                  <p className="text-[10px] font-mono text-emerald-400">Firma Hash Intacta</p>
                </div>

                <div className="p-4 bg-black/40 border border-white/5 rounded-2xl space-y-2">
                  <span className="text-[10px] font-mono text-slate-500 uppercase">Canales de Salida Auditados</span>
                  <p className="text-sm font-bold text-white">Puertos Express & RPC</p>
                  <p className="text-[10px] font-mono text-emerald-400">Bloqueo de Exfiltración Activo</p>
                </div>

                <div className="p-4 bg-black/40 border border-white/5 rounded-2xl space-y-2">
                  <span className="text-[10px] font-mono text-slate-500 uppercase">Cumplimiento Ético</span>
                  <p className="text-sm font-bold text-white">Zero-Trust IP Sentinel</p>
                  <p className="text-[10px] font-mono text-indigo-400">Validación ZKP Hardware</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Tab 5: Roadmap 2026-2030 */}
        {activeTab === 'roadmap' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="p-6 bg-slate-900/60 border border-white/10 rounded-3xl space-y-6">
              <h3 className="text-base font-black text-white uppercase tracking-wider font-mono">Roadmap Estratégico Soberano 2026 - 2030</h3>

              <div className="space-y-4">
                {[
                  {
                    step: 'Hito 1',
                    title: 'Definición y registro de marca, patentes y clausulados de secreto industrial',
                    status: 'COMPLETADO',
                    desc: 'Protección legal formalizada y clausulados de estricta secrecía.'
                  },
                  {
                    step: 'Hito 2',
                    title: 'Despliegue del Quantum Ledger con validadores autorizados',
                    status: 'EN EJECUCIÓN',
                    desc: 'Aseguramiento de la inmutabilidad y colecciones de datos privadas en Hyperledger Fabric.'
                  },
                  {
                    step: 'Hito 3',
                    title: 'Implementación del motor Aegis Shield para blindar la capa de acceso',
                    status: 'OPERATIVO',
                    desc: 'Prevención activa de ingeniería inversa y filtrado de frecuencia.'
                  },
                  {
                    step: 'Hito 4',
                    title: 'Migración de Oráculos Mineros y sistemas de trading a infraestructura estructurada',
                    status: 'PROGRAMADO',
                    desc: 'Despliegue en entornos TEE y clusters Kubernetes on-premise.'
                  },
                  {
                    step: 'Hito 5',
                    title: 'Auditoría continua mediante Ojo del Ángel para verificar integridad',
                    status: 'CONTINUO',
                    desc: 'Monitoreo perpetuo de las arterias tecnológicas del ecosistema LuminaOfSol.'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-black/40 border border-white/5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold text-indigo-400">{item.step}</span>
                        <h4 className="text-xs font-bold text-white font-mono">{item.title}</h4>
                      </div>
                      <p className="text-[11px] text-slate-400 font-mono">{item.desc}</p>
                    </div>

                    <span className={`text-[9px] font-mono font-bold px-3 py-1 rounded-xl border shrink-0 ${
                      item.status === 'COMPLETADO' || item.status === 'OPERATIVO'
                        ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10'
                        : item.status === 'EN EJECUCIÓN'
                        ? 'border-amber-500/30 text-amber-400 bg-amber-500/10'
                        : 'border-indigo-500/30 text-indigo-400 bg-indigo-500/10'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
};

export default LuminaxQuantumLedgerDashboard;
