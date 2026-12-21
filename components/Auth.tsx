import React, { useState, useEffect } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider 
} from 'firebase/auth';
import { auth } from '../services/firebaseInit';
import Icon from './Icon';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BiometricAuthService, 
  SovereignBiometricCredential 
} from '../services/biometricAuthService';

const DEFAULT_NODES = [
  { email: 'jhoanacabana16@gmail.com', name: 'Jhoana Cabana (Controller Principal)', role: 'Admin Controller' },
  { email: 'jcabanaherrera@gmail.com', name: 'J. Cabana Herrera (Nodo de Respaldo)', role: 'Security Trustee' }
];

const Auth: React.FC = () => {
  const [selectedEmail, setSelectedEmail] = useState('jhoanacabana16@gmail.com');
  const [customEmail, setCustomEmail] = useState('');
  const [useCustomEmail, setUseCustomEmail] = useState(false);
  const [password, setPassword] = useState('');
  
  const [authMethod, setAuthMethod] = useState<'biometric' | 'google' | 'password'>('biometric');
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanLog, setScanLog] = useState('');
  const [verifiedSig, setVerifiedSig] = useState<string | null>(null);
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [hasHardwareAuth, setHasHardwareAuth] = useState(false);
  const [registeredPasskeys, setRegisteredPasskeys] = useState<SovereignBiometricCredential[]>([]);

  const activeEmail = useCustomEmail ? customEmail : selectedEmail;

  useEffect(() => {
    // Check WebAuthn platform authenticator availability and load local passkeys
    const checkWebAuthn = async () => {
      const avail = await BiometricAuthService.isPlatformAuthenticatorAvailable();
      setHasHardwareAuth(avail);
      setRegisteredPasskeys(BiometricAuthService.getStoredPasskeys());
    };
    checkWebAuthn();
  }, []);

  /**
   * Helper to sign in/up to Firebase with deterministic sovereign biometric hash
   */
  const firebaseBiometricSignIn = async (emailToUse: string, passkey: SovereignBiometricCredential) => {
    const encoder = new TextEncoder();
    const pwdData = encoder.encode(emailToUse + passkey.credentialId + 'LUMINA_SOVEREIGN_BIOMETRIC_SALT_2026');
    const pwdDigest = await crypto.subtle.digest('SHA-256', pwdData);
    const deterministicPassword = Array.from(new Uint8Array(pwdDigest)).map(b => b.toString(16).padStart(2, '0')).join('') + 'A1!';

    try {
      await signInWithEmailAndPassword(auth, emailToUse, deterministicPassword);
    } catch (err: any) {
      if (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password') {
        try {
          await createUserWithEmailAndPassword(auth, emailToUse, deterministicPassword);
        } catch (createErr: any) {
          console.warn("Firebase create account fallback:", createErr);
        }
      } else {
        console.warn("Firebase auth alert:", err);
      }
    }
  };

  /**
   * Biometric Passkey Login Execution via WebAuthn API
   */
  const handleBiometricAuth = async () => {
    setError('');
    setIsScanning(true);
    setScanProgress(20);
    setScanLog('Iniciando sensor WebAuthn / Passkey...');

    try {
      await new Promise(r => setTimeout(r, 400));
      setScanProgress(55);
      setScanLog('Escaneando huella dactilar / identidad facial...');

      const result = await BiometricAuthService.authenticateBiometricPasskey(activeEmail);
      
      setScanProgress(85);
      setScanLog('Verificando firma criptográfica WebAuthn SHA-256...');
      await new Promise(r => setTimeout(r, 300));

      setScanProgress(100);
      setScanLog(`¡Identidad Biométrica Validada! Passkey ID: ${result.passkey.credentialId.substring(0, 18)}...`);
      setVerifiedSig(result.signatureHex.substring(0, 32));

      // Synchronize with Firebase session
      await firebaseBiometricSignIn(activeEmail, result.passkey);

    } catch (err: any) {
      console.error("Biometric authentication error:", err);
      setError("Error en verificación biométrica: " + (err.message || 'Error de hardware.'));
    } finally {
      setIsScanning(false);
      setRegisteredPasskeys(BiometricAuthService.getStoredPasskeys());
    }
  };

  /**
   * Register new WebAuthn Biometric Passkey
   */
  const handleRegisterBiometricPasskey = async () => {
    setError('');
    setIsScanning(true);
    setScanProgress(30);
    setScanLog('Generando desafío WebAuthn para nueva Llave Biométrica...');

    try {
      const selectedNode = DEFAULT_NODES.find(n => n.email === activeEmail);
      const displayName = selectedNode ? selectedNode.name : activeEmail;

      const newPasskey = await BiometricAuthService.registerBiometricPasskey(activeEmail, displayName);
      
      setScanProgress(80);
      setScanLog('Registrando credencial en la Bóveda de Soberanía...');
      await new Promise(r => setTimeout(r, 300));

      setScanProgress(100);
      setScanLog(`Nueva Llave Biométrica creada exitosamente para ${activeEmail}`);
      
      // Auto sign-in
      await firebaseBiometricSignIn(activeEmail, newPasskey);

    } catch (err: any) {
      console.error("Passkey registration error:", err);
      setError("Error al registrar Llave Biométrica: " + (err.message || 'Error de registro.'));
    } finally {
      setIsScanning(false);
      setRegisteredPasskeys(BiometricAuthService.getStoredPasskeys());
    }
  };

  /**
   * Google OAuth Login
   */
  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      await signInWithPopup(auth, provider);
    } catch (err: any) {
      if (err.code !== 'auth/popup-closed-by-user') {
        setError("Error al conectar con Google: " + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  /**
   * Fallback Password Login
   */
  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, activeEmail, password);
    } catch (err: any) {
      if (err.code === 'auth/user-not-found') {
        try {
          await createUserWithEmailAndPassword(auth, activeEmail, password);
        } catch (cErr: any) {
          setError('Credencial no encontrada o contraseña incorrecta.');
        }
      } else if (err.code === 'auth/wrong-password') {
        setError('Contraseña incorrecta.');
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const currentPasskey = BiometricAuthService.getPasskeyForEmail(activeEmail);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020617] px-6 py-12 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass p-8 sm:p-12 rounded-[40px] w-full max-w-xl shadow-2xl relative border border-slate-800/80 bg-slate-900/60 backdrop-blur-2xl z-10"
      >
        {/* Header Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full mb-3 text-indigo-400 text-[9px] font-mono font-bold tracking-widest uppercase">
            <Icon name="shieldCheck" className="w-3.5 h-3.5" />
            Sovereign WebAuthn Biometric Core
          </div>

          <h1 className="text-3xl font-black text-white tracking-tight uppercase">
            LuminaOfSol <span className="text-indigo-500">OS Core</span>
          </h1>
          <p className="text-[10px] text-slate-400 uppercase tracking-[0.4em] font-mono mt-1 font-semibold">
            Protocolo de Identidad Soberana • v2026.2
          </p>

          <div className="mt-3 p-2.5 bg-slate-950/60 border border-slate-800/80 rounded-2xl flex flex-col gap-1 text-[8px] font-mono">
            <span className="text-indigo-400 font-bold uppercase tracking-wider">Admin Controller Node: Jhoana Cabana</span>
            <span className="text-slate-500 font-medium truncate">Nodos Autorizados: jhoanacabana16@gmail.com • jcabanaherrera@gmail.com</span>
          </div>
        </div>

        {/* Method Selector Tabs */}
        <div className="grid grid-cols-3 gap-2 p-1.5 bg-slate-950/80 border border-slate-800 rounded-2xl mb-8">
          <button
            type="button"
            onClick={() => setAuthMethod('biometric')}
            className={`py-2.5 px-3 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
              authMethod === 'biometric'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Icon name="fingerprint" className="w-4 h-4" />
            <span>Biometría</span>
          </button>

          <button
            type="button"
            onClick={() => setAuthMethod('google')}
            className={`py-2.5 px-3 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
              authMethod === 'google'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Icon name="google" className="w-4 h-4" />
            <span>Google</span>
          </button>

          <button
            type="button"
            onClick={() => setAuthMethod('password')}
            className={`py-2.5 px-3 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
              authMethod === 'password'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Icon name="lock" className="w-4 h-4" />
            <span>Llave Clave</span>
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400 text-xs text-center font-mono flex items-center justify-center gap-2">
            <Icon name="alert" className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* --- MAIN BIOMETRIC WEBAUTHN SECTION --- */}
        {authMethod === 'biometric' && (
          <div className="space-y-6">
            {/* Email / Node Selector */}
            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-2">
                Selección de Nodo de Identidad
              </label>

              {!useCustomEmail ? (
                <div className="space-y-2">
                  <select
                    value={selectedEmail}
                    onChange={(e) => setSelectedEmail(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-3.5 text-white font-mono text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                  >
                    {DEFAULT_NODES.map((node) => (
                      <option key={node.email} value={node.email}>
                        {node.name} ({node.role})
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => setUseCustomEmail(true)}
                    className="text-[9px] text-indigo-400 hover:text-indigo-300 font-mono tracking-wider uppercase underline"
                  >
                    + Utilizar Email Personalizado
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <input
                    type="email"
                    value={customEmail}
                    onChange={(e) => setCustomEmail(e.target.value)}
                    placeholder="operador@lumina.ai"
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-3.5 text-white font-mono text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/50 placeholder-slate-600"
                  />
                  <button
                    type="button"
                    onClick={() => setUseCustomEmail(false)}
                    className="text-[9px] text-indigo-400 hover:text-indigo-300 font-mono tracking-wider uppercase underline"
                  >
                    ← Seleccionar Nodo Administrador Predeterminado
                  </button>
                </div>
              )}
            </div>

            {/* Hardware Sensor Badge */}
            <div className="p-3 bg-slate-950/80 border border-slate-800/80 rounded-2xl flex items-center justify-between text-[9px] font-mono">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${hasHardwareAuth ? 'bg-emerald-400 animate-pulse' : 'bg-indigo-400'}`} />
                <span className="text-slate-300 font-semibold uppercase">
                  {hasHardwareAuth ? 'Sensor Biométrico de Hardware Activo' : 'Bóveda de Soberanía WebAuthn Lista'}
                </span>
              </div>
              <span className="text-slate-500">
                {currentPasskey ? 'Passkey Vinculada ✓' : 'Nueva Credencial'}
              </span>
            </div>

            {/* Biometric Visualizer Target */}
            <div className="relative flex flex-col items-center justify-center p-8 bg-slate-950/60 border border-slate-800/60 rounded-3xl overflow-hidden group">
              {/* Scanning reticle ring */}
              <div className="relative w-28 h-28 flex items-center justify-center">
                <div className={`absolute inset-0 rounded-full border-2 border-indigo-500/20 ${isScanning ? 'animate-ping' : ''}`} />
                <div className="absolute inset-2 rounded-full border border-dashed border-indigo-500/40 animate-spin" style={{ animationDuration: '12s' }} />
                
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleBiometricAuth}
                  className="w-20 h-20 bg-gradient-to-br from-indigo-600/30 via-slate-900 to-indigo-950 border border-indigo-500/50 rounded-2xl flex flex-col items-center justify-center cursor-pointer shadow-xl shadow-indigo-600/20 group-hover:border-indigo-400 transition-all relative overflow-hidden"
                >
                  <Icon name="fingerprint" className={`w-10 h-10 ${isScanning ? 'text-indigo-400 animate-pulse' : 'text-slate-200 group-hover:text-indigo-300'}`} />
                  
                  {isScanning && (
                    <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-indigo-400 to-transparent top-0 animate-bounce" style={{ animationDuration: '1s' }} />
                  )}
                </motion.div>
              </div>

              {/* Scan Log text */}
              <div className="mt-4 text-center">
                <p className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest">
                  {isScanning ? 'Procesando Firma Biométrica...' : 'Toca el Sensor para Autenticar'}
                </p>
                {scanLog && (
                  <p className="text-[9px] font-mono text-slate-400 mt-1 max-w-sm truncate">
                    {scanLog}
                  </p>
                )}
                {verifiedSig && (
                  <div className="mt-2 text-[8px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full inline-block uppercase">
                    Firma Criptográfica SHA-256: {verifiedSig}...
                  </div>
                )}
              </div>
            </div>

            {/* Biometric Buttons */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleBiometricAuth}
                disabled={isScanning}
                className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-mono font-bold text-xs h-13 rounded-2xl shadow-xl shadow-indigo-600/20 transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
              >
                <Icon name="fingerprint" className="w-5 h-5" />
                <span>Autenticar con Huella / Rostro (Passkey)</span>
              </button>

              <button
                type="button"
                onClick={handleRegisterBiometricPasskey}
                disabled={isScanning}
                className="w-full bg-slate-800/80 hover:bg-slate-700 border border-slate-700/80 text-slate-200 font-mono font-semibold text-xs h-11 rounded-2xl transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
              >
                <Icon name="plus" className="w-4 h-4 text-indigo-400" />
                <span>Registrar Nueva Llave Biométrica WebAuthn</span>
              </button>
            </div>

            {/* Passkey Registry Stats */}
            {registeredPasskeys.length > 0 && (
              <div className="p-3 bg-slate-950/40 border border-slate-800/60 rounded-2xl text-[9px] font-mono text-slate-400">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-slate-300 uppercase">Llaves Biométricas Almacenadas:</span>
                  <span className="text-indigo-400 font-bold">{registeredPasskeys.length} Registradas</span>
                </div>
                {registeredPasskeys.slice(0, 2).map((k) => (
                  <div key={k.credentialId} className="truncate text-slate-500 flex justify-between">
                    <span>• {k.userEmail}</span>
                    <span>SignCount: {k.signCount}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* --- GOOGLE OAUTH SECTION --- */}
        {authMethod === 'google' && (
          <div className="space-y-6">
            <div className="p-6 bg-slate-950/60 border border-slate-800 rounded-3xl text-center space-y-4">
              <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mx-auto text-white">
                <Icon name="google" className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
                  Google Workspace OAuth Link
                </h3>
                <p className="text-[10px] text-slate-400 mt-1 font-mono">
                  Sincronización directa de credenciales corporativas con el ecosistema LuminaOfSol.
                </p>
              </div>

              <button 
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full bg-white text-slate-900 hover:bg-slate-100 font-mono font-bold h-13 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-xl active:scale-95 disabled:opacity-50 text-xs"
              >
                <Icon name="google" className="w-5 h-5" />
                <span>Vincular Cuenta de Google</span>
              </button>
            </div>
          </div>
        )}

        {/* --- PASSWORD FALLBACK SECTION --- */}
        {authMethod === 'password' && (
          <form onSubmit={handlePasswordSubmit} className="space-y-5">
            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-2">
                Nodo de Correo
              </label>
              <input 
                type="email" 
                value={activeEmail}
                onChange={(e) => {
                  setUseCustomEmail(true);
                  setCustomEmail(e.target.value);
                }}
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-3.5 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-mono text-xs"
                placeholder="operador@lumina.ai"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-2">
                Llave Cuántica (Contraseña)
              </label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-3.5 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-mono text-xs"
                placeholder="••••••••••••"
                required
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-mono font-bold h-13 rounded-2xl shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center disabled:opacity-50 text-xs"
            >
              {loading ? (
                <Icon name="refresh" className="w-5 h-5 animate-spin" />
              ) : (
                'Establecer Vínculo Cuántico'
              )}
            </button>
          </form>
        )}

        {/* Footer info */}
        <div className="mt-8 text-center pt-6 border-t border-slate-800/80">
          <p className="text-[8px] font-mono text-slate-500 uppercase tracking-[0.3em]">
            Autenticación Soberana Descentralizada • LuminaOfSol Quantum Intelligence
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Auth;
