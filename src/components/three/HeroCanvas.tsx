import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useSmoothScroll } from '../../context/SmoothScrollContext';

interface HeroCanvasProps {
  className?: string;
}

const VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  attribute float aLayer;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uMouse;
  uniform float uScroll;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 pos = position;

    // Gentle organic CNC spark orbital drift (clearly visible on mobile & desktop)
    float angleOffset = uTime * (0.34 + aLayer * 0.16) + aPhase * 0.15;
    float s = sin(angleOffset * 0.55);
    float c = cos(angleOffset * 0.55);

    // Swirling flow along ring plane
    if (aLayer < 0.5) {
      float r = length(pos.xy);
      float theta = atan(pos.y, pos.x) + uTime * 0.24 + uScroll * 0.85;
      float radialPulse = sin(theta * 3.0 - uTime * 1.45 + aPhase) * 0.14;
      pos.x = cos(theta) * (r + radialPulse + uScroll * 1.15);
      pos.y = sin(theta) * (r + radialPulse + uScroll * 1.15);
      pos.z += sin(theta * 2.0 + uTime * 1.2 + aPhase) * 0.24;
    } else {
      // Ambient drifting sparks
      pos.x += sin(uTime * 0.65 + aPhase * 2.1) * 0.34;
      pos.y += cos(uTime * 0.52 + aPhase * 1.7) * 0.28 + mod(uTime * 0.18 + aPhase, 1.6) * 0.42;
      pos.z += (s - c) * 0.22;
      pos *= (1.0 + uScroll * 0.35);
    }

    // Real-time mouse dispersion / subtle parallax
    vec2 mouseWorld = uMouse * vec2(3.6, 2.4);
    vec2 toParticle = pos.xy - mouseWorld;
    float dist = length(toParticle);
    float influence = smoothstep(1.9, 0.0, dist);
    if (dist > 0.001) {
      pos.xy += normalize(toParticle) * influence * (0.34 + aLayer * 0.22);
      pos.z += influence * 0.38;
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float twinkle = 0.72 + 0.28 * sin(uTime * 2.1 + aPhase * 5.0);
    float depthScale = clamp(12.0 / -mvPosition.z, 0.6, 3.2);
    gl_PointSize = aSize * uPixelRatio * depthScale * twinkle;

    vColor = aColor;
    vAlpha = (aLayer < 0.5 ? 0.88 : 0.64) * twinkle * (1.0 - smoothstep(0.55, 1.25, uScroll));
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Hot white-amber core + soft radial glow halo
    float core = smoothstep(0.24, 0.0, d);
    float halo = pow(1.0 - d * 2.0, 2.2);
    vec3 finalColor = mix(vColor, vec3(1.0, 0.96, 0.9), core * 0.58);
    float alpha = (halo * 0.85 + core * 0.35) * vAlpha;

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

export const HeroCanvas: React.FC<HeroCanvasProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYRef } = useSmoothScroll();
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialAspect = width / Math.max(height, 1);
    const camera = new THREE.PerspectiveCamera(48, initialAspect, 0.1, 100);
    // Pull camera back dynamically on narrow portrait mobile screens so the full 3D spark ring fits cleanly
    const computeCameraZ = (aspect: number) =>
      aspect < 0.85 ? Math.min(11.6, Math.max(8.4, 6.9 / Math.max(aspect * 1.05, 0.58))) : 7.2;
    camera.position.set(0, 0, computeCameraZ(initialAspect));

    const group = new THREE.Group();
    // Editorial offset on desktop; centered slightly upper on portrait mobile
    group.position.set(width >= 1024 ? 0.95 : 0.0, width < 768 ? 0.35 : 0.12, 0);
    group.rotation.set(0.32, -0.22, -0.14);
    scene.add(group);

    // 1. Procedural luminous swirling amber/steel particle ring + ambient CNC spark field
    const ringCount = 1350;
    const fieldCount = 480;
    const totalCount = ringCount + fieldCount;

    const positions = new Float32Array(totalCount * 3);
    const colors = new Float32Array(totalCount * 3);
    const sizes = new Float32Array(totalCount);
    const phases = new Float32Array(totalCount);
    const layers = new Float32Array(totalCount);

    const amberPrimary = new THREE.Color('#E86A28');
    const amberLight = new THREE.Color('#F28C48');
    const steelSilver = new THREE.Color('#D4D4D8');
    const hotSteel = new THREE.Color('#F5F5F4');

    for (let i = 0; i < totalCount; i++) {
      const i3 = i * 3;
      const isRing = i < ringCount;

      if (isRing) {
        const theta = (i / ringCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.18;
        // Band distribution around a luminous CNC cutting ring
        const bandSpread = (Math.random() - 0.5) * (Math.random() < 0.72 ? 0.55 : 1.35);
        const radius = 2.48 + bandSpread;
        const zThickness = (Math.random() - 0.5) * 0.65;

        positions[i3] = Math.cos(theta) * radius;
        positions[i3 + 1] = Math.sin(theta) * radius * 0.86;
        positions[i3 + 2] = zThickness + Math.sin(theta * 2.0) * 0.3;

        // Color balance: luminous sparks (#E86A28/#F28C48) intertwined with brushed silver (#D4D4D8)
        const rColor = Math.random();
        const col =
          rColor < 0.36
            ? amberPrimary
            : rColor < 0.62
              ? amberLight
              : rColor < 0.88
                ? steelSilver
                : hotSteel;

        colors[i3] = col.r;
        colors[i3 + 1] = col.g;
        colors[i3 + 2] = col.b;

        sizes[i] = 2.4 + Math.random() * 4.4;
        phases[i] = Math.random() * Math.PI * 2;
        layers[i] = 0;
      } else {
        // Wide ambient welding/steel dust sparks
        const spreadX = (Math.random() - 0.5) * 11.5;
        const spreadY = (Math.random() - 0.5) * 6.8;
        const spreadZ = (Math.random() - 0.5) * 4.6;

        positions[i3] = spreadX;
        positions[i3 + 1] = spreadY;
        positions[i3 + 2] = spreadZ;

        const rColor = Math.random();
        const col = rColor < 0.45 ? steelSilver : rColor < 0.8 ? amberLight : amberPrimary;

        colors[i3] = col.r;
        colors[i3 + 1] = col.g;
        colors[i3 + 2] = col.b;

        sizes[i] = 1.6 + Math.random() * 2.9;
        phases[i] = Math.random() * Math.PI * 2;
        layers[i] = 1;
      }
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    particleGeometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    particleGeometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    particleGeometry.setAttribute('aLayer', new THREE.BufferAttribute(layers, 1));

    const particleMaterial = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uScroll: { value: 0 },
      },
    });

    const points = new THREE.Points(particleGeometry, particleMaterial);
    group.add(points);

    // 2. Crisp architectural orbital CAD hairline rings
    const createHairlineEllipse = (rx: number, ry: number, segments: number) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i < segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * rx, Math.sin(a) * ry, 0));
      }
      return new THREE.BufferGeometry().setFromPoints(pts);
    };

    const outerRingGeo = createHairlineEllipse(2.92, 2.52, 128);
    const outerRingMat = new THREE.LineBasicMaterial({
      color: 0xd4d4d8,
      transparent: true,
      opacity: 0.16,
    });
    const outerRing = new THREE.LineLoop(outerRingGeo, outerRingMat);
    outerRing.rotation.set(0.16, -0.18, 0.08);
    group.add(outerRing);

    const innerRingGeo = createHairlineEllipse(2.05, 1.78, 128);
    const innerRingMat = new THREE.LineBasicMaterial({
      color: 0xe86a28,
      transparent: true,
      opacity: 0.24,
    });
    const innerRing = new THREE.LineLoop(innerRingGeo, innerRingMat);
    innerRing.rotation.set(-0.22, 0.28, -0.12);
    group.add(innerRing);

    // Mouse + visibility tracking
    const targetMouse = new THREE.Vector2(0, 0);
    const currentMouse = new THREE.Vector2(0, 0);
    let isVisible = true;
    let rafId = 0;
    const clock = new THREE.Clock();

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetMouse.set(Math.max(-1, Math.min(1, nx)), Math.max(-1, Math.min(1, ny)));
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((touch.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((touch.clientY - rect.top) / rect.height) * 2 - 1);
      targetMouse.set(Math.max(-1, Math.min(1, nx)), Math.max(-1, Math.min(1, ny)));
    };

    const handleResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const aspect = w / Math.max(h, 1);
      camera.aspect = aspect;
      camera.position.z = computeCameraZ(aspect);
      camera.updateProjectionMatrix();
      const nextDpr = Math.min(window.devicePixelRatio || 1, 1.5);
      renderer.setPixelRatio(nextDpr);
      renderer.setSize(w, h);
      particleMaterial.uniforms.uPixelRatio.value = nextDpr;
      group.position.x = w >= 1024 ? 0.95 : 0.0;
      group.position.y = w < 768 ? 0.35 : 0.12;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('resize', handleResize);

    // Render initial frame immediately
    renderer.render(scene, camera);

    // Use calm 40% speed when OS "Reduce Motion" is enabled rather than freezing completely
    const speedFactor = reducedMotion ? 0.4 : 1.0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime() * speedFactor;
      const heroHeight = Math.max(container.clientHeight, window.innerHeight, 1);
      const heroScroll = Math.min(Math.max(scrollYRef.current / heroHeight, 0), 1.3);

      currentMouse.lerp(targetMouse, 0.06);

      particleMaterial.uniforms.uTime.value = elapsed;
      particleMaterial.uniforms.uMouse.value.copy(currentMouse);
      particleMaterial.uniforms.uScroll.value = heroScroll;

      // Smooth responsive 3D inclination + clearly visible autonomous 3D sway on mobile
      const autoSwayX = Math.sin(elapsed * 0.7) * (reducedMotion ? 0.05 : 0.18);
      const autoSwayY = Math.cos(elapsed * 0.55) * (reducedMotion ? 0.06 : 0.24);
      group.rotation.x = 0.32 + currentMouse.y * 0.16 + autoSwayX + heroScroll * 0.25;
      group.rotation.y = -0.22 + currentMouse.x * 0.24 + autoSwayY + elapsed * 0.11;
      group.rotation.z = -0.14 - heroScroll * 0.18;

      outerRing.rotation.z = 0.08 + elapsed * 0.22;
      innerRing.rotation.z = -0.12 - elapsed * 0.3;

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);
      particleGeometry.dispose();
      particleMaterial.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion, scrollYRef]);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none overflow-hidden ${className}`}
      >
        <div className="absolute right-[8%] top-[18%] h-[460px] w-[460px] rounded-full border border-[#E86A28]/30 bg-[radial-gradient(circle,rgba(232,106,40,0.18)_0%,rgba(212,212,216,0.06)_48%,transparent_72%)] blur-[1px]" />
        <div className="absolute right-[13%] top-[24%] h-[340px] w-[340px] rounded-full border border-white/15" />
      </div>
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
