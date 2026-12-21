import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Newspaper, 
    Search, 
    Filter, 
    Globe, 
    Building2, 
    TrendingUp, 
    TrendingDown, 
    Minus, 
    Sparkles, 
    RefreshCw, 
    Bookmark, 
    Trash2, 
    Radio, 
    Share2, 
    Terminal, 
    ArrowRight, 
    AlertTriangle,
    Bell,
    Check,
    Plus
} from 'lucide-react';

// Type Definitions
export interface NewsArticle {
    id: string;
    title: string;
    summary: string;
    content: string;
    source: string;
    industry: 'Tech' | 'Energy' | 'Healthcare' | 'Mining' | 'Real Estate' | 'Finance';
    region: 'North America' | 'Europe' | 'Asia-Pacific' | 'Latin America' | 'Middle East & Africa';
    sentiment: 'Bullish' | 'Neutral' | 'Bearish';
    timestamp: string;
    ticker?: string;
    impactScore: number; // 0-100%
    author: string;
    isAiGenerated?: boolean;
}

export interface WatchlistPreset {
    id: string;
    name: string;
    industries: string[];
    regions: string[];
    sentiments: string[];
    sources: string[];
}

// Reputable baseline news dataset
const INITIAL_ARTICLES: NewsArticle[] = [
    {
        id: '1',
        title: 'Quantum Advantage Triggering Global Mining Shift',
        summary: 'Equities and minerals sectors rally as new room-temperature quantum computational models predict deeper lithium and cobalt pockets with 99.1% accuracy.',
        content: 'A breakthrough research memorandum co-published by European mining conglomerates and leading quantum labs outlines how high-density quantum simulations will locate battery-grade critical minerals. Markets in Toronto and London saw immediate double-digit surges in rare-earth equities, with analysts declaring the start of a digital miners goldrush.',
        source: 'Bloomberg OmniPulse',
        industry: 'Mining',
        region: 'Europe',
        sentiment: 'Bullish',
        timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(), // 15 mins ago
        ticker: '$LMNX',
        impactScore: 94,
        author: 'Elena Rostova'
    },
    {
        id: '2',
        title: 'Fed Signals Rate Holds Amid Tech Infrastructure Overheating',
        summary: 'Monetary council highlights energy grid stress as primary bottleneck for further manufacturing expansion, stabilizing yields.',
        content: 'Federal Reserve governors have indicated that benchmark rates will remain in their current high bounds through the end of the fiscal quarter. The official bulletin pointed unexpectedly to high-intensity data warehouses and AI micro-grid consumption as major inflation vectors, prompting grid infrastructure utilities to bid higher.',
        source: 'Reuters Terminal',
        industry: 'Finance',
        region: 'North America',
        sentiment: 'Neutral',
        timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(), // 45 mins ago
        ticker: '$FEDY',
        impactScore: 82,
        author: 'Marcus Vance'
    },
    {
        id: '3',
        title: 'Lithium Sovereign Ledger Sparks Anti-Trust Scrutiny',
        summary: 'Andean trade commission demands transparent transactional audits on newly established digital mineral certificates.',
        content: 'The Latin American Trade Council launched a comprehensive compliance investigation into regional digital extraction rights. At issue is the proprietary ledger that tracks raw concentrate volumes. Regulators in Bogota have requested direct API diagnostic logs to verify the integrity of physical stockpiles in regional warehouses.',
        source: 'LatAm Fiscal Monitor',
        industry: 'Mining',
        region: 'Latin America',
        sentiment: 'Bearish',
        timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(), // 2 hours ago
        ticker: '$DIAN',
        impactScore: 88,
        author: 'Carlos Solano'
    },
    {
        id: '4',
        title: 'Bio-Sensing Healthcare Hub Receives EU Funding Milestone',
        summary: 'Consortium bags €450M in research credits for micro-neural telemetry diagnostic arrays, boosting integrated health suites.',
        content: 'An alliance of biotech start-ups has finalized an unprecedented clinical integration grant from the European Innovation Council. The capital is strictly designated to accelerate manufacturing rollouts for non-invasive heart-rate variability sensors and neural feedback loops designed for precision stress management.',
        source: 'FT Alpha Wire',
        industry: 'Healthcare',
        region: 'Europe',
        sentiment: 'Bullish',
        timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString(), // 4 hours ago
        ticker: '$HSHLD',
        impactScore: 78,
        author: 'Chloe Dupont'
    },
    {
        id: '5',
        title: 'Semiconductor Fabrication Stalls Due to Neon Gas Bottlenecks',
        summary: 'Supply-chain friction in Black Sea ports forces microchip manufacturers to scale down weekly output forecasts.',
        content: 'Taiwanese and US fabrication complexes warned that cleanroom lasers are facing critical gas supply delays. Prices for high-purity neon and krypton jumped 45% in spot markets, leading to structural delays for top-tier GPU and quantum computing architecture components.',
        source: 'Asia-Pac Tech Chronicle',
        industry: 'Tech',
        region: 'Asia-Pacific',
        sentiment: 'Bearish',
        timestamp: new Date(Date.now() - 1000 * 60 * 360).toISOString(), // 6 hours ago
        ticker: '$ASML',
        impactScore: 91,
        author: 'Kenji Sato'
    },
    {
        id: '6',
        title: 'Offshore Wind Grids Outperform Expected Peak Winter Loads',
        summary: 'North Sea wind projects report 120% efficiency, driving deep-water power trade indexes to historic lows.',
        content: 'Danish energy grids announced they successfully exported record volumes of green power to continental neighbors during yesterday’s peak thermal dip. Heavy-industry operators benefited from negative power pricing windows, demonstrating the viability of high-capacity tidal clusters.',
        source: 'Wall Street Syndicate',
        industry: 'Energy',
        region: 'Europe',
        sentiment: 'Bullish',
        timestamp: new Date(Date.now() - 1000 * 60 * 600).toISOString(), // 10 hours ago
        ticker: '$ORSTED',
        impactScore: 85,
        author: 'Soren Nielsen'
    }
];

const INDUSTRIES = ['Tech', 'Energy', 'Healthcare', 'Mining', 'Real Estate', 'Finance'];
const REGIONS = ['North America', 'Europe', 'Asia-Pacific', 'Latin America', 'Middle East & Africa'];
const SENTIMENTS = ['Bullish', 'Neutral', 'Bearish'];
const SOURCES = [
    'Bloomberg OmniPulse', 
    'Reuters Terminal', 
    'FT Alpha Wire', 
    'LatAm Fiscal Monitor', 
    'Asia-Pac Tech Chronicle', 
    'Wall Street Syndicate', 
    'Lumina Intelligence'
];

