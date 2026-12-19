"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import "./GoldenParticles3D.css";

export default function GoldenParticles3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 640;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 7.5;

    // Warm champagne lighting
    const ambientLight = new THREE.AmbientLight(0xfff5e8, 1.4);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xd9b38c, 2.2, 30);
    pointLight.position.set(4, 3, 6);
    scene.add(pointLight);

    // Subtle intertwined 3D champagne wedding rings (floating luxury accent)
    const ringsGroup = new THREE.Group();
    ringsGroup.position.set(-2.35, 1.35, -0.8);

    const ringGeometry = new THREE.TorusGeometry(0.95, 0.022, 24, 96);
    const ringMaterial = new THREE.MeshStandardMaterial({
      color: 0xc6a586,
      metalness: 0.72,
      roughness: 0.28,
      transparent: true,
      opacity: 0.42,
    });

    const ringOne = new THREE.Mesh(ringGeometry, ringMaterial);
    ringOne.rotation.set(0.55, 0.3, 0.15);

    const ringTwo = new THREE.Mesh(ringGeometry, ringMaterial.clone());
    ringTwo.position.set(0.62, -0.22, 0.18);
    ringTwo.rotation.set(-0.48, 0.65, 0.35);

    ringsGroup.add(ringOne, ringTwo);
    scene.add(ringsGroup);

    // Soft floating golden bokeh dust particles
    const particleCount = 68;
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
      speeds[i] = 0.002 + Math.random() * 0.004;
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const particlesMaterial = new THREE.PointsMaterial({
      color: 0xb9916b,
      size: 0.065,
      transparent: true,
      opacity: 0.48,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e: MouseEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 640;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        ringsGroup.rotation.y = elapsed * 0.16 + pointer.x * 0.25;
        ringsGroup.rotation.x = Math.sin(elapsed * 0.35) * 0.12 - pointer.y * 0.18;
        ringsGroup.position.y = 1.35 + Math.sin(elapsed * 0.6) * 0.14;

        const posAttr = particlesGeometry.getAttribute(
          "position"
        ) as THREE.BufferAttribute;
        for (let i = 0; i < particleCount; i++) {
          let y = posAttr.getY(i) + speeds[i];
          if (y > 4.2) y = -4.2;
          posAttr.setY(i, y);
        }
        posAttr.needsUpdate = true;

        particles.rotation.y = elapsed * 0.025 + pointer.x * 0.08;
      }

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("resize", handleResize);

      ringGeometry.dispose();
      ringMaterial.dispose();
      (ringTwo.material as THREE.Material).dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="golden-particles-3d" aria-hidden="true" />;
}
