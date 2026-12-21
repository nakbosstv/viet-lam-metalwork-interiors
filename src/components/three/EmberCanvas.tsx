import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface EmberCanvasProps {
  className?: string;
}

const EMBER_VERT = /* glsl */ `
  attribute float aSize;
  attribute float aSpeed;
  attribute float aOffset;
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uMouse;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 pos = position;

    // Gentle upward rising ember drift with sinusoidal curl
    float cycle = fract((pos.y + 4.0) / 8.0 + uTime * aSpeed * 0.095 + aOffset);
    pos.y = cycle * 8.0 - 4.0;
    pos.x += sin(uTime * 0.75 + aOffset * 12.0 + pos.y * 0.65) * 0.42 + uMouse.x * 0.25;
    pos.z += cos(uTime * 0.55 + aOffset * 9.0) * 0.22;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float fadeEnds = smoothstep(0.0, 0.16, cycle) * (1.0 - smoothstep(0.75, 1.0, cycle));
    float flicker = 0.68 + 0.32 * sin(uTime * 2.4 + aOffset * 20.0);

    gl_PointSize = aSize * uPixelRatio * clamp(9.0 / -mvPos.z, 0.6, 2.5);
    vColor = aColor;
    vAlpha = fadeEnds * flicker * 0.68;
  }
`;

const EMBER_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;
    float glow = pow(1.0 - d * 2.0, 2.4);
    gl_FragColor = vec4(vColor, glow * vAlpha);
  }
`;

export const EmberCanvas: React.FC<EmberCanvasProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 680;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / Math.max(height, 1), 0.1, 60);
    camera.position.set(0, 0, 6.2);

    const count = 240;
    const isNarrow = width < 768;
    const spreadXRange = isNarrow ? 7.2 : 14;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const speeds = new Float32Array(count);
    const offsets = new Float32Array(count);

    const spark = new THREE.Color('#E86A28');
    const sparkLight = new THREE.Color('#F28C48');
    const silver = new THREE.Color('#A1A1AA');

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * spreadXRange;
      positions[i3 + 1] = (Math.random() - 0.5) * 8;
      positions[i3 + 2] = (Math.random() - 0.5) * 4;

      const r = Math.random();
      const c = r < 0.5 ? spark : r < 0.8 ? sparkLight : silver;
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;

      sizes[i] = (isNarrow ? 2.8 : 2.0) + Math.random() * 4.2;
      speeds[i] = 0.55 + Math.random() * 1.15;
      offsets[i] = Math.random();
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    geometry.setAttribute('aOffset', new THREE.BufferAttribute(offsets, 1));

    const material = new THREE.ShaderMaterial({
      vertexShader: EMBER_VERT,
      fragmentShader: EMBER_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
        uMouse: { value: new THREE.Vector2(0, 0) },
      },
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const targetMouse = new THREE.Vector2(0, 0);
    const currentMouse = new THREE.Vector2(0, 0);
    let isVisible = false;
    let rafId = 0;
    const clock = new THREE.Clock();

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = -(e.clientY / Math.max(window.innerHeight, 1)) * 2 + 1;
      targetMouse.set(nx, ny);
    };

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 680;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      const nextDpr = Math.min(window.devicePixelRatio || 1, 1.5);
      renderer.setPixelRatio(nextDpr);
      renderer.setSize(w, h);
      material.uniforms.uPixelRatio.value = nextDpr;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.01, rootMargin: '160px 0px' }
    );
    observer.observe(container);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    renderer.render(scene, camera);

    const speedFactor = reducedMotion ? 0.4 : 1.0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;
      currentMouse.lerp(targetMouse, 0.05);
      material.uniforms.uTime.value = clock.getElapsedTime() * speedFactor;
      material.uniforms.uMouse.value.copy(currentMouse);
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none bg-[radial-gradient(ellipse_at_75%_85%,rgba(232,106,40,0.14),transparent_60%)] ${className}`}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
};
