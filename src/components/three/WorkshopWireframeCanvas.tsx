import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface WorkshopWireframeCanvasProps {
  className?: string;
}

export const WorkshopWireframeCanvas: React.FC<WorkshopWireframeCanvasProps> = ({
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [webglFailed, setWebglFailed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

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

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 560;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initAspect = width / Math.max(height, 1);
    const camera = new THREE.PerspectiveCamera(36, initAspect, 0.1, 100);
    const getCamZ = (aspect: number) => (aspect < 1 ? Math.min(11.4, 8.6 / Math.max(aspect, 0.72)) : 8.6);
    camera.position.set(0.4, 1.65, getCamZ(initAspect));
    camera.lookAt(0, 0.15, 0);

    const root = new THREE.Group();
    root.position.set(0, -0.35, 0);
    scene.add(root);

    // Track disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const darkSteelLineMat = new THREE.LineBasicMaterial({
      color: 0x141418,
      transparent: true,
      opacity: 0.82,
    });
    const secondaryTrussMat = new THREE.LineBasicMaterial({
      color: 0x52525b,
      transparent: true,
      opacity: 0.45,
    });
    const amberWeldMat = new THREE.LineBasicMaterial({
      color: 0xe86a28,
      transparent: true,
      opacity: 0.9,
    });
    const gridDatumMat = new THREE.LineBasicMaterial({
      color: 0xa1a1aa,
      transparent: true,
      opacity: 0.25,
    });
    const nodeDotMat = new THREE.MeshBasicMaterial({
      color: 0xe86a28,
    });
    materials.push(
      darkSteelLineMat,
      secondaryTrussMat,
      amberWeldMat,
      gridDatumMat,
      nodeDotMat
    );

    const addWireBox = (
      w: number,
      h: number,
      d: number,
      x: number,
      y: number,
      z: number,
      mat: THREE.LineBasicMaterial,
      parent: THREE.Object3D = root,
      rx = 0,
      ry = 0,
      rz = 0
    ) => {
      const box = new THREE.BoxGeometry(w, h, d);
      const edges = new THREE.EdgesGeometry(box);
      box.dispose();
      geometries.push(edges);
      const lines = new THREE.LineSegments(edges, mat);
      lines.position.set(x, y, z);
      lines.rotation.set(rx, ry, rz);
      parent.add(lines);
      return lines;
    };

    const addLineSegments = (
      pts: number[],
      mat: THREE.LineBasicMaterial,
      parent: THREE.Object3D = root
    ) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      geometries.push(geo);
      const segs = new THREE.LineSegments(geo, mat);
      parent.add(segs);
      return segs;
    };

    // --- 1. ARCHITECTURAL BASE DATUM GRID ---
    const datumPts: number[] = [];
    const gridHalf = 3.0;
    const gridSteps = 6;
    for (let i = 0; i <= gridSteps; i++) {
      const t = -gridHalf + (i / gridSteps) * gridHalf * 2;
      datumPts.push(-gridHalf, -1.6, t, gridHalf, -1.6, t);
      datumPts.push(t, -1.6, -gridHalf, t, -1.6, gridHalf);
    }
    addLineSegments(datumPts, gridDatumMat);

    // --- 2. STRUCTURAL PORTAL STEEL TRUSS FRAME ---
    const spanX = 4.2;
    const colH = 3.4;
    const depthZ = 2.0;
    const baseY = -1.6;
    const topY = baseY + colH;

    // 4 Vertical H-Column frames (front & rear bays)
    const colCoords = [
      [-spanX / 2, -depthZ / 2],
      [spanX / 2, -depthZ / 2],
      [-spanX / 2, depthZ / 2],
      [spanX / 2, depthZ / 2],
    ];
    colCoords.forEach(([cx, cz]) => {
      addWireBox(0.18, colH, 0.18, cx, baseY + colH / 2, cz, secondaryTrussMat);
      // Base mounting plate
      addWireBox(0.42, 0.06, 0.42, cx, baseY + 0.03, cz, darkSteelLineMat);
    });

    // Warren Roof Steel Truss (Front & Rear + Cross-Bracing)
    const trussH = 0.62;
    const bayCount = 6;
    const trussPts: number[] = [];
    const accentPts: number[] = [];

    [-depthZ / 2, depthZ / 2].forEach((z) => {
      // Bottom & top chords
      trussPts.push(-spanX / 2, topY, z, spanX / 2, topY, z);
      trussPts.push(-spanX / 2, topY + trussH, z, spanX / 2, topY + trussH, z);

      for (let i = 0; i <= bayCount; i++) {
        const x = -spanX / 2 + (i / bayCount) * spanX;
        // Vertical web posts
        trussPts.push(x, topY, z, x, topY + trussH, z);

        if (i < bayCount) {
          const nextX = -spanX / 2 + ((i + 1) / bayCount) * spanX;
          // Alternating Warren diagonal struts
          if (i % 2 === 0) {
            trussPts.push(x, topY, z, nextX, topY + trussH, z);
          } else {
            trussPts.push(x, topY + trussH, z, nextX, topY, z);
          }
        }
      }
    });

    // Lateral roof purlins & diagonal X-bracing
    for (let i = 0; i <= bayCount; i++) {
      const x = -spanX / 2 + (i / bayCount) * spanX;
      trussPts.push(x, topY + trussH, -depthZ / 2, x, topY + trussH, depthZ / 2);
      if (i === 0 || i === bayCount || i === 3) {
        trussPts.push(x, topY, -depthZ / 2, x, topY, depthZ / 2);
      }
    }
    // End wall tension cross-brace
    trussPts.push(
      -spanX / 2,
      baseY + 0.2,
      -depthZ / 2,
      -spanX / 2,
      topY,
      depthZ / 2,
      -spanX / 2,
      topY,
      -depthZ / 2,
      -spanX / 2,
      baseY + 0.2,
      depthZ / 2
    );

    addLineSegments(trussPts, secondaryTrussMat);

    // --- 3. ARCHITECTURAL CANTILEVERED STEEL STAIRCASE (HERO FOCUS) ---
    const stairGroup = new THREE.Group();
    root.add(stairGroup);

    const stepCount = 12;
    const stairStartX = -1.65;
    const stairEndX = 1.45;
    const stairStartY = baseY + 0.14;
    const stairEndY = topY - 0.18;
    const treadWidth = 1.12;
    const treadDepth = 0.34;
    const treadThick = 0.065;

    const handrailFrontPts: number[] = [];
    const handrailBackPts: number[] = [];
    const balusterPts: number[] = [];

    for (let i = 0; i < stepCount; i++) {
      const frac = i / (stepCount - 1);
      const sx = THREE.MathUtils.lerp(stairStartX, stairEndX, frac);
      const sy = THREE.MathUtils.lerp(stairStartY, stairEndY, frac);
      const sz = 0.05;

      // Crisp floating steel-and-oak tread wireframe
      addWireBox(treadDepth, treadThick, treadWidth, sx, sy, sz, darkSteelLineMat, stairGroup);

      // Under-tread steel mounting bracket
      addWireBox(
        treadDepth * 0.55,
        0.09,
        0.16,
        sx,
        sy - 0.075,
        sz,
        amberWeldMat,
        stairGroup
      );

      // Slender architectural vertical balusters & handrail path
      const railY = sy + 0.92;
      const frontZ = sz + treadWidth / 2 - 0.04;
      const backZ = sz - treadWidth / 2 + 0.04;

      balusterPts.push(sx, sy + treadThick / 2, frontZ, sx, railY, frontZ);
      if (i % 2 === 0 || i === stepCount - 1) {
        balusterPts.push(sx, sy + treadThick / 2, backZ, sx, railY, backZ);
      }

      if (i > 0) {
        const prevFrac = (i - 1) / (stepCount - 1);
        const px = THREE.MathUtils.lerp(stairStartX, stairEndX, prevFrac);
        const py = THREE.MathUtils.lerp(stairStartY, stairEndY, prevFrac) + 0.92;
        handrailFrontPts.push(px, py, frontZ, sx, railY, frontZ);
        handrailBackPts.push(px, py, backZ, sx, railY, backZ);
      }
    }

    // Upper mezzanine cantilevered landing deck
    addWireBox(1.1, 0.12, treadWidth + 0.26, stairEndX + 0.68, stairEndY - 0.02, 0.05, darkSteelLineMat, stairGroup);

    // Central inclined structural steel spine stringer (amber-accented highlight)
    const spineDx = stairEndX - stairStartX;
    const spineDy = stairEndY - stairStartY;
    const spineLen = Math.hypot(spineDx, spineDy) + 0.35;
    const spineAngle = Math.atan2(spineDy, spineDx);
    addWireBox(
      spineLen,
      0.22,
      0.14,
      (stairStartX + stairEndX) / 2,
      (stairStartY + stairEndY) / 2 - 0.18,
      0.05,
      amberWeldMat,
      stairGroup,
      0,
      0,
      spineAngle
    );

    addLineSegments(balusterPts, secondaryTrussMat, stairGroup);
    addLineSegments(handrailFrontPts, darkSteelLineMat, stairGroup);
    addLineSegments(handrailBackPts, secondaryTrussMat, stairGroup);

    // Amber CAD precision axis indicator along top truss beam
    accentPts.push(-spanX / 2, topY + trussH, depthZ / 2, spanX / 2, topY + trussH, depthZ / 2);
    addLineSegments(accentPts, amberWeldMat);

    // Precision weld node markers
    const nodeGeo = new THREE.SphereGeometry(0.042, 8, 8);
    geometries.push(nodeGeo);
    const weldNodes: [number, number, number][] = [
      [-spanX / 2, topY, depthZ / 2],
      [spanX / 2, topY, depthZ / 2],
      [-spanX / 2, topY + trussH, depthZ / 2],
      [spanX / 2, topY + trussH, depthZ / 2],
      [stairStartX, stairStartY - 0.16, 0.05],
      [stairEndX, stairEndY - 0.16, 0.05],
    ];
    weldNodes.forEach(([nx, ny, nz]) => {
      const dot = new THREE.Mesh(nodeGeo, nodeDotMat);
      dot.position.set(nx, ny, nz);
      root.add(dot);
    });

    // Interactive orbit + scroll rotation state
    let isVisible = true;
    let pointerDown = false;
    let lastX = 0;
    let lastY = 0;
    let userYaw = 0.42;
    let userPitch = 0.08;
    let targetYaw = 0.42;
    let targetPitch = 0.08;
    let hoverOffsetX = 0;
    let hoverOffsetY = 0;
    const scrollState = { rotationY: 0 };

    // GSAP ScrollTrigger smooth rotation sync
    const tween = gsap.to(scrollState, {
      rotationY: reducedMotion ? Math.PI * 0.25 : Math.PI * 0.72,
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.0,
      },
    });
    const scrollTriggerInstance: ScrollTrigger | null = tween.scrollTrigger ?? null;

    const onPointerDown = (e: PointerEvent) => {
      pointerDown = true;
      setIsDragging(true);
      lastX = e.clientX;
      lastY = e.clientY;
      container.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (pointerDown) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        targetYaw += dx * 0.0085;
        targetPitch = Math.max(-0.45, Math.min(0.55, targetPitch + dy * 0.006));
      } else if (rect.width && rect.height) {
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        hoverOffsetX = nx * 0.14;
        hoverOffsetY = ny * 0.08;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      pointerDown = false;
      setIsDragging(false);
      try {
        container.releasePointerCapture?.(e.pointerId);
      } catch {
        // Ignore if not captured
      }
    };

    const onPointerLeave = () => {
      hoverOffsetX = 0;
      hoverOffsetY = 0;
      if (pointerDown) {
        pointerDown = false;
        setIsDragging(false);
      }
    };

    const handleResize = () => {
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 560;
      const aspect = w / Math.max(h, 1);
      camera.aspect = aspect;
      camera.position.z = getCamZ(aspect);
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(w, h);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01, rootMargin: '160px 0px' }
    );
    observer.observe(container);

    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointercancel', onPointerUp);
    container.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', handleResize);

    // Initial crisp render
    root.rotation.set(userPitch, userYaw, 0);
    renderer.render(scene, camera);

    let rafId = 0;
    const clock = new THREE.Clock();
    const spinSpeed = reducedMotion ? 0.14 : 0.36;

    // Always run RAF loop when visible so turntable spin & finger-drag orbit always respond smoothly
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      if (!pointerDown) {
        targetYaw += dt * spinSpeed;
      }

      userYaw += (targetYaw + hoverOffsetX - userYaw) * 0.09;
      userPitch += (targetPitch + hoverOffsetY - userPitch) * 0.09;

      root.rotation.y = userYaw + scrollState.rotationY;
      root.rotation.x = userPitch;

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      scrollTriggerInstance?.kill();
      observer.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointercancel', onPointerUp);
      container.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', handleResize);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  if (webglFailed) {
    return (
      <div
        className={`relative flex items-center justify-center bg-[#F8F8F7] bg-cad-grid ${className}`}
      >
        <svg
          viewBox="0 0 420 340"
          className="w-[82%] max-w-[380px] h-auto"
          fill="none"
          aria-hidden="true"
        >
          <rect x="40" y="54" width="340" height="44" stroke="#52525B" strokeWidth="1.2" />
          <path
            d="M40 98L96 54L153 98L210 54L266 98L323 54L380 98"
            stroke="#52525B"
            strokeWidth="1"
          />
          <line x1="40" y1="54" x2="380" y2="54" stroke="#E86A28" strokeWidth="1.8" />
          <line x1="40" y1="98" x2="40" y2="290" stroke="#52525B" strokeWidth="1.5" />
          <line x1="380" y1="98" x2="380" y2="290" stroke="#52525B" strokeWidth="1.5" />
          <line x1="76" y1="286" x2="334" y2="112" stroke="#E86A28" strokeWidth="2.4" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect
              key={i}
              x={84 + i * 32}
              y={266 - i * 22}
              width="34"
              height="6"
              stroke="#111111"
              strokeWidth="1.2"
            />
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Interactive 3D architectural wireframe steel truss and staircase model"
      className={`touch-none select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'} ${className}`}
    />
  );
};
