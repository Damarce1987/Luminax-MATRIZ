import React, { useState, useRef, useEffect } from 'react';
import { QueryMode } from '../types';
import Icon from './Icon';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '../store/useAppStore';

interface ChatWindowProps {
  onSendMessage: (message: string, mode: QueryMode) => void;
  onVoiceStart?: () => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ onSendMessage, onVoiceStart }) => {
  const [input, setInput] = useState('');
  const [seconds, setSeconds] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const {
    messages,
    isLoading,
    isVoiceActive,
    aiQueryMode,
    setAiQueryMode,
    environmentIsolation,
    setShowSettingsModal
  } = useAppStore();

  const effectiveMode = environmentIsolation ? QueryMode.LocalOnly : aiQueryMode;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  // Monitor voice session duration to provide a live clock feedback
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isVoiceActive) {
      setSeconds(0);
      interval = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    } else {
      setSeconds(0);
    }
    return () => clearInterval(interval);
  }, [isVoiceActive]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleSend = () => {
    if (input.trim()) {
      onSendMessage(input, effectiveMode);
      setInput('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const renderWaveform = () => {
    const barCount = 20;
    return (
      <div className="flex-1 flex items-center justify-between px-3 py-1.5 bg-blue-500/5 rounded-xl border border-blue-500/20 shadow-[inset_0_0_12px_rgba(59,130,246,0.1)] h-10 overflow-hidden">
        <div className="flex items-center gap-1.5 shrink-0 mr-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          <span className="text-[8px] font-mono uppercase text-blue-400 font-bold tracking-wider">
            {formatTime(seconds)}
          </span>
        </div>
        
        {/* Animated Audio Oscilloscope Waveform */}
        <div className="flex items-center justify-center gap-1 flex-1 max-w-[150px] h-full">
          {Array.from({ length: barCount }).map((_, i) => {
            // Waveform styling with bell curve base heights + framer motion scale variations
            const bellFactor = Math.sin((i / (barCount - 1)) * Math.PI); // taller in center
            const baseHeight = 4 + bellFactor * 14;
            const delay = i * 0.03;
            const duration = 0.5 + (i % 4) * 0.12;

            return (
              <motion.div
                key={i}
                animate={{
                  scaleY: [0.3, 1.6, 0.5, 1.9, 0.3],
                }}
                transition={{
                  duration,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut',
                  delay,
                }}
                style={{ 
                  originY: 0.5,
                  height: `${baseHeight}px`
                }}
                className="w-[2.5px] rounded-full bg-gradient-to-t from-blue-500 via-indigo-400 to-purple-400 shadow-[0_0_8px_rgba(129,140,248,0.4)]"
              />
            );
          })}
        </div>

        <span className="text-[8.5px] font-mono text-gray-500 uppercase tracking-widest shrink-0 ml-2 animate-pulse">
          Sensing Voice...
        </span>
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col bg-transparent">
      {/* Tab Switcher */}
      <div className="p-4 flex flex-col gap-2.5 border-b border-white/5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">
              Asistente DIAN &amp; ERP · S.A.S.
            </h3>
            <div className="text-[9px] font-mono text-amber-400/90 mt-0.5">
              Salidas IA = patron_no_validado hasta control determinista
            </div>
          </div>
          <div className="flex bg-white/5 p-1 rounded-xl gap-0.5">
              {([
                { key: QueryMode.LocalOnly, label: 'Local' },
                { key: QueryMode.Business, label: 'AIM' },
                { key: QueryMode.Web, label: 'Web' },
                { key: QueryMode.DeepThink, label: 'Deep' }
              ] as const).map((m) => {
                  const locked = environmentIsolation && m.key !== QueryMode.LocalOnly;
                  const active = effectiveMode === m.key;
                  return (
                    <button
                        key={m.key}
                        type="button"
                        disabled={locked}
                        onClick={() => setAiQueryMode(m.key)}
                        className={`px-2.5 py-1 text-[10px] font-bold uppercase transition-all rounded-lg ${
                          active
                            ? m.key === QueryMode.LocalOnly
                              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20'
                              : 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                            : locked
                              ? 'text-gray-600 opacity-50 cursor-not-allowed'
                              : 'text-gray-500 hover:text-gray-300 cursor-pointer'
                        }`}
                    >
                        {m.label}
                    </button>
                  );
              })}
          </div>
        </div>
        {environmentIsolation && (
          <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-[10px] font-mono text-emerald-300">
            <span>Aislamiento de Entorno activo · Modo forzado a Local-Only</span>
            <button
              type="button"
              onClick={() => setShowSettingsModal(true)}
              className="underline hover:text-white cursor-pointer shrink-0"
            >
              Settings
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 p-6 overflow-y-auto space-y-6 scrollbar-hide">
        <AnimatePresence initial={false}>
        {messages.map((msg) => (
            <motion.div 
              key={`${msg.id}-${msg.sender}`} 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed ${
                msg.sender === 'user' 
                ? 'bg-blue-600 text-white rounded-br-none' 
                : 'bg-white/5 text-gray-300 border border-white/5 rounded-bl-none'
              }`}>
                <p className="whitespace-pre-wrap">{msg.text}</p>
                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap gap-2">
                    {msg.sources.map((source, sIdx) => (
                      <a href={source.uri} target="_blank" rel="noopener noreferrer" key={`source-${source.uri}-${sIdx}`} className="text-[10px] bg-white/5 hover:bg-white/10 text-blue-400 px-2 py-1 rounded transition-colors">
                        {source.title || 'Source'}
                      </a>
                    ))}
                  </div>
                )}
              </div>
              <span className="text-[9px] text-gray-600 mt-1 font-mono uppercase tracking-widest">{msg.sender}</span>
            </motion.div>
          ))}
        </AnimatePresence>

        {isVoiceActive && !isLoading && (
            <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="flex items-center gap-3 bg-blue-500/5 border border-blue-500/10 p-3 rounded-2xl"
            >
                <div className="flex items-center gap-0.5 h-3">
                  {[1, 2, 3, 4, 5].map((idx) => (
                    <motion.div
                      key={idx}
                      animate={{ scaleY: [0.3, 1.3, 0.4, 1.1, 0.3] }}
                      transition={{
                        duration: 0.6 + idx * 0.1,
                        repeat: Infinity,
                        repeatType: 'reverse',
                        delay: idx * 0.05
                      }}
                      style={{ originY: 0.5 }}
                      className="w-[2px] h-full bg-blue-400 rounded-full"
                    />
                  ))}
                </div>
                <span className="text-[9px] font-mono text-blue-400 uppercase tracking-wider animate-pulse font-bold">
                  Sovereign voice link active... Dra. Jhoana speaking
                </span>
            </motion.div>
        )}
        
        {isLoading && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-2 px-2"
            >
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse [animation-delay:0.2s]" />
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse [animation-delay:0.4s]" />
                <span className="text-[9px] font-mono text-gray-600 uppercase animate-pulse ml-2">Processing Neural Echoes...</span>
            </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-6 border-t border-white/5">
        <div className="flex items-center gap-3 bg-white/5 p-2 rounded-2xl border border-white/5 focus-within:border-blue-500/50 transition-all">
          <button
            onClick={onVoiceStart}
            className={`p-2 rounded-xl transition-all duration-300 ${
              isVoiceActive 
                ? 'text-red-500 bg-red-500/15 shadow-[0_0_15px_rgba(239,68,68,0.3)] animate-pulse' 
                : 'text-gray-500 hover:text-blue-400 hover:bg-white/5'
            }`}
          >
            <Icon name={isVoiceActive ? "close" : "audio_spark"} className="w-5 h-5" />
          </button>
          
          {isVoiceActive ? (
            renderWaveform()
          ) : (
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={
                effectiveMode === QueryMode.LocalOnly
                  ? 'Consulta Local-Only (DIAN / PUC, sin mercado externo)...'
                  : effectiveMode === QueryMode.DeepThink
                    ? 'Deep analysis entry...'
                    : effectiveMode === QueryMode.Business
                      ? 'Query AIM Matrix...'
                      : 'Web research query...'
              }
              className="flex-1 bg-transparent text-xs text-white border-none focus:ring-0 outline-none placeholder:text-gray-600"
              disabled={isLoading}
            />
          )}

          <button
            onClick={handleSend}
            disabled={isLoading || isVoiceActive || !input.trim()}
            className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all disabled:opacity-30 disabled:grayscale"
          >
            <Icon name="send" className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
