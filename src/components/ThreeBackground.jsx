"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // --- Scene Setup ---
    const scene = new THREE.Scene();

    // Ambient fog for premium depth
    scene.fog = new THREE.FogExp2("#030712", 0.015);

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 50;

    const renderer = new THREE.WebGLRenderer({
      canvas: containerRef.current,
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    // --- Generate Glowing Particle Texture ---
    const createParticleTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext("2d");

      if (ctx) {
        const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
        gradient.addColorStop(0.2, "rgba(59, 130, 246, 0.8)"); // blue glow
        gradient.addColorStop(0.6, "rgba(6, 182, 212, 0.15)"); // cyan glow
        gradient.addColorStop(1, "rgba(0, 0, 0, 0)"); // transparent edge

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 64, 64);
      }

      return new THREE.CanvasTexture(canvas);
    };

    const particleTexture = createParticleTexture();

    // --- Particle Setup ---
    const particlesCount = window.innerWidth < 768 ? 100 : 250; // Optimized for mobile
    const positions = new Float32Array(particlesCount * 3);
    const speeds = new Float32Array(particlesCount);
    const angles = new Float32Array(particlesCount);

    for (let i = 0; i < particlesCount; i++) {
      // Spread particles in a 3D box
      positions[i * 3] = (Math.random() - 0.5) * 120; // x
      positions[i * 3 + 1] = (Math.random() - 0.5) * 120; // y
      positions[i * 3 + 2] = (Math.random() - 0.5) * 80; // z

      speeds[i] = 0.02 + Math.random() * 0.05;
      angles[i] = Math.random() * Math.PI * 2;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      size: window.innerWidth < 768 ? 1.5 : 2.5,
      map: particleTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.8,
    });

    const particleSystem = new THREE.Points(geometry, material);
    scene.add(particleSystem);

    // --- Interaction State ---
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleMouseMove = (event) => {
      mouse.targetX = (event.clientX / window.innerWidth - 0.5) * 15;
      mouse.targetY = -(event.clientY / window.innerHeight - 0.5) * 15;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // --- Resize Handler ---
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    // --- Animation Loop ---
    let animationFrameId;
    const posArr = geometry.attributes.position.array;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Smooth mouse parallax movement
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      camera.position.x = mouse.x;
      camera.position.y = mouse.y;
      camera.lookAt(scene.position);

      // Rotate particle system slowly
      particleSystem.rotation.y += 0.0003;
      particleSystem.rotation.x += 0.0001;

      // Animate individual particles (slow drift)
      for (let i = 0; i < particlesCount; i++) {
        angles[i] += 0.001;
        // Slowly float up/down
        posArr[i * 3 + 1] += Math.sin(angles[i]) * 0.005;
        // Reset if particles go outside boundary
        if (posArr[i * 3 + 1] > 60) posArr[i * 3 + 1] = -60;
        if (posArr[i * 3 + 1] < -60) posArr[i * 3 + 1] = 60;
      }
      geometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // --- Clean Up ---
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);

      // Dispose resources
      geometry.dispose();
      material.dispose();
      particleTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={containerRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -1,
        pointerEvents: "none",
        background: "radial-gradient(circle at 50% 50%, #07122b 0%, #020617 100%)",
      }}
    />
  );
}
