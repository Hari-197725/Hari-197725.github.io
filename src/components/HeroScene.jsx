import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroScene({ isDark }) {
  const containerRef = useRef(null);
  const materialsRef = useRef({ wire: null, inner: null, particles: null });

  // Update Three.js mesh & particle colors cleanly on Light/Dark mode switch
  useEffect(() => {
    const { wire, inner, particles } = materialsRef.current;
    if (wire) {
      wire.color.setHex(isDark ? 0x818cf8 : 0x4f46e5);
      wire.opacity = isDark ? 0.34 : 0.24;
    }
    if (inner) {
      inner.color.setHex(isDark ? 0x38bdf8 : 0x0284c7);
      inner.opacity = isDark ? 0.22 : 0.18;
    }
    if (particles) {
      particles.color.setHex(isDark ? 0xa5b4fc : 0x4338ca);
      particles.opacity = isDark ? 0.55 : 0.4;
    }
  }, [isDark]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: window.innerWidth >= 768,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    const isMobile = window.innerWidth < 768;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 560;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5));
    renderer.setSize(width, height);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = isMobile ? 6.2 : 5.2;

    const group = new THREE.Group();
    group.position.x = isMobile ? 0 : 1.35;
    scene.add(group);

    // Outer wireframe icosahedron
    const outerGeo = new THREE.IcosahedronGeometry(isMobile ? 1.45 : 1.75, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x818cf8 : 0x4f46e5,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.34 : 0.24,
    });
    const outerMesh = new THREE.Mesh(outerGeo, wireMat);
    group.add(outerMesh);

    // Inner core wireframe (desktop/tablet only for lightweight mobile rendering)
    let innerGeo = null;
    let innerMat = null;
    let innerMesh = null;
    if (!isMobile) {
      innerGeo = new THREE.OctahedronGeometry(0.95, 0);
      innerMat = new THREE.MeshBasicMaterial({
        color: isDark ? 0x38bdf8 : 0x0284c7,
        wireframe: true,
        transparent: true,
        opacity: isDark ? 0.22 : 0.18,
      });
      innerMesh = new THREE.Mesh(innerGeo, innerMat);
      group.add(innerMesh);
    }

    // Subtle floating particle field
    const particleCount = isMobile ? 45 : 120;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 9;
      positions[i3 + 1] = (Math.random() - 0.5) * 6;
      positions[i3 + 2] = (Math.random() - 0.5) * 5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: isDark ? 0xa5b4fc : 0x4338ca,
      size: isMobile ? 0.035 : 0.04,
      transparent: true,
      opacity: isDark ? 0.55 : 0.4,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    materialsRef.current = {
      wire: wireMat,
      inner: innerMat,
      particles: particleMat,
    };

    const targetRotation = { x: 0, y: 0 };
    const handleMouseMove = (event) => {
      if (isMobile || prefersReducedMotion) return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      targetRotation.y = nx * 0.35;
      targetRotation.x = ny * 0.25;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    let animationFrameId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        outerMesh.rotation.y = elapsed * 0.18 + targetRotation.y;
        outerMesh.rotation.x = elapsed * 0.11 + targetRotation.x;

        if (innerMesh) {
          innerMesh.rotation.y = -elapsed * 0.24 - targetRotation.y * 0.6;
          innerMesh.rotation.z = elapsed * 0.16;
        }

        particles.rotation.y = elapsed * 0.03 + targetRotation.y * 0.15;
        particles.rotation.x = targetRotation.x * 0.1;
      }

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      outerGeo.dispose();
      wireMat.dispose();
      if (innerGeo) innerGeo.dispose();
      if (innerMat) innerMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      materialsRef.current = { wire: null, inner: null, particles: null };
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-90"
    />
  );
}
