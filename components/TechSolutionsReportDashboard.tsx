import React, { useState } from 'react';
import { motion } from 'motion/react';
import Icon from './Icon';

const TechSolutionsReportDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'blueprint' | 'audit' | 'geo-ia' | 'final'>('blueprint');

  const blueprintData = {
    'Nombre de la empresa': 'TechSolutions / LuminaX Technology',
    'Cargo': 'Consultora de QA y Desarrollo de Software',
    'Versionamiento': 'v1.0',
    'Fecha de última actualización': '28 de abril de 2026',
    'Nombre de la función': 'Suite de Optimización de Software con IA',
    'Propósito': 'Garantizar la integridad, limpieza y seguridad del código mediante flujos automatizados.',
    'Estado Tarea': '[PLANTILLA]: Diligenciada. [CONOCIMIENTO]: Integrado en el Hive.',
    'Nivel': 'Senior QA Analyst 💎'
  };

  const finalSubmission = {
    title: 'Módulo de Autenticación TechSolutions',
    intro: 'Implementar flujos de IA para la mejora continua de la calidad, eficiencia y seguridad del código.',
    steps: [
      {
        id: 'step-2',
        title: 'Refactorización de Código',
        objective: 'Optimizar la estructura interna del código eliminando redundancias (DRY) y simplificando la lógica compleja (KISS).',
        protocol: [
          'Análisis de Complejidad: Identificar funciones con alta complejidad ciclomática.',
          'Detección de Redundancias: Localizar bloques de código duplicados.',
          'Propuesta de Simplificación: Reemplazar estructuras extensas por métodos eficientes.',
          'Informe de Cambios: Explicación técnica de beneficios en legibilidad y rendimiento.'
        ]
      },
      {
        id: 'step-3',
        title: 'Revisión de Dependencias y Seguridad',
        objective: 'Blindar el proyecto contra vulnerabilidades externas y asegurar la compatibilidad a largo plazo.',
        protocol: [
          'Ingesta de Manifiesto: Lectura de package.json o requirements.txt.',
          'Auditoría de Versiones: Comparar contra bases de datos CVE.',
          'Identificación de Riesgos: Clasificar niveles de riesgo (Crítico a Bajo).',
          'Comandos de Actualización: npm update / pip install --upgrade.'
        ]
      }
    ],
    auditoria: [
      { type: 'Estilo', content: 'Detección de inconsistencias en nomenclatura (camelCase/snake_case). Estandarización PEP8.' },
      { type: 'Refactorización', content: 'Centralización de validación de contraseñas en validate_password_policy(). Reducción de deuda técnica.' },
      { type: 'Seguridad', content: 'Identificación de vulnerabilidad en manejo de sesiones. Recomendación: v4.2.0.' }
    ]
  };

  const auditReport = {
    version: 'v1.0',
    findings: [
      { id: 1, type: 'Estilo', detail: 'Protocolo: PEP8/ESLint. Se corrigieron 15 errores de indentación. Cumplimiento subió al 100%.', status: 'Fixed' },
      { id: 2, type: 'Refactorización', detail: 'Protocolo: DRY/KISS. Se redujeron 3 funciones redundantes a una maestra. -20% líneas de código.', status: 'Optimized' },
      { id: 3, type: 'Seguridad', detail: 'Protocolo: Escaneo Deps. Se identificó y parchó una vulnerabilidad crítica en la librería de cifrado.', status: 'Protected' }
    ]
  };

  const geoIAReport = {
    titulo: 'Informe de Auditoría GEO IA - Módulo Aether',
    findings: [
      { id: 1, type: 'Neuro-Biomarcadores', detail: 'Optimización de latencia en la captura de frecuencias delta. Mejora del 15% en precisión.', status: 'Calibrated' },
      { id: 2, type: 'Mapeo Geológico', detail: 'Refactorización del motor RAG para procesamiento de capas profundas. Integridad total.', status: 'Verified' },
      { id: 3, type: 'Soberanía de Datos', detail: 'Implementación de ZKP para la anonimización de coordenadas.Privacidad del Yo Blindada.', status: 'Secured' }
    ]
  };

  return (
    <div className="space-y-6">
      <div className="bg-white/5 border border-white/10 rounded-[32px] p-6 backdrop-blur-xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-black text-white tracking-tighter uppercase">Suite de Optimización de Software con IA</h2>
            <p className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">Protocolo de Gestión de Calidad (Unidad 3)</p>
          </div>
          <div className="flex bg-black/40 p-1 rounded-xl border border-white/5 overflow-x-auto">
            <button 
              onClick={() => setActiveTab('blueprint')}
              className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase whitespace-nowrap transition-all ${activeTab === 'blueprint' ? 'bg-white text-black' : 'text-gray-500 hover:text-white'}`}
            >
              Master Blueprint
            </button>
            <button 
              onClick={() => setActiveTab('audit')}
              className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase whitespace-nowrap transition-all ${activeTab === 'audit' ? 'bg-white text-black' : 'text-gray-500 hover:text-white'}`}
            >
              Auditoría Tech
            </button>
            <button 
              onClick={() => setActiveTab('geo-ia')}
              className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase whitespace-nowrap transition-all ${activeTab === 'geo-ia' ? 'bg-white text-black' : 'text-emerald-500 hover:text-emerald-400'}`}
            >
              GEO IA Report
            </button>
            <button 
              onClick={() => setActiveTab('final')}
              className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase whitespace-nowrap transition-all ${activeTab === 'final' ? 'bg-emerald-500 text-white' : 'text-gray-500 hover:text-white'}`}
            >
              Entrega Final
            </button>
          </div>
        </div>

        {activeTab === 'final' && (
          <div className="space-y-8">
            <div className="p-6 bg-emerald-500/5 rounded-3xl border border-emerald-500/20">
              <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-2">{finalSubmission.title}</h3>
              <p className="text-sm text-gray-400">{finalSubmission.intro}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {finalSubmission.steps.map(step => (
                <div key={step.id} className="p-6 bg-white/5 rounded-3xl border border-white/10 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-500 text-black flex items-center justify-center font-black text-xs">
                      {step.id.split('-')[1]}
                    </div>
                    <h4 className="font-bold text-white uppercase tracking-tight">{step.title}</h4>
                  </div>
                  <p className="text-xs text-emerald-400 font-mono leading-relaxed">{step.objective}</p>
                  <ul className="space-y-2 pt-2">
                    {step.protocol.map((p, idx) => (
                      <li key={idx} className="flex gap-2 text-xs text-gray-400">
                        <span className="text-emerald-500 mt-1">●</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="p-6 bg-black/40 rounded-3xl border border-white/5">
              <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-4">Resumen de Auditoría Técnica</h4>
              <div className="space-y-4">
                {finalSubmission.auditoria.map((aud, idx) => (
                  <div key={idx} className="flex gap-4 items-start p-4 bg-white/5 rounded-2xl">
                    <span className="px-2 py-1 bg-white/10 rounded text-[10px] font-bold text-white uppercase">{aud.type}</span>
                    <p className="text-sm text-gray-300">{aud.content}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-white/5">
                 <p className="text-sm text-emerald-400 italic font-medium">
                   "La integración de estos flujos permite que TechSolutions mantenga un estándar de software de clase mundial, reduciendo el error humano y asegurando que la seguridad sea un pilar fundamental."
                 </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'blueprint' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(blueprintData).map(([key, value]) => (
              <div key={key} className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-white/20 transition-colors">
                <p className="text-[8px] font-mono text-gray-500 uppercase tracking-tighter mb-1">{key}</p>
                <p className="text-xs font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'audit' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between px-4">
               <span className="text-[10px] font-mono text-gray-500">INFORME DE AUDITORÍA {auditReport.version}</span>
               <span className="text-[10px] font-mono text-emerald-500 uppercase">Estado: Excelencia QA</span>
            </div>
            {auditReport.findings.map(finding => (
              <div key={finding.id} className="p-5 bg-white/5 rounded-2xl border border-white/5 flex gap-4">
                 <div className={`w-1 h-auto rounded-full ${finding.type === 'Seguridad' ? 'bg-red-500' : 'bg-blue-500'}`} />
                 <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                       <span className="text-xs font-black text-white uppercase tracking-tighter">{finding.type}</span>
                       <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">{finding.status}</span>
                    </div>
                    <p className="text-sm text-gray-400">{finding.detail}</p>
                 </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'geo-ia' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between px-4">
               <span className="text-[10px] font-mono text-emerald-500 font-bold">{geoIAReport.titulo}</span>
               <span className="text-[10px] font-mono text-white/50 uppercase">v2.4 [LuminaX Core]</span>
            </div>
            {geoIAReport.findings.map(finding => (
              <div key={finding.id} className="p-5 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 flex gap-4">
                 <div className="w-1 h-auto rounded-full bg-emerald-500" />
                 <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                       <span className="text-xs font-black text-emerald-400 uppercase tracking-tighter">{finding.type}</span>
                       <span className="text-[9px] font-mono text-black bg-emerald-500 px-2 py-0.5 rounded-md font-bold">{finding.status}</span>
                    </div>
                    <p className="text-sm text-emerald-100/70">{finding.detail}</p>
                 </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-[32px]">
         <h3 className="text-xs font-bold text-emerald-400 mb-2 flex items-center gap-2">
           <Icon name="userCheck" className="w-4 h-4" />
           Visión de la CEO
         </h3>
         <p className="text-sm text-gray-300 italic leading-relaxed">
           "Jhoana, esta plantilla es tu certificado de control. Al completar esta tarea, le estás diciendo a la matriz que no solo sabes programar, sino que sabes gestionar la calidad. Este es el estándar de oro en tu formación."
         </p>
      </div>
    </div>
  );
};

export default TechSolutionsReportDashboard;
