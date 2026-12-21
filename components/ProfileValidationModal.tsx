import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Shield, ShieldAlert, CheckCircle, Phone, MapPin, 
    FileText, X, Lock, AlertTriangle, User, Save, Key 
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export const ProfileValidationModal: React.FC = () => {
    const { user, updateUserProfile, showProfileModal, setShowProfileModal, setActiveHub } = useAppStore();
    
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [resumeUrl, setResumeUrl] = useState('');
    const [nationalId, setNationalId] = useState('');
    const [displayName, setDisplayName] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');

    // Load initial values when user is loaded or modal opens
    useEffect(() => {
        if (user) {
            setPhone(user.phone || '');
            setAddress(user.address || '');
            setResumeUrl(user.resumeUrl || '');
            setNationalId(user.nationalId || '');
            setDisplayName(user.displayName || user.email?.split('@')[0] || '');
        }
    }, [user, showProfileModal]);

    if (!user || !showProfileModal) return null;

    const isComplete = !!(phone.trim() && address.trim() && resumeUrl.trim());

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        setSuccessMsg('');

        setTimeout(() => {
            updateUserProfile({
                phone,
                address,
                resumeUrl,
                nationalId,
                displayName
            });
            setIsSaving(false);
            setSuccessMsg('¡Perfil validado y sincronizado con éxito! Acceso concedido a funcionalidades de alto nivel.');
            
            // Auto-close after 2.5s
            setTimeout(() => {
                setSuccessMsg('');
                setShowProfileModal(false);
            }, 2500);
        }, 1200);
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                {/* Backdrop */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => {
                        // Allow closing only if already complete
                        if (user.isProfileComplete) {
                            setShowProfileModal(false);
                        }
                    }}
                    className="absolute inset-0 bg-black/80 backdrop-blur-md"
                />

                {/* Modal Container */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-xl bg-[#0f172a] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl p-8 md:p-10 z-10"
                >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-8">
                        <div className="flex items-center gap-4">
                            <div className={`p-3 rounded-2xl ${user.isProfileComplete ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'} `}>
                                {user.isProfileComplete ? <Shield className="w-6 h-6" /> : <ShieldAlert className="w-6 h-6 animate-pulse" />}
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white font-sans">
                                    {user.isProfileComplete ? 'Perfil de Colaborador Verificado' : 'Validación de Perfil Requerida'}
                                </h3>
                                <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase mt-0.5">
                                    Sello Luminaofsol de Seguridad Neural
                                </p>
                            </div>
                        </div>
                        {user.isProfileComplete && (
                            <button 
                                onClick={() => setShowProfileModal(false)}
                                className="p-2 text-slate-500 hover:text-white rounded-full bg-white/5 hover:bg-white/10 transition-all"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>

                    {/* Lock Warning if incomplete */}
                    {!user.isProfileComplete && (
                        <div className="mb-6 p-4 bg-rose-500/5 border border-rose-500/15 rounded-2xl flex items-start gap-3">
                            <Lock className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                            <div className="space-y-1">
                                <span className="block text-[11px] font-black text-rose-400 font-mono uppercase">Funcionalidades de Alto Nivel Bloqueadas</span>
                                <p className="text-[10.5px] text-slate-400 font-mono leading-relaxed">
                                    De conformidad con el protocolo Synapse Infinix Quantum AEGIS Matrix, debes proporcionar tu información de contacto verificable para habilitar la orquestación de agentes, operaciones de trading de alta frecuencia y bovedas IP seguras.
                                </p>
                            </div>
                        </div>
                    )}

                    {successMsg && (
                        <motion.div 
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center gap-3 text-emerald-400 font-mono text-[11px]"
                        >
                            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>{successMsg}</span>
                        </motion.div>
                    )}

                    {/* Edit Form */}
                    <form onSubmit={handleSave} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Display Name */}
                            <div>
                                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">
                                    Nombre de Colaborador
                                </label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                    <input 
                                        type="text" 
                                        required
                                        value={displayName}
                                        onChange={(e) => setDisplayName(e.target.value)}
                                        placeholder="Ej. Jhoana Cabana"
                                        className="w-full bg-slate-900/50 border border-white/5 rounded-2xl py-3.5 pl-12 pr-4 text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-slate-600"
                                    />
                                </div>
                            </div>

                            {/* National ID */}
                            <div>
                                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">
                                    Identificación Legal (C.C. / ID)
                                </label>
                                <div className="relative">
                                    <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                    <input 
                                        type="text" 
                                        required
                                        value={nationalId}
                                        onChange={(e) => setNationalId(e.target.value)}
                                        placeholder="C.C. o pasaporte"
                                        className="w-full bg-slate-900/50 border border-white/5 rounded-2xl py-3.5 pl-12 pr-4 text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-slate-600"
                                    />
                                </div>
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1 flex items-center justify-between">
                                    <span>Teléfono de Contacto</span>
                                    {!phone.trim() && <span className="text-[8px] text-rose-400 font-bold lowercase">requerido</span>}
                                </label>
                                <div className="relative">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                    <input 
                                        type="tel" 
                                        required
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        placeholder="Ej: +57 300 123 4567"
                                        className="w-full bg-slate-900/50 border border-white/5 rounded-2xl py-3.5 pl-12 pr-4 text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-slate-600"
                                    />
                                </div>
                            </div>

                            {/* CV Link */}
                            <div>
                                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1 flex items-center justify-between">
                                    <span>Enlace de Hoja de Vida (CV)</span>
                                    {!resumeUrl.trim() && <span className="text-[8px] text-rose-400 font-bold lowercase">requerido</span>}
                                </label>
                                <div className="relative">
                                    <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                    <input 
                                        type="url" 
                                        required
                                        value={resumeUrl}
                                        onChange={(e) => setResumeUrl(e.target.value)}
                                        placeholder="https://drive.google.com/..."
                                        className="w-full bg-slate-900/50 border border-white/5 rounded-2xl py-3.5 pl-12 pr-4 text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-slate-600"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Address */}
                        <div>
                            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1 flex items-center justify-between">
                                <span>Dirección Física / Sede Soberana</span>
                                {!address.trim() && <span className="text-[8px] text-rose-400 font-bold lowercase">requerido</span>}
                            </label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                <input 
                                    type="text" 
                                    required
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                    placeholder="Ej: Calle 100 # 8A-37, Bogotá, Colombia"
                                    className="w-full bg-slate-900/50 border border-white/5 rounded-2xl py-3.5 pl-12 pr-4 text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-slate-600"
                                />
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between pt-4 border-t border-white/5">
                            <span className="text-[9px] text-slate-500 font-mono">
                                ID de Red: {user.uid.substring(0, 12)}...
                            </span>
                            
                            <div className="flex gap-3">
                                {!isComplete && (
                                    <button 
                                        type="button"
                                        onClick={() => {
                                            // Fallback to exit to dashboard and reset hub navigation
                                            setActiveHub(null);
                                            setShowProfileModal(false);
                                        }}
                                        className="px-5 py-3 text-slate-400 hover:text-white text-xs font-mono font-bold hover:bg-white/5 rounded-2xl transition-all"
                                    >
                                        Cancelar
                                    </button>
                                )}
                                <button 
                                    type="submit"
                                    disabled={isSaving || !isComplete}
                                    className={`px-6 py-3 rounded-2xl text-xs font-mono font-bold flex items-center gap-2 transition-all shadow-lg ${
                                        isComplete 
                                        ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/10 hover:shadow-blue-500/20 active:scale-95' 
                                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                                    }`}
                                >
                                    {isSaving ? (
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <Save className="w-4 h-4" />
                                    )}
                                    <span>Registrar y Activar Credenciales</span>
                                </button>
                            </div>
                        </div>
                    </form>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};
