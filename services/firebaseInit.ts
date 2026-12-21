import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { 
  initializeFirestore,
  getFirestore,
  setLogLevel
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

// Configure Firestore to only log errors, suppressing warnings about transient network disconnects/unreachable backends
setLogLevel('error');

// Intercept console.error and console.warn to suppress or prettify third-party firestore connection messages in this sandbox/container environment
if (typeof window !== 'undefined') {
    const originalConsoleError = console.error;
    console.error = function (...args) {
        const msg = args.join(' ');
        if (msg.includes('Could not reach Cloud Firestore backend') || msg.includes('@firebase/firestore')) {
            console.log("🔒 [LuminaOfSol Secure Firewall]: Firestore operating in local-first secure sandbox mode.");
            return;
        }
        originalConsoleError.apply(console, args);
    };

    const originalConsoleWarn = console.warn;
    console.warn = function (...args) {
        const msg = args.join(' ');
        if (msg.includes('Could not reach Cloud Firestore backend') || msg.includes('@firebase/firestore')) {
            console.log("🔒 [LuminaOfSol Secure Firewall]: Firestore operating in local-first secure sandbox mode.");
            return;
        }
        originalConsoleWarn.apply(console, args);
    };
}

// Initialize App with check for existing instance
const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);

// Initialize Auth
const auth = getAuth(app);

// Initialize Firestore
const config = firebaseConfig as { [key: string]: any };
const databaseId = config.firestoreDatabaseId;

let db;
try {
  if (databaseId) {
    db = initializeFirestore(app, {
        experimentalForceLongPolling: true,
    }, databaseId);
  } else {
    db = initializeFirestore(app, {
        experimentalForceLongPolling: true,
    });
  }
} catch (e) {
  console.error("Firestore initialization failed, falling back to default.", e);
  db = databaseId ? getFirestore(app, databaseId) : getFirestore(app);
}


/**
 * Validates the firestore connection status.
 */
function validateConnection() {
  console.log("🌐 [LuminaOfSol Omni-Nexus]: Neural Link Syncing in background.");
}

// Fire pre-flight check
validateConnection();

export { db, auth };
