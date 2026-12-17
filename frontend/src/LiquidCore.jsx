
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function LiquidCore() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      40,
      1,
      0.1,
      100
    );
    camera.position.z = 3.4;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'low-power'
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 1.5)
    );
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const uniforms = {
      uTime: { value: 0 }
    };

    const geometry = new THREE.SphereGeometry(1, 96, 96);

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `
        uniform float uTime;
        varying vec3 vNormal;
        varying vec3 vPosition;

        void main() {
          vec3 p = position;

          float wave1 = sin(p.x * 5.0 + uTime * 0.65)
                      * sin(p.y * 4.0 - uTime * 0.45);

          float wave2 = sin(p.z * 7.0 + uTime * 0.35)
                      * cos(p.x * 4.0 + uTime * 0.3);

          float wave3 = sin((p.x + p.y + p.z) * 6.0
                      - uTime * 0.5);

          float displacement =
            (wave1 * 0.035 + wave2 * 0.025 + wave3 * 0.018);

          p += normal * displacement;

          vNormal = normalize(normalMatrix * normal);
          vPosition = p;

          gl_Position = projectionMatrix *
                        modelViewMatrix *
                        vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec3 vNormal;
        varying vec3 vPosition;

        void main() {
          vec3 n = normalize(vNormal);
          vec3 viewDir = normalize(-vPosition);

          float fresnel = pow(
            1.0 - max(dot(n, viewDir), 0.0),
            2.2
          );

          float bands = sin(
            n.x * 8.0 + n.y * 5.0 +
            n.z * 7.0 + uTime * 0.45
          );

          float highlight = pow(
            max(dot(n, normalize(vec3(-0.5, 0.8, 1.0))), 0.0),
            7.0
          );

          float reflection = smoothstep(-0.5, 0.9, bands);

          vec3 darkMetal = vec3(0.12, 0.14, 0.17);
          vec3 silver = vec3(0.72, 0.77, 0.83);
          vec3 brightMetal = vec3(0.96, 0.98, 1.0);

          vec3 color = mix(darkMetal, silver, reflection * 0.85);
          color = mix(color, brightMetal, highlight * 0.8);
          color += vec3(0.35, 0.42, 0.52) * fresnel * 0.55;

          float alpha = 0.72 + fresnel * 0.25;

          gl_FragColor = vec4(color, alpha);
        }
      `,
      transparent: true,
      depthWrite: false
    });

    const sphere = new THREE.Mesh(geometry, material);
sphere.scale.setScalar(0.62);
scene.add(sphere);

// Satellite blobs
const satellites = [
  { radius: 1.02, size: 0.15, speed: 0.42, phase: 0.4, tilt: 0.5 },
  { radius: 1.18, size: 0.105, speed: -0.31, phase: 2.5, tilt: 1.1 },
  { radius: 0.92, size: 0.12, speed: 0.25, phase: 4.4, tilt: 1.8 }
].map((config) => {
  const blob = new THREE.Mesh(geometry, material);
  blob.scale.setScalar(config.size);
  scene.add(blob);

  return { ...config, blob };
});

    let animationFrame;
    let running = true;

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

    const clock = new THREE.Clock();

    function animate() {
      if (!running) return;

      animationFrame = requestAnimationFrame(animate);

      uniforms.uTime.value = clock.getElapsedTime();

      
sphere.rotation.y += 0.0018;
sphere.rotation.x += 0.0007;

// Organic satellite movement
const time = clock.getElapsedTime();

satellites.forEach((satellite, index) => {
  const angle = time * satellite.speed + satellite.phase;

  const drift = Math.sin(time * 0.7 + index * 2.1) * 0.12;
  const radius = satellite.radius + drift;

  satellite.blob.position.set(
    Math.cos(angle) * radius,
    Math.sin(angle * 0.83 + satellite.tilt) * radius * 0.55,
    Math.sin(angle + satellite.tilt) * radius * 0.65
  );

  satellite.blob.rotation.x += 0.008;
  satellite.blob.rotation.y += 0.012;
});

renderer.render(scene, camera);

    }

    animate();

    return () => {
      running = false;
      cancelAnimationFrame(animationFrame);
      observer.disconnect();

      geometry.dispose();
      material.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="liquid-core-layer" />;
}
