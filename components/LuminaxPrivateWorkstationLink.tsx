import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Monitor, 
    Cpu, 
    Sliders, 
    Shield, 
    Terminal, 
    Wifi, 
    WifiOff, 
    Key, 
    RefreshCw, 
    Zap, 
    SlidersHorizontal, 
    Lock, 
    Unlock, 
    Server, 
    FileText, 
    Download, 
    Upload, 
    Play, 
    Pause, 
    Network, 
    Settings, 
    Layers, 
    Clock, 
    CheckCircle2, 
    AlertTriangle,
    Eye,
    ChevronRight,
    MousePointer,
    Keyboard,
    Globe
} from 'lucide-react';

// Interfaces for our component
interface SignalingEvent {
    timestamp: string;
    type: 'SDP_OFFER' | 'SDP_ANSWER' | 'ICE_CANDIDATE' | 'TUNNEL_UP' | 'ZKP_CHALLENGE' | 'DATA_CHANNEL' | 'INFO';
    message: string;
    direction: 'in' | 'out' | 'local';
}

interface RemoteFile {
    name: string;
    size: string;
    type: string;
    modified: string;
}

export const LuminaxPrivateWorkstationLink: React.FC = () => {
    // Connection State
    const [connectionStatus, setConnectionStatus] = useState<'DISCONNECTED' | 'SIGNALING' | 'ZKP_VERIFYING' | 'CONNECTED'>('DISCONNECTED');
    const [remoteIp, setRemoteIp] = useState<string>('192.168.14.221');
    const [wireguardEndpoint, setWireguardEndpoint] = useState<string>('seal-tunnel-1924142221.reynax.io');
    const [latency, setLatency] = useState<number>(0);
    const [handshakeAge, setHandshakeAge] = useState<number>(0);
    
    // Wireguard Keys
    const [privateKey, setPrivateKey] = useState<string>('yA8f...R9q8KlzX=');
    const [publicKey, setPublicKey] = useState<string>('3JmQ2p...9nZ7YhXw=');
    const [remotePublicKey, setRemotePublicKey] = useState<string>('KLn7W9sX...0MvBz=');
    
    // Frequency Filter States
    const [frequencyHz, setFrequencyHz] = useState<number>(60);
    const [bandwidthCap, setBandwidthCap] = useState<number>(12); // in Mbps
    const [privacyYoMode, setPrivacyYoMode] = useState<boolean>(true); // processing ephemerally
    const [telemetryOptIn, setTelemetryOptIn] = useState<boolean>(false); // No telemetry
    
    // Interactive Remote Desktop Screen State
    const [desktopTab, setDesktopTab] = useState<'console' | 'database' | 'files' | 'contract'>('console');
    const [cursorX, setCursorX] = useState<number>(120);
    const [cursorY, setCursorY] = useState<number>(80);
    const [terminalInput, setTerminalInput] = useState<string>('');
    const [terminalHistory, setTerminalHistory] = useState<string[]>([
        'Luminax Remote agent v2.14-stable init.',
        'Sovereign P2P kernel loaded. Direct audio/video pipeline verified.',
        'Wireguard tunnel active on wg0. Interface bound to port 51820.',
        'Listening for authorized SDP negotiation events...'
    ]);
    const [remoteFiles, setRemoteFiles] = useState<RemoteFile[]>([
        { name: 'secure_ledger.db', size: '2.4 MB', type: 'Database', modified: 'Hace 10 min' },
        { name: 'config_wg0.conf', size: '1.2 KB', type: 'Configuration', modified: 'Hace 1 hora' },
        { name: 'cad_rotor_v4.svg', size: '12.8 MB', type: 'Design', modified: 'Ayer' },
        { name: 'entropy_source.bin', size: '256 KB', type: 'Entropy Pool', modified: 'Hace 3 días' }
    ]);
    const [selectedFile, setSelectedFile] = useState<RemoteFile | null>(null);
    const [fileTransferring, setFileTransferring] = useState<{ name: string; pct: number; action: 'PUSH' | 'PULL' } | null>(null);

    // Signaling Log Terminal
    const [signalingLogs, setSignalingLogs] = useState<SignalingEvent[]>([
        { timestamp: '14:02:11', type: 'INFO', message: 'Inicializando subsistema de señalización descentralizada Go', direction: 'local' },
        { timestamp: '14:02:12', type: 'INFO', message: 'Túnel WireGuard cargado. Par de claves verificado localmente.', direction: 'local' }
    ]);

    // Active mouse position tracer for visual telemetry feedback inside mock screen
    const remoteMonitorRef = useRef<HTMLDivElement>(null);

    // Simulation loop
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (connectionStatus === 'CONNECTED') {
            interval = setInterval(() => {
                // Jittery latency simulation
                setLatency(prev => {
                    const diff = Math.floor(Math.random() * 5) - 2;
                    const newLat = Math.max(8, Math.min(45, (prev === 0 ? 14 : prev) + diff));
                    return newLat;
                });
                setHandshakeAge(prev => prev + 1);

                // Add background events occasionally to simulation log
                if (Math.random() > 0.85) {
                    const events: Array<{type: SignalingEvent['type'], msg: string, dir: SignalingEvent['direction']}> = [
                        { type: 'DATA_CHANNEL', msg: 'Syncing mouse coordinates delta packet (ephemeral)', dir: 'out' },
                        { type: 'ICE_CANDIDATE', msg: 'Local ICE candidate gathered: host 192.168.14.221', dir: 'local' },
                        { type: 'DATA_CHANNEL', msg: 'Verified crypto packet integrity check: OK', dir: 'in' }
                    ];
                    const selected = events[Math.floor(Math.random() * events.length)];
                    addSignalingLog(selected.type, selected.msg, selected.dir);
                }
            }, 2000);
        }
        return () => clearInterval(interval);
    }, [connectionStatus]);

    const addSignalingLog = (type: SignalingEvent['type'], message: string, direction: SignalingEvent['direction']) => {
        const timeStr = new Date().toTimeString().split(' ')[0];
        setSignalingLogs(prev => [
            { timestamp: timeStr, type, message, direction },
            ...prev.slice(0, 40)
        ]);
    };

    const handleConnect = () => {
        if (connectionStatus !== 'DISCONNECTED') {
            // Disconnect completely
            setConnectionStatus('DISCONNECTED');
            addSignalingLog('TUNNEL_UP', 'Conexión cerrada por el operador. Canales efímeros disueltos.', 'local');
            return;
        }

        // Start connection sequence
        setConnectionStatus('SIGNALING');
        addSignalingLog('INFO', 'Descubriendo canal de señalización directa para 192.168.14.221...', 'local');
        
        setTimeout(() => {
            addSignalingLog('SDP_OFFER', 'Enviando SDP Offer cifrado via orquestador Go local', 'out');
            
            setTimeout(() => {
                addSignalingLog('SDP_ANSWER', 'SDP Answer recibido de la Estación remota 1924142221', 'in');
                addSignalingLog('ICE_CANDIDATE', 'Intercambiados candidatos ICE de puerto seguro', 'local');
                
                setTimeout(() => {
                    setConnectionStatus('ZKP_VERIFYING');
                    addSignalingLog('ZKP_CHALLENGE', 'Desafiando identidad con Prueba de Conocimiento Cero (WebAuthn Passkey)', 'out');
                    
                    setTimeout(() => {
                        addSignalingLog('INFO', 'Firma criptográfica efímera ZKP autorizada con éxito', 'in');
                        setConnectionStatus('CONNECTED');
                        setLatency(14);
                        setHandshakeAge(0);
                        addSignalingLog('TUNNEL_UP', 'Túnel P2P de video e impulsos habilitado sobre WireGuard wg0. Enlace seguro.', 'local');
                    }, 1200);
                }, 1000);
            }, 1000);
        }, 1200);
    };

    const handleGenerateKeyPair = () => {
        setPrivateKey('wg_priv_' + Math.random().toString(36).substring(2, 12).toUpperCase() + '=');
        setPublicKey('wg_pub_' + Math.random().toString(36).substring(2, 12).toUpperCase() + '=');
        addSignalingLog('INFO', 'Re-generado juego de claves efímeras locales.', 'local');
    };

    // Simulated terminal submit
    const handleTerminalSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!terminalInput.trim()) return;

        const cmd = terminalInput.trim();
        const output: string[] = [`$ ${cmd}`];

        if (cmd.toLowerCase() === 'help') {
            output.push(
                'Luminax Private Workstation Shell v2.14',
                'Comandos disponibles:',
                '  status         - Muestra el estado del controlador local del agente',
                '  wireguard-sync - Refresca el túnel wg0 e intercambia llaves asimétricas',
                '  frequency      - Consulta la frecuencia cardíaca de los paquetes',
                '  clear          - Limpia la pantalla',
                '  shred-logs     - Tritura logs de disco cumpliendo Privacidad del Yo'
            );
        } else if (cmd.toLowerCase() === 'status') {
            output.push(
                `Controlador: ACTIVO`,
                `Estación ID: 1924142221`,
                `Puerto de Señalización: 51820 (WireGuard UDP)`,
                `Dirección local: ${remoteIp}`,
                `Seguridad: SQLCipher descencentralizado + TLS 1.3 direct P2P`
            );
        } else if (cmd.toLowerCase() === 'shred-logs') {
            output.push(
                'Triturando búferes locales...',
                'Ubicación temporal sanitizada de forma criptográfica con pasadas pseudoaleatorias.',
                'Soberanía preservada. Cero registros en la nube.'
            );
            setTerminalHistory([]);
            setTerminalInput('');
            return;
        } else if (cmd.toLowerCase() === 'wireguard-sync') {
            output.push(
                'Sincronizando túnel con servidor de señalización local...',
                'Handshake OK. Latencia estimada: ' + latency + ' ms'
            );
        } else if (cmd.toLowerCase() === 'frequency') {
            output.push(
                `Frecuencia configurada en Panel: ${frequencyHz} Hz`,
                `Límite de ancho de banda: ${bandwidthCap} Mbps`,
                `Rendimiento de compresión actual: ~${(bandwidthCap * 0.43).toFixed(2)} MB/s`
            );
        } else if (cmd.toLowerCase() === 'clear') {
            setTerminalHistory([]);
            setTerminalInput('');
            return;
        } else {
            output.push(`sh: comando no encontrado: ${cmd}. Intente 'help'.`);
        }

        setTerminalHistory(prev => [...prev, ...output]);
        setTerminalInput('');
    };

    // Tracking client desktop coordinates inside mock screen
    const handleDesktopMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!remoteMonitorRef.current || connectionStatus !== 'CONNECTED') return;
        const rect = remoteMonitorRef.current.getBoundingClientRect();
        // Translate to mock coordinates (e.g., 0 to 1000)
        const x = Math.floor(((e.clientX - rect.left) / rect.width) * 800);
        const y = Math.floor(((e.clientY - rect.top) / rect.height) * 450);
        setCursorX(x);
        setCursorY(y);
    };

    // Push/Pull simulated files
    const handleFileTransfer = (file: RemoteFile, action: 'PUSH' | 'PULL') => {
        if (connectionStatus !== 'CONNECTED') return;
        setFileTransferring({ name: file.name, pct: 0, action });
        
        let pct = 0;
        const interval = setInterval(() => {
            pct += 10;
            setFileTransferring(prev => prev ? { ...prev, pct } : null);
            if (pct >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    setFileTransferring(null);
                    addSignalingLog('DATA_CHANNEL', `${action === 'PUSH' ? 'Subido' : 'Descargado'} de forma directa: ${file.name} (${file.size})`, 'local');
                }, 500);
            }
        }, 150);
    };

    return (
        <div className="bg-slate-950 border border-indigo-500/30 rounded-[40px] p-8 backdrop-blur-2xl shadow-2xl relative overflow-hidden" id="luminax-private-workstation-link">
            {/* Ambient subtle glowing design vectors */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 blur-[130px] rounded-full pointer-events-none -mr-40 -mt-40" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-sky-600/5 blur-[120px] rounded-full pointer-events-none -ml-40 -mb-40" />

            {/* Header branding */}
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 border-b border-white/5 pb-8 mb-8">
                <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center border border-indigo-500/20">
                        <Network className="w-7 h-7 text-indigo-400" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Private Workstation Link</h2>
                            <span className="text-[7.5px] px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded border border-indigo-500/30 font-black">LUM-Link P2P</span>
                        </div>
                        <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-[0.25em] mt-1.5">
                            Soberanía digital y conexión remota descentralizada de extremo a extremo con privacidad ética
                        </p>
                    </div>
                </div>

                {/* Connection Action Switcher */}
                <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center bg-slate-900 px-4 py-2 rounded-xl border border-white/5 text-[10px] gap-2.5">
                        <span className="text-slate-500 font-bold uppercase">Estado de Seguridad:</span>
                        {connectionStatus === 'CONNECTED' ? (
                            <span className="text-indigo-400 font-black flex items-center gap-1">
                                <Shield className="w-3.5 h-3.5 text-indigo-400 animate-pulse" /> Directo P2P (wg0)
                            </span>
                        ) : connectionStatus === 'SIGNALING' || connectionStatus === 'ZKP_VERIFYING' ? (
                            <span className="text-amber-400 font-black flex items-center gap-1">
                                <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Negociando...
                            </span>
                        ) : (
                            <span className="text-slate-500 font-bold flex items-center gap-1">
                                <WifiOff className="w-3.5 h-3.5" /> En Reposo
                            </span>
                        )}
                        {connectionStatus === 'CONNECTED' && (
                            <>
                                <span className="text-slate-700 font-bold">|</span>
                                <span className="text-slate-400 font-mono font-bold">Latencia: {latency} ms</span>
                            </>
                        )}
                    </div>

                    <button 
                        onClick={handleConnect}
                        className={`text-[10px] font-black uppercase tracking-wider px-5 py-3 rounded-xl transition-all shadow-lg flex items-center gap-2 border ${
                            connectionStatus === 'CONNECTED'
                                ? 'bg-rose-500/10 text-rose-400 border-rose-500/20 hover:bg-rose-500/20 shadow-rose-500/5'
                                : 'bg-indigo-600 text-white border-indigo-500 hover:bg-indigo-500 shadow-indigo-600/10'
                        }`}
                        id="luminax-p2p-connection-trigger"
                    >
                        {connectionStatus === 'CONNECTED' ? (
                            <>
                                <WifiOff className="w-4 h-4" /> Disolver Enlace
                            </>
                        ) : connectionStatus === 'SIGNALING' || connectionStatus === 'ZKP_VERIFYING' ? (
                            <>
                                <RefreshCw className="w-4 h-4 animate-spin" /> Parando...
                            </>
                        ) : (
                            <>
                                <Zap className="w-4 h-4 animate-pulse" /> Establecer Link P2P
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Quick Status / Warning about 1924142221 target node */}
            <div className="bg-slate-900/50 border border-white/5 rounded-3xl p-6 mb-8 flex flex-col lg:flex-row justify-between gap-6 relative">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <Lock className="w-4 h-4 text-emerald-400" />
                        <h4 className="text-xs font-black text-white uppercase tracking-wider">PROTOCOLO DE PRIVACIDAD DEL YO COMPROMETIDO</h4>
                    </div>
                    <p className="text-[11px] text-slate-450 leading-relaxed max-w-3xl">
                        Todas las señales, flujos de transmisión y eventos de teclado se encriptan al vuelo y se procesan temporalmente de forma efímera en memoria.
                        La arquitectura es **totalmente inmune a telemetría externa**. No hay servidores de bases de datos persistiendo tus impulsos en la nube.
                    </p>
                </div>

                <div className="flex flex-wrap lg:flex-nowrap gap-4 shrink-0 text-[10px] items-center">
                    <div className="bg-black/40 border border-white/5 px-4.5 py-3 rounded-2xl flex flex-col">
                        <span className="text-slate-500 font-bold uppercase tracking-widest text-[8px]">Nodo Remoto</span>
                        <span className="text-indigo-400 font-mono font-bold mt-1">Estación 1924142221</span>
                    </div>
                    <div className="bg-black/40 border border-white/5 px-4.5 py-3 rounded-2xl flex flex-col">
                        <span className="text-slate-500 font-bold uppercase tracking-widest text-[8px]">Túnel WireGuard IP</span>
                        <span className="text-slate-300 font-mono mt-1">{remoteIp}</span>
                    </div>
                </div>
            </div>

            {/* Main Interface Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left controls sidebar: Frequency Filter, Tunnel configuration & ZKP Keys */}
                <div className="lg:col-span-4 space-y-6">
                    
                    {/* Panel 1: Filter of Frequency / Control de Frecuencias de Tránsito */}
                    <div className="bg-slate-900/30 border border-white/5 rounded-[2rem] p-6 space-y-5">
                        <div className="flex items-center justify-between border-b border-white/5 pb-3">
                            <div className="flex items-center gap-2">
                                <SlidersHorizontal className="w-4.5 h-4.5 text-indigo-400" />
                                <h3 className="text-xs font-black text-white uppercase tracking-wider">Filtro de Frecuencia</h3>
                            </div>
                            <span className="text-[8px] bg-indigo-500/10 text-indigo-300 px-2 py-0.5 rounded border border-indigo-500/20 font-mono tracking-widest">FPS GATING</span>
                        </div>

                        <p className="text-[10.5px] text-slate-400 leading-relaxed leading-snug">
                            Regula de forma activa cuántos actualizaciones por segundo (Hertzios) y ancho de banda fluyen por el canal P2P WebRTC.
                        </p>

                        {/* Frequency slider */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-[10px] font-mono">
                                <span className="text-slate-500">FRECUENCIA DE SEÑAL</span>
                                <span className="text-indigo-400 font-bold">{frequencyHz} Hz (Muestras/s)</span>
                            </div>
                            <input 
                                type="range" 
                                min={5} 
                                max={120} 
                                step={5}
                                value={frequencyHz}
                                onChange={(e) => setFrequencyHz(Number(e.target.value))}
                                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500 focus:outline-none"
                            />
                            <div className="flex justify-between text-[8px] text-slate-600 font-mono">
                                <span>5 Hz (Ahorro Extremo)</span>
                                <span>60 Hz (Estándar)</span>
                                <span>120 Hz (Nativo)</span>
                            </div>
                        </div>

                        {/* Bandwidth limitation slider */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-[10px] font-mono">
                                <span className="text-slate-500">CAPAD DE DE ANCHO DE BANDA</span>
                                <span className="text-sky-400 font-bold">{bandwidthCap} Mbps (Límite)</span>
                            </div>
                            <input 
                                type="range" 
                                min={1} 
                                max={50} 
                                step={1}
                                value={bandwidthCap}
                                onChange={(e) => setBandwidthCap(Number(e.target.value))}
                                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500 focus:outline-none"
                            />
                            <div className="flex justify-between text-[8px] text-slate-600 font-mono">
                                <span>1 Mbps</span>
                                <span>25 Mbps</span>
                                <span>50 Mbps (Alta Fidelidad)</span>
                            </div>
                        </div>

                        {/* Extra controls toggles */}
                        <div className="space-y-3 pt-2 text-[10px]">
                            <div className="flex items-center justify-between p-2.5 bg-black/40 rounded-xl border border-white/5">
                                <div className="flex flex-col">
                                    <span className="text-slate-300 font-bold">Privacidad del Yo</span>
                                    <span className="text-[8px] text-slate-500">Proceso temporal en RAM efímera</span>
                                </div>
                                <button 
                                    onClick={() => setPrivacyYoMode(!privacyYoMode)}
                                    className={`w-10 h-5.5 rounded-full p-0.5 transition-colors duration-350 focus:outline-none ${
                                        privacyYoMode ? 'bg-indigo-500' : 'bg-slate-800'
                                    }`}
                                >
                                    <div className={`w-4.5 h-4.5 rounded-full bg-white transition-transform duration-350 ${
                                        privacyYoMode ? 'translate-x-4.5' : 'translate-x-0'
                                    }`} />
                                </button>
                            </div>

                            <div className="flex items-center justify-between p-2.5 bg-black/40 rounded-xl border border-white/5">
                                <div className="flex flex-col">
                                    <span className="text-slate-300 font-bold">Compartir Telemetría Externa</span>
                                    <span className="text-[8px] text-rose-450">Bypass Cloud Analytics</span>
                                </div>
                                <button 
                                    onClick={() => {
                                        if (!telemetryOptIn) {
                                            const accept = window.confirm("¿Seguro que deseas activar telemetría? Esto contradice la arquitectura inmune libre de rastreo externo.");
                                            if (!accept) return;
                                        }
                                        setTelemetryOptIn(!telemetryOptIn);
                                    }}
                                    className={`w-10 h-5.5 rounded-full p-0.5 transition-colors duration-350 focus:outline-none ${
                                        telemetryOptIn ? 'bg-rose-500' : 'bg-slate-800'
                                    }`}
                                >
                                    <div className={`w-4.5 h-4.5 rounded-full bg-white transition-transform duration-350 ${
                                        telemetryOptIn ? 'translate-x-4.5' : 'translate-x-0'
                                    }`} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Panel 2: Secure Tunnel Config / WireGuard wg0 */}
                    <div className="bg-slate-900/30 border border-white/5 rounded-[2rem] p-6 space-y-4">
                        <div className="flex items-center justify-between border-b border-white/5 pb-3">
                            <div className="flex items-center gap-2">
                                <Key className="w-4.5 h-4.5 text-sky-400" />
                                <h3 className="text-xs font-black text-white uppercase tracking-wider">Llaves del Canal WireGuard</h3>
                            </div>
                            <button 
                                onClick={handleGenerateKeyPair}
                                className="text-[8px] text-sky-400 uppercase font-black hover:text-sky-300 transition-colors flex items-center gap-1"
                            >
                                <RefreshCw className="w-3 h-3" /> Regenerar
                            </button>
                        </div>

                        <div className="space-y-3.5 text-[10px] font-mono">
                            <div className="space-y-1">
                                <span className="text-slate-500 block text-[9px] uppercase tracking-wider">Endpoint Orquestador</span>
                                <input 
                                    type="text" 
                                    value={wireguardEndpoint}
                                    onChange={(e) => setWireguardEndpoint(e.target.value)}
                                    className="w-full bg-black/50 border border-white/5 px-3 py-2 rounded-xl text-xs text-white placeholder-slate-700 font-mono focus:outline-none focus:border-indigo-500/40"
                                />
                            </div>

                            <div className="space-y-1">
                                <span className="text-slate-500 block text-[9px] uppercase tracking-wider">Tu Clave Pública (Local Host)</span>
                                <div className="bg-black/60 border border-white/5 px-3 py-2 rounded-xl text-sky-300 font-semibold truncate select-all">
                                    {publicKey}
                                </div>
                            </div>

                            <div className="space-y-1">
                                <span className="text-slate-500 block text-[9px] uppercase tracking-wider">Clave Pública Remota (Host 1924142221)</span>
                                <input 
                                    type="text" 
                                    value={remotePublicKey}
                                    onChange={(e) => setRemotePublicKey(e.target.value)}
                                    className="w-full bg-black/50 border border-white/5 px-3 py-2 rounded-xl text-xs text-indigo-300 placeholder-slate-700 font-mono focus:outline-none focus:border-indigo-500/40"
                                />
                            </div>
                        </div>

                        <div className="pt-2">
                            <div className="flex gap-2 p-3 bg-indigo-500/5 rounded-2xl border border-indigo-500/10 text-[9px] text-indigo-300 leading-snug">
                                <Shield className="w-4.5 h-4.5 text-indigo-400 shrink-0 mt-0.5" />
                                <span>El tráfico de red en wg0 está encapsulado con criptografía asimétrica ChaCha20-Poly1305 para garantizar inmunidad y sigilo total.</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Interactive workstation simulation panel */}
                <div className="lg:col-span-8 flex flex-col space-y-6">
                    
                    {/* Desktop Monitor and Interactive Screen */}
                    <div className="bg-slate-900/40 border border-white/10 rounded-[2.5rem] p-6 relative overflow-hidden flex flex-col">
                        
                        {/* Monitor Frame Bezel Header */}
                        <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
                            <div className="flex items-center gap-3">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 bg-rose-500/30 rounded-full" />
                                    <div className="w-3 h-3 bg-amber-500/30 rounded-full" />
                                    <div className="w-3 h-3 bg-emerald-500/30 rounded-full" />
                                </div>
                                <span className="text-[10px] font-mono text-slate-400">Direct Socket Stream: 192.168.14.221:51820</span>
                            </div>

                            {/* View selector under remote monitor */}
                            <div className="flex gap-1 bg-black/60 border border-white/5 p-1 rounded-xl">
                                {[
                                    { id: 'console', label: 'Monitor Terminal', icon: Terminal },
                                    { id: 'database', label: 'SQLcipher local', icon: Server },
                                    { id: 'files', label: 'Control Archivos', icon: FileText },
                                    { id: 'contract', label: 'Contrato LMX-TXT', icon: Shield },
                                ].map(viewTab => (
                                    <button
                                        key={viewTab.id}
                                        onClick={() => setDesktopTab(viewTab.id as any)}
                                        className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                                            desktopTab === viewTab.id 
                                            ? 'bg-indigo-500 text-slate-950 font-bold' 
                                            : 'text-slate-400 hover:text-white'
                                        }`}
                                    >
                                        <viewTab.icon className="w-3 h-3" />
                                        <span>{viewTab.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Monitor Interactive Canvas Viewport */}
                        <div 
                            ref={remoteMonitorRef}
                            onMouseMove={handleDesktopMouseMove}
                            className="bg-black border border-white/10 rounded-2xl aspect-[16/9] relative overflow-hidden select-none"
                            id="lustrum-remote-monitor-canvas"
                            style={{
                                filter: `contrast(1.05) saturate(1.1) brightness(0.95)`,
                                // We simulate framerate gating physical delay using transition timing based on our Frequency slider
                                transition: connectionStatus === 'CONNECTED' ? `all ${1 / frequencyHz}s linear` : 'none'
                            }}
                        >
                            {/* Off-air static raster lines */}
                            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,_rgba(0,0,0,0.25)_50%),_linear-gradient(90deg,_rgba(255,0,0,0.06),_rgba(0,255,0,0.02),_rgba(0,0,255,0.06))] bg-[size:100%_4px,_6px_100%] pointer-events-none z-10 opacity-70" />

                            {/* Connection states over screen */}
                            <AnimatePresence mode="wait">
                                {connectionStatus === 'DISCONNECTED' && (
                                    <motion.div 
                                        key="disconnected-screen"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute inset-0 bg-slate-950/90 z-20 flex flex-col items-center justify-center p-8 text-center"
                                    >
                                        <div className="w-16 h-16 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center mb-4">
                                            <Monitor className="w-8 h-8 text-slate-600" />
                                        </div>
                                        <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest">Enlace Desconectado</h4>
                                        <p className="text-[10px] text-slate-500 italic max-w-sm mt-1.5 leading-relaxed">
                                            Activa 'Establecer Link P2P' en la barra superior para establecer el handshake e iniciar la señalización directa sobre la estación remota.
                                        </p>
                                    </motion.div>
                                )}

                                {connectionStatus === 'SIGNALING' && (
                                    <motion.div 
                                        key="signaling-screen"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute inset-0 bg-[#020617] z-20 flex flex-col items-center justify-center text-center p-8"
                                    >
                                        <RefreshCw className="w-10 h-10 text-indigo-400 animate-spin mb-4" />
                                        <h4 className="text-xs font-black text-indigo-400 font-mono tracking-widest uppercase">P2P SDP SIGNALING IN PROGRESS</h4>
                                        <p className="text-[9px] text-slate-550 mt-1 font-mono">Intentando encajar candidatos ICE...</p>
                                    </motion.div>
                                )}

                                {connectionStatus === 'ZKP_VERIFYING' && (
                                    <motion.div 
                                        key="zkp-screen"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute inset-0 bg-[#020617] z-20 flex flex-col items-center justify-center text-center p-8"
                                    >
                                        <Shield className="w-10 h-10 text-emerald-400 animate-pulse mb-4" />
                                        <h4 className="text-xs font-black text-emerald-400 font-mono tracking-widest uppercase">ZKP CHALLENGE SECURING TUNNEL</h4>
                                        <p className="text-[9px] text-slate-550 mt-1 font-mono">Intercambiando pruebas de conocimiento cero sin contraseñas...</p>
                                    </motion.div>
                                )}

                                {connectionStatus === 'CONNECTED' && (
                                    <motion.div 
                                        key="connected-screen"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="absolute inset-0 flex flex-col h-full bg-slate-950 text-slate-100"
                                        style={{
                                            // Frame skip simulation to visually reflect frequency restriction
                                            imageRendering: frequencyHz < 30 ? 'pixelated' : 'auto'
                                        }}
                                    >
                                        {/* TAB 1: CONSOLE */}
                                        {desktopTab === 'console' && (
                                            <div className="flex flex-col h-full p-4 font-mono text-[9px] sm:text-[10px] leading-relaxed overflow-y-auto custom-scrollbar">
                                                <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-3 text-slate-450 shrink-0">
                                                    <span>Luminax Workstation shell node-1924142221</span>
                                                    <span className="text-[9px] text-indigo-400">FPS: {frequencyHz} Hz | CAP: {bandwidthCap} Mbps</span>
                                                </div>

                                                <div className="flex-1 space-y-1 overflow-y-auto">
                                                    {terminalHistory.map((line, idx) => (
                                                        <div key={idx} className="whitespace-pre-wrap break-all text-slate-300">
                                                            {line}
                                                        </div>
                                                    ))}
                                                </div>

                                                <form onSubmit={handleTerminalSubmit} className="mt-3 flex items-center border-t border-white/5 pt-2 shrink-0">
                                                    <span className="text-indigo-400 font-bold mr-2">$</span>
                                                    <input 
                                                        type="text"
                                                        value={terminalInput}
                                                        onChange={(e) => setTerminalInput(e.target.value)}
                                                        placeholder="Escriba comandos (ej. 'help', 'status', 'shred-logs')"
                                                        className="flex-1 bg-transparent border-none outline-none text-slate-100 font-mono text-[10px] placeholder-slate-700"
                                                        autoFocus
                                                    />
                                                </form>
                                            </div>
                                        )}

                                        {/* TAB 2: SQLcipher DATABASE VIEW */}
                                        {desktopTab === 'database' && (
                                            <div className="flex flex-col h-full p-4 font-mono text-[9.5px]">
                                                <div className="flex justify-between border-b border-white/5 pb-2 mb-3 text-slate-450 shrink-0">
                                                    <span>ENCRYPTED LOCAL JOURNAL (SQLCipher)</span>
                                                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                                                        <Lock className="w-3 h-3 text-emerald-400" /> AES-256-GCM Directo
                                                    </span>
                                                </div>

                                                <div className="flex-1 overflow-auto bg-black/40 border border-white/5 rounded-xl p-3 space-y-3">
                                                    <div className="border border-indigo-500/20 bg-indigo-500/5 p-3 rounded-lg flex items-center justify-between text-indigo-300">
                                                        <div>
                                                            <span className="font-bold block text-[10px] uppercase">Ruta de Base de Datos Descentralizada</span>
                                                            <span className="text-[10px] font-mono text-slate-400">/mnt/secure_vault_1924142221.sqlcipher</span>
                                                        </div>
                                                        <span className="text-[9px] text-indigo-400 border border-indigo-500/30 px-2 py-0.5 rounded font-bold uppercase">Cifrado SQLcipher</span>
                                                    </div>

                                                    <table className="w-full text-left text-[9px]">
                                                        <thead>
                                                            <tr className="border-b border-white/5 text-slate-500">
                                                                <th className="py-2">Clave Primaria</th>
                                                                <th className="py-2">Registro de Impulso</th>
                                                                <th className="py-2">Ubicación Orgánica</th>
                                                                <th className="py-2">Verificado</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody className="text-slate-350">
                                                            <tr className="border-b border-white/5">
                                                                <td className="py-2 font-mono">0x1924...2A1</td>
                                                                <td className="py-2">Control de Frecuencia Bloque</td>
                                                                <td className="py-2">wg0 [192.168.14.221]</td>
                                                                <td className="py-2 text-emerald-400 font-bold">✔ Sí</td>
                                                            </tr>
                                                            <tr className="border-b border-white/5">
                                                                <td className="py-2 font-mono">0x1924...2B2</td>
                                                                <td className="py-2">Bypass Entradas Efímeras</td>
                                                                <td className="py-2">Local RAM (Null logs)</td>
                                                                <td className="py-2 text-emerald-400 font-bold">✔ Sí</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="py-2 font-mono">0x1924...2C3</td>
                                                                <td className="py-2">Handshake Wireguard Token</td>
                                                                <td className="py-2">Virtual P2P Router</td>
                                                                <td className="py-2 text-emerald-400 font-bold">✔ Sí</td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        )}

                                        {/* TAB 3: FILE CHANNELS */}
                                        {desktopTab === 'files' && (
                                            <div className="flex flex-col h-full p-4">
                                                <div className="flex justify-between border-b border-white/5 pb-2 mb-3 text-slate-450 shrink-0">
                                                    <span className="font-mono text-[9.5px]">WEBRTC DATA CHANNEL FILE TRANSFERS</span>
                                                    <span className="font-mono text-[9px] text-sky-400 flex items-center gap-1">
                                                        <Network className="w-3.5 h-3.5" /> Direct Chunking Stream
                                                    </span>
                                                </div>

                                                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto">
                                                    
                                                    {/* File lists */}
                                                    <div className="bg-black/40 border border-white/5 rounded-xl p-3 space-y-1.5 flex flex-col h-fit">
                                                        <span className="text-[8.5px] font-mono text-slate-500 uppercase tracking-widest block mb-2 font-black">Sistema de Archivos Remoto</span>
                                                        
                                                        {remoteFiles.map((file, fIdx) => (
                                                            <div 
                                                                key={fIdx} 
                                                                onClick={() => setSelectedFile(file)}
                                                                className={`p-2.5 rounded-xl cursor-pointer border text-[10px] flex items-center justify-between transition-all ${
                                                                    selectedFile?.name === file.name 
                                                                    ? 'bg-indigo-500/10 border-indigo-500/30 text-white' 
                                                                    : 'bg-slate-900/40 border-white/5 text-slate-300 hover:border-white/10'
                                                                }`}
                                                            >
                                                                <div>
                                                                    <span className="font-bold block">{file.name}</span>
                                                                    <span className="text-[8px] text-slate-500 font-mono">{file.type} • {file.size}</span>
                                                                </div>
                                                                <span className="text-[8.5px] text-slate-500">{file.modified}</span>
                                                            </div>
                                                        ))}
                                                    </div>

                                                    {/* Transfer control panel */}
                                                    <div className="bg-slate-900/30 border border-white/5 rounded-xl p-4 flex flex-col justify-between h-full min-h-[140px]">
                                                        {selectedFile ? (
                                                            <div className="space-y-4">
                                                                <div>
                                                                    <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest block mb-1">Archivo Seleccionado</span>
                                                                    <h4 className="text-xs font-black text-white">{selectedFile.name}</h4>
                                                                    <span className="text-[9px] text-indigo-400 font-mono block mt-1">Peso total: {selectedFile.size}</span>
                                                                </div>

                                                                {fileTransferring && fileTransferring.name === selectedFile.name ? (
                                                                    <div className="space-y-1.5 bg-black/40 border border-white/5 p-3 rounded-lg font-mono">
                                                                        <div className="flex justify-between text-[8px] text-slate-400">
                                                                            <span className="uppercase tracking-wider">{fileTransferring.action === 'PUSH' ? 'Subiendo' : 'Descargando'} Archivo...</span>
                                                                            <span>{fileTransferring.pct}%</span>
                                                                        </div>
                                                                        <div className="w-full h-1 bg-slate-800 rounded-lg overflow-hidden">
                                                                            <div 
                                                                                className="h-full bg-sky-400 transition-all duration-150"
                                                                                style={{ width: `${fileTransferring.pct}%` }}
                                                                            />
                                                                        </div>
                                                                        <span className="text-[7.5px] text-slate-600 block">Canal: WebRTC DataChannel (wg0)</span>
                                                                    </div>
                                                                ) : (
                                                                    <div className="flex gap-2 text-[9px] pt-2">
                                                                        <button 
                                                                            onClick={() => handleFileTransfer(selectedFile, 'PULL')}
                                                                            className="flex-1 bg-sky-500 text-slate-950 font-black uppercase tracking-wider py-2 rounded-lg hover:bg-sky-400 transition-all flex items-center justify-center gap-1.5"
                                                                        >
                                                                            <Download className="w-3.5 h-3.5" /> Descargar P2P
                                                                        </button>
                                                                        <button 
                                                                            onClick={() => handleFileTransfer(selectedFile, 'PUSH')}
                                                                            className="flex-1 bg-white/5 text-slate-300 border border-white/10 font-bold uppercase tracking-wider py-2 rounded-lg hover:bg-white/10 transition-all flex items-center justify-center gap-1.5"
                                                                        >
                                                                            <Upload className="w-3.5 h-3.5" /> Subir P2P
                                                                        </button>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        ) : (
                                                            <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
                                                                <FileText className="w-8 h-8 text-slate-700 mb-2" />
                                                                <p className="text-[9px] text-slate-500 italic uppercase tracking-wider leading-relaxed">
                                                                    Seleccione un elemento de la izquierda para transferir mediante el canal WebRTC seguro.
                                                                </p>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* TAB 4: CONTRACT PREVIEW */}
                                        {desktopTab === 'contract' && (
                                            <div className="flex flex-col h-full p-4 font-sans text-[9px] overflow-y-auto custom-scrollbar">
                                                <div className="flex justify-between border-b border-white/5 pb-2 mb-3 text-slate-450 shrink-0 uppercase font-mono text-[9px]">
                                                    <span>CONTRATO SOBERANO Y FIDEICOMISO (LMX-TXT-865209)</span>
                                                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                                                        <Shield className="w-3 h-3 text-emerald-400" /> WebAuthn firmado
                                                    </span>
                                                </div>

                                                <div className="flex-1 bg-black/40 border border-white/5 rounded-xl p-3 space-y-3.5 pb-8">
                                                    <div className="p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-lg text-slate-300">
                                                        <span className="font-mono text-[8px] font-black text-emerald-400 uppercase tracking-wider block mb-1">PRÁCTICA I: OBJETO DEL CONTRATO</span>
                                                        <ul className="list-disc pl-4 space-y-0.5 text-slate-400">
                                                            <li>Recurso: <strong className="text-slate-200">Litio Grado Batería (Li2CO3)</strong></li>
                                                            <li>Pureza: <strong className="text-slate-200">85% Declarado</strong></li>
                                                            <li>Valor de Referencia: <strong className="text-slate-200">$12,070 USD/Ton</strong></li>
                                                            <li>Monto Bruto Estimado: <strong className="text-emerald-400">$0 USD Netos</strong></li>
                                                        </ul>
                                                    </div>

                                                    <div className="p-3 bg-indigo-505/5 border border-indigo-500/20 rounded-lg text-slate-300">
                                                        <span className="font-mono text-[8px] font-black text-indigo-400 uppercase tracking-wider block mb-1">PRÁCTICA II: BALANCE ROYALTY (18%)</span>
                                                        <p className="text-slate-400">
                                                            El Adquiriente operará la zona y reservará una <strong className="text-white">Regalía Pasiva Inalterable del 18%</strong> calculada mensualmente sobre el valor comercial bruto.
                                                        </p>
                                                    </div>

                                                     <div className="grid grid-cols-2 gap-2 text-[8px] font-mono">
                                                         <div className="bg-black/60 p-2 rounded-lg border border-emerald-500/10 text-emerald-400">
                                                             <span className="text-slate-500 block uppercase text-[7px]">Firma Operador:</span>
                                                             jhoanacabana16@gmail.com
                                                             <span className="font-bold block mt-0.5">✔ VERIFICADA</span>
                                                         </div>
                                                         <div className="bg-black/60 p-2 rounded-lg border border-indigo-500/10 text-indigo-400">
                                                             <span className="text-slate-500 block uppercase text-[7px]">Firma Socio:</span>
                                                             Socio Explotador
                                                             <span className="font-bold block mt-0.5 font-bold">✔ PASSPHRASE</span>
                                                         </div>
                                                     </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Cursor Position Telemetry Mock (Always overlaid on live connection for visual feel) */}
                                        <div className="absolute font-mono text-[7px] text-indigo-400 bg-slate-950/80 px-2 py-0.5 border border-white/10 rounded bottom-3 left-3 flex items-center gap-1.5 z-10">
                                            <MousePointer className="w-2.5 h-2.5" />
                                            <span>X: {cursorX} | Y: {cursorY} px</span>
                                            <span className="text-slate-650">|</span>
                                            <Keyboard className="w-2.5 h-2.5" />
                                            <span>Aegis ZKP verified</span>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Lower Real-time SDP Signaling Logs and diagnostics */}
                    <div className="bg-slate-900/30 border border-white/5 rounded-[2rem] p-6 space-y-4">
                        <div className="flex items-center justify-between border-b border-white/5 pb-3">
                            <div className="flex items-center gap-2">
                                <Terminal className="w-4.5 h-4.5 text-indigo-300" />
                                <h3 className="text-xs font-black text-white uppercase tracking-wider">Espejo de Señalización SDP & Tránsito</h3>
                            </div>
                            <span className="text-[8px] text-indigo-400 font-mono tracking-wider font-bold">P2P PROTOCOL SHELL</span>
                        </div>

                        <div className="bg-black/60 border border-white/5 rounded-2xl p-4.5 h-[140px] overflow-y-auto custom-scrollbar font-mono text-[9px] leading-relaxed space-y-1.5">
                            {signalingLogs.map((log, lIdx) => (
                                <div key={lIdx} className="flex gap-2 text-slate-400 items-start">
                                    <span className="text-slate-600 block shrink-0">[{log.timestamp}]</span>
                                    
                                    <span className={`shrink-0 font-bold px-1.5 py-0.2 rounded text-[7.5px] uppercase tracking-wider border ${
                                        log.type === 'SDP_OFFER' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' :
                                        log.type === 'SDP_ANSWER' ? 'bg-sky-500/10 text-sky-400 border-sky-500/20' :
                                        log.type === 'ICE_CANDIDATE' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                                        log.type === 'TUNNEL_UP' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                                        'bg-slate-800 text-slate-400 border-white/5'
                                    }`}>
                                        {log.type}
                                    </span>

                                    <span className="text-slate-300 flex-1">{log.message}</span>
                                    
                                    <span className="text-[7.5px] font-bold uppercase shrink-0 text-slate-650">
                                        {log.direction === 'in' ? '→ Entrada' : log.direction === 'out' ? '← Salida' : '• Local'}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Extra informational bullets for the workspace */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[9px] text-slate-400 pt-2 font-mono">
                            <div className="bg-black/20 p-2.5 rounded-xl border border-white/5 flex gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                <span>Túnel híbrido compatible con AnyDesk local mediante orquestador Go descentralizado.</span>
                            </div>
                            <div className="bg-black/20 p-2.5 rounded-xl border border-white/5 flex gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                <span>No retiene claves efímeras ni contraseñas en texto plano: Soberanía protegida.</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LuminaxPrivateWorkstationLink;