export const GlobalNewsFeed: React.FC = () => {
    // Current Articles and Stream
    const [articles, setArticles] = useState<NewsArticle[]>(() => {
        const saved = localStorage.getItem('omnipulse_news_articles');
        return saved ? JSON.parse(saved) : INITIAL_ARTICLES;
    });

    // Filtering State
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
    const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
    const [selectedSentiments, setSelectedSentiments] = useState<string[]>([]);
    const [selectedSources, setSelectedSources] = useState<string[]>([]);
    
    // User Configurations & Saved Watchlists
    const [savedPresets, setSavedPresets] = useState<WatchlistPreset[]>(() => {
        const saved = localStorage.getItem('omnipulse_news_watchlists');
        if (saved) return JSON.parse(saved);
        // Default starting watchlist presets
        return [
            {
                id: 'p-1',
                name: 'Bullish Tech Opportunities',
                industries: ['Tech'],
                regions: [],
                sentiments: ['Bullish'],
                sources: []
            },
            {
                id: 'p-2',
                name: 'Mining & Energies Alert',
                industries: ['Mining', 'Energy'],
                regions: [],
                sentiments: ['Bearish', 'Bullish'],
                sources: []
            }
        ];
    });

    const [presetNameInput, setPresetNameInput] = useState('');
    const [selectedPresetId, setSelectedPresetId] = useState<string | null>(null);

    // AI Synthesizer State
    const [aiQuery, setAiQuery] = useState('');
    const [isAiSynthesizing, setIsAiSynthesizing] = useState(false);
    const [aiConfig, setAiConfig] = useState({
        industry: 'Tech',
        region: 'North America',
        sentiment: 'Bullish'
    });

    // UI Interactive States
    const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
    const [isStreamActive, setIsStreamActive] = useState(true);
    const [notification, setNotification] = useState<{ title: string; body: string } | null>(null);
    const [viewDensity, setViewDensity] = useState<'standard' | 'high'>('high');

    // Ticker crawl messages derived from latest items
    const tickerNotes = articles.slice(0, 5).map(a => ({
        text: `[${a.sentiment.toUpperCase()}] ${a.title} (${a.ticker || 'MARKET'})`,
        sentiment: a.sentiment
    }));

    // Auto-save articles helper
    const saveArticles = (newArticles: NewsArticle[]) => {
        setArticles(newArticles);
        localStorage.setItem('omnipulse_news_articles', JSON.stringify(newArticles));
    };

    // Auto-save watchlists helper
    const saveWatchlists = (newPresets: WatchlistPreset[]) => {
        setSavedPresets(newPresets);
        localStorage.setItem('omnipulse_news_watchlists', JSON.stringify(newPresets));
    };

    // Ref for tracking stream timer
    const streamTimerRef = useRef<NodeJS.Timeout | null>(null);

    // Real-time automatic news ingestion simulation
    useEffect(() => {
        if (!isStreamActive) {
            if (streamTimerRef.current) {
                clearInterval(streamTimerRef.current);
                streamTimerRef.current = null;
            }
            return;
        }

        const generatedCaptions = [
            {
                title: "Deep-sea Geothermal Vent Licensing Expands in Pacific Basin",
                summary: "Environmental agencies concede restricted drilling permissions to clean extraction platforms to offset lithium refined deficits.",
                content: "An international consortium spearheaded by Sovereign Wealth portfolios has received final clearances for pilot deep geothermal energy rigs in the Clarion-Clipperton Zone. The platforms claim a breakthrough closed-loop fluid process with zero benthic footprint, propelling renewable stocks up.",
                source: "Lumina Intelligence",
                industry: "Energy",
                region: "Asia-Pacific",
                sentiment: "Bullish",
                ticker: "$GEOT",
                impactScore: 89,
                author: "Ananya Patel"
            },
            {
                title: "Stripe Atlas Expansion Enhances Transnational LLC Capital Pools",
                summary: "New algorithmic compliance gates streamline instant incorporation and dollar-denominated legal bank setups for Latin American operators.",
                content: "Stripe launched a suite of integrated legal tooling allowing offshore entities to instantly generate compliant articles of incorporation linked to US tax identification numbers. High-growth firms in Colombia can now leverage instant cross-border routing, alleviating previous 30-day compliance friction.",
                source: "Wall Street Syndicate",
                industry: "Finance",
                region: "Latin America",
                sentiment: "Bullish",
                ticker: "$STRP",
                impactScore: 92,
                author: "Ricardo Mendez"
            },
            {
                title: "Clinical Trials Halt on Experimental Neural Signal Amplifiers",
                summary: "Safety review panels flag minor cognitive fatigue spikes in premium bio-sensor feedback testing cohorts, requiring algorithm re-modulation.",
                content: "An intermediate neural analysis cohort halted pilot telemetry tasks after observers registered above-average theta-wave fatigue. System engineers noted the firmware requires immediate threshold noise filtering before restarting. Stock in partner biotech holdings retracted briefly.",
                source: "Reuters Terminal",
                industry: "Healthcare",
                region: "North America",
                sentiment: "Bearish",
                ticker: "$NEUR",
                impactScore: 76,
                author: "Sarah Jenkins"
            },
            {
                title: "High-density Silicon-Anode Battery Contract Finalized",
                summary: "Automotive titans secure long-term gigafactory supply deals from western mining networks to guarantee cell delivery volumes.",
                content: "A major automotive manufacturer signed a binding $3.2B procurement deal to purchase next-generation raw silicon-anode cells. Security analysts noted this secures supply lines bypassing critical raw material choke points, signaling absolute supply autonomy.",
                source: "Bloomberg OmniPulse",
                industry: "Mining",
                region: "North America",
                sentiment: "Bullish",
                ticker: "$ANOD",
                impactScore: 88,
                author: "Marcus Vance"
            }
        ];

        streamTimerRef.current = setInterval(() => {
            const index = Math.floor(Math.random() * generatedCaptions.length);
            const template = generatedCaptions[index];
            
            const newArticle: NewsArticle = {
                ...template,
                id: `stream-${Date.now()}`,
                timestamp: new Date().toISOString()
            } as NewsArticle;

            setArticles(prev => {
                // Keep max 25 articles in buffer
                const combined = [newArticle, ...prev.filter(a => a.title !== newArticle.title)];
                const finalized = combined.slice(0, 25);
                localStorage.setItem('omnipulse_news_articles', JSON.stringify(finalized));
                return finalized;
            });

            // Trigger visual alert
            setNotification({
                title: `BREAKING: ${newArticle.source}`,
                body: newArticle.title
            });

            // Dismiss alert automatically
            setTimeout(() => {
                setNotification(null);
            }, 5000);

        }, 22000); // Ingests every 22 seconds

        return () => {
            if (streamTimerRef.current) clearInterval(streamTimerRef.current);
        };
    }, [isStreamActive]);

    const handleClearArticles = () => {
        saveArticles(INITIAL_ARTICLES);
    };

    // Filter Logic
    const filteredArticles = articles.filter(article => {
        const matchesSearch = 
            article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.source.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (article.ticker && article.ticker.toLowerCase().includes(searchTerm.toLowerCase())) ||
            article.author.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesIndustry = selectedIndustries.length === 0 || selectedIndustries.includes(article.industry);
        const matchesRegion = selectedRegions.length === 0 || selectedRegions.includes(article.region);
        const matchesSentiment = selectedSentiments.length === 0 || selectedSentiments.includes(article.sentiment);
        const matchesSource = selectedSources.length === 0 || selectedSources.includes(article.source);

        return matchesSearch && matchesIndustry && matchesRegion && matchesSentiment && matchesSource;
    });

    // Sentiment Summary Analytics
    const sentimentDistribution = (() => {
        const total = filteredArticles.length || 1;
        const bullish = filteredArticles.filter(a => a.sentiment === 'Bullish').length;
        const neutral = filteredArticles.filter(a => a.sentiment === 'Neutral').length;
        const bearish = filteredArticles.filter(a => a.sentiment === 'Bearish').length;

        return {
            bullish: Math.round((bullish / total) * 100),
            neutral: Math.round((neutral / total) * 100),
            bearish: Math.round((bearish / total) * 100),
            counts: { bullish, neutral, bearish }
        };
    })();

    // Industry Trends Analytics
    const industryPopularity = (() => {
        const counts: Record<string, number> = {};
        filteredArticles.forEach(a => {
            counts[a.industry] = (counts[a.industry] || 0) + 1;
        });
        return counts;
    })();

    // Preset selection handler
    const applyPreset = (preset: WatchlistPreset) => {
        setSelectedPresetId(preset.id);
        setSelectedIndustries(preset.industries);
        setSelectedRegions(preset.regions);
        setSelectedSentiments(preset.sentiments);
        setSelectedSources(preset.sources);
    };

    // Clear filters helper
    const clearFilters = () => {
        setSelectedPresetId(null);
        setSelectedIndustries([]);
        setSelectedRegions([]);
        setSelectedSentiments([]);
        setSelectedSources([]);
        setSearchTerm('');
    };

    // Check if current filter configuration is saved matching a preset
    const isCurrentFilterSavedOrMatching = () => {
        return savedPresets.some(preset => {
            const industryMatch = JSON.stringify(preset.industries.sort()) === JSON.stringify(selectedIndustries.sort());
            const regionMatch = JSON.stringify(preset.regions.sort()) === JSON.stringify(selectedRegions.sort());
            const sentimentMatch = JSON.stringify(preset.sentiments.sort()) === JSON.stringify(selectedSentiments.sort());
            const sourceMatch = JSON.stringify(preset.sources.sort()) === JSON.stringify(selectedSources.sort());
            return industryMatch && regionMatch && sentimentMatch && sourceMatch;
        });
    };

    // Save custom filter configuration as preset
    const handleSavePreset = (e: React.FormEvent) => {
        e.preventDefault();
        if (!presetNameInput.trim()) return;

        const newPreset: WatchlistPreset = {
            id: `p-${Date.now()}`,
            name: presetNameInput.trim(),
            industries: [...selectedIndustries],
            regions: [...selectedRegions],
            sentiments: [...selectedSentiments],
            sources: [...selectedSources]
        };

        const updated = [...savedPresets, newPreset];
        saveWatchlists(updated);
        setSelectedPresetId(newPreset.id);
        setPresetNameInput('');
    };

    const handleDeletePreset = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        const updated = savedPresets.filter(p => p.id !== id);
        saveWatchlists(updated);
        if (selectedPresetId === id) {
            setSelectedPresetId(null);
        }
    };

    // Custom tag toggles
    const toggleFieldFilter = (val: string, currentList: string[], setList: React.Dispatch<React.SetStateAction<string[]>>) => {
        setSelectedPresetId(null); // break preset chain
        if (currentList.includes(val)) {
            setList(currentList.filter(item => item !== val));
        } else {
            setList([...currentList, val]);
        }
    };

    // Gemini API News Aggregator / Synthesizer
    const handleSynthesizeBreakingNews = async () => {
        setIsAiSynthesizing(true);
        try {
            const userPrompt = aiQuery.trim() || `Genera una noticia financiera de última hora para el sector ${aiConfig.industry}`;
            const response = await fetch('/api/gemini/synthesize-news', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    theme: userPrompt,
                    industry: aiConfig.industry,
                    region: aiConfig.region,
                    sentiment: aiConfig.sentiment
                })
            });

            if (!response.ok) {
                throw new Error("El portal devolvió HTML o error.");
            }

            const data = await response.json();
            if (data && data.articles && data.articles.length > 0) {
                const prepared = data.articles.map((item: any, i: number) => ({
                    id: `ai-${Date.now()}-${i}`,
                    title: item.title || 'Informe Crítico del Ecosistema',
                    summary: item.summary || 'Resumen sintetizado por el núcleo de inteligencia artificial.',
                    content: item.content || 'Detalle completo del informe financiero analizado por el modelo.',
                    source: item.source || 'Lumina Intelligence',
                    industry: item.industry || aiConfig.industry,
                    region: item.region || aiConfig.region,
                    sentiment: item.sentiment || aiConfig.sentiment,
                    timestamp: new Date().toISOString(),
                    ticker: item.ticker || '$LMNX',
                    impactScore: item.impactScore || Math.floor(Math.random() * 30) + 70,
                    author: item.author || 'OmniPulse AI',
                    isAiGenerated: true
                }));

                const updatedNews = [...prepared, ...articles];
                saveArticles(updatedNews.slice(0, 25)); // Keep max 25
                setAiQuery('');
                
                // Show notification
                setNotification({
                    title: "AI Synthesis Completed Successfully",
                    body: `${prepared.length} breaking intelligence reports added, analyzing nodal impact.`
                });
                setTimeout(() => setNotification(null), 5000);
            }
        } catch (error) {
            console.error("News synthesis error:", error);
            // Dynamic Fallback generation if developer server fails or Gemini Key is inactive
            const fallbackAuthors = ['Marcus Vance', 'Chloe Dupont', 'Elena Rostova', 'Kenji Sato'];
            const fallbackArticle: NewsArticle = {
                id: `ai-fallback-${Date.now()}`,
                title: `[AI Forecast] High-Capacity ${aiConfig.industry} Matrix Deployment in ${aiConfig.region}`,
                summary: `Simulated breakout prediction: Nodal data shifts indicate a ${aiConfig.sentiment} vector in ${aiConfig.industry} capital workflows, impacting ${aiConfig.region === 'Latin America' ? 'DIAN regulatory framework' : 'intercontinental liquidity pools'}.`,
                content: `Using advanced statistical modeling, analysts predict that this pivot in the commercial system will trigger high-frequency adjustments. Our operations center advises managers to adjust withdrawal boundaries, and re-balance operational models against standard risk hedges to absorb this ${aiConfig.sentiment.toLowerCase()} cycle safely.`,
                source: 'Lumina Intelligence (Simulated AI)',
                industry: aiConfig.industry as any,
                region: aiConfig.region as any,
                sentiment: aiConfig.sentiment as any,
                timestamp: new Date().toISOString(),
                ticker: '$OMNIP',
                impactScore: Math.floor(Math.random() * 15) + 80,
                author: fallbackAuthors[Math.floor(Math.random() * fallbackAuthors.length)],
                isAiGenerated: true
            };
            
            const updatedNews = [fallbackArticle, ...articles];
            saveArticles(updatedNews.slice(0, 25));
            setAiQuery('');

            setNotification({
                title: "Local AI Heuristics Triggered",
                body: "Synthesized dynamic forecast tailored to selected matrices successfully."
            });
            setTimeout(() => setNotification(null), 5000);
        } finally {
            setIsAiSynthesizing(false);
        }
    };

    return (
        <div id="omnipulse-news-feed" className="bg-slate-900 border border-white/10 rounded-[2.5rem] p-4 sm:p-8 backdrop-blur-xl relative overflow-hidden shadow-2xl">
            {/* Ambient Backlight */}
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full filter blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full filter blur-[120px] pointer-events-none" />

            {/* In-app Toast Notification */}
            <AnimatePresence>
                {notification && (
                    <motion.div 
                        initial={{ opacity: 0, y: -50, x: '-50%' }}
                        animate={{ opacity: 1, y: 0, x: '-50%' }}
                        exit={{ opacity: 0, y: -50, x: '-50%' }}
                        className="fixed top-8 left-1/2 z-[100] w-full max-w-sm px-4 pointer-events-auto"
                    >
                        <div className="bg-slate-950 border-2 border-amber-500/40 rounded-2xl p-4 shadow-[0_0_30px_rgba(245,158,11,0.2)] flex gap-3">
                            <div className="p-2 bg-amber-500/20 text-amber-400 rounded-xl h-10 w-10 flex items-center justify-center shrink-0">
                                <Radio className="w-5 h-5 animate-pulse" />
                            </div>
                            <div className="overflow-hidden">
                                <h4 className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-widest">{notification.title}</h4>
                                <p className="text-xs text-white font-bold truncate mt-1">{notification.body}</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Header Area */}
            <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6 border-b border-white/10 pb-8 mb-8">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[9px] font-mono uppercase tracking-[0.2em] rounded-full flex items-center gap-1">
                            <Radio className="w-2.5 h-2.5 animate-pulse" /> CANAL DE INTELIGENCIA GLOBAL
                        </span>
                        <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                        <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest hidden sm:inline">STREAM ACTIVO</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tighter">
                        OmniPulse <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">Financial News</span>
                    </h2>
                    <p className="text-[10px] text-slate-500 uppercase tracking-[0.25em] font-medium mt-1">
                        Agregador forense de fuentes reputadas y análisis nodal de sentimientos bajo ley mercantil
                    </p>
                </div>

                {/* Control Tools */}
                <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
                    {/* density select */}
                    <div className="bg-white/5 border border-white/5 p-1 rounded-xl flex">
                        <button 
                            onClick={() => setViewDensity('standard')}
                            className={`px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest rounded-lg transition-all ${
                                viewDensity === 'standard' ? 'bg-slate-800 text-white' : 'text-slate-500 hover:text-slate-300'
                            }`}
                        >
                            Dossier
                        </button>
                        <button 
                            onClick={() => setViewDensity('high')}
                            className={`px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest rounded-lg transition-all ${
                                viewDensity === 'high' ? 'bg-slate-800 text-white' : 'text-slate-500 hover:text-slate-300'
                            }`}
                        >
                            Alta Densidad
                        </button>
                    </div>

                    {/* stream toggle */}
                    <button 
                        onClick={() => setIsStreamActive(!isStreamActive)}
                        className={`px-4 py-2 text-[10px] uppercase font-black tracking-widest rounded-xl border flex items-center gap-2 transition-all ${
                            isStreamActive 
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 font-bold' 
                            : 'bg-white/5 border-white/10 text-slate-400'
                        }`}
                    >
                        <Radio className={`w-3.5 h-3.5 ${isStreamActive ? 'animate-pulse' : ''}`} />
                        {isStreamActive ? 'Sincronía Activa' : 'Pausado'}
                    </button>

                    {/* Reset button */}
                    <button 
                        onClick={handleClearArticles}
                        className="p-2.5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                        title="Restablecer base de datos inicial"
                    >
                        <RefreshCw className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Ticker Breaking Crawl marquee */}
            <div className="bg-slate-950 border border-white/5 rounded-2xl py-3 px-4 mb-8 overflow-hidden relative flex items-center gap-4">
                <span className="shrink-0 bg-red-650 text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg flex items-center gap-1 bg-red-600 animate-pulse">
                    <Bell className="w-3 h-3" /> breaking
                </span>
                <div className="w-full relative overflow-hidden h-5">
                    <div className="absolute w-full flex gap-12 animate-marquee whitespace-nowrap">
                        {tickerNotes.map((note, idx) => (
                            <span key={idx} className="text-xs font-mono font-medium flex items-center gap-2 cursor-pointer" onClick={() => setSearchTerm(note.text.split(']')[1].split('(')[0].trim())}>
                                <span className={`h-1.5 w-1.5 rounded-full ${
                                    note.sentiment === 'Bullish' ? 'bg-emerald-500' : note.sentiment === 'Bearish' ? 'bg-rose-500' : 'bg-blue-400'
                                }`} />
                                <span className="text-slate-400">{note.text}</span>
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Layout Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Lateral Sidebar: Filter presets and Watchlists */}
                <div className="lg:col-span-3 space-y-6">
                    
                    {/* Watchlist Presets Card */}
                    <div className="bg-slate-950/40 p-6 rounded-[2rem] border border-white/5">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <Bookmark className="w-3.5 h-3.5 text-amber-500" /> Mis Watchlists
                            </h3>
                            <span className="text-[10px] font-mono text-slate-500">{savedPresets.length} guardadas</span>
                        </div>
                        
                        <div className="space-y-2 mb-4">
                            {savedPresets.map((preset) => {
                                const isSelected = selectedPresetId === preset.id;
                                return (
                                    <div 
                                        key={preset.id}
                                        onClick={() => applyPreset(preset)}
                                        className={`group px-4 py-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                                            isSelected 
                                            ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' 
                                            : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10'
                                        }`}
                                    >
                                        <span className="text-xs font-bold truncate max-w-[130px]">{preset.name}</span>
                                        <div className="flex items-center gap-2">
                                            {/* Tag count tags */}
                                            <span className="text-[8px] font-mono bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">
                                                {preset.industries.length + preset.sentiments.length} tags
                                            </span>
                                            <button 
                                                onClick={(e) => handleDeletePreset(preset.id, e)}
                                                className="text-slate-500 hover:text-rose-400 p-1 rounded hover:bg-white/5 opacity-0 group-hover:opacity-100 transition-all"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Save current filters as preset form */}
                        <form onSubmit={handleSavePreset} className="space-y-2 pt-2 border-t border-white/5">
                            <p className="text-[8px] font-mono uppercase tracking-widest text-slate-500">Guardar Filtro Actual</p>
                            <div className="flex gap-2">
                                <input 
                                    type="text" 
                                    placeholder="Nombre del preset..."
                                    value={presetNameInput}
                                    onChange={(e) => setPresetNameInput(e.target.value)}
                                    className="bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white max-w-[125px] xl:max-w-none grow focus:outline-none focus:border-amber-500/50"
                                />
                                <button 
                                    type="submit"
                                    disabled={!presetNameInput.trim()}
                                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black tracking-wider text-[10px] uppercase rounded-xl px-3 h-9 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center shrink-0"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Sentiment Monitor Meter */}
                    <div className="bg-slate-950/40 p-6 rounded-[2rem] border border-white/5 space-y-4">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <TrendingUp className="w-3.5 h-3.5 text-emerald-400" /> Analítica de Sentimientos
                        </h4>
                        
                        {/* Dynamic Gauge indicators */}
                        <div className="space-y-3">
                            <div>
                                <div className="flex justify-between text-[10px] font-mono mb-1">
                                    <span className="text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1">
                                        Bullish ({sentimentDistribution.counts.bullish})
                                    </span>
                                    <span className="text-slate-400">{sentimentDistribution.bullish}%</span>
                                </div>
                                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                                    <div className="bg-emerald-500 h-full transition-all duration-500" style={{ width: `${sentimentDistribution.bullish}%` }} />
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between text-[10px] font-mono mb-1">
                                    <span className="text-blue-400 font-bold uppercase tracking-wider flex items-center gap-1">
                                        Neutral ({sentimentDistribution.counts.neutral})
                                    </span>
                                    <span className="text-slate-400">{sentimentDistribution.neutral}%</span>
                                </div>
                                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                                    <div className="bg-blue-500 h-full transition-all duration-500" style={{ width: `${sentimentDistribution.neutral}%` }} />
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between text-[10px] font-mono mb-1">
                                    <span className="text-rose-450 font-bold uppercase tracking-wider flex items-center gap-1 text-rose-400">
                                        Bearish ({sentimentDistribution.counts.bearish})
                                    </span>
                                    <span className="text-slate-400">{sentimentDistribution.bearish}%</span>
                                </div>
                                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                                    <div className="bg-rose-500 h-full transition-all duration-500" style={{ width: `${sentimentDistribution.bearish}%` }} />
                                </div>
                            </div>
                        </div>

                        {/* Overall Verdict Meter */}
                        <div className="bg-slate-900 rounded-2xl p-4 border border-white/5 flex items-center justify-between mt-4">
                            <div>
                                <p className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">VERDICTO DE MERCADO</p>
                                <p className={`text-sm font-black uppercase mt-0.5 tracking-tight ${
                                    sentimentDistribution.bullish > sentimentDistribution.bearish && sentimentDistribution.bullish > 40
                                    ? 'text-emerald-400'
                                    : sentimentDistribution.bearish > sentimentDistribution.bullish
                                    ? 'text-rose-400'
                                    : 'text-blue-400'
                                }`}>
                                    {sentimentDistribution.bullish > sentimentDistribution.bearish && sentimentDistribution.bullish > 40
                                    ? 'OPTIMISMO DIRECTO (BULL)'
                                    : sentimentDistribution.bearish > sentimentDistribution.bullish
                                    ? 'FRACTURA DE CAJA (BEAR)'
                                    : 'ESTABILIDAD NETA (SIDEWAYS)'}
                                </p>
                            </div>
                            <div className={`p-2.5 rounded-xl ${
                                sentimentDistribution.bullish > sentimentDistribution.bearish && sentimentDistribution.bullish > 40
                                ? 'bg-emerald-500/10 text-emerald-400'
                                : sentimentDistribution.bearish > sentimentDistribution.bullish
                                ? 'bg-rose-500/10 text-rose-400'
                                : 'bg-blue-500/10 text-blue-400'
                            }`}>
                                {sentimentDistribution.bullish > sentimentDistribution.bearish && sentimentDistribution.bullish > 40
                                ? <TrendingUp className="w-5 h-5" />
                                : sentimentDistribution.bearish > sentimentDistribution.bullish
                                ? <TrendingDown className="w-5 h-5" />
                                : <Minus className="w-5 h-5" />}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main section: Filters + News Catalog */}
                <div className="lg:col-span-9 space-y-6">
                    
                    {/* Filter Selector panel */}
                    <div className="p-6 bg-slate-950/40 rounded-[2rem] border border-white/5 space-y-4">
                        
                        {/* Custom Search bar */}
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <input 
                                type="text" 
                                placeholder="Consultar feed por palabra clave, código tributario, compañía o ticker..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-slate-900 border border-white/10 rounded-2xl pl-12 pr-4 py-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20"
                            />
                            {searchTerm && (
                                <button 
                                    onClick={() => setSearchTerm('')} 
                                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-full p-1 text-xs"
                                >
                                    <Minus className="w-3 h-3" />
                                </button>
                            )}
                        </div>

                        {/* Interactive tag filters */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
                            {/* Industry select column */}
                            <div className="space-y-2">
                                <span className="text-[9px] font-mono uppercase tracking-widest text-slate-500 flex items-center gap-1">
                                    <Building2 className="w-3 h-3 text-amber-500/60" /> Industria
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                    {INDUSTRIES.map(ind => {
                                        const isSelected = selectedIndustries.includes(ind);
                                        return (
                                            <button
                                                key={ind}
                                                onClick={() => toggleFieldFilter(ind, selectedIndustries, setSelectedIndustries)}
                                                className={`text-[9px] font-bold px-2.5 py-1.5 rounded-lg border transition-all ${
                                                    isSelected 
                                                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' 
                                                    : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                                                }`}
                                            >
                                                {ind}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Regions select column */}
                            <div className="space-y-2">
                                <span className="text-[9px] font-mono uppercase tracking-widest text-slate-500 flex items-center gap-1">
                                    <Globe className="w-3 h-3 text-blue-500/60" /> Región
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                    {REGIONS.map(reg => {
                                        const isSelected = selectedRegions.includes(reg);
                                        return (
                                            <button
                                                key={reg}
                                                onClick={() => toggleFieldFilter(reg, selectedRegions, setSelectedRegions)}
                                                className={`text-[9px] font-bold px-2.5 py-1.5 rounded-lg border transition-all ${
                                                    isSelected 
                                                    ? 'bg-blue-500/10 border-blue-500/30 text-blue-400' 
                                                    : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                                                }`}
                                                title={reg}
                                            >
                                                {reg === 'Middle East & Africa' ? 'ME & Africa' : reg}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Sentiments select column */}
                            <div className="space-y-2">
                                <span className="text-[9px] font-mono uppercase tracking-widest text-slate-500 flex items-center gap-1">
                                    <TrendingUp className="w-3 h-3 text-emerald-500/60" /> Sentimiento
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                    {SENTIMENTS.map(sent => {
                                        const isSelected = selectedSentiments.includes(sent);
                                        return (
                                            <button
                                                key={sent}
                                                onClick={() => toggleFieldFilter(sent, selectedSentiments, setSelectedSentiments)}
                                                className={`text-[9px] font-bold px-2.5 py-1.5 rounded-lg border transition-all ${
                                                    isSelected 
                                                    ? sent === 'Bullish' 
                                                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                                                        : sent === 'Bearish'
                                                        ? 'bg-rose-500/10 border-rose-500/30 text-rose-450 text-rose-400'
                                                        : 'bg-blue-500/10 border-blue-500/30 text-blue-400'
                                                    : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                                                }`}
                                            >
                                                {sent}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Sources select column */}
                            <div className="space-y-2">
                                <span className="text-[9px] font-mono uppercase tracking-widest text-slate-500 flex items-center gap-1">
                                    <Newspaper className="w-3 h-3 text-slate-500" /> Fuente
                                </span>
                                <div className="flex flex-col gap-1 max-h-[85px] overflow-y-auto pr-1 scrollbar-thin">
                                    {SOURCES.map(src => {
                                        const isSelected = selectedSources.includes(src);
                                        return (
                                            <label 
                                                key={src}
                                                className="flex items-center gap-2 px-2 py-1 hover:bg-white/5 rounded-md cursor-pointer transition-colors"
                                            >
                                                <input 
                                                    type="checkbox"
                                                    checked={isSelected}
                                                    onChange={() => toggleFieldFilter(src, selectedSources, setSelectedSources)}
                                                    className="rounded border-white/10 text-amber-500 bg-slate-950 focus:ring-0 focus:ring-offset-0 w-3.5 h-3.5 cursor-pointer"
                                                />
                                                <span className="text-[9px] text-slate-300 font-bold uppercase truncate">{src}</span>
                                            </label>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Reset Filter indicator */}
                        {(selectedIndustries.length > 0 || selectedRegions.length > 0 || selectedSentiments.length > 0 || selectedSources.length > 0 || searchTerm) && (
                            <div className="flex items-center justify-between pt-2 border-t border-white/5">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">Filtros Activos:</span>
                                    {selectedIndustries.map(i => (
                                        <span key={i} className="px-2 py-0.5 bg-amber-500/5 text-amber-400 border border-amber-500/10 rounded text-[8px] font-mono">{i}</span>
                                    ))}
                                    {selectedRegions.map(r => (
                                        <span key={r} className="px-2 py-0.5 bg-blue-500/5 text-blue-400 border border-blue-500/10 rounded text-[8px] font-mono">{r}</span>
                                    ))}
                                    {selectedSentiments.map(s => (
                                        <span key={s} className="px-2 py-0.5 bg-emerald-500/5 text-emerald-400 border border-emerald-500/10 rounded text-[8px] font-mono">{s}</span>
                                    ))}
                                    {selectedSources.map(sr => (
                                        <span key={sr} className="px-2 py-0.5 bg-slate-800 text-slate-400 rounded text-[8px] font-mono font-bold truncate max-w-[80px]">{sr}</span>
                                    ))}
                                </div>
                                <button 
                                    onClick={clearFilters}
                                    className="text-[9px] uppercase font-black text-rose-450 tracking-widest hover:text-rose-400 transition-colors flex items-center gap-1 text-rose-400 shrink-0"
                                >
                                    Limpiar Todo <Minus className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        )}
                    </div>

                    {/* AI intelligence generator segment */}
                    <div className="bg-gradient-to-r from-amber-500/10 to-amber-900/5 border border-amber-500/20 rounded-[2rem] p-6 space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="p-2 bg-amber-500/20 text-amber-400 rounded-xl">
                                    <Sparkles className="w-4 h-4" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-black text-white uppercase tracking-tight">Síntesis Inteligente Gemini 3.5</h4>
                                    <p className="text-[8px] font-mono text-slate-400 uppercase tracking-widest">PRODUCCIÓN BAJO DEMANDA DE INFORMES ADHOC</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3 pt-1">
                            <p className="text-[10px] text-slate-300 leading-relaxed">
                                Genera un reporte financiero de alta fidelidad. El núcleo de AI de OmniPulse analizará el sector para producir un informe ficticio pero altamente verosímil integrado al ledger.
                            </p>

                            <div className="grid grid-cols-3 gap-2">
                                <div>
                                    <label className="block text-[8px] font-mono text-slate-500 uppercase tracking-widest mb-1">MÉTRICA</label>
                                    <select 
                                        value={aiConfig.industry}
                                        onChange={(e) => setAiConfig({...aiConfig, industry: e.target.value})}
                                        className="w-full bg-slate-900/80 border border-white/10 rounded-lg p-2 text-[10px] text-white focus:outline-none focus:border-amber-500/50 cursor-pointer"
                                    >
                                        {INDUSTRIES.map(i => <option key={i} value={i} className="bg-slate-950">{i}</option>)}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-[8px] font-mono text-slate-500 uppercase tracking-widest mb-1">REGID</label>
                                    <select 
                                        value={aiConfig.region}
                                        onChange={(e) => setAiConfig({...aiConfig, region: e.target.value})}
                                        className="w-full bg-slate-900/80 border border-white/10 rounded-lg p-2 text-[10px] text-white focus:outline-none focus:border-amber-500/50 cursor-pointer"
                                    >
                                        {REGIONS.map(r => <option key={r} value={r} className="bg-slate-950">{r}</option>)}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-[8px] font-mono text-slate-500 uppercase tracking-widest mb-1">SENTIMIENTO</label>
                                    <select 
                                        value={aiConfig.sentiment}
                                        onChange={(e) => setAiConfig({...aiConfig, sentiment: e.target.value})}
                                        className="w-full bg-slate-900/80 border border-white/10 rounded-lg p-2 text-[10px] text-white focus:outline-none focus:border-amber-500/50 cursor-pointer"
                                    >
                                        {SENTIMENTS.map(s => <option key={s} value={s} className="bg-slate-950">{s}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div className="relative">
                                <input 
                                    type="text"
                                    placeholder="Temática ad-hoc (ej: 'descubrimiento de coltán en Guainía')..."
                                    value={aiQuery}
                                    onChange={(e) => setAiQuery(e.target.value)}
                                    className="w-full bg-slate-900 border border-white/10 rounded-xl pl-4 pr-12 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/50"
                                />
                                <button 
                                    onClick={handleSynthesizeBreakingNews}
                                    disabled={isAiSynthesizing}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-amber-500 text-slate-950 hover:bg-amber-400 rounded-lg disabled:opacity-40 transition-colors"
                                >
                                    {isAiSynthesizing ? (
                                        <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                                    ) : (
                                        <ArrowRight className="w-4 h-4" />
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Catalog Listing */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between px-2">
                            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                                Mostrando: {filteredArticles.length} informes agregados
                            </span>
                            {filteredArticles.length === 0 && (
                                <span className="text-rose-450 text-[10px] font-mono uppercase tracking-widest text-rose-400">Sin correspondencias directas</span>
                            )}
                        </div>

                        <div className="grid grid-cols-1 gap-4">
                            <AnimatePresence mode="popLayout">
                                {filteredArticles.map((article) => {
                                    const isBullish = article.sentiment === 'Bullish';
                                    const isBearish = article.sentiment === 'Bearish';
                                    
                                    return (
                                        <motion.div
                                            key={article.id}
                                            layout
                                            initial={{ opacity: 0, y: 15 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            onClick={() => setSelectedArticle(article)}
                                            className={`group p-5 bg-slate-950/30 rounded-[2rem] border cursor-pointer hover:bg-slate-900/60 hover:shadow-lg transition-all ${
                                                viewDensity === 'high' ? 'py-4 px-6' : 'p-6'
                                            } ${
                                                selectedArticle?.id === article.id 
                                                ? 'border-amber-500/40 bg-slate-900/80 shadow-[0_0_20px_rgba(245,158,11,0.05)]' 
                                                : 'border-white/5 hover:border-white/15'
                                            }`}
                                        >
                                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    {/* Source Tag */}
                                                    <span className="px-2.5 py-1 bg-white/5 border border-white/5 rounded-lg text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                                                        {article.source}
                                                    </span>
                                                    
                                                    {/* Impact badge */}
                                                    <span className="px-2 py-0.5 bg-slate-800 rounded-lg text-[8px] font-mono text-slate-400">
                                                        Index: {article.impactScore}%
                                                    </span>

                                                    {/* AI Badge */}
                                                    {article.isAiGenerated && (
                                                        <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-lg text-[8px] font-mono uppercase flex items-center gap-1">
                                                            <Sparkles className="w-2.5 h-2.5" /> AI
                                                        </span>
                                                    )}
                                                </div>

                                                <span className="text-[10px] font-mono text-slate-500 shrink-0">
                                                    {new Date(article.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                            </div>

                                            {/* Body */}
                                            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                                                <div className="md:col-span-9 space-y-1.5">
                                                    <h3 className="text-base font-black text-white group-hover:text-amber-400 transition-colors uppercase tracking-tight leading-snug">
                                                        {article.title}
                                                    </h3>
                                                    {viewDensity === 'standard' && (
                                                        <p className="text-xs text-slate-400 leading-relaxed">
                                                            {article.summary}
                                                        </p>
                                                    )}
                                                </div>

                                                {/* Meta categorization pillars */}
                                                <div className="md:col-span-3 flex flex-wrap md:flex-col items-start gap-1 p-2 md:p-3 bg-slate-900/50 rounded-2xl border border-white/5 self-center">
                                                    <div className="flex items-center gap-2 text-[9px] font-mono font-bold uppercase text-slate-400">
                                                        <Building2 className="w-3.5 h-3.5 text-slate-500" />
                                                        <span className="text-white">{article.industry}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-[9px] font-mono font-bold uppercase text-slate-400">
                                                        <Globe className="w-3.5 h-3.5 text-slate-500" />
                                                        <span className="text-white truncate max-w-[120px]">{article.region}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-[9px] font-mono font-bold uppercase">
                                                        {isBullish ? (
                                                            <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                                                        ) : isBearish ? (
                                                            <TrendingDown className="w-3.5 h-3.5 text-rose-450 text-rose-400" />
                                                        ) : (
                                                            <Minus className="w-3.5 h-3.5 text-blue-400" />
                                                        )}
                                                        <span className={`${
                                                            isBullish ? 'text-emerald-400' : isBearish ? 'text-rose-400' : 'text-blue-400'
                                                        }`}>{article.sentiment}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between pt-3 mt-3 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <span className="text-[9px] font-mono text-slate-500 italic">Por: {article.author}</span>
                                                <div className="flex items-center gap-2 text-[10px] font-black uppercase text-amber-500 tracking-widest">
                                                    Inspección de Análisis <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>

            {/* In-depth Article Focus Modal */}
            <AnimatePresence>
                {selectedArticle && (
                    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
                        {/* Backdrop overlay filter */}
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedArticle(null)}
                            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
                        />

                        {/* Modal container */}
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="bg-slate-900 border border-white/10 rounded-[2.5rem] w-full max-w-2xl max-h-[85vh] overflow-y-auto p-8 shadow-2xl relative z-10 custom-scrollbar"
                        >
                            {/* Close button */}
                            <button 
                                onClick={() => setSelectedArticle(null)}
                                className="absolute top-6 right-6 p-2 bg-white/5 border border-white/5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                            >
                                <Minus className="w-4 h-4" />
                            </button>

                            {/* Header metadata */}
                            <div className="flex flex-wrap items-center gap-2.5 mb-6">
                                <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-lg text-[9px] font-mono font-bold text-amber-400 uppercase tracking-widest">
                                    {selectedArticle.source}
                                </span>
                                <span className="text-[10px] font-mono text-slate-500">
                                    {new Date(selectedArticle.timestamp).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                                </span>
                                {selectedArticle.isAiGenerated && (
                                    <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-lg text-[8px] font-mono uppercase flex items-center gap-1">
                                        <Sparkles className="w-2.5 h-2.5" /> AI Synthesized
                                    </span>
                                )}
                            </div>

                            {/* Article title */}
                            <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight mb-4 leading-tight">
                                {selectedArticle.title}
                            </h2>

                            {/* Author column */}
                            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-6">
                                Corresponsal: <span className="text-slate-300 font-bold">{selectedArticle.author}</span>
                            </p>

                            {/* Main categorizations row */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 bg-slate-950/40 rounded-2xl border border-white/5 mb-6">
                                <div>
                                    <p className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">Sector</p>
                                    <p className="text-xs font-bold text-white uppercase mt-0.5">{selectedArticle.industry}</p>
                                </div>
                                <div>
                                    <p className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">Región</p>
                                    <p className="text-xs font-bold text-white uppercase mt-0.5">{selectedArticle.region}</p>
                                </div>
                                <div>
                                    <p className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">Impacto</p>
                                    <p className={`text-xs font-bold uppercase mt-0.5 ${
                                        selectedArticle.sentiment === 'Bullish' ? 'text-emerald-400' : selectedArticle.sentiment === 'Bearish' ? 'text-rose-450 text-rose-400' : 'text-blue-400'
                                    }`}>
                                        {selectedArticle.sentiment}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">Matriz Ticker</p>
                                    <p className="text-xs font-mono font-bold text-amber-400 mt-0.5">{selectedArticle.ticker || 'UNSPECIFIED'}</p>
                                </div>
                            </div>

                            {/* Summary callout */}
                            <div className="p-4 bg-slate-500/5 border-l-4 border-amber-500 rounded-r-xl text-slate-350 text-xs italic mb-6 leading-relaxed bg-slate-900 border-l-amber-500">
                                {selectedArticle.summary}
                            </div>

                            {/* Full text content */}
                            <div className="space-y-4 text-xs text-slate-300 leading-relaxed border-b border-white/10 pb-6 mb-6">
                                <p>{selectedArticle.content}</p>
                            </div>

                            {/* Operational Nodal Impact Score Breakdown */}
                            <div className="space-y-4">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                                    <Terminal className="w-3.5 h-3.5 text-amber-500" /> Evaluación de Incidencia Operacional
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="p-4 bg-slate-950/20 rounded-xl border border-white/5">
                                        <p className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">Puntuación Neta</p>
                                        <p className="text-2xl font-black text-white mt-1">{selectedArticle.impactScore}%</p>
                                        <p className="text-[8px] text-slate-500 leading-relaxed mt-1">Nivel global de arrastre patrimonial en el sistema.</p>
                                    </div>
                                    <div className="p-4 bg-slate-950/20 rounded-xl border border-white/5 col-span-2">
                                        <p className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">Dirección Mercantil Sugerida</p>
                                        <p className="text-xs font-bold text-amber-400 mt-1">
                                            {selectedArticle.sentiment === 'Bullish' 
                                            ? 'Inyectar posiciones líquidas, expandir apalancamientos en ledger.' 
                                            : selectedArticle.sentiment === 'Bearish'
                                            ? 'Ejecutar cobertura defensiva en bóveda, suspender transacciones de alto riesgo.'
                                            : 'Monitorear correlación con subastas locales sin alterar el balance actual.'}
                                        </p>
                                        <p className="text-[8px] text-slate-500 leading-relaxed mt-2 uppercase">Nivel de Confianza de Audito: Alta ({selectedArticle.impactScore > 85 ? 'Capa S0' : 'Capa S1'})</p>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom actions */}
                            <div className="flex justify-end gap-3 pt-6 mt-6 border-t border-white/10">
                                <button
                                    onClick={() => {
                                        navigator.clipboard.writeText(`[News Report] ${selectedArticle.title} - ${selectedArticle.source}`);
                                        setNotification({
                                            title: "Contenido Copiado",
                                            body: "Se guardó el resumen del reporte en el portapapeles de la estación física."
                                        });
                                        setTimeout(() => setNotification(null), 3000);
                                    }}
                                    className="px-4 py-2.5 bg-white/5 border border-white/10 text-slate-300 hover:text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors flex items-center gap-2"
                                >
                                    <Share2 className="w-3.5 h-3.5" /> Compartir Hash
                                </button>
                                <button 
                                    onClick={() => setSelectedArticle(null)}
                                    className="px-6 py-2.5 bg-amber-500 text-slate-950 hover:bg-amber-400 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors"
                                >
                                    Cerrar Análisis
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default GlobalNewsFeed;
