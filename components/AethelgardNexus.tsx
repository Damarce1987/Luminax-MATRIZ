import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

interface LostCity {
  name: string;
  lat: number;
  lng: number;
  type: string;
  resonance: string;
}

const LOST_CITIES: LostCity[] = [
  { name: "Ciudad Perdida (Teyuna)", lat: 11.037, lng: -73.925, type: "Resonancia Tairona", resonance: "8.42 Hz" },
  { name: "Paititi (Gran Paititi)", lat: -12.503, lng: -71.218, type: "Bóveda Solar Inca", resonance: "7.83 Hz" },
  { name: "Zanadu (Shangdu)", lat: 42.433, lng: 116.177, type: "Eje Dinástico", resonance: "9.10 Hz" },
  { name: "Atlantis (Gadir Ridge)", lat: 36.143, lng: -5.353, type: "Anclaje Mineral Primigenio", resonance: "12.8 Hz" },
  { name: "La Ciudad Blanca (Kaha Kamasa)", lat: 15.110, lng: -84.869, type: "Resonancia Biosférica", resonance: "7.83 Hz" }
];

const AethelgardNexus: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedNode, setSelectedNode] = useState<LostCity | null>(LOST_CITIES[0]);

  useEffect(() => {
    if (!containerRef.current) return;

    let width = containerRef.current.clientWidth;
    let height = containerRef.current.clientHeight;

    // SCENE
    const scene = new THREE.Scene();

    // CAMERA
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 6;

    // RENDERER
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // AMBIENT LIGHT
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    // DIRECTED LIGHTS (Cyan and Amber for premium sci-fi feel)
    const dirLight1 = new THREE.DirectionalLight(0xf59e0b, 1.2); // Amber
    dirLight1.position.set(5, 5, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x3b82f6, 1.2); // Blue
    dirLight2.position.set(-5, -5, -5);
    scene.add(dirLight2);

    // GLOBE GROUP
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // 1. Core Sphere (Semi-opaque dark ball)
    const coreGeo = new THREE.SphereGeometry(1.8, 64, 64);
    const coreMat = new THREE.MeshPhongMaterial({
      color: 0x090714,
      emissive: 0x221345,
      specular: 0x3b82f6,
      shininess: 30,
      transparent: true,
      opacity: 0.9,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    globeGroup.add(coreMesh);

    // 2. Wireframe Sphere (Quantum web layer)
    const wireGeo = new THREE.SphereGeometry(1.82, 32, 32);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    globeGroup.add(wireMesh);

    // 3. Grid Latitude / Longitude lines
    const gridGeo = new THREE.SphereGeometry(1.84, 12, 12);
    const gridMat = new THREE.MeshBasicMaterial({
      color: 0xd97706,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    });
    const gridMesh = new THREE.Mesh(gridGeo, gridMat);
    globeGroup.add(gridMesh);

    // 4. Add interactive coordinates representing lost cities / mineral treasure points
    const latLngToVector3 = (lat: number, lng: number, radius: number): THREE.Vector3 => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lng + 180) * (Math.PI / 180);

      return new THREE.Vector3(
        -(radius * Math.sin(phi) * Math.sin(theta)),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.cos(theta)
      );
    };

    LOST_CITIES.forEach((city) => {
      // Coordinate pin group
      const pinPos = latLngToVector3(city.lat, city.lng, 1.85);

      // Pulse ring under the pin
      const ringGeo = new THREE.RingGeometry(0.04, 0.08, 16);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.copy(pinPos);
      ringMesh.lookAt(0, 0, 0);
      globeGroup.add(ringMesh);

      // Solid crystal point
      const pointGeo = new THREE.OctahedronGeometry(0.06);
      const pointMat = new THREE.MeshPhongMaterial({
        color: 0xf59e0b,
        emissive: 0xd97706,
        transparent: true,
        opacity: 0.95
      });
      const pointMesh = new THREE.Mesh(pointGeo, pointMat);
      pointMesh.position.copy(pinPos);
      globeGroup.add(pointMesh);
    });

    // STARS BACKGROUND SPACE FIELD
    const starsCount = 1800;
    const starsGeo = new THREE.BufferGeometry();
    const starsPos = new Float32Array(starsCount * 3);

    for (let i = 0; i < starsCount * 3; i += 3) {
      // Random space coordinate outside the globe
      const r = 20 + Math.random() * 80;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      starsPos[i] = r * Math.sin(phi) * Math.sin(theta);
      starsPos[i + 1] = r * Math.cos(phi);
      starsPos[i + 2] = r * Math.sin(phi) * Math.cos(theta);
    }

    starsGeo.setAttribute('position', new THREE.BufferAttribute(starsPos, 3));
    const starsMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.12,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true
    });
    const stars = new THREE.Points(starsGeo, starsMat);
    scene.add(stars);

    // CONTROLS (Using modular import OrbitControls)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = true;
    controls.minDistance = 3;
    controls.maxDistance = 20;

    // ANIMATION LOOP
    const clock = new THREE.Clock();
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);

      // Auto-rotation (subtle)
      globeGroup.rotation.y += 0.002;
      globeGroup.rotation.x += 0.0005;

      // Stars slow rotation
      stars.rotation.y -= 0.0001;

      // Pulse/animate pins
      const elapsed = clock.getElapsedTime();
      globeGroup.children.forEach((child) => {
        if (child instanceof THREE.Mesh && child.geometry instanceof THREE.OctahedronGeometry) {
          child.rotation.y += 0.02;
          child.rotation.x += 0.01;
          const scale = 1 + Math.sin(elapsed * 6) * 0.15;
          child.scale.set(scale, scale, scale);
        }
      });

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    // RESIZE EVENT HANDLER
    const handleResize = () => {
      if (!containerRef.current) return;
      width = containerRef.current.clientWidth;
      height = containerRef.current.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // CLEANUP
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      renderer.dispose();
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="h-[600px] w-full rounded-[32px] bg-black/50 border border-amber-500/10 overflow-hidden relative flex flex-col md:flex-row">
      {/* 3D Viewport on the left */}
      <div ref={containerRef} className="flex-1 h-full min-h-[350px] relative" />

      {/* Control overlay & Info Panel on the right */}
      <div className="w-full md:w-[320px] bg-black/60 border-t md:border-t-0 md:border-l border-amber-500/15 p-6 flex flex-col justify-between backdrop-blur-md relative z-10">
        <div>
          {/* Badge */}
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2 py-0.5 bg-amber-500/10 text-amber-500 text-[8px] font-mono rounded">INSIGHT 3D GLOBE</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[8px] font-mono text-emerald-400 font-bold uppercase tracking-wider">Online</span>
          </div>

          <h3 className="text-xl font-black text-amber-500 tracking-tight font-mono uppercase mb-1">AETHELGARD NEXUS</h3>
          <p className="text-[10px] text-gray-400 mb-6 font-sans">
            Soberanía geofísica activa. Monitoreando resonancia ancestral sobre el tejido continental profundo.
          </p>

          <div className="space-y-4">
            <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block">Canal de Frecuencia</span>
            
            {/* List of Sites */}
            <div className="space-y-2">
              {LOST_CITIES.map((city, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedNode(city)}
                  className={`w-full p-2.5 rounded-xl text-left border text-xs transition-all duration-300 flex items-center justify-between ${
                    selectedNode?.name === city.name
                      ? 'bg-amber-500/10 border-amber-500/30 text-white'
                      : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:border-white/10'
                  }`}
                >
                  <div className="truncate">
                    <p className="font-extrabold tracking-tight truncate">{city.name}</p>
                    <p className="text-[8px] text-gray-500 font-mono">{city.type}</p>
                  </div>
                  <span className="text-[9px] font-mono font-bold text-amber-400">{city.resonance}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Area Dashboard detail */}
        {selectedNode && (
          <div className="mt-6 border-t border-white/5 pt-4 space-y-2 text-xs">
            <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest block">Firma del Enclave Seleccionado</span>
            <div className="bg-white/5 p-3 rounded-xl border border-white/5">
              <span className="text-[9px] text-amber-400 font-black uppercase tracking-wider block font-mono">{selectedNode.name}</span>
              <p className="text-gray-400 text-[10px] mt-1">
                La firma de resonancia ancestral se sitúa en <strong className="text-white">{selectedNode.resonance}</strong> con coordenadas de vector geológico profundo ({selectedNode.lat}°, {selectedNode.lng}°).
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AethelgardNexus;
