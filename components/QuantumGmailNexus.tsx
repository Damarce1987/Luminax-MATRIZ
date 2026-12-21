import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Mail, 
    Send, 
    Search, 
    RefreshCw, 
    ExternalLink, 
    LogOut, 
    Lock,
    ChevronRight,
    Users,
    Filter,
    CheckCircle2,
    AlertTriangle,
    Eye,
    X,
    Inbox
} from 'lucide-react';
import { googleSignIn, logout, listGmailMessages, getGmailMessage, sendGmailMessage, initAuth } from '../services/workspaceService';
import { User } from 'firebase/auth';

const QuantumGmailNexus: React.FC = () => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [messages, setMessages] = useState<any[]>([]);
    const [selectedMessage, setSelectedMessage] = useState<any | null>(null);
    const [messageDetail, setMessageDetail] = useState<any | null>(null);
    
    // Search & Filter state
    const [searchQuery, setSearchQuery] = useState('');
    const [appliedQuery, setAppliedQuery] = useState('');
    
    // Sending Email states
    const [emailTo, setEmailTo] = useState('');
    const [emailSubject, setEmailSubject] = useState('');
    const [emailBody, setEmailBody] = useState('');
    const [isSending, setIsSending] = useState(false);
    
    // UI states
    const [isLoading, setIsLoading] = useState(false);
    const [isLoggingIn, setIsLoggingIn] = useState(false);
    const [activeTab, setActiveTab] = useState<'inbox' | 'compose'>('inbox');
    const [showSendConfirm, setShowSendConfirm] = useState(false);
    const [actionFeedback, setActionFeedback] = useState<{ success: boolean; text: string } | null>(null);

    useEffect(() => {
        const unsubscribe = initAuth(
            (u, t) => {
                setUser(u);
                setToken(t);
                fetchInbox(t, appliedQuery);
            },
            () => {
                setUser(null);
                setToken(null);
            }
        );
        return () => unsubscribe();
    }, [appliedQuery]);

    const handleLogin = async () => {
        setIsLoggingIn(true);
        try {
            const result = await googleSignIn();
            if (result) {
                setUser(result.user);
                setToken(result.accessToken);
                fetchInbox(result.accessToken, appliedQuery);
            }
        } catch (error) {
            console.error('Login failed:', error);
        } finally {
            setIsLoggingIn(false);
        }
    };

    const handleLogout = async () => {
        await logout();
        setUser(null);
        setToken(null);
        setMessages([]);
        setSelectedMessage(null);
        setMessageDetail(null);
    };

    const fetchInbox = async (t: string, query?: string) => {
        setIsLoading(true);
        try {
            const data = await listGmailMessages(t, query);
            const rawMsgs = data.messages || [];
            
            // For each message, fetch basic metadata to display subjects/dates
            const detailedMessages = await Promise.all(
                rawMsgs.map(async (msg: any) => {
                    try {
                        const detail = await getGmailMessage(t, msg.id);
                        const headers = detail.payload?.headers || [];
                        const getHeader = (name: string) => headers.find((h: any) => h.name.toLowerCase() === name.toLowerCase())?.value || '';
                        
                        return {
                            id: msg.id,
                            threadId: msg.threadId,
                            snippet: detail.snippet || '',
                            subject: getHeader('subject') || '(Sin Asunto)',
                            from: getHeader('from') || 'Desconocido',
                            date: getHeader('date') || ''
                        };
                    } catch (e) {
                        return {
                            id: msg.id,
                            threadId: msg.threadId,
                            snippet: 'No se pudo precargar el contenido.',
                            subject: 'Error al cargar metadata',
                            from: 'Error',
                            date: ''
                        };
                    }
                })
            );
            setMessages(detailedMessages);
        } catch (error) {
            console.error('Fetch inbox failed:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setAppliedQuery(searchQuery);
    };

    const handleClearSearch = () => {
        setSearchQuery('');
        setAppliedQuery('');
    };

    const fetchMessageBody = async (msg: any) => {
        if (!token) return;
        setIsLoading(true);
        setSelectedMessage(msg);
        setMessageDetail(null);
        try {
            const detail = await getGmailMessage(token, msg.id);
            // Parse body text safely
            let extractedBody = '';
            const parts = detail.payload?.parts;
            
            const findTextBody = (partsList: any[]): string => {
                for (const part of partsList) {
                    if (part.mimeType === 'text/plain' && part.body?.data) {
                        return part.body.data;
                    }
                    if (part.parts) {
                        const res = findTextBody(part.parts);
                        if (res) return res;
                    }
                }
                return '';
            };

            let base64Body = '';
            if (parts) {
                base64Body = findTextBody(parts);
            } else if (detail.payload?.body?.data) {
                base64Body = detail.payload.body.data;
            }

            if (base64Body) {
                // Decode base64url safely
                const decoded = atob(base64Body.replace(/-/g, '+').replace(/_/g, '/'));
                extractedBody = decodeURIComponent(escape(decoded));
            } else {
                extractedBody = detail.snippet || '(Sin contenido que mostrar)';
            }

            setMessageDetail({
                ...msg,
                body: extractedBody,
                fullDetails: detail
            });
        } catch (error) {
            console.error('Fetch message body failed:', error);
            setMessageDetail({
                ...msg,
                body: 'Error al recuperar el cuerpo de este correo.'
            });
        } finally {
            setIsLoading(false);
        }
    };

    // Send email with confirmation dialog to ensure NO silent mutations
    const handleSendEmailClick = (e: React.FormEvent) => {
        e.preventDefault();
        if (!emailTo || !emailSubject || !emailBody) {
            setActionFeedback({ success: false, text: 'Por favor complete todos los campos.' });
            return;
        }
        setShowSendConfirm(true);
    };

    const confirmSendEmail = async () => {
        if (!token) return;
        setShowSendConfirm(false);
        setIsSending(true);
        setActionFeedback(null);
        try {
            await sendGmailMessage(token, emailTo, emailSubject, emailBody);
            setActionFeedback({ success: true, text: 'Mensaje enviado exitosamente a través del Nexus Neural.' });
            // Clear fields on success
            setEmailTo('');
            setEmailSubject('');
            setEmailBody('');
            setActiveTab('inbox');
            // Refresh inbox
            fetchInbox(token, appliedQuery);
        } catch (error: any) {
            console.error('Error sending email:', error);
            setActionFeedback({ success: false, text: `No se pudo enviar el correo: ${error.message || error}` });
        } finally {
            setIsSending(false);
        }
    };

    return (
        <div className="bg-slate-950 border border-red-500/30 rounded-[40px] p-10 backdrop-blur-2xl shadow-2xl relative overflow-hidden" id="quantum-gmail-nexus-v1">
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 blur-[100px] rounded-full -mr-32 -mt-32 pointer-events-none" />
            
            {/* Component Header */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-red-600/10 rounded-3xl flex items-center justify-center border border-red-600/20">
                        <Mail className="w-8 h-8 text-red-400" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-white uppercase tracking-tighter leading-none">Gmail Nexus</h2>
                        <p className="text-[10px] text-red-500 font-bold uppercase tracking-[0.4em] mt-2 italic">Comunicación Segura • Integrated Workspace Mail</p>
                    </div>
                </div>

                {!user ? (
                    <button 
                        onClick={handleLogin}
                        disabled={isLoggingIn}
                        className="gsi-material-button group transform hover:scale-105 transition-all"
                        id="gmail-sync-login-btn"
                    >
                        <div className="gsi-material-button-state"></div>
                        <div className="gsi-material-button-content-wrapper">
                            <div className="gsi-material-button-icon">
                                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: 'block' }}>
                                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                                    <path fill="none" d="M0 0h48v48H0z"></path>
                                </svg>
                            </div>
                            <span className="gsi-material-button-contents font-bold tracking-tight">Vincular con Gmail</span>
                        </div>
                    </button>
                ) : (
                    <div className="flex items-center gap-6">
                        <div className="text-right hidden md:block">
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{user.displayName}</p>
                            <p className="text-[8px] text-red-500/60 font-mono">{user.email}</p>
                        </div>
                        <button 
                            onClick={handleLogout}
                            className="p-4 bg-red-600/10 border border-red-600/20 rounded-2xl text-red-500 hover:bg-red-600/20 transition-all"
                            title="Desconexión de Correo"
                            id="gmail-logout-btn"
                        >
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                )}
            </div>

            {/* Dashboard Workspace */}
            <AnimatePresence mode="wait">
                {user ? (
                    <motion.div 
                        key="gmail-activated"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-6"
                    >
                        {/* Tab Switcher & Feedback */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6">
                            <div className="flex gap-2 p-1.5 bg-white/5 border border-white/10 rounded-2xl w-fit">
                                <button
                                    onClick={() => { setActiveTab('inbox'); setActionFeedback(null); }}
                                    className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                                        activeTab === 'inbox' 
                                        ? 'bg-red-600 text-white shadow-lg' 
                                        : 'text-slate-500 hover:text-white'
                                    }`}
                                >
                                    <Inbox className="w-3.5 h-3.5" /> Bandeja Entrada
                                </button>
                                <button
                                    onClick={() => { setActiveTab('compose'); setActionFeedback(null); }}
                                    className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                                        activeTab === 'compose' 
                                        ? 'bg-red-600 text-white shadow-lg' 
                                        : 'text-slate-500 hover:text-white'
                                    }`}
                                >
                                    <Send className="w-3.5 h-3.5" /> Redactar Mensaje
                                </button>
                            </div>

                            {/* Toast / Alert Messages */}
                            {actionFeedback && (
                                <div className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border ${
                                    actionFeedback.success 
                                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                                    : 'bg-red-500/10 text-red-400 border-red-500/20'
                                }`}>
                                    {actionFeedback.success ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                                    <span>{actionFeedback.text}</span>
                                    <button onClick={() => setActionFeedback(null)} className="ml-2 hover:opacity-80">
                                        <X className="w-3 h-3" />
                                    </button>
                                </div>
                            )}
                        </div>

                        {activeTab === 'inbox' ? (
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                                {/* Left Side Mail List */}
                                <div className="lg:col-span-5 space-y-4">
                                    {/* Search mail bar */}
                                    <form onSubmit={handleSearchSubmit} className="flex gap-2">
                                        <div className="relative flex-1">
                                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                            <input 
                                                type="text" 
                                                placeholder="Buscar correos (ej. Solana, Lumina)..." 
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500/50 transition-colors"
                                            />
                                            {appliedQuery && (
                                                <button
                                                    type="button"
                                                    onClick={handleClearSearch}
                                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-[10px] uppercase font-bold"
                                                >
                                                    Limpiar
                                                </button>
                                            )}
                                        </div>
                                        <button 
                                            type="submit"
                                            className="px-4 bg-red-600/10 hover:bg-red-600/20 text-red-500 border border-red-600/30 font-bold rounded-2xl text-xs transition-all"
                                        >
                                            Filtrar
                                        </button>
                                    </form>

                                    {/* Refresh control */}
                                    <div className="flex items-center justify-between px-2 pt-2">
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Correos Recientes</span>
                                        <button 
                                            onClick={() => fetchInbox(token!, appliedQuery)} 
                                            disabled={isLoading}
                                            className="text-red-500 hover:text-red-400 transition-colors flex items-center gap-2 text-[10px] uppercase font-bold"
                                        >
                                            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                                            {isLoading ? 'Actualizando' : 'Recargar'}
                                        </button>
                                    </div>

                                    {/* Mail card items container */}
                                    <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                                        {messages.length > 0 ? messages.map((msg) => (
                                            <button
                                                key={msg.id}
                                                onClick={() => fetchMessageBody(msg)}
                                                className={`w-full text-left p-4 rounded-2xl border transition-all flex flex-col gap-2 ${
                                                    selectedMessage?.id === msg.id 
                                                    ? 'bg-red-600/20 border-red-600/50 shadow-md' 
                                                    : 'bg-white/5 border-white/5 hover:border-white/20'
                                                }`}
                                            >
                                                <div className="flex items-center justify-between w-full">
                                                    <span className="text-[10px] font-black text-red-400 truncate max-w-[150px] uppercase tracking-wide">
                                                        {msg.from.split(' <')[0]}
                                                    </span>
                                                    <span className="text-[8px] text-slate-500 font-mono whitespace-nowrap">
                                                        {msg.date ? new Date(msg.date).toLocaleDateString() : ''}
                                                    </span>
                                                </div>
                                                <h4 className="text-xs font-bold text-white truncate w-full">{msg.subject}</h4>
                                                <p className="text-[10px] text-slate-400 line-clamp-2 w-full font-light">{msg.snippet}</p>
                                            </button>
                                        )) : (
                                            <div className="text-center py-16 border-2 border-dashed border-white/5 rounded-3xl">
                                                <Mail className="w-8 h-8 text-slate-700 mx-auto mb-3" />
                                                <p className="text-[10px] text-slate-600 font-bold uppercase italic">Bandeja limpia o sincronizando mensajes...</p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Right Side Mail Reader */}
                                <div className="lg:col-span-7">
                                    <div className="bg-black/40 border border-white/5 rounded-[32px] h-full min-h-[500px] p-8 flex flex-col relative overflow-hidden">
                                        {messageDetail ? (
                                            <div className="flex flex-col h-full space-y-6">
                                                {/* Meta bar */}
                                                <div className="pb-6 border-b border-white/5 space-y-4">
                                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                                        <div>
                                                            <h3 className="text-lg font-black text-white leading-tight">{messageDetail.subject}</h3>
                                                            <p className="text-[10px] text-slate-500 mt-1">
                                                                De: <span className="text-red-400 font-semibold">{messageDetail.from}</span>
                                                            </p>
                                                        </div>
                                                        <span className="text-[9px] text-slate-500 font-mono whitespace-nowrap">
                                                            {messageDetail.date}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Message body container */}
                                                <div className="flex-1 whitespace-pre-wrap text-xs text-slate-300 font-light leading-relaxed max-h-[380px] overflow-y-auto pr-2 custom-scrollbar bg-black/10 p-4 rounded-2xl border border-white/5 font-sans">
                                                    {messageDetail.body}
                                                </div>

                                                {/* Action panel */}
                                                <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
                                                    <button 
                                                        onClick={() => {
                                                            setEmailTo(messageDetail.from.match(/<([^>]+)>/)?.[1] || messageDetail.from);
                                                            setEmailSubject(`Re: ${messageDetail.subject}`);
                                                            setEmailBody(`\n\n--- On ${messageDetail.date}, ${messageDetail.from} wrote: ---\n\n> ${messageDetail.snippet}`);
                                                            setActiveTab('compose');
                                                        }}
                                                        className="px-4 py-2 bg-red-600/10 border border-red-600/20 hover:bg-red-600/20 text-red-400 rounded-full text-[10px] font-black uppercase tracking-wider transition-all"
                                                    >
                                                        Responder Correo
                                                    </button>
                                                    <a
                                                        href={`https://mail.google.com/mail/u/0/#inbox/${messageDetail.id}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] font-black text-slate-400 hover:text-white hover:bg-white/10 transition-all flex items-center gap-1.5"
                                                    >
                                                        Abrir en Gmail <ExternalLink className="w-3.5 h-3.5" />
                                                    </a>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex-1 flex flex-col items-center justify-center text-center p-12">
                                                <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center border border-white/10 mb-6 cursor-default">
                                                    <Eye className="w-10 h-10 text-slate-700" />
                                                </div>
                                                <h4 className="text-xl font-bold text-slate-400 mb-2 uppercase tracking-tighter">Seleccionar Correo</h4>
                                                <p className="text-xs text-slate-600 max-w-sm italic leading-relaxed">
                                                    Haz clic en cualquier correo de la lista izquierda para leer su estructura, transacciones o datos cuánticos cifrados.
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            /* Compose Email Screen */
                            <div className="bg-black/20 border border-white/5 rounded-[32px] p-8 max-w-3xl mx-auto">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-10 h-10 bg-red-600/10 rounded-2xl flex items-center justify-center border border-red-600/20">
                                        <Send className="w-5 h-5 text-red-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-black text-white">Canal de Transmisión</h3>
                                        <p className="text-[9px] text-red-500 font-black uppercase tracking-widest">Enviar Correo mediante Firmeza Digital</p>
                                    </div>
                                </div>

                                <form onSubmit={handleSendEmailClick} className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Para (Destinatario):</label>
                                        <input 
                                            type="email" 
                                            required
                                            value={emailTo}
                                            onChange={(e) => setEmailTo(e.target.value)}
                                            placeholder="ejemplo@corporativo.com"
                                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500/50 transition-colors"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Asunto:</label>
                                        <input 
                                            type="text" 
                                            required
                                            value={emailSubject}
                                            onChange={(e) => setEmailSubject(e.target.value)}
                                            placeholder="Asunto de la transmisión estratégica"
                                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500/50 transition-colors"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Mensaje:</label>
                                        <textarea 
                                            required
                                            rows={8}
                                            value={emailBody}
                                            onChange={(e) => setEmailBody(e.target.value)}
                                            placeholder="Redactar el cuerpo del mensaje en texto plano..."
                                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500/50 transition-colors font-sans leading-relaxed"
                                        />
                                    </div>

                                    <div className="flex justify-end gap-3 pt-4">
                                        <button 
                                            type="button"
                                            onClick={() => {
                                                setEmailTo('');
                                                setEmailSubject('');
                                                setEmailBody('');
                                                setActiveTab('inbox');
                                            }}
                                            className="px-5 py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-full text-[10px] font-black uppercase tracking-wider text-slate-400 text-slate-300 transition-all"
                                        >
                                            Cancelar
                                        </button>
                                        <button 
                                            type="submit"
                                            disabled={isSending}
                                            className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white font-black rounded-full text-[10px] uppercase tracking-widest transition-all flex items-center gap-2 shadow-lg hover:shadow-red-500/20"
                                        >
                                            {isSending ? 'Transmitiendo...' : 'Transmitir Correo'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}
                    </motion.div>
                ) : (
                    <motion.div 
                        key="gmail-locked"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col items-center justify-center py-20 text-center"
                    >
                        <div className="relative mb-10">
                            <div className="absolute inset-0 bg-red-600/20 blur-3xl rounded-full" />
                            <div className="w-32 h-32 bg-white/5 border border-white/10 rounded-[40px] flex items-center justify-center relative z-10 transform rotate-6">
                                <Mail className="w-16 h-16 text-red-500/40" />
                            </div>
                            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-slate-900 border border-white/10 rounded-2xl flex items-center justify-center z-20 shadow-2xl">
                                <Lock className="w-6 h-6 text-red-400" />
                            </div>
                        </div>
                        <h3 className="text-4xl font-light text-white mb-4 tracking-tighter">Nexo de <span className="font-bold text-red-500">Comunicaciones Gmail</span></h3>
                        <p className="text-slate-400 max-w-lg mb-10 italic leading-relaxed text-xs">
                            Establece el enlace neural con tu cuenta para permitir leer correos, filtrar transacciones críticas de trading y enviar minutas oficiales desde tu búnker seguro.
                        </p>
                        <button 
                            onClick={handleLogin}
                            disabled={isLoggingIn}
                            className="gsi-material-button group transform hover:scale-105 transition-all w-fit mx-auto"
                        >
                            <div className="gsi-material-button-state"></div>
                            <div className="gsi-material-button-content-wrapper">
                                <div className="gsi-material-button-icon">
                                    <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: 'block' }}>
                                        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                                        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                                        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                                        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                                        <path fill="none" d="M0 0h48v48H0z"></path>
                                    </svg>
                                </div>
                                <span className="gsi-material-button-contents font-bold tracking-tight">Sincronizar Gmail con LuminaX</span>
                            </div>
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* SEND EMAIL CONFIRMATION MODAL - MANDATORY USER CONFIRMATION PROTECTION */}
            <AnimatePresence>
                {showSendConfirm && (
                    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-4">
                        <motion.div 
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-slate-900 border border-red-500/40 p-8 rounded-[32px] max-w-md w-full shadow-2xl relative"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center border border-red-500/30">
                                    <AlertTriangle className="w-6 h-6 text-red-500" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-black text-white uppercase tracking-tight">Confirmar Envío</h4>
                                    <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest">Protocolo de Privacidad</p>
                                </div>
                            </div>

                            <p className="text-xs text-slate-300 mb-6 leading-relaxed">
                                ¿Estás seguro de que deseas enviar este correo a <span className="text-white font-bold">{emailTo}</span> a través de tu servidor sincronizado de Gmail?
                                <br/><br/>
                                <strong className="text-white font-semibold">Asunto:</strong> {emailSubject}
                            </p>

                            <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
                                <button
                                    onClick={() => setShowSendConfirm(false)}
                                    className="px-5 py-2 rounded-full text-[10px] font-black uppercase text-slate-400 hover:text-white transition-all bg-white/5 border border-white/5"
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={confirmSendEmail}
                                    className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white font-black rounded-full text-[10px] uppercase tracking-wider transition-all shadow-lg hover:shadow-red-500/20"
                                >
                                    Confirmar y Transmitir
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <style>
                {`
                    .gsi-material-button {
                        -moz-user-select: none;
                        -webkit-user-select: none;
                        -ms-user-select: none;
                        -webkit-appearance: none;
                        background-color: white;
                        background-image: none;
                        border: 1px solid #747775;
                        -webkit-border-radius: 20px;
                        border-radius: 20px;
                        -webkit-box-sizing: border-box;
                        box-sizing: border-box;
                        color: #1f1f1f;
                        cursor: pointer;
                        font-family: 'Inter', sans-serif;
                        font-size: 14px;
                        font-weight: 500;
                        height: 40px;
                        letter-spacing: 0.25px;
                        outline: none;
                        overflow: hidden;
                        padding: 0 12px;
                        position: relative;
                        text-align: center;
                        -webkit-transition: background-color .218s, border-color .218s, box-shadow .218s;
                        transition: background-color .218s, border-color .218s, box-shadow .218s;
                        vertical-align: middle;
                        white-space: nowrap;
                        width: auto;
                        max-width: 400px;
                        min-width: min-content;
                    }
                    .gsi-material-button .gsi-material-button-icon {
                        height: 20px;
                        margin-right: 12px;
                        min-width: 20px;
                        width: 20px;
                    }
                    .gsi-material-button .gsi-material-button-content-wrapper {
                        -webkit-align-items: center;
                        align-items: center;
                        display: flex;
                        -webkit-flex-direction: row;
                        flex-direction: row;
                        -webkit-flex-wrap: nowrap;
                        flex-wrap: nowrap;
                        height: 100%;
                        justify-content: space-between;
                        position: relative;
                        width: 100%;
                    }
                    .gsi-material-button .gsi-material-button-contents {
                        -webkit-flex-grow: 1;
                        flex-grow: 1;
                        font-family: 'Inter', sans-serif;
                        font-weight: 500;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        vertical-align: top;
                    }
                    .gsi-material-button .gsi-material-button-state {
                        -webkit-transition: opacity .218s;
                        transition: opacity .218s;
                        bottom: 0;
                        left: 0;
                        opacity: 0;
                        position: absolute;
                        right: 0;
                        top: 0;
                    }
                    .gsi-material-button:hover {
                        -webkit-box-shadow: 0 1px 2px 0 rgba(60, 64, 67, .30), 0 1px 3px 1px rgba(60, 64, 67, .15);
                        box-shadow: 0 1px 2px 0 rgba(60, 64, 67, .30), 0 1px 3px 1px rgba(60, 64, 67, .15);
                    }
                    .gsi-material-button:hover .gsi-material-button-state {
                        background-color: #303030;
                        opacity: 0.04;
                    }
                `}
            </style>
        </div>
    );
};

export default QuantumGmailNexus;
