import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Cloud, 
    FileText, 
    Table, 
    RefreshCw, 
    ExternalLink, 
    LogOut, 
    Database, 
    Lock,
    Search,
    ChevronRight,
    FileType
} from 'lucide-react';
import { googleSignIn, logout, listDriveFiles, getSpreadsheetData, initAuth } from '../services/workspaceService';
import { User } from 'firebase/auth';

const QuantumDriveSheetsNexus: React.FC = () => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [files, setFiles] = useState<any[]>([]);
    const [selectedSheet, setSelectedSheet] = useState<any | null>(null);
    const [sheetData, setSheetData] = useState<any | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isLoggingIn, setIsLoggingIn] = useState(false);

    useEffect(() => {
        const unsubscribe = initAuth(
            (u, t) => {
                setUser(u);
                setToken(t);
                fetchFiles(t);
            },
            () => {
                setUser(null);
                setToken(null);
            }
        );
        return () => unsubscribe();
    }, []);

    const handleLogin = async () => {
        setIsLoggingIn(true);
        try {
            const result = await googleSignIn();
            if (result) {
                setUser(result.user);
                setToken(result.accessToken);
                fetchFiles(result.accessToken);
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
        setFiles([]);
        setSelectedSheet(null);
        setSheetData(null);
    };

    const fetchFiles = async (t: string) => {
        setIsLoading(true);
        try {
            const data = await listDriveFiles(t);
            setFiles(data.files || []);
        } catch (error) {
            console.error('Fetch files failed:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchSheetData = async (file: any) => {
        if (!token) return;
        setIsLoading(true);
        setSelectedSheet(file);
        try {
            // Trying to get the first sheet's data (A1:Z50)
            const data = await getSpreadsheetData(token, file.id, 'Sheet1!A1:Z50');
            setSheetData(data);
        } catch (error) {
            console.error('Fetch sheet data failed:', error);
            // Try fallback range if 'Sheet1' doesn't exist
            try {
                const data = await getSpreadsheetData(token, file.id, 'A1:Z50');
                setSheetData(data);
            } catch (innerError) {
                setSheetData({ values: [['Error: No se pudo leer la hoja. Asegúrate de que el archivo tenga al menos una hoja estándar.']] });
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-slate-950 border border-blue-500/30 rounded-[40px] p-10 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[100px] rounded-full -mr-32 -mt-32" />
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-blue-600/10 rounded-3xl flex items-center justify-center border border-blue-600/20">
                        <Cloud className="w-8 h-8 text-blue-400" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-white uppercase tracking-tighter leading-none">Nexus de Nube</h2>
                        <p className="text-[10px] text-blue-500 font-bold uppercase tracking-[0.4em] mt-2 italic">Soberanía de Datos • Drive & Sheets Integration</p>
                    </div>
                </div>

                {!user ? (
                    <button 
                        onClick={handleLogin}
                        disabled={isLoggingIn}
                        className="gsi-material-button group transform hover:scale-105 transition-all"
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
                            <span className="gsi-material-button-contents font-bold tracking-tight">Sincronizar con Google</span>
                        </div>
                    </button>
                ) : (
                    <div className="flex items-center gap-6">
                        <div className="text-right hidden md:block">
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{user.displayName}</p>
                            <p className="text-[8px] text-blue-500/60 font-mono">{user.email}</p>
                        </div>
                        <button 
                            onClick={handleLogout}
                            className="p-4 bg-red-600/10 border border-red-600/20 rounded-2xl text-red-500 hover:bg-red-600/20 transition-all"
                            title="Desconexión Neural"
                        >
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                )}
            </div>

            <AnimatePresence mode="wait">
                {user ? (
                    <motion.div 
                        key="vault-active"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                    >
                        {/* File Browser Sidebar */}
                        <div className="lg:col-span-4 space-y-6">
                            <div className="flex items-center justify-between px-2">
                                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Explorador de Bóveda</h3>
                                <button onClick={() => fetchFiles(token!)} className="text-blue-500 hover:text-blue-400 transition-colors">
                                    <RefreshCw className={`w-3 h-3 ${isLoading ? 'animate-spin' : ''}`} />
                                </button>
                            </div>
                            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                                {files.length > 0 ? files.map((file) => (
                                    <button 
                                        key={file.id}
                                        onClick={() => file.mimeType === 'application/vnd.google-apps.spreadsheet' ? fetchSheetData(file) : null}
                                        className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-4 group ${
                                            selectedSheet?.id === file.id 
                                            ? 'bg-blue-600/20 border-blue-600/50' 
                                            : 'bg-white/5 border-white/5 hover:border-white/20'
                                        }`}
                                    >
                                        <div className={`p-2 rounded-lg ${
                                            file.mimeType === 'application/vnd.google-apps.spreadsheet' 
                                            ? 'bg-emerald-500/20 text-emerald-400' 
                                            : 'bg-blue-500/20 text-blue-400'
                                        }`}>
                                            {file.mimeType === 'application/vnd.google-apps.spreadsheet' ? <Table className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                                        </div>
                                        <div className="flex-1 truncate">
                                            <p className="text-xs font-bold text-white truncate">{file.name}</p>
                                            <p className="text-[8px] text-slate-500 uppercase tracking-tighter">
                                                {file.mimeType.split('.').pop()}
                                            </p>
                                        </div>
                                        <ChevronRight className="w-4 h-4 text-slate-700 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                                    </button>
                                )) : (
                                    <div className="text-center py-12 border-2 border-dashed border-white/5 rounded-3xl">
                                        <p className="text-[10px] text-slate-600 font-bold uppercase italic">Bóveda Vacía o Sincronizando...</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Detail View / Spreadsheet Viewer */}
                        <div className="lg:col-span-8">
                            <div className="bg-black/40 border border-white/5 rounded-[32px] h-full min-h-[500px] p-8 flex flex-col relative overflow-hidden">
                                {selectedSheet ? (
                                    <>
                                        <div className="flex items-center justify-between mb-8">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center border border-emerald-500/20">
                                                    <Database className="w-6 h-6 text-emerald-400" />
                                                </div>
                                                <div>
                                                    <h4 className="text-lg font-black text-white">{selectedSheet.name}</h4>
                                                    <p className="text-[9px] text-emerald-500 font-black uppercase tracking-widest">Matriz de Datos Activa</p>
                                                </div>
                                            </div>
                                            <a 
                                                href={`https://docs.google.com/spreadsheets/d/${selectedSheet.id}`} 
                                                target="_blank" 
                                                rel="noopener noreferrer"
                                                className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] font-black text-slate-400 hover:text-white hover:bg-white/10 transition-all flex items-center gap-2"
                                            >
                                                Abrir en Google Sheets <ExternalLink className="w-3 h-3" />
                                            </a>
                                        </div>

                                        <div className="flex-1 overflow-x-auto border border-white/5 rounded-2xl bg-black/20">
                                            {sheetData ? (
                                                <table className="w-full text-left border-collapse">
                                                    <thead className="sticky top-0 bg-slate-900 z-10">
                                                        <tr>
                                                            {sheetData.values?.[0]?.map((col: string, i: number) => (
                                                                <th key={i} className="px-6 py-4 text-[9px] font-black text-slate-500 uppercase tracking-widest border-b border-white/10 whitespace-nowrap">
                                                                    {col}
                                                                </th>
                                                            ))}
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-white/5">
                                                        {sheetData.values?.slice(1).map((row: any[], i: number) => (
                                                            <tr key={i} className="hover:bg-white/5 transition-colors">
                                                                {row.map((cell: any, j: number) => (
                                                                    <td key={j} className="px-6 py-3 text-[11px] text-slate-300 font-medium whitespace-nowrap min-w-[120px]">
                                                                        {cell}
                                                                    </td>
                                                                ))}
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            ) : (
                                                <div className="h-full flex items-center justify-center italic text-slate-600 text-xs">
                                                    Procesando matriz de celdas...
                                                </div>
                                            )}
                                        </div>
                                    </>
                                ) : (
                                    <div className="flex-1 flex flex-col items-center justify-center text-center p-12">
                                        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center border border-white/10 mb-6 group cursor-default">
                                            <Lock className="w-10 h-10 text-slate-700 group-hover:text-blue-500 transition-colors" />
                                        </div>
                                        <h4 className="text-xl font-bold text-slate-400 mb-2 uppercase tracking-tighter">Seleccionar Archivo Táctico</h4>
                                        <p className="text-xs text-slate-600 max-w-sm italic leading-relaxed">
                                            Elige un archivo de tu Google Drive para orquestar los datos dentro de la Matriz LuminaX.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div 
                        key="vault-locked"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col items-center justify-center py-20 text-center"
                    >
                        <div className="relative mb-10">
                            <div className="absolute inset-0 bg-blue-600/20 blur-3xl rounded-full" />
                            <div className="w-32 h-32 bg-white/5 border border-white/10 rounded-[40px] flex items-center justify-center relative z-10 transform -rotate-12">
                                <DATABASE_ICON className="w-16 h-16 text-blue-500/40" />
                            </div>
                            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-slate-900 border border-white/10 rounded-2xl flex items-center justify-center z-20 shadow-2xl animate-bounce">
                                <Lock className="w-6 h-6 text-blue-400" />
                            </div>
                        </div>
                        <h3 className="text-4xl font-light text-white mb-4 tracking-tighter">Soberanía de <span className="font-bold">Datos en la Nube</span></h3>
                        <p className="text-slate-400 max-w-lg mb-10 italic leading-relaxed">
                            Conecta tu ecosistema de Google para permitir que LuminaX orqueste, analice y visualice tu información estratégica con integridad absoluta.
                        </p>
                        <div className="flex flex-wrap justify-center gap-6">
                            <div className="flex items-center gap-3 px-6 py-3 bg-white/5 rounded-2xl border border-white/10">
                                <FileType className="w-4 h-4 text-blue-400" />
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Protocolo de Drive</span>
                            </div>
                            <div className="flex items-center gap-3 px-6 py-3 bg-white/5 rounded-2xl border border-white/10">
                                <Table className="w-4 h-4 text-emerald-400" />
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Nexus de Sheets</span>
                            </div>
                        </div>
                    </motion.div>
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

const DATABASE_ICON = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
    </svg>
);

export default QuantumDriveSheetsNexus;
