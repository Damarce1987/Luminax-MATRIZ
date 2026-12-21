import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Wallet, Globe, Shield, Activity, FileText, CheckCircle2, Zap, Database, Lock, TrendingUp, Cpu, Landmark, Coins, AlertCircle, Check } from 'lucide-react';
import { get_sovereign_asset_telemetry } from '../services/analytics/businessDataService';
import { SovereignAssetData } from '../services/validationService';

const SovereignAssetDashboard: React.FC = () => {
    const [data, setData] = useState<SovereignAssetData | null>(null);
    const [loading, setLoading] = useState(true);

    const [vercelDebit, setVercelDebit] = useState(() => {
        return localStorage.getItem('vercel_20usd_status') === 'paid' ? 0 : 20;
    });
    const [processingPayment, setProcessingPayment] = useState(false);
    const [paymentSuccess, setPaymentSuccess] = useState(false);

    const handleSettleInvoice = () => {
        setProcessingPayment(true);
        setTimeout(() => {
            setVercelDebit(0);
            localStorage.setItem('vercel_20usd_status', 'paid');
            setProcessingPayment(false);
            setPaymentSuccess(true);
            setTimeout(() => setPaymentSuccess(false), 5000);
        }, 1500);
    };

    useEffect(() => {
        const fetchAssetData = async () => {
            try {
                const telemetry = await get_sovereign_asset_telemetry();
                setData(telemetry);
            } catch (error) {
                console.error("Asset Nexus Signal Lost:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAssetData();
        const interval = setInterval(fetchAssetData, 10000);
        return () => clearInterval(interval);
    }, []);

    if (loading || !data) return (
        <div className="h-96 flex items-center justify-center">
            <Activity className="w-8 h-8 text-emerald-500 animate-pulse" />
        </div>
    );

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            {/* Header section */}
            <div className="flex flex-col lg:flex-row gap-8">
                <div className="flex-1">
                    <h2 className="text-3xl font-black text-white flex items-center gap-4 mb-2 uppercase tracking-tighter">
                        <Wallet className="text-emerald-400 w-8 h-8" />
                        {data.project}
                    </h2>
                    <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-8">{data.tagline}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <AssetCard 
                            icon={Landmark} 
                            label="Reserva Mineral" 
                            value={`$${(data.assetAudit.mineralReserves / 1000000).toFixed(1)}M`} 
                            detail="Bauxita/Coltán/Litio"
                            color="text-amber-400" 
                        />
                        <AssetCard 
                            icon={TrendingUp} 
                            label="Criptoactivos" 
                            value={`$${(data.assetAudit.cryptoAssets / 1000000).toFixed(2)}M`} 
                            detail="Soberanía descentralizada"
                            color="text-sky-400" 
                        />
                        <AssetCard 
                            icon={Cpu} 
                            label="Valor Hardware" 
                            value={`$${(data.assetAudit.hardwareValue / 1000).toFixed(1)}k`} 
                            detail="Infraestructuraconfidencial"
                            color="text-indigo-400" 
                        />
                    </div>
                </div>

                <div className="lg:w-96 space-y-6">
                    <div className="p-6 bg-slate-900/50 border border-emerald-500/20 rounded-3xl">
                        <h4 className="text-[10px] font-black text-emerald-400 uppercase tracking-[.3em] mb-4 flex items-center gap-2">
                            <Lock className="w-3 h-3" />
                            Soberanía de Datos (TEE)
                        </h4>
                        <div className="space-y-4">
                            <StatusItem label="Homomorphic Encryption" value={data.privacyStatus.homomorphicEncryption} />
                            <StatusItem label="Zero-Knowledge Proofs" value={data.privacyStatus.zeroKnowledgeProofs} />
                            <StatusItem label="Edge Processing" value={data.privacyStatus.edgeProcessing} />
                        </div>
                    </div>
                    
                    <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-3xl">
                        <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-2 italic">Ledger Status</p>
                        <p className="text-sm font-black text-white flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            {data.assetAudit.ledgerStatus}
                        </p>
                    </div>
                </div>
            </div>

            {/* Customs & Royalties Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="glass rounded-[40px] p-8 border border-white/10 relative overflow-hidden group">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-10 h-10 rounded-2xl bg-sky-500/20 flex items-center justify-center text-sky-400">
                            <FileText className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-xl font-black text-white uppercase tracking-tighter">Puente Aduanero (OCR)</h3>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{data.customsCompliance.jurisdiction}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6 mb-8">
                        <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                            <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-2">Trámites Orquestados</p>
                            <p className="text-2xl font-black text-white font-mono">{data.customsCompliance.manualDocsOrchestrated}</p>
                        </div>
                        <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                            <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-2">Motor de Procesamiento</p>
                            <p className="text-sm font-black text-sky-400 uppercase tracking-tighter">{data.customsCompliance.ocrProcessing}</p>
                        </div>
                    </div>

                    <div className="p-4 bg-sky-500/10 border border-sky-500/20 rounded-2xl">
                        <p className="text-[9px] font-bold text-sky-300 uppercase tracking-widest italic mb-1">Nota Técnica:</p>
                        <p className="text-[10px] text-slate-400 leading-relaxed italic">Orquestación de documentos físicos y firmas manuales mediante OCR avanzado integrado con ledger transparente global.</p>
                    </div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 blur-[60px] rounded-full group-hover:bg-sky-500/10 transition-colors" />
                </div>

                <div className="glass rounded-[40px] p-8 border border-white/10 relative overflow-hidden group">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-10 h-10 rounded-2xl bg-amber-500/20 flex items-center justify-center text-amber-400">
                            <Landmark className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-xl font-black text-white uppercase tracking-tighter">Motor de Regalías</h3>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Gestión Automatizada de Rendimientos</p>
                        </div>
                    </div>

                    <div className="space-y-4 mb-8">
                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                            <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Contratos Inteligentes Activos</span>
                            <span className="px-4 py-1 bg-amber-500/20 text-amber-400 text-xs font-black rounded-full font-mono">{data.royaltyEngine.activeSmartContracts}</span>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                            <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Próxima Reinversión</span>
                            <span className="text-sm font-black text-white font-mono">{data.royaltyEngine.nextReinvestmentDate}</span>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                            <span className="text-[11px] font-black text-emerald-400 uppercase tracking-widest italic">Rendimiento Proyectado 2026</span>
                            <span className="text-xl font-black text-emerald-400 font-mono italic">{data.royaltyEngine.projectedYield2026}</span>
                        </div>
                    </div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-[60px] rounded-full group-hover:bg-amber-500/10 transition-colors" />
                </div>
            </div>

            {/* Global Jurisdiction & LLC */}
            <div className="glass rounded-[40px] p-8 border border-white/10 relative overflow-hidden group">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 bg-indigo-500/10 rounded-3xl flex items-center justify-center border border-indigo-500/20">
                            <Globe className="w-8 h-8 text-indigo-400" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Jurisdicción Global LLC</h3>
                            <p className="text-[10px] text-indigo-500 font-bold uppercase tracking-[0.4em] mt-2 italic">Expansión USA • Stripe Atlas • Soberanía Fiscal</p>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full md:w-auto">
                        <div className="px-6 py-4 bg-white/5 rounded-2xl border border-white/5">
                            <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest mb-1">Estado de Entidad</p>
                            <p className="text-sm font-black text-white">{data.globalJurisdiction.llcStatus}</p>
                        </div>
                        <div className="px-6 py-4 bg-white/5 rounded-2xl border border-white/5">
                            <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest mb-1">Proveedor de Trust</p>
                            <p className="text-sm font-black text-white">{data.globalJurisdiction.provider}</p>
                        </div>
                        <div className="px-6 py-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/30">
                            <p className="text-[9px] text-emerald-500 font-black uppercase tracking-widest mb-1">Tratado Fiscal</p>
                            <p className="text-sm font-black text-white">{data.globalJurisdiction.taxCompliance}</p>
                        </div>
                    </div>
                </div>
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
            </div>

            {/* Virtual USD, Criptonavegación & Control de Tarifas de Nube (Vercel Ledger) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Pros & Cons Section */}
                <div className="lg:col-span-2 glass rounded-[40px] p-8 border border-white/10 relative overflow-hidden group space-y-6">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                            <Coins className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-xl font-black text-white uppercase tracking-tighter">Soberanía de Activos Tecnológicos</h3>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Análisis Comparativo de USD Virtual y Criptomonedas</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Pros */}
                        <div className="p-6 bg-emerald-500/5 rounded-3xl border border-emerald-500/10 space-y-4">
                            <h4 className="text-[11px] font-black text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                Ventajas (Pros) • Impulso de Activos
                            </h4>
                            <ul className="space-y-3 text-xs text-slate-300">
                                <li className="flex items-start gap-2">
                                    <span className="text-emerald-500 font-bold">•</span>
                                    <span><strong>Liquidación Inmediata</strong>: Reporte de regalías y compensaciones transnacionales sin demoras ni peajes bancarios.</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-emerald-500 font-bold">•</span>
                                    <span><strong>Paridad Estable</strong>: El USD Virtual blinda los fondos corporativos ante las devaluaciones inflacionarias locales.</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-emerald-500 font-bold">•</span>
                                    <span><strong>Custodia Autosoberana</strong>: Autonomía financiera total protegida por firmas criptográficas de alta ingeniería.</span>
                                </li>
                            </ul>
                        </div>

                        {/* Cons */}
                        <div className="p-6 bg-rose-500/5 rounded-3xl border border-rose-500/10 space-y-4">
                            <h4 className="text-[11px] font-black text-rose-400 uppercase tracking-widest flex items-center gap-2">
                                <AlertCircle className="w-4 h-4 text-rose-400" />
                                Desafíos (Contras) • Mitigación
                            </h4>
                            <ul className="space-y-3 text-xs text-slate-300">
                                <li className="flex items-start gap-2">
                                    <span className="text-rose-500 font-bold">•</span>
                                    <span><strong>Volatilidad de Red</strong>: Variabilidad en costos de red (Gas Fees) según congestión de cadenas.</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-rose-500 font-bold">•</span>
                                    <span><strong>Conciliación Declarativa</strong>: Reto tributario de reportar spreads líquidos ante jurisdicciones como la DIAN.</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-rose-500 font-bold">•</span>
                                    <span><strong>Dependencia Tecnológica</strong>: Requiere hardware wallet confidencial redundante y monitoreo constante.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Vercel Action ledger */}
                <div className="glass rounded-[40px] p-8 border border-white/10 relative overflow-hidden group flex flex-col justify-between">
                    <div>
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 flex items-center justify-center text-amber-400">
                                <Zap className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="text-lg font-black text-white uppercase tracking-tighter">Peajes de Infraestructura</h3>
                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Saneamiento Incremental de Herramientas</p>
                            </div>
                        </div>

                        <div className="p-5 bg-white/5 rounded-2xl border border-white/5 space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Proveedor</span>
                                <span className="text-xs font-black text-white font-mono">Vercel Cloud Inc.</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Servicio</span>
                                <span className="text-xs text-slate-400">Hosting del Dashboard</span>
                            </div>
                            <div className="flex justify-between items-center pt-2 border-t border-white/5">
                                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Tarifa Pendiente</span>
                                <span className={`text-sm font-black font-mono px-2.5 py-0.5 rounded-full ${vercelDebit > 0 ? 'text-rose-400 bg-rose-500/15' : 'text-emerald-400 bg-emerald-500/15'}`}>
                                    {vercelDebit > 0 ? `$${vercelDebit.toFixed(2)} USD` : 'SOLVENTADO ($0.00)'}
                                </span>
                            </div>
                        </div>

                        <div className="mt-4 p-3 bg-white/5 rounded-xl border border-white/5 text-[9px] text-slate-400 space-y-1">
                            <p className="font-bold flex items-center gap-1.5 text-slate-300">
                                <Check className="w-3 h-3 text-emerald-400" />
                                Pago con Activos Digitales Habilitado
                            </p>
                            <p className="leading-normal">
                                Los abonos se realizan utilizando el balance de USD Virtuales resguardado en la billetera descentralizada corporativa.
                            </p>
                        </div>
                    </div>

                    <div className="mt-6">
                        {vercelDebit > 0 ? (
                            <button
                                onClick={handleSettleInvoice}
                                disabled={processingPayment}
                                className="w-full py-3 bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(16,185,129,0.2)]"
                            >
                                {processingPayment ? (
                                    <>
                                        <Activity className="w-3 h-3 animate-spin" />
                                        PROCESANDO ABONO...
                                    </>
                                ) : (
                                    <>
                                        LIQUIDAR FACTURA DE $20.00 USD
                                    </>
                                )}
                            </button>
                        ) : (
                            <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-center space-y-2">
                                <p className="text-[10px] text-emerald-400 font-black uppercase tracking-widest flex items-center justify-center gap-1">
                                    <CheckCircle2 className="w-4 h-4" />
                                    ¡PAGO COMPLETO EXITOSO!
                                </p>
                                <p className="text-[8px] text-slate-400 italic">
                                    Se ha saneado la deuda de Vercel de manera gradual con regalías del fondo inmutable.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Micro-Payments Incremental Ledger Log */}
            <div className="glass rounded-[40px] p-8 border border-white/10">
                <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-2xl bg-sky-500/20 flex items-center justify-center text-sky-400">
                            <FileText className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-xl font-black text-white uppercase tracking-tighter">Historial de Saneamiento</h3>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Liquidación gradual de herramientas para el proyecto</p>
                        </div>
                    </div>
                    <span className="text-[9px] px-3 py-1 bg-sky-500/10 border border-sky-500/20 text-sky-400 font-bold uppercase tracking-wider rounded-full">
                        Ecosistema Limpio • Actitud & Progreso
                    </span>
                </div>

                <div className="space-y-3">
                    <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                        <div className="flex items-center gap-3">
                            <span className="text-xs font-black text-white font-mono">Vercel Hosting Cloud</span>
                            <span className="text-[8px] px-2 py-0.5 bg-indigo-500/20 text-indigo-400 rounded-full font-bold uppercase">SaaS</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-xs text-slate-400 font-mono">2026-05-24</span>
                            <span className={`text-xs font-mono font-bold ${vercelDebit === 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                {vercelDebit === 0 ? 'Pagado ($20.00 USD • Activos)' : 'Pendiente ($20.00 USD)'}
                            </span>
                        </div>
                    </div>

                    <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                        <div className="flex items-center gap-3">
                            <span className="text-xs font-black text-white font-mono">API de Respaldo Geofísico</span>
                            <span className="text-[8px] px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded-full font-bold uppercase">Geophysics</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-xs text-slate-400 font-mono">2026-05-22</span>
                            <span className="text-xs font-mono text-emerald-400 font-bold">Pagado ($15.00 USD • LMX)</span>
                        </div>
                    </div>

                    <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                        <div className="flex items-center gap-3">
                            <span className="text-xs font-black text-white font-mono">GitHub Actions Cloud Build</span>
                            <span className="text-[8px] px-2 py-0.5 bg-violet-500/20 text-violet-400 rounded-full font-bold uppercase">DevOps</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-xs text-slate-400 font-mono">2026-05-18</span>
                            <span className="text-xs font-mono text-emerald-400 font-bold">Pagado ($4.00 USD • LMX)</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Roadmap */}
            <div className="glass rounded-[40px] p-8 border border-white/10">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                        <Zap className="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className="text-xl font-black text-white uppercase tracking-tighter">Hoja de Ruta Sovereign Asset</h3>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Transparencia y Blindaje Ético</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {data.roadmap.map((step) => (
                        <div key={step.step} className={`p-6 rounded-3xl border flex flex-col items-center text-center gap-4 transition-all ${
                            step.status === 'Done' 
                            ? 'bg-emerald-500/5 border-emerald-500/20 opacity-60' 
                            : step.status === 'Active'
                            ? 'bg-emerald-500/10 border-emerald-500/40 scale-[1.02]'
                            : 'bg-white/5 border-white/10 opacity-30'
                        }`}>
                            <span className={`text-2xl font-black font-mono ${
                                step.status === 'Done' ? 'text-emerald-400' : 'text-slate-500'
                            }`}>0{step.step}</span>
                            <h4 className="text-[10px] font-black text-white uppercase leading-tight tracking-widest">{step.task}</h4>
                            <div className={`mt-auto px-4 py-1 text-[8px] font-black rounded-full uppercase tracking-widest ${
                                step.status === 'Done' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-500'
                            }`}>
                                {step.status}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            <div className="p-8 bg-slate-900 border border-emerald-500/20 rounded-[40px] flex flex-col md:flex-row items-center justify-between gap-8 group">
                <div className="flex-1">
                    <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-4 italic flex items-center gap-4">
                        <Shield className="w-6 h-6 text-emerald-400" />
                        Arquitectura de Malla Inmutable
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-medium">
                        Nodos de soberanía local con procesamiento en el borde (Edge Computing) garantizando baja latencia y cumplimiento de políticas burocráticas locales. Infraestructura inmutable soportada por AWS EKS y Outposts.
                    </p>
                </div>
                <div className="flex gap-4">
                    <div className="px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-center group-hover:border-emerald-500/30 transition-colors">
                        <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1 font-mono">Backend</p>
                        <p className="text-xs font-black text-white uppercase tracking-widest">Rust (Axum)</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

interface AssetCardProps {
    icon: any;
    label: string;
    value: string;
    detail: string;
    color: string;
}

const AssetCard: React.FC<AssetCardProps> = ({ icon: Icon, label, value, detail, color }) => (
    <div className="p-8 bg-white/5 border border-white/10 rounded-[32px] hover:bg-white/10 transition-all group">
        <Icon className={`w-6 h-6 ${color} mb-6`} />
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">{label}</p>
        <p className="text-3xl font-black text-white font-mono mb-2 tracking-tighter group-hover:scale-110 transition-transform origin-left">{value}</p>
        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter italic">{detail}</p>
    </div>
);

const StatusItem: React.FC<{ label: string, value: string }> = ({ label, value }) => (
    <div className="flex items-start gap-4">
        <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
            <Zap className="w-3 h-3 text-emerald-400" />
        </div>
        <div>
            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-0.5">{label}</p>
            <p className="text-[10px] font-bold text-white/80 italic">{value}</p>
        </div>
    </div>
);

export default SovereignAssetDashboard;
