import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Globe, MapPin, Store, Building2, Layout, ArrowRight, Share2, MousePointer2 } from 'lucide-react';

export const LuminaxBusinessNexus: React.FC = () => {
  const businessAssets = [
    {
      id: 'google-business',
      title: 'Google Business Profile',
      desc: 'Gestión de presencia local y reputación corporativa en Google Maps.',
      url: 'https://maps.app.goo.gl/bUrRxZ7TEBZDSx6aA?g_st=ac',
      icon: <Store className="w-6 h-6 text-emerald-400" />,
      tag: 'Maps & Local',
      color: 'border-emerald-500/20 bg-emerald-500/5'
    },
    {
      id: 'wordpress-site',
      title: 'WordPress Corporate Blog',
      desc: 'Plataforma de comunicación editorial y portafolio de servicios Jhoana Cabana.',
      url: 'https://jhoanacabana.wordpress.com/',
      icon: <Layout className="w-6 h-6 text-indigo-400" />,
      tag: 'Web Presence',
      color: 'border-indigo-500/20 bg-indigo-500/5'
    },
    {
      id: 'maps-history',
      title: 'Maps Activity & Logistics',
      desc: 'Historial de actividad y trazabilidad de rutas estratégicas.',
      url: 'https://myactivity.google.com/search-services/history/maps?utm_campaign=waa_place_gmm&utm_source=gmm&utm_medium=android&hl=es-CO&rapt=AEjHL4POJMMQHtW8X7YpBykUwIZanq1mJjFJTVUN9P1-mtxh1b7xX4bvYEnjNBwXNo1ykyPZC1IT1w8tt-7NfDBEe54ISAxARUsy2K3RB8tIcSWIADscdx4',
      icon: <MapPin className="w-6 h-6 text-blue-400" />,
      tag: 'Intelligence & History',
      color: 'border-blue-500/20 bg-blue-500/5'
    }
  ];

  return (
    <div id="luminax-business-nexus" className="glass rounded-[2.5rem] p-8 lg:p-12 border border-slate-800 bg-[#070b14] text-slate-100 shadow-2xl relative overflow-hidden mb-12">
      {/* Decorative Gradients */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12 relative z-10">
        <div className="flex items-center gap-5">
          <div className="p-4 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-2xl shadow-lg shadow-indigo-500/20">
            <Building2 className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-white uppercase tracking-tighter leading-none mb-2">Nexus de Identidad Digital</h2>
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-0.5 bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 rounded-lg text-[10px] font-mono uppercase font-bold tracking-widest">
                Business Intelligence
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-700" />
              <p className="text-xs text-slate-400 font-medium">Sincronización centralizada de activos corporativos globales</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-slate-300 hover:bg-white/10 hover:text-white transition-all flex items-center gap-2">
            <Share2 className="w-4 h-4" />
            Compartir Perfil
          </button>
        </div>
      </div>

      {/* Intro Text */}
      <div className="max-w-2xl mb-12 relative z-10">
        <p className="text-sm text-slate-400 leading-relaxed font-medium">
          Centralización de los puntos de contacto digitales oficiales de <span className="text-white font-bold italic underline decoration-indigo-500/50 underline-offset-4">Jhoana Cabana</span>. 
          Un entorno estructurado para la visibilidad empresarial, la gestión de reputación y la trazabilidad logística en la red global de Google y WordPress.
        </p>
      </div>

      {/* Grid of Assets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
        {businessAssets.map((asset) => (
          <motion.a
            key={asset.id}
            href={asset.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -5 }}
            className={`group p-6 rounded-3xl border transition-all duration-300 flex flex-col justify-between h-full ${asset.color}`}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 bg-black/40 rounded-2xl border border-white/5">
                  {asset.icon}
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                  {asset.tag}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors">
                {asset.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed font-medium mb-8">
                {asset.desc}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <div className="flex items-center gap-2 text-indigo-400 font-bold text-[10px] uppercase tracking-widest">
                <MousePointer2 className="w-3 h-3" />
                Acceder Nodo
              </div>
              <div className="p-2 bg-white/5 rounded-lg group-hover:bg-indigo-500 group-hover:text-white transition-all">
                <ExternalLink className="w-4 h-4" />
              </div>
            </div>
          </motion.a>
        ))}
      </div>

      {/* Footer Quote / Branding */}
      <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 flex items-center justify-center font-black text-indigo-400 border border-indigo-500/20">
            JC
          </div>
          <div>
            <p className="text-xs text-white font-black uppercase tracking-tight">Ecosistema Jhoana Cabana</p>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest italic">Digital Sovereignty • Vision 2026</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[9px] font-black text-slate-600 uppercase tracking-[0.3em]">
          <span className="h-1 w-1 rounded-full bg-emerald-500 animate-pulse" />
          Nodos Verificados y Activos en Tiempo Real
        </div>
      </div>
    </div>
  );
};

export default LuminaxBusinessNexus;
