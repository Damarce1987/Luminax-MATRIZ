import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, ShieldCheck, Lock, X, Globe, HardDrive, ShieldAlert } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { QueryMode } from '../types';

export const SettingsModal: React.FC = () => {
  const {
    showSettingsModal,
    setShowSettingsModal,
    environmentIsolation,
    setEnvironmentIsolation,
    aiQueryMode,
    setAiQueryMode,
    setActiveHub
  } = useAppStore();

  return (
    <AnimatePresence>
      {showSettingsModal && (
        <div className="fixed inset-0 z-[105] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSettingsModal(false)}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="settings-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            className="relative w-full max-w-xl bg-[#0C1220] border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl z-10 space-y-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-cyan-400">
                  <Settings className="w-5 h-5" />
                </div>
                <div>
                  <h2 id="settings-modal-title" className="text-lg font-bold text-white tracking-tight">
                    Configuración Global del Sistema
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    LuminaOfSol S.A.S. · NIT 1042422227-1 · CIIU 6201 / 6202 / 7490
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowSettingsModal(false)}
                aria-label="Cerrar configuración"
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Global Environment Isolation Switch */}
            <div
              className={`rounded-2xl border p-5 transition-colors ${
                environmentIsolation
                  ? 'bg-emerald-950/20 border-emerald-500/40'
                  : 'bg-slate-950/60 border-slate-800'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    {environmentIsolation ? (
                      <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <ShieldCheck className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                    <span>Environment Isolation (Aislamiento de Entorno)</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Cuando está activo, fuerza globalmente el modo de consultas de IA a{' '}
                    <strong className="text-emerald-300">Local-Only</strong>, bloqueando el acceso
                    a datos externos de mercado y búsqueda web que puedan sugerir materias primas
                    agrícolas (café/cacao), trámites INVIMA o commodities de alto riesgo.
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={environmentIsolation}
                  aria-label="Activar o desactivar Environment Isolation"
                  onClick={() => setEnvironmentIsolation(!environmentIsolation)}
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    environmentIsolation
                      ? 'bg-emerald-500 border-emerald-400'
                      : 'bg-slate-800 border-slate-700'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                      environmentIsolation ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="text-slate-400">
                  Modo de Consulta IA Activo:{' '}
                  <span
                    className={`font-mono font-bold ${
                      environmentIsolation ? 'text-emerald-400' : 'text-cyan-300'
                    }`}
                  >
                    {environmentIsolation ? 'Local-Only (Forzado)' : aiQueryMode}
                  </span>
                </div>
                <div className="text-slate-400">
                  Datos Externos de Mercado:{' '}
                  <span
                    className={`font-mono font-bold ${
                      environmentIsolation ? 'text-rose-300' : 'text-slate-200'
                    }`}
                  >
                    {environmentIsolation ? 'Bloqueados' : 'Permitidos según modo'}
                  </span>
                </div>
              </div>
            </div>

            {/* AI Query Mode selector */}
            <div className="rounded-2xl bg-slate-950/60 border border-slate-800 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-bold text-white">
                  Modo de Consulta del Asistente IA
                </div>
                {environmentIsolation && (
                  <span className="text-[11px] font-mono text-amber-300">
                    Bloqueado por Environment Isolation
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: QueryMode.LocalOnly, label: 'Local-Only', icon: HardDrive },
                  { id: QueryMode.Business, label: 'AIM Local/ERP', icon: ShieldCheck },
                  { id: QueryMode.DeepThink, label: 'DeepThink', icon: ShieldAlert },
                  { id: QueryMode.Web, label: 'Web / Mercado', icon: Globe }
                ].map((opt) => {
                  const Icon = opt.icon;
                  const isActive = aiQueryMode === opt.id;
                  const isLockedOut = environmentIsolation && opt.id !== QueryMode.LocalOnly;

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={isLockedOut}
                      onClick={() => setAiQueryMode(opt.id)}
                      className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-cyan-600/20 border-cyan-500/60 text-white'
                          : isLockedOut
                            ? 'bg-slate-900/40 border-slate-800/60 text-slate-600 cursor-not-allowed opacity-60'
                            : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white cursor-pointer'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Footer actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setActiveHub('negocios');
                  setShowSettingsModal(false);
                }}
                className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
              >
                Abrir Auditoría IA &amp; Determinismo →
              </button>

              <button
                type="button"
                onClick={() => setShowSettingsModal(false)}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition-colors cursor-pointer"
              >
                Listo
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SettingsModal;
