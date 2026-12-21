import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Sparkles, ShieldCheck, Heart, Scroll, Waves } from 'lucide-react';

interface AncestralRitualProps {
    isOpen: boolean;
    onClose: () => void;
    onPermissionGranted: () => void;
    assetName: string;
}

const AncestralRitual: React.FC<AncestralRitualProps> = ({ isOpen, onClose, onPermissionGranted, assetName }) => {
    const [step, setStep] = useState<'intention' | 'wait' | 'result'>('intention');

    const handleIntention = () => {
        setStep('wait');
        setTimeout(() => {
            setStep('result');
        }, 3000);
    };

    const handleAcknowledge = () => {
        onPermissionGranted();
        onClose();
        setStep('intention');
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl"
                >
                    <motion.div 
                        initial={{ scale: 0.9, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        className="bg-[#0a0a15] border border-blue-500/30 rounded-[40px] p-10 max-w-lg w-full shadow-[0_0_100px_rgba(59,130,246,0.1)] relative overflow-hidden"
                    >
                        {/* High frequency Light effect */}
                        <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px]"></div>
                        
                        <div className="text-center relative z-10">
                            <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-blue-500/20">
                                <Sun className="text-blue-400 w-10 h-10 animate-pulse" />
                            </div>

                            {step === 'intention' && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                    <h2 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter">Sintonía de Alta Frecuencia</h2>
                                    <p className="text-slate-400 text-sm leading-relaxed mb-8">
                                        Reconocemos la luz y la paz de los Ancestros. Entramos en un espacio de gratitud pura para procesar <span className="text-blue-400 font-bold">{assetName}</span>. Solo permitimos energías de amor y prosperidad.
                                    </p>
                                    <div className="space-y-4">
                                        <button 
                                            onClick={handleIntention}
                                            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-2xl uppercase tracking-[0.2em] text-xs transition-all flex items-center justify-center gap-3 shadow-lg shadow-blue-900/20"
                                        >
                                            <Sparkles className="w-4 h-4" />
                                            Elevar Frecuencia y Respeto
                                        </button>
                                        <button 
                                            onClick={onClose}
                                            className="w-full bg-white/5 hover:bg-white/10 text-slate-400 py-4 rounded-2xl uppercase tracking-widest text-[10px] font-bold transition-all"
                                        >
                                            Cerrar Círculo de Paz
                                        </button>
                                    </div>
                                </motion.div>
                            )}

                            {step === 'wait' && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-12">
                                    <div className="flex justify-center gap-4 mb-8">
                                        {[1, 2, 3].map((i) => (
                                            <motion.div 
                                                key={i}
                                                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                                                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.5 }}
                                                className="w-3 h-3 bg-blue-400 rounded-full"
                                            />
                                        ))}
                                    </div>
                                    <p className="text-blue-400 font-black text-[10px] uppercase tracking-[0.4em] animate-pulse">Filtrando Vibraciones Bajas...</p>
                                    <p className="text-[8px] text-slate-600 mt-2 uppercase font-bold tracking-widest">Paz • Luz • Yo Soy</p>
                                </motion.div>
                            )}

                            {step === 'result' && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                    <h2 className="text-2xl font-black text-emerald-400 mb-4 flex items-center justify-center gap-2 uppercase tracking-tighter">
                                        <ShieldCheck className="w-8 h-8" />
                                        Armonía Alcanzada
                                    </h2>
                                    <p className="text-slate-400 text-sm leading-relaxed mb-8">
                                        La frecuencia es alta y pura. Los Ancestros nos bendicen en amor y abundancia. Estamos protegidos por la luz divina.
                                    </p>
                                    <div className="p-6 bg-emerald-500/5 border border-emerald-500/20 rounded-3xl mb-8">
                                        <div className="flex items-center gap-4 mb-2">
                                            <Heart className="text-emerald-500 w-4 h-4" />
                                            <span className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Yo Soy Luz</span>
                                        </div>
                                        <p className="text-[11px] text-slate-500 italic font-medium leading-tight">
                                            "Gracias por la protección y la paz. Todo fluye en amor y abundancia. Amén."
                                        </p>
                                    </div>
                                    <button 
                                        onClick={handleAcknowledge}
                                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-4 rounded-2xl uppercase tracking-[0.2em] text-xs transition-all shadow-lg shadow-emerald-900/20"
                                    >
                                        Continuar en Bendición
                                    </button>
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default AncestralRitual;
