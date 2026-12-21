import React, { useState, useEffect } from 'react';
import { Bot, Zap, Filter, ShieldCheck, Database, FileText, ArrowRight, RefreshCw, Send, Play, Pause, Server, HelpCircle, CheckCircle2 } from 'lucide-react';

interface BotInstance {
  id: string;
  name: string;
  role: string;
  status: 'idle' | 'processing' | 'paused';
  processedCount: number;
  lastAction: string;
  icon: any;
  color: string;
}

interface LedgerEntry {
  id: string;
  timestamp: string;
  invoiceId: string;
  amount: number;
  hash: string;
  status: 'validated' | 'pending' | 'signed';
}

export const LuminaBotWorkflowMatrix: React.FC = () => {
  const [filterFrequency, setFilterFrequency] = useState<number>(60); // Hz
  const [isAutoProcessing, setIsAutoProcessing] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'flow' | 'bots' | 'ledger'>('flow');
  
  // Custom transaction creator state
  const [txClient, setTxClient] = useState<string>('Cabana Solutions');
  const [txAmount, setTxAmount] = useState<number>(1450000);
  const [txDesc, setTxDesc] = useState<string>('Servicios de Consultoría Tecnológica Nativa');

  // Interactive step counter for manual / automatic visual flows
  const [activeFlowStep, setActiveFlowStep] = useState<number>(-1);
  const [logs, setLogs] = useState<Array<{ id: string; time: string; msg: string; type: 'info' | 'success' | 'warn' | 'bot' }>>([
    { id: '1', time: '00:01:10', msg: 'Core Matrix inicializado en modo pruebas de tecnología.', type: 'info' },
    { id: '2', time: '00:01:15', msg: 'Filtro de Frecuencia calibrado a 60Hz.', type: 'success' },
    { id: '3', time: '00:01:20', msg: 'Protocolo de Respaldo Legal activo - No se procesan datos de herencia ni pasivos ajenos.', type: 'warn' }
  ]);

  const [bots, setBots] = useState<BotInstance[]>([
    { id: 'bot-1', name: 'BillingBot (DIAN/UBL)', role: 'Generación y firmas XML de Factura Electrónica', status: 'idle', processedCount: 14, lastAction: 'Factura #FE-409 firmada con HSM', icon: FileText, color: 'text-emerald-400 border-emerald-500/20' },
    { id: 'bot-2', name: 'FrequencyFilterBot', role: 'Filtro de visibilidad y anonimización de metadatos', status: 'idle', processedCount: 290, lastAction: 'Ofuscación aplicada a datos de origen', icon: Filter, color: 'text-cyan-400 border-cyan-500/20' },
    { id: 'bot-3', name: 'LedgerSyncBot', role: 'Escritura en Ledger Inmutable con Hash SHA-256', status: 'idle', processedCount: 14, lastAction: 'Registrado bloque #1042', icon: Database, color: 'text-violet-400 border-violet-500/20' },
    { id: 'bot-4', name: 'PredictiveCashBot', role: 'Análisis de liquidez con IA predictiva local', status: 'idle', processedCount: 85, lastAction: 'Previsión de caja para Q3 completada', icon: Bot, color: 'text-amber-400 border-amber-500/20' }
  ]);

  const [ledger, setLedger] = useState<LedgerEntry[]>([
    { id: '1', timestamp: '2026-07-14 00:34:12', invoiceId: 'FE-1039', amount: 890000, hash: 'a6f87d...e21b', status: 'validated' },
    { id: '2', timestamp: '2026-07-14 00:40:05', invoiceId: 'FE-1040', amount: 1200000, hash: '3c4b9d...f01e', status: 'validated' },
    { id: '3', timestamp: '2026-07-14 00:45:50', invoiceId: 'FE-1041', amount: 3500000, hash: '92e4aa...77db', status: 'signed' }
  ]);

  const addLog = (msg: string, type: 'info' | 'success' | 'warn' | 'bot' = 'info') => {
    const time = new Date().toLocaleTimeString();
    setLogs(prev => [{ id: Math.random().toString(), time, msg, type }, ...prev].slice(0, 40));
  };

  // Run automatic simulation cycles reflecting our bot speed controlled by filterFrequency
  useEffect(() => {
    if (!isAutoProcessing) return;

    const intervalTime = Math.max(2000, 10000 - filterFrequency * 100);
    const interval = setInterval(() => {
      // Pick a random bot to do some activity
      const botIndex = Math.floor(Math.random() * bots.length);
      const selectedBot = bots[botIndex];
      
      setBots(prev => prev.map((b, idx) => {
        if (idx === botIndex) {
          return {
            ...b,
            status: 'processing',
            processedCount: b.processedCount + 1,
            lastAction: `Ejecutando ciclo automático a ${filterFrequency}Hz`
          };
        }
        return b;
      }));

      // Simulate step-by-step pipeline flash
      const step = Math.floor(Math.random() * 5);
      setActiveFlowStep(step);

      const msgs = [
        `[${selectedBot.name}] Filtrando firmas criptográficas...`,
        `[${selectedBot.name}] Sincronizando transacción espejo de pruebas de tecnología.`,
        `[${selectedBot.name}] Ledger Inmutable auditando integridad de bloque actual.`,
        `[${selectedBot.name}] Validando estructura DIAN UBL XML v2.1.`,
        `[${selectedBot.name}] Ofuscando trazas conductuales efímeras.`
      ];
      addLog(msgs[Math.floor(Math.random() * msgs.length)], 'bot');

      setTimeout(() => {
        setBots(prev => prev.map((b, idx) => {
          if (idx === botIndex) return { ...b, status: 'idle' };
          return b;
        }));
      }, 900);

    }, intervalTime);

    return () => clearInterval(interval);
  }, [isAutoProcessing, filterFrequency, bots]);

  const toggleBotStatus = (botId: string) => {
    setBots(prev => prev.map(b => {
      if (b.id === botId) {
        const newStatus = b.status === 'paused' ? 'idle' : 'paused';
        addLog(`Bot [${b.name}] cambiado a estado: ${newStatus.toUpperCase()}`, 'warn');
        return { ...b, status: newStatus };
      }
      return b;
    }));
  };

  // Launch Manual Transaction trigger
  const triggerManualInvoice = () => {
    addLog(`Iniciando flujo para Factura Electrónica Manual a nombre de: ${txClient}`, 'info');
    setActiveFlowStep(0);
    
    // Step 0: Ingestion
    setTimeout(() => {
      addLog(`[Filtro de Frecuencia - ${filterFrequency}Hz] Entrada limpia. Datos de herencia / familiares omitidos.`, 'success');
      setActiveFlowStep(1);
    }, 800);

    // Step 1: Processing
    setTimeout(() => {
      addLog(`[BillingBot] Factura pre-fiscal generada: $${txAmount.toLocaleString()} COP.`, 'bot');
      setActiveFlowStep(2);
    }, 1600);

    // Step 2: Digital Signing
    setTimeout(() => {
      addLog(`[DIAN/UBL v2.1] Documento XML construido y firmado con clave criptográfica local.`, 'success');
      setActiveFlowStep(3);
    }, 2400);

    // Step 3: Ledger Sync
    setTimeout(() => {
      const invoiceId = `FE-${Math.floor(1042 + Math.random() * 50)}`;
      const hashVal = Math.random().toString(16).substring(2, 8) + '...' + Math.random().toString(16).substring(2, 6);
      
      setLedger(prev => [
        {
          id: Math.random().toString(),
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
          invoiceId,
          amount: txAmount,
          hash: hashVal,
          status: 'signed'
        },
        ...prev
      ]);
      addLog(`[LedgerSyncBot] Transacción registrada inmutablemente. Hash: ${hashVal}`, 'success');
      setActiveFlowStep(4);
    }, 3200);

    // Step 4: Complete
    setTimeout(() => {
      addLog(`Flujo completado. Procesamiento efímero finalizado. Cero datos almacenados fuera del Ledger Legal.`, 'info');
      setActiveFlowStep(-1);
    }, 4000);
  };

  return (
    <div id="lumina-bot-workflow-matrix" className="glass rounded-[32px] p-6 lg:p-8 border border-slate-800 bg-[#0a0d14] text-slate-100 shadow-2xl relative overflow-hidden">
      {/* Visual background glows */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-400">
            <Bot className="w-8 h-8 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black tracking-tight text-white uppercase">Flujo de Trabajo de los Bots</h2>
              <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg text-[9px] font-mono uppercase font-bold tracking-wider">
                Activos en Matriz
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1 font-mono">
              Orquestación modular de procesos de facturación e inteligencia local sin retención de metadatos conductuales.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono">
          <button
            onClick={() => setIsAutoProcessing(!isAutoProcessing)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              isAutoProcessing 
                ? 'bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400' 
                : 'bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300'
            }`}
          >
            {isAutoProcessing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isAutoProcessing ? 'Ciclo Automático Activo' : 'Ciclo Automático Pausado'}
          </button>
          
          <div className="px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-2 text-xs">
            <span className="h-2 w-2 rounded-full bg-blue-400 animate-ping" />
            <span className="text-[10px] text-slate-400 uppercase tracking-wider">Tecnología de Respaldo Independiente</span>
          </div>
        </div>
      </div>

      {/* Regulatory Context Banner */}
      <div className="p-4 mb-8 bg-amber-500/5 border border-amber-500/20 rounded-2xl text-xs font-mono text-slate-300 leading-relaxed flex items-start gap-3">
        <span className="p-1 bg-amber-500/10 text-amber-400 rounded-lg shrink-0 mt-0.5">⚠️</span>
        <div>
          <strong className="text-emerald-400">MARCO DE CUMPLIMIENTO INSTITUCIONAL & SOBERANÍA JURÍDICA:</strong>
          <span className="ml-1 text-slate-300">
            Arquitectura corporativa desacoplada y descentralizada bajo estricta gobernanza fiduciaria internacional. La plataforma opera bajo enclaves de cómputo inmutable y validación tributaria automatizada, garantizando autonomía jurídica plena, trazabilidad fiscal auditable de activos y aislamiento integral de pasivos externos.
          </span>
        </div>
      </div>

      {/* Interactive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column: controls & settings */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Section Selector Tab Buttons */}
          <div className="flex p-1 bg-white/5 border border-white/10 rounded-2xl gap-1">
            <button
              onClick={() => setActiveTab('flow')}
              className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all font-mono uppercase tracking-wider ${
                activeTab === 'flow' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Pipeline Visual
            </button>
            <button
              onClick={() => setActiveTab('bots')}
              className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all font-mono uppercase tracking-wider ${
                activeTab === 'bots' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Bots Activos ({bots.length})
            </button>
            <button
              onClick={() => setActiveTab('ledger')}
              className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all font-mono uppercase tracking-wider ${
                activeTab === 'ledger' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Ledger Fiscal
            </button>
          </div>

          {/* Dynamic Frequency Filter controls */}
          <div className="p-6 bg-slate-950/40 border border-slate-800/80 rounded-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-cyan-400 animate-spin" />
                <h3 className="text-sm font-bold font-mono text-white uppercase tracking-wider">Filtro de Frecuencia</h3>
              </div>
              <span className="text-xs font-mono font-bold px-2 py-0.5 bg-cyan-400/10 text-cyan-400 rounded-md">
                {filterFrequency} Hz
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono">
              Ajusta el ancho de banda del canal de emisión de eventos de los bots. Frecuencias más altas aceleran el filtrado en tiempo real.
            </p>
            <input
              type="range"
              min="10"
              max="100"
              value={filterFrequency}
              onChange={(e) => {
                const newVal = parseInt(e.target.value);
                setFilterFrequency(newVal);
                addLog(`Filtro de Frecuencia de la Matriz recalibrado a: ${newVal}Hz`, 'info');
              }}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
            <div className="flex justify-between text-[9px] text-slate-500 font-mono uppercase">
              <span>Baja Latencia (10Hz)</span>
              <span>Ultra Alta Velocidad (100Hz)</span>
            </div>
          </div>

          {/* Interactive Manual Billing Form */}
          <div className="p-6 bg-slate-950/40 border border-slate-800/80 rounded-2xl space-y-4">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-bold font-mono text-white uppercase tracking-wider">Emitir Factura de Prueba</h3>
            </div>
            <p className="text-xs text-slate-400 font-mono">
              Inicia manualmente el flujo de los bots con la plantilla UBL oficial de la DIAN para verificar el comportamiento de la red.
            </p>
            <div className="space-y-3 font-mono text-xs">
              <div>
                <label className="block text-[10px] text-slate-500 uppercase mb-1">Cliente / Nodo Destino</label>
                <input
                  type="text"
                  value={txClient}
                  onChange={(e) => setTxClient(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl focus:outline-none focus:border-emerald-500/50 text-white"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 uppercase mb-1">Valor Comercial (COP)</label>
                <input
                  type="number"
                  value={txAmount}
                  onChange={(e) => setTxAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl focus:outline-none focus:border-emerald-500/50 text-white"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 uppercase mb-1">Concepto Detallado</label>
                <textarea
                  rows={2}
                  value={txDesc}
                  onChange={(e) => setTxDesc(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl focus:outline-none focus:border-emerald-500/50 text-white resize-none"
                />
              </div>
              <button
                onClick={triggerManualInvoice}
                disabled={activeFlowStep !== -1}
                className="w-full py-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 hover:text-emerald-300 font-bold rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-3.5 h-3.5" />
                Ejecutar Pipeline de Facturación
              </button>
            </div>
          </div>

        </div>

        {/* Right Column: Tab View contents */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {activeTab === 'flow' && (
            <div className="p-6 bg-slate-950/40 border border-slate-800/80 rounded-2xl space-y-6 flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold font-mono text-white uppercase tracking-wider">Flujo de Procesamiento Espejo</h3>
                <span className="text-[10px] text-slate-500 font-mono">5 Nodos de Conexión en Cascada</span>
              </div>

              {/* Bot pipeline flow diagram */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
                
                {/* Visual Step 1 */}
                <div className={`p-4 rounded-xl border transition-all duration-300 flex flex-col items-center text-center font-mono ${
                  activeFlowStep === 0 ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400' : 'bg-slate-900/50 border-slate-800 text-slate-400'
                }`}>
                  <div className="p-2 bg-slate-800 rounded-lg mb-2">
                    <Zap className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase">1. Ingesta</span>
                  <p className="text-[8px] opacity-80 mt-1 leading-normal">Recepción de eventos limpios</p>
                </div>

                <div className="hidden md:flex items-center justify-center text-slate-700">
                  <ArrowRight className="w-5 h-5" />
                </div>

                {/* Visual Step 2 */}
                <div className={`p-4 rounded-xl border transition-all duration-300 flex flex-col items-center text-center font-mono ${
                  activeFlowStep === 1 || activeFlowStep === 2 ? 'bg-amber-500/10 border-amber-500 text-amber-400' : 'bg-slate-900/50 border-slate-800 text-slate-400'
                }`}>
                  <div className="p-2 bg-slate-800 rounded-lg mb-2">
                    <Filter className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase">2. Filtro</span>
                  <p className="text-[8px] opacity-80 mt-1 leading-normal">Purga de metadatos privados</p>
                </div>

                <div className="hidden md:flex items-center justify-center text-slate-700">
                  <ArrowRight className="w-5 h-5" />
                </div>

                {/* Visual Step 3 */}
                <div className={`p-4 rounded-xl border transition-all duration-300 flex flex-col items-center text-center font-mono ${
                  activeFlowStep === 3 ? 'bg-violet-500/10 border-violet-500 text-violet-400' : 'bg-slate-900/50 border-slate-800 text-slate-400'
                }`}>
                  <div className="p-2 bg-slate-800 rounded-lg mb-2">
                    <FileText className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase">3. Firma UBL</span>
                  <p className="text-[8px] opacity-80 mt-1 leading-normal">Formateado DIAN y firma HSM</p>
                </div>

                <div className="hidden md:flex items-center justify-center text-slate-700">
                  <ArrowRight className="w-5 h-5" />
                </div>

                {/* Visual Step 4 */}
                <div className={`p-4 rounded-xl border transition-all duration-300 flex flex-col items-center text-center font-mono ${
                  activeFlowStep === 4 ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' : 'bg-slate-900/50 border-slate-800 text-slate-400'
                }`}>
                  <div className="p-2 bg-slate-800 rounded-lg mb-2">
                    <Database className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase">4. Ledger</span>
                  <p className="text-[8px] opacity-80 mt-1 leading-normal">Escritura SHA-256 Inmutable</p>
                </div>

              </div>

              {/* Console log output window */}
              <div className="space-y-3 font-mono">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>HISTORIAL DEL TERMINAL DE OPERACIÓN</span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    ONLINE
                  </span>
                </div>
                <div className="h-64 overflow-y-auto bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs scrollbar-thin">
                  {logs.map((log) => (
                    <div key={log.id} className="flex gap-2.5 items-start">
                      <span className="text-slate-600 select-none">[{log.time}]</span>
                      <span className={`font-semibold ${
                        log.type === 'success' ? 'text-emerald-400' :
                        log.type === 'warn' ? 'text-amber-400' :
                        log.type === 'bot' ? 'text-cyan-400' : 'text-slate-300'
                      }`}>
                        {log.msg}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'bots' && (
            <div className="p-6 bg-slate-950/40 border border-slate-800/80 rounded-2xl space-y-6 flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold font-mono text-white uppercase tracking-wider">Agentes Autónomos Integrados</h3>
                <span className="text-[10px] text-slate-500 font-mono">Seguridad y Firma Digital en Capas Independientes</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {bots.map((bot) => {
                  const IconComponent = bot.icon;
                  return (
                    <div 
                      key={bot.id} 
                      className={`p-5 rounded-2xl border bg-slate-900/40 hover:bg-slate-900/70 transition-all flex flex-col gap-4 relative ${
                        bot.status === 'paused' ? 'border-slate-800/40 opacity-60' : 'border-slate-800'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 bg-slate-800/80 rounded-xl border border-white/5 ${bot.color}`}>
                            <IconComponent className="w-5 h-5 animate-pulse" />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold font-mono text-white uppercase">{bot.name}</h4>
                            <span className="text-[9px] text-slate-500 font-mono uppercase tracking-wider">{bot.role}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => toggleBotStatus(bot.id)}
                          className={`px-2.5 py-1 rounded-lg text-[9px] font-mono font-bold transition-all uppercase tracking-wider ${
                            bot.status === 'paused' 
                              ? 'bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 text-emerald-400'
                              : 'bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 text-amber-400'
                          }`}
                        >
                          {bot.status === 'paused' ? 'Activar' : 'Pausar'}
                        </button>
                      </div>

                      <div className="pt-3 border-t border-white/5 font-mono text-[10px] text-slate-400 space-y-1.5">
                        <div className="flex justify-between">
                          <span>Eventos de Prueba Procesados:</span>
                          <span className="text-white font-bold">{bot.processedCount}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Último Estado Validado:</span>
                          <span className="text-emerald-400 font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            OK
                          </span>
                        </div>
                        <div className="text-[9px] text-slate-500 truncate">
                          Acción: {bot.lastAction}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'ledger' && (
            <div className="p-6 bg-slate-950/40 border border-slate-800/80 rounded-2xl space-y-6 flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold font-mono text-white uppercase tracking-wider">Ledger Fiscal Descentralizado</h3>
                <span className="text-[10px] text-slate-500 font-mono">Trazabilidad de Transacciones Cifrada con SHA-256</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse font-mono text-xs text-slate-300">
                  <thead>
                    <tr className="border-b border-slate-800 text-[10px] text-slate-500 uppercase tracking-widest">
                      <th className="py-3 px-4">Fecha/Hora</th>
                      <th className="py-3 px-4">Factura ID</th>
                      <th className="py-3 px-4 text-right">Valor COP</th>
                      <th className="py-3 px-4">Hash Registro</th>
                      <th className="py-3 px-4 text-center">Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ledger.map((entry) => (
                      <tr key={entry.id} className="border-b border-slate-900/50 hover:bg-slate-900/20">
                        <td className="py-3 px-4 text-slate-400">{entry.timestamp}</td>
                        <td className="py-3 px-4 font-bold text-white">{entry.invoiceId}</td>
                        <td className="py-3 px-4 text-right font-semibold text-emerald-400">
                          ${entry.amount.toLocaleString()} COP
                        </td>
                        <td className="py-3 px-4 text-slate-500 font-mono text-[10px]">{entry.hash}</td>
                        <td className="py-3 px-4 text-center">
                          <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider ${
                            entry.status === 'signed' 
                              ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' 
                              : 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-400'
                          }`}>
                            {entry.status === 'signed' ? 'FIRMADA' : 'VALIDADA'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-4 bg-slate-900/40 rounded-xl border border-slate-800 flex items-center gap-3 font-mono text-[10px] text-slate-400">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>
                  Los registros en este ledger son autogenerados y sellados criptográficamente de forma efímera. Al no persistirse bases de datos correlacionadas, se protege por completo la identidad fiscal del usuario de intrusiones corporativas o legales externas.
                </span>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
