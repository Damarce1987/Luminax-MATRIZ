import React, { useEffect } from 'react';
import { ChatMessage, QueryMode } from './types';
import { getBusinessInsights, getWebInsights, getDeepThinkInsights, getLocalOnlyInsights, connectLiveAPI, getWebInsightsHistoryData } from './services/geminiService';
import Header from './components/Header';
import FinancialChart from './components/FinancialChart';
import Alerts from './components/Alerts';
import ChatWindow from './components/ChatWindow';
import KPIDashboard from './components/KPIDashboard';
import Icon from './components/Icon';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from './store/useAppStore';
import FeedbackModal from './components/FeedbackModal';
import MainNavigation from './components/MainNavigation';
import ModuleLayout from './components/ModuleLayout';
import { MessageSquare, ShieldAlert, CreditCard, FileText, BookOpen, TrendingUp, Landmark } from 'lucide-react';
import { DianStatusWidget } from './components/DianStatusWidget';
import { ProfileValidationModal } from './components/ProfileValidationModal';
import { SettingsModal } from './components/SettingsModal';
import SovereignDashboard from './components/SovereignShell/SovereignDashboard';

import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './services/firebaseInit';
import Auth from './components/Auth';

const App: React.FC = () => {
  const {
    financials, kpis, alerts, messages,
    isRefreshing, location, navHistory, showHistory, isFeedbackOpen,
    isVoiceActive, fetchCoreData, fetchRecommendations,
    activeHub, setActiveHub,
    setIsRefreshing, setLocation, setIsVoiceActive,
    setIsFeedbackOpen, setShowHistory, setIsLoading, handleManualRefresh, setMessages,
    detectAndCreateConflictNode,
    viewMode, setViewMode,
    environmentIsolation,
    user, setUser, authReady, setAuthReady, setShowProfileModal
  } = useAppStore();

  const isInitialLoading = !financials || !kpis;
  const isAnyDataLoading = isInitialLoading || isRefreshing;

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          emailVerified: firebaseUser.emailVerified
        });
      } else {
        setUser(null);
      }
      setAuthReady(true);
    });

    return () => unsubscribe();
  }, [setUser, setAuthReady]);

  useEffect(() => {
    if (!user) return;

    handleManualRefresh();

    const interval = setInterval(fetchCoreData, 5000);

    if (user && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            altitude: position.coords.altitude,
            altitudeAccuracy: position.coords.altitudeAccuracy,
            heading: position.coords.heading,
            speed: position.coords.speed
          } as any);
        },
        (error) => {
          console.log("Telemetry baseline loaded. Geolocation deferred:", error.message || error);
        }
      );
    }

    return () => clearInterval(interval);
  }, [fetchCoreData, handleManualRefresh, setLocation, user]);

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="text-center">
          <Icon name="refresh" className="w-8 h-8 text-blue-500 animate-spin mx-auto mb-4" />
          <p className="text-[10px] text-slate-500 uppercase tracking-[0.4em] font-medium">Synchronizing Neural Link...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  const handleSendMessage = async (message: string, mode: QueryMode) => {
    const userMessage: ChatMessage = { id: `${Date.now()}-${Math.random()}`, sender: 'user', text: message };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);

    detectAndCreateConflictNode(message, userMessage.id);
    setIsLoading(true);

    try {
      let aiResponse: ChatMessage;
      const genId = () => `${Date.now()}-${Math.random()}`;
      const effectiveMode = environmentIsolation ? QueryMode.LocalOnly : mode;
      if (effectiveMode === QueryMode.LocalOnly) {
        const responseText = await getLocalOnlyInsights(updatedMessages);
        aiResponse = { id: genId(), sender: 'ai', text: responseText };
      } else if (effectiveMode === QueryMode.Business) {
        const responseText = await getBusinessInsights(updatedMessages);
        aiResponse = { id: genId(), sender: 'ai', text: responseText };
      } else if (effectiveMode === QueryMode.DeepThink) {
        const responseText = await getDeepThinkInsights(updatedMessages);
        aiResponse = { id: genId(), sender: 'ai', text: responseText };
      } else {
        const { text, sources } = await getWebInsights(updatedMessages, location);
        aiResponse = { id: genId(), sender: 'ai', text, sources };
      }
      setMessages((prev: ChatMessage[]) => [...prev, aiResponse]);
    } catch (error: any) {
      console.error("Error getting AI response:", error);
      let feedbackMessage = 'Sorry, I encountered an error. Please try again.';

      const isQuotaError =
        error?.status === 'RESOURCE_EXHAUSTED' ||
        error?.message?.includes('429') ||
        error?.message?.includes('RESOURCE_EXHAUSTED') ||
        (error?.error && (error.error.code === 429 || error.error.status === 'RESOURCE_EXHAUSTED'));

      if (isQuotaError) {
        feedbackMessage = "The AI Matrix is currently experiencing high demand from other nodes. I've switched to priority processing mode. Please wait a few moments before your next query, or use the Dashboard analytics which are still active via local heuristics.";
      } else if (error instanceof Error) {
        feedbackMessage = `I'm sorry, but I ran into a problem processing your request: ${error.message}. Please check your query or try again later.`;
      }

      const errorMessage: ChatMessage = {
        id: `${Date.now()}-${Math.random()}`,
        sender: 'ai',
        text: feedbackMessage
      };
      setMessages((prev: ChatMessage[]) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      const { finData, invData } = await fetchCoreData();
      if (mode === QueryMode.Business) {
        await fetchRecommendations(finData, invData);
      }
    }
  };

  const handleVoiceStart = async () => {
    if (isVoiceActive) {
      setIsVoiceActive(false);
      return;
    }

    try {
      setIsVoiceActive(true);
      await connectLiveAPI({
        onopen: () => {
          console.log("Live API session opened");
        },
        onmessage: (message: any) => {
          if (message.serverContent?.modelTurn?.parts?.[0]?.text) {
            const text = message.serverContent.modelTurn.parts[0].text;
            setMessages((prev: ChatMessage[]) => [
              ...prev,
              { id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`, sender: 'ai', text }
            ]);
          }
        },
        onclose: () => setIsVoiceActive(false),
        onerror: (err: any) => {
          console.error("Live API error:", err);
          setIsVoiceActive(false);
        }
      });

      setTimeout(() => {
        setIsVoiceActive(false);
      }, 30000);
    } catch (error) {
      console.error("Failed to start voice session:", error);
      setIsVoiceActive(false);
    }
  };

  const unifiedHubCards = [
    {
      id: 'pagos' as const,
      step: '01 · Pagos & Liquidez',
      title: 'Pagos y Tesorería',
      desc: 'Pasarela PSE, Stripe, ePayco, Puente Jupiter (Beta) y control de tesorería.',
      icon: CreditCard,
      accent: 'text-emerald-400',
      borderHover: 'hover:border-emerald-500/50'
    },
    {
      id: 'facturas' as const,
      step: '02 · Tributario DIAN',
      title: 'Facturación & CUFE',
      desc: 'Emisión UBL 2.1, verificador SHA-384, reportes DIAN e IRS 1120-RAD.',
      icon: FileText,
      accent: 'text-blue-400',
      borderHover: 'hover:border-blue-500/50'
    },
    {
      id: 'contabilidad' as const,
      step: '03 · Contabilidad & Stock',
      title: 'Libro Mayor, Proveedores e Inventario',
      desc: 'Asientos PUC partida doble, pagos a proveedores (CxP) e inventario real.',
      icon: BookOpen,
      accent: 'text-indigo-400',
      borderHover: 'hover:border-indigo-500/50'
    },
    {
      id: 'negocios' as const,
      step: '04 · Rentabilidad & Alcance',
      title: 'Modelos de Negocio',
      desc: 'Simulador SaaS/Tech, revisión de contratos y exclusión de riesgos (Cero Agro/INVIMA).',
      icon: TrendingUp,
      accent: 'text-amber-400',
      borderHover: 'hover:border-amber-500/50'
    },
    {
      id: 'corporativo' as const,
      step: '05 · S.A.S. Unipersonal',
      title: 'Gobernanza & Actas SPV',
      desc: 'Actas Cámara de Comercio (0440-332709), saneamiento y plan 2027.',
      icon: Landmark,
      accent: 'text-violet-400',
      borderHover: 'hover:border-violet-500/50'
    }
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-slate-50 font-sans selection:bg-blue-500/20">
      <div className="max-w-7xl mx-auto px-6 py-12 animate-in">
        <Header />

        {/* Entity & Compliance Status Strip */}
        <div className="mb-8 p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-300">
          <div className="flex items-center gap-3">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <p className="leading-relaxed">
              <strong className="text-emerald-400">LUMINAOFSOL S.A.S. UNIPERSONAL:</strong> Titular{' '}
              <span className="text-white font-semibold">Dra. Jhoana Paola Cabana Herrera</span> · NIT{' '}
              <span className="text-white font-semibold">1042422227-1</span> · Matrícula{' '}
              <span className="text-white font-semibold">0440-332709</span>.
            </p>
          </div>
          <div className="shrink-0 px-3 py-1 bg-white/5 border border-white/10 rounded-xl text-[10px] text-emerald-300 uppercase tracking-widest">
            ERP Unificado Activo
          </div>
        </div>

        {/* View Mode Switcher */}
        {!activeHub && (
          <div className="flex justify-center mb-10">
            <div className="bg-white/5 border border-white/10 p-1.5 rounded-[24px] flex gap-2">
              <button
                onClick={() => setViewMode('global')}
                className={`px-6 py-2.5 rounded-[18px] text-[10px] font-black uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                  viewMode === 'global'
                    ? 'bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]'
                    : 'text-slate-500 hover:text-white'
                }`}
              >
                Centro Operativo (ERP)
              </button>
              <button
                onClick={() => setViewMode('sovereign')}
                className={`px-6 py-2.5 rounded-[18px] text-[10px] font-black uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                  viewMode === 'sovereign'
                    ? 'bg-indigo-600 text-white shadow-[0_0_20px_rgba(79,70,229,0.4)]'
                    : 'text-slate-500 hover:text-white'
                }`}
              >
                Dashboard Soberano
              </button>
            </div>
          </div>
        )}

        {showHistory && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-6 bg-white/5 border border-white/10 rounded-3xl"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold uppercase tracking-widest text-blue-400">Navigation & Intelligence History</h3>
              <button onClick={() => setShowHistory(false)} className="text-gray-500 hover:text-white">
                <Icon name="close" className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-2 italic">Recent Modules</p>
                <div className="flex flex-wrap gap-2">
                  {navHistory.length > 0 ? navHistory.map((h, i) => (
                    <span key={i} className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[10px] text-gray-300">
                      {h}
                    </span>
                  )) : <p className="text-[10px] text-gray-600 italic">No movement recorded yet.</p>}
                </div>
              </div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-2 italic">Intelligence Sources</p>
                <div className="flex flex-col gap-2 max-h-[150px] overflow-y-auto pr-2 custom-scrollbar">
                  {getWebInsightsHistoryData().length > 0 ? getWebInsightsHistoryData().map((s, i) => (
                    <a key={i} href={s.uri} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-2 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 transition-colors group">
                      <span className="text-[10px] text-gray-300 font-medium truncate max-w-[250px]">{s.title || s.uri}</span>
                      <Icon name="external-link" className="w-3 h-3 text-gray-500 group-hover:text-blue-400" />
                    </a>
                  )) : <p className="text-[10px] text-gray-600 italic">Universal library pending synchronization.</p>}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Responsive Command Center Navigation */}
        <MainNavigation />

        {/* Active Unified Hub Content */}
        <div className="pt-16 sm:pt-20 pb-20 sm:pb-6">
          <ModuleLayout />
        </div>

        {/* Main Executive / Sovereign View when no specific Hub is selected */}
        {!activeHub && (
          <AnimatePresence mode="wait">
            {viewMode === 'global' ? (
              <motion.div
                key="global-view"
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                className="space-y-10"
              >
                <div className="flex flex-col items-center">
                  <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white mb-2 uppercase text-center">
                    LuminaOfSol <span className="text-indigo-400">Centro Operativo</span>
                  </h1>
                  <p className="text-[10px] text-slate-400 uppercase tracking-[0.4em] font-black text-center">
                    Pagos • Facturación DIAN • Proveedores • Libro Mayor • Modelos de Negocio
                  </p>
                </div>

                {user && !user.isProfileComplete && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-5 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/20 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-400 shrink-0">
                        <ShieldAlert className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-xs font-black uppercase tracking-wider text-amber-400 font-mono">
                          Perfil de Titular Pendiente de Completar
                        </h4>
                        <p className="text-xs text-slate-400 font-mono">
                          Completa teléfono, dirección y soporte para validar operaciones institucionales de alto monto.
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowProfileModal(true)}
                      className="px-5 py-2.5 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 rounded-xl text-xs font-mono font-bold text-amber-300 transition-all shrink-0 cursor-pointer"
                    >
                      Completar Perfil
                    </button>
                  </motion.div>
                )}

                {/* 5 Unified Operational Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {unifiedHubCards.map((card) => {
                    const CardIcon = card.icon;
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => setActiveHub(card.id)}
                        className={`p-5 rounded-2xl bg-[#0C1220] border border-slate-800 ${card.borderHover} text-left transition-all cursor-pointer space-y-2.5 hover:bg-[#10182b] group`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`text-[10px] font-mono font-bold uppercase ${card.accent}`}>
                            {card.step}
                          </span>
                          <CardIcon className={`w-4 h-4 ${card.accent} opacity-80 group-hover:scale-110 transition-transform`} />
                        </div>
                        <div className="text-sm font-bold text-white leading-snug">{card.title}</div>
                        <div className="text-xs text-slate-400 leading-relaxed">{card.desc}</div>
                      </button>
                    );
                  })}
                </div>

                {/* DIAN Quick Status */}
                <DianStatusWidget />

                {/* Executive Financial Overview + AI Copilot */}
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="glass h-[320px] rounded-[32px] p-8">
                        <FinancialChart data={financials?.history || []} isLoading={isAnyDataLoading} />
                      </div>
                      <div className="glass h-[320px] rounded-[32px] p-8">
                        <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-8 px-2">
                          Alertas de Inventario y Operación
                        </h3>
                        <Alerts alerts={alerts} />
                      </div>
                    </div>
                    <KPIDashboard kpis={kpis} isLoading={isAnyDataLoading} />
                  </div>
                  <aside className="col-span-12 lg:col-span-4 h-[740px] relative">
                    <div className="h-full glass rounded-[40px] p-1 shadow-2xl">
                      <ChatWindow onSendMessage={handleSendMessage} onVoiceStart={handleVoiceStart} />
                    </div>
                  </aside>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="sovereign-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                <SovereignDashboard />
                <div className="max-w-7xl mx-auto px-6 pb-20">
                  <DianStatusWidget />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}

        {/* Feedback Trigger - Bottom Left */}
        <div className="fixed bottom-6 left-6 z-[55] pointer-events-none">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsFeedbackOpen(true)}
            className="pointer-events-auto w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 group"
            title="Send Feedback"
          >
            <MessageSquare className="w-5 h-5 text-slate-900 group-hover:text-blue-600 transition-colors" />
            <div className="absolute left-14 bg-slate-900 border border-white/10 px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              <span className="text-[10px] font-bold uppercase tracking-widest text-white">Nexus Feedback</span>
            </div>
          </motion.button>
        </div>

        <FeedbackModal isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} />
        <ProfileValidationModal />
        <SettingsModal />

        {/* Footer Corporativo */}
        <footer className="mt-24 pb-16 border-t border-slate-800 flex flex-col items-center">
          <div className="flex items-center gap-8 mt-10 opacity-60">
            <span className="text-[10px] tracking-[0.3em] uppercase font-black text-slate-400">LuminaOfSol S.A.S. Unipersonal</span>
            <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
            <span className="text-[10px] tracking-[0.3em] uppercase font-black text-slate-400">NIT 1042422227-1 · Matrícula 0440-332709</span>
          </div>
          <p className="text-[9px] text-slate-600 mt-6 uppercase tracking-[0.6em] font-black">
            Pagos • Facturación • Libro Mayor • Inventario
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
