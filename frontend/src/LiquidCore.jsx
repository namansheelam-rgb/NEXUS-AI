import './components/LiquidCore/LiquidCore.css';
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { MarchingCubes } from 'three/addons/objects/MarchingCubes.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export default function LiquidCore() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.z = 3.3;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Procedural studio environment for realistic metallic reflections.
   const pmremGenerator = new THREE.PMREMGenerator(renderer);
   const roomEnvironment = new RoomEnvironment();
   const environmentTarget = pmremGenerator.fromScene(roomEnvironment, 0.04);

   scene.environment = environmentTarget.texture;

   roomEnvironment.dispose();
   pmremGenerator.dispose();

    // Metallic lighting.
    scene.add(new THREE.AmbientLight(0xffffff, 1.1));

    const keyLight = new THREE.DirectionalLight(0xffffff, 4);
    keyLight.position.set(-3, 4, 5);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0xb9c9df, 25, 8);
    fillLight.position.set(3, 1, 2);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffffff, 20, 8);
    rimLight.position.set(-2, -3, -2);
    scene.add(rimLight);

    // One continuous metaball surface.
    const material = new THREE.MeshPhysicalMaterial({
      color: 0xe0e5ec,
      metalness: 0.92,
      roughness: 0.14,
      clearcoat: 1,
      clearcoatRoughness: 0.06
    });

    const liquid = new MarchingCubes(
      32,
      material,
      false,
      false,
      12000
    );

    liquid.isolation = 80;
    liquid.scale.setScalar(1.35);
    scene.add(liquid);

    const COUNT = 24;

    // Fibonacci distribution creates a rounded starting mass.
    function spherePattern() {
      const points = [];

      for (let i = 0; i < COUNT; i++) {
        const y = 1 - (i / (COUNT - 1)) * 2;
        const radius = Math.sqrt(1 - y * y);
        const angle = i * Math.PI * (3 - Math.sqrt(5));

        points.push([
          0.5 + Math.cos(angle) * radius * 0.23,
          0.5 + y * 0.23,
          0.5 + Math.sin(angle) * radius * 0.23
        ]);
      }

      return points;
    }

    function torusPattern() {
      return Array.from({ length: COUNT }, (_, i) => {
        const angle = (i / COUNT) * Math.PI * 2;
        const minor = (i % 4) * 0.035;

        return [
          0.5 + Math.cos(angle) * (0.22 + minor),
          0.5 + Math.sin(angle) * (0.22 + minor),
          0.5 + Math.sin(angle * 3) * 0.07
        ];
      });
    }

    function cubePattern() {
      return Array.from({ length: COUNT }, (_, i) => {
        const x = ((i * 7) % 3) - 1;
        const y = ((i * 5) % 3) - 1;
        const z = ((i * 11) % 3) - 1;

        return [
          0.5 + x * 0.2,
          0.5 + y * 0.2,
          0.5 + z * 0.2
        ];
      });
    }

    function helixPattern() {
      return Array.from({ length: COUNT }, (_, i) => {
        const t = i / (COUNT - 1);
        const angle = t * Math.PI * 4;

        return [
          0.5 + Math.cos(angle) * 0.2,
          0.5 + (t - 0.5) * 0.48,
          0.5 + Math.sin(angle) * 0.2
        ];
      });
    }

    function flowerPattern() {
      return Array.from({ length: COUNT }, (_, i) => {
        const angle = (i / COUNT) * Math.PI * 2;
        const radius = 0.16 + 0.09 * Math.cos(angle * 5);

        return [
          0.5 + Math.cos(angle) * radius,
          0.5 + Math.sin(angle) * radius,
          0.5 + Math.sin(angle * 5) * 0.09
        ];
      });
    }

    function wavePattern() {
      return Array.from({ length: COUNT }, (_, i) => {
        const t = i / (COUNT - 1);

        return [
          0.5 + (t - 0.5) * 0.48,
          0.5 + Math.sin(t * Math.PI * 3) * 0.18,
          0.5 + Math.cos(t * Math.PI * 2) * 0.12
        ];
      });
    }

    const patterns = [
      spherePattern(),
      torusPattern(),
      cubePattern(),
      helixPattern(),
      flowerPattern(),
      wavePattern()
    ];

    const clock = new THREE.Clock();

    let animationFrame;
    let lastUpdate = 0;

    function smoothStep(t) {
      return t * t * (3 - 2 * t);
    }

    function animate() {
      animationFrame = requestAnimationFrame(animate);

      const time = clock.getElapsedTime();

      // Slowly rotate the entire liquid object.
      liquid.rotation.y = time * 0.13;
      liquid.rotation.x = Math.sin(time * 0.18) * 0.16;
      liquid.rotation.z = Math.cos(time * 0.14) * 0.1;

      // Update the expensive metaball surface at about 30 FPS.
      if (time - lastUpdate > 1 / 30) {
        lastUpdate = time;

        const cycleLength = 7;
        const phase = time / cycleLength;
        const current = Math.floor(phase) % patterns.length;
        const next = (current + 1) % patterns.length;

        const blend = smoothStep(phase - Math.floor(phase));

        const from = patterns[current];
        const to = patterns[next];

        liquid.reset();

        for (let i = 0; i < COUNT; i++) {
          const a = from[i];
          const b = to[i];

          const x = THREE.MathUtils.lerp(a[0], b[0], blend);
          const y = THREE.MathUtils.lerp(a[1], b[1], blend);
          const z = THREE.MathUtils.lerp(a[2], b[2], blend);

          // Gentle continuous motion prevents rigid transitions.
          const movement = Math.sin(time * 0.7 + i * 1.8) * 0.012;

          liquid.addBall(
            x + movement,
            y + movement * 0.6,
            z - movement,
            0.75,
            12
          );
        }

        liquid.update();
      }

      renderer.render(scene, camera);
    }

    function resize() {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    }

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();

    animate();

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();

      scene.remove(liquid);
      scene.environment = null;
      environmentTarget.dispose();
      liquid.geometry.dispose();
      material.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="liquid-core-layer" />;
}
