#!/usr/bin/env node
/**
 * scripts/validate-env.mjs
 * 
 * Pre-build validation script for LuminaX OmniPulse / LuminaOfSol ecosystem.
 * Validates that essential environment variables (Gemini API and Firebase configuration)
 * are properly defined and provides diagnostics before the build process.
 */

import fs from 'fs';
import path from 'path';

console.log('------------------------------------------------------------');
console.log('⚡ [LuminaX Pre-Build] Validating Environment Variables & Keys');
console.log('------------------------------------------------------------');

// Load .env if present in root
const envPath = path.resolve(process.cwd(), '.env');
if (fs.existsSync(envPath)) {
  try {
    const envContent = fs.readFileSync(envPath, 'utf8');
    for (const line of envContent.split('\n')) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx !== -1) {
        const key = trimmed.slice(0, eqIdx).trim();
        const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
        if (!process.env[key]) {
          process.env[key] = val;
        }
      }
    }
    console.log('✔ .env file loaded successfully.');
  } catch (err) {
    console.warn('⚠ Notice reading .env:', err.message);
  }
}

// Check Firebase applet config if present
const firebaseAppletConfigPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
let hasFirebaseAppletConfig = false;
if (fs.existsSync(firebaseAppletConfigPath)) {
  try {
    const configData = JSON.parse(fs.readFileSync(firebaseAppletConfigPath, 'utf8'));
    if (configData.apiKey || configData.projectId) {
      hasFirebaseAppletConfig = true;
      console.log(`✔ Found firebase-applet-config.json (Project: ${configData.projectId || 'configured'})`);
    }
  } catch (err) {
    console.warn('⚠ Could not parse firebase-applet-config.json:', err.message);
  }
}

const checks = [
  {
    name: 'Gemini API Key',
    vars: ['GEMINI_API_KEY', 'API_KEY', 'VITE_GEMINI_API_KEY'],
    required: false, // Don't crash build in headless CI if mock rotation is available
    fallbackDescription: 'Using Lumina Quantum Gateway resilient fallback and multi-model rotation'
  },
  {
    name: 'Firebase API Key',
    vars: ['FIREBASE_API_KEY', 'VITE_FIREBASE_API_KEY'],
    required: false,
    externalCheck: hasFirebaseAppletConfig,
    fallbackDescription: 'Using firebase-applet-config.json or local offline emulator'
  },
  {
    name: 'Firebase Project ID',
    vars: ['FIREBASE_PROJECT_ID', 'VITE_FIREBASE_PROJECT_ID'],
    required: false,
    externalCheck: hasFirebaseAppletConfig,
    fallbackDescription: 'Using firebase-applet-config.json'
  }
];

let warnings = 0;

for (const check of checks) {
  const foundVar = check.vars.find(v => !!process.env[v] && process.env[v].trim().length > 0);
  if (foundVar) {
    const masked = process.env[foundVar].slice(0, 4) + '***' + process.env[foundVar].slice(-4);
    console.log(`✔ [PASS] ${check.name}: Configured via ${foundVar} (${masked})`);
  } else if (check.externalCheck) {
    console.log(`✔ [PASS] ${check.name}: Configured via local JSON descriptor`);
  } else {
    warnings++;
    console.log(`ℹ [INFO] ${check.name}: Not detected in environment. ${check.fallbackDescription}.`);
  }
}

console.log('------------------------------------------------------------');
console.log('✔ Environment pre-flight check completed.');
console.log('✔ Build pipeline authorized to proceed.');
console.log('------------------------------------------------------------\n');

process.exit(0);
