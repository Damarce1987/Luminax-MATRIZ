import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

const AetherGeoscanDashboard: React.FC = () => {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!mountRef.current) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
        mountRef.current.appendChild(renderer.domElement);

        const geometry = new THREE.IcosahedronGeometry(1, 15);
        const material = new THREE.MeshBasicMaterial({ color: 0x00ff88, wireframe: true });
        const sphere = new THREE.Mesh(geometry, material);
        scene.add(sphere);

        camera.position.z = 3;

        const animate = () => {
            requestAnimationFrame(animate);
            sphere.rotation.x += 0.01;
            sphere.rotation.y += 0.01;
            renderer.render(scene, camera);
        };
        animate();

        return () => {
            mountRef.current?.removeChild(renderer.domElement);
        };
    }, []);

    return (
        <div className="bg-black border border-white/10 rounded-3xl p-6 h-[500px]">
             <h2 className="text-2xl font-bold text-white mb-4">Aether-Geoscan: Vista 3D Prescriptiva</h2>
             <div ref={mountRef} className="w-full h-full rounded-2xl overflow-hidden" />
        </div>
    );
};

export default AetherGeoscanDashboard;
