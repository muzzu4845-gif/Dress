import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { FiMove } from 'react-icons/fi';

const FABRIC_FINISHES = [
  {
    id: 'linen',
    label: 'Raw Linen',
    swatch: '#efe7d8',
    color: 0xf0e7d6,
    sheen: 0xfbf8f1,
    roughness: 0.44,
    metalness: 0.06,
    rimColor: 0xc5a059
  },
  {
    id: 'terracotta',
    label: 'Terracotta Clay',
    swatch: '#b85334',
    color: 0xb85334,
    sheen: 0xe2977d,
    roughness: 0.48,
    metalness: 0.08,
    rimColor: 0xf4cfa8
  },
  {
    id: 'obsidian',
    label: 'Obsidian Ink',
    swatch: '#1c1b1a',
    color: 0x1c1b1a,
    sheen: 0x5c5346,
    roughness: 0.34,
    metalness: 0.16,
    rimColor: 0xd9b976
  }
];

const Atelier3DStage = () => {
  const containerRef = useRef(null);
  const materialRef = useRef(null);
  const rimLightRef = useRef(null);
  const [activeFinish, setActiveFinish] = useState('linen');
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const finish = FABRIC_FINISHES.find((f) => f.id === activeFinish);
    if (!finish || !materialRef.current) return;

    materialRef.current.color.setHex(finish.color);
    materialRef.current.sheenColor.setHex(finish.sheen);
    materialRef.current.roughness = finish.roughness;
    materialRef.current.metalness = finish.metalness;
    materialRef.current.needsUpdate = true;

    if (rimLightRef.current) {
      rimLightRef.current.color.setHex(finish.rimColor);
    }
  }, [activeFinish]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setWebglReady(false);
      return;
    }

    const probeCanvas = document.createElement('canvas');
    const hasWebGL = Boolean(
      probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl')
    );
    if (!hasWebGL) {
      setWebglReady(false);
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 560;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 6.2);

    const ambientLight = new THREE.AmbientLight(0xfff8ee, 0.95);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.2);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe9dfd0, 1.0);
    fillLight.position.set(-4, -2, 3);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xc5a059, 4.5, 16);
    rimLight.position.set(-2.6, 2.4, 2.8);
    scene.add(rimLight);
    rimLightRef.current = rimLight;

    const group = new THREE.Group();
    scene.add(group);

    const fabricGeometry = new THREE.TorusKnotGeometry(1.12, 0.34, 180, 32, 2, 3);
    const fabricMaterial = new THREE.MeshPhysicalMaterial({
      color: FABRIC_FINISHES[0].color,
      roughness: FABRIC_FINISHES[0].roughness,
      metalness: FABRIC_FINISHES[0].metalness,
      sheen: 0.85,
      sheenRoughness: 0.5,
      sheenColor: new THREE.Color(FABRIC_FINISHES[0].sheen),
      clearcoat: 0.12,
      clearcoatRoughness: 0.6
    });
    materialRef.current = fabricMaterial;

    const sculptureMesh = new THREE.Mesh(fabricGeometry, fabricMaterial);
    group.add(sculptureMesh);

    const ringGeoOuter = new THREE.TorusGeometry(2.05, 0.016, 16, 120);
    const ringMatGold = new THREE.MeshStandardMaterial({
      color: 0xc5a059,
      metalness: 0.82,
      roughness: 0.28
    });
    const outerRing = new THREE.Mesh(ringGeoOuter, ringMatGold);
    outerRing.rotation.x = Math.PI * 0.34;
    outerRing.rotation.y = Math.PI * 0.14;
    group.add(outerRing);

    const ringGeoInner = new THREE.TorusGeometry(1.74, 0.011, 16, 100);
    const ringMatDark = new THREE.MeshStandardMaterial({
      color: 0x3b3732,
      metalness: 0.65,
      roughness: 0.35
    });
    const innerRing = new THREE.Mesh(ringGeoInner, ringMatDark);
    innerRing.rotation.x = -Math.PI * 0.28;
    innerRing.rotation.y = -Math.PI * 0.22;
    group.add(innerRing);

    const particleCount = 65;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.1 + Math.random() * 1.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xc5a059,
      size: 0.038,
      transparent: true,
      opacity: 0.65
    });
    const dustPoints = new THREE.Points(particleGeo, particleMat);
    group.add(dustPoints);

    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetRotX = 0.18;
    let targetRotY = -0.35;
    let pointerOffsetX = 0;
    let pointerOffsetY = 0;
    let isVisible = true;
    let frameId = null;

    const handlePointerDown = (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      container.style.cursor = 'grabbing';
    };

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      pointerOffsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.45;
      pointerOffsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.35;

      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      targetRotY += dx * 0.0085;
      targetRotX += dy * 0.0065;
      targetRotX = Math.max(-1.1, Math.min(1.1, targetRotX));
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const handlePointerUp = () => {
      isDragging = false;
      container.style.cursor = 'grab';
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nextW = entry.contentRect.width;
        const nextH = entry.contentRect.height;
        if (nextW > 0 && nextH > 0) {
          camera.aspect = nextW / nextH;
          camera.updateProjectionMatrix();
          renderer.setSize(nextW, nextH);
        }
      }
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !frameId && !document.hidden) {
          frameId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const clock = new THREE.Clock();

    const animate = () => {
      if (!isVisible || document.hidden) {
        frameId = null;
        return;
      }

      const elapsed = clock.getElapsedTime();

      if (!isDragging) {
        targetRotY += 0.0028;
      }

      group.rotation.y += (targetRotY + pointerOffsetX - group.rotation.y) * 0.06;
      group.rotation.x += (targetRotX + pointerOffsetY - group.rotation.x) * 0.06;
      group.position.y = Math.sin(elapsed * 1.15) * 0.08;

      outerRing.rotation.z = elapsed * 0.16;
      innerRing.rotation.z = -elapsed * 0.22;
      dustPoints.rotation.y = elapsed * 0.06;

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    const handleVisibility = () => {
      if (!document.hidden && isVisible && !frameId) {
        frameId = requestAnimationFrame(animate);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    frameId = requestAnimationFrame(animate);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      domEl.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);

      fabricGeometry.dispose();
      fabricMaterial.dispose();
      ringGeoOuter.dispose();
      ringMatGold.dispose();
      ringGeoInner.dispose();
      ringMatDark.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, []);

  const currentFinish = FABRIC_FINISHES.find((f) => f.id === activeFinish);

  return (
    <div className="atelier-3d-stage">
      <div className="stage-backdrop-glow" aria-hidden="true"></div>

      {webglReady ? (
        <div
          ref={containerRef}
          className="stage-canvas-host"
          role="img"
          aria-label={`Interactive 3D woven atelier form in ${currentFinish?.label || 'Raw Linen'}. Drag to rotate.`}
        />
      ) : (
        <div className="stage-fallback-frame">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=900&auto=format&fit=crop"
            alt="STYLEHUB minimalist organic apparel collection"
            className="stage-fallback-img"
          />
        </div>
      )}

      <div className="stage-hud-bottom">
        <div className="stage-drag-hint">
          <FiMove size={14} aria-hidden="true" />
          <span>{webglReady ? 'Drag to rotate 3D form' : 'Autumn / Winter Essentials'}</span>
        </div>

        {webglReady && (
          <div className="stage-swatch-bar" role="group" aria-label="Fabric finish in 3D preview">
            {FABRIC_FINISHES.map((finish) => (
              <button
                key={finish.id}
                type="button"
                className={`stage-swatch-btn ${activeFinish === finish.id ? 'active' : ''}`}
                onClick={() => setActiveFinish(finish.id)}
                title={finish.label}
                aria-pressed={activeFinish === finish.id}
              >
                <span
                  className="swatch-dot"
                  style={{ backgroundColor: finish.swatch }}
                  aria-hidden="true"
                />
                <span className="swatch-name">{finish.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Atelier3DStage;

