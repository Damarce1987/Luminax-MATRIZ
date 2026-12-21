import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bug, Lightbulb, TrendingUp, HelpCircle, CheckCircle } from 'lucide-react';
import { submitFeedback, FeedbackType, FeedbackSeverity } from '../services/feedbackService';

interface FeedbackModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const FeedbackModal: React.FC<FeedbackModalProps> = ({ isOpen, onClose }) => {
    const [type, setType] = useState<FeedbackType>('suggestion');
    const [severity, setSeverity] = useState<FeedbackSeverity>('low');
    const [assignedOwner, setAssignedOwner] = useState('');
    const [message, setMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim()) return;

        setIsSubmitting(true);
        setError(null);
        try {
            await submitFeedback({
                type,
                severity,
                message,
                assignedOwner: assignedOwner || undefined,
                context: window.location.pathname
            });
            setIsSuccess(true);
            setTimeout(() => {
                onClose();
                setIsSuccess(false);
                setMessage('');
            }, 3000);
        } catch (err) {
            setError('System synchronization failed. Please attempt again.');
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const typeOptions: { value: FeedbackType; icon: any; label: string; color: string }[] = [
        { value: 'suggestion', icon: Lightbulb, label: 'Suggestion', color: 'text-amber-400' },
        { value: 'bug', icon: Bug, label: 'Bug Report', color: 'text-rose-400' },
        { value: 'improvement', icon: TrendingUp, label: 'Improvement', color: 'text-emerald-400' },
        { value: 'other', icon: HelpCircle, label: 'Other', color: 'text-slate-400' },
    ];

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />
                    
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-md bg-slate-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
                    >
                        {isSuccess ? (
                            <div className="p-12 flex flex-col items-center text-center">
                                <motion.div 
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6"
                                >
                                    <CheckCircle className="w-8 h-8 text-emerald-500" />
                                </motion.div>
                                <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-tight">Intelligence Received</h3>
                                <p className="text-slate-400 text-sm">Your feedback has been integrated into the LuminaX matrix.</p>
                            </div>
                        ) : (
                            <>
                                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                                    <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-100 flex items-center">
                                        <MessageSquare className="w-4 h-4 mr-3 text-blue-400" />
                                        Nexus Feedback
                                    </h3>
                                    <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>

                                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                                    <div>
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3 block">Category</label>
                                        <div className="grid grid-cols-2 gap-2">
                                            {typeOptions.map((opt) => (
                                                <button
                                                    key={opt.value}
                                                    type="button"
                                                    onClick={() => setType(opt.value)}
                                                    className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-300 ${
                                                        type === opt.value 
                                                            ? 'bg-white/5 border-white/20 text-white shadow-lg shadow-black/50' 
                                                            : 'bg-transparent border-transparent text-slate-500 hover:bg-white/5'
                                                    }`}
                                                >
                                                    <opt.icon className={`w-4 h-4 ${type === opt.value ? opt.color : 'text-slate-600'}`} />
                                                    <span className="text-[10px] font-bold uppercase tracking-widest">{opt.label}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2 block">Severity</label>
                                            <select 
                                                value={severity} 
                                                onChange={(e) => setSeverity(e.target.value as FeedbackSeverity)}
                                                className="w-full bg-slate-950 border border-white/10 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500/50"
                                            >
                                                <option value="low">Low</option>
                                                <option value="medium">Medium</option>
                                                <option value="high">High</option>
                                                <option value="critical">Critical</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2 block">Owner (Optional)</label>
                                            <input
                                                type="text"
                                                value={assignedOwner}
                                                onChange={(e) => setAssignedOwner(e.target.value)}
                                                placeholder="Assign to..."
                                                className="w-full bg-slate-950 border border-white/10 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500/50"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3 block">Transmission</label>
                                        <textarea
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                            placeholder="Describe your suggestion or discovery..."
                                            className="w-full bg-slate-950 border border-white/10 rounded-2xl p-4 text-sm text-slate-100 focus:outline-none focus:border-blue-500/50 transition-colors min-h-[120px] resize-none placeholder:text-slate-700"
                                            required
                                        />
                                    </div>

                                    {error && <p className="text-[10px] text-rose-500 font-medium uppercase tracking-widest">{error}</p>}

                                    <button
                                        type="submit"
                                        disabled={isSubmitting || !message.trim()}
                                        className="w-full bg-slate-100 hover:bg-white text-slate-900 font-bold py-4 rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-[0.98] disabled:opacity-50"
                                    >
                                        {isSubmitting ? (
                                            <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                                        ) : (
                                            <>
                                                <Send className="w-4 h-4 uppercase" />
                                                <span className="text-[10px] uppercase tracking-widest">Send To Core</span>
                                            </>
                                        )}
                                    </button>
                                </form>
                            </>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default FeedbackModal;
