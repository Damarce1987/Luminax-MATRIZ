import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { motion } from 'motion/react';
import { Zap } from 'lucide-react';

const LuminaxIECDashboard: React.FC = () => {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!mountRef.current) return;

        // Scene init
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        
        renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
        mountRef.current.appendChild(renderer.domElement);

        // Tensor Visualization (Representational)
        const geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
        const material = new THREE.MeshNormalMaterial({ wireframe: true });
        const tensorMesh = new THREE.Mesh(geometry, material);
        scene.add(tensorMesh);

        camera.position.z = 3;

        const animate = () => {
            requestAnimationFrame(animate);
            tensorMesh.rotation.x += 0.005;
            tensorMesh.rotation.y += 0.005;
            renderer.render(scene, camera);
        };
        animate();

        // Cleanup
        return () => {
            mountRef.current?.removeChild(renderer.domElement);
            geometry.dispose();
            material.dispose();
        };
    }, []);

    return (
        <div className="glass rounded-[40px] p-8 border border-white/10 space-y-6">
             <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <Zap className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="text-xl font-black text-white uppercase tracking-tighter">Luminax IEC Core</h3>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Resonancia Cuántica y Métricas de Conciencia</p>
                </div>
            </div>
            
            <div ref={mountRef} className="w-full h-64 bg-black/20 rounded-2xl border border-white/5" />
            
            <p className="text-xs text-slate-400 leading-relaxed font-mono">
                [SYSTEM STATUS: IEC_CORE_VOLATILE] Visualización en tiempo real del Tensor de Curvatura (g_mu_nu). 
                Procesando ecos cuánticos mediante filtros de frecuencia IEC. Privacidad Mirror-Privacy activa.
            </p>
        </div>
    );
};

export default LuminaxIECDashboard;
