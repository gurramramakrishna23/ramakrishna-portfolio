"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function Scene3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 11;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Group holding geometric 3D wireframe shapes in the upper-right backdrop
    const geoGroup = new THREE.Group();
    geoGroup.position.set(3.2, 0.4, -1.5);
    scene.add(geoGroup);

    const icosaGeo = new THREE.IcosahedronGeometry(2.35, 1);
    const icosaWire = new THREE.WireframeGeometry(icosaGeo);
    const icosaMat = new THREE.LineBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.22,
    });
    const icosaMesh = new THREE.LineSegments(icosaWire, icosaMat);
    geoGroup.add(icosaMesh);

    const innerGeo = new THREE.OctahedronGeometry(1.35, 0);
    const innerWire = new THREE.WireframeGeometry(innerGeo);
    const innerMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.18,
    });
    const innerMesh = new THREE.LineSegments(innerWire, innerMat);
    geoGroup.add(innerMesh);

    const ringGeo = new THREE.TorusGeometry(3.25, 0.015, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.25,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.36;
    ringMesh.rotation.y = Math.PI * 0.14;
    geoGroup.add(ringMesh);

    // 3D particle starfield distributed in depth
    const particleCount = 240;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 16 - 2;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x6ee7b7,
      size: 0.055,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let scrollFactor = 0;

    function handlePointerMove(event: PointerEvent) {
      targetPointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
    }

    function handleScroll() {
      scrollFactor = Math.min(window.scrollY / 1600, 1.5);
    }

    function handleResize() {
      if (!renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);

      if (window.innerWidth < 960) {
        geoGroup.position.set(0.6, 1.4, -3.0);
        geoGroup.scale.setScalar(0.82);
      } else {
        geoGroup.position.set(3.2, 0.4, -1.5);
        geoGroup.scale.setScalar(1);
      }
    }

    handleResize();
    handleScroll();

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    let frameId = 0;
    const clock = new THREE.Clock();

    function renderFrame() {
      if (!renderer) return;
      const elapsed = clock.getElapsedTime();

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.045;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.045;

      icosaMesh.rotation.y = elapsed * 0.18 + currentPointer.x * 0.35;
      icosaMesh.rotation.x = elapsed * 0.11 + currentPointer.y * 0.25 + scrollFactor * 0.6;

      innerMesh.rotation.y = -elapsed * 0.28 + currentPointer.x * 0.45;
      innerMesh.rotation.z = elapsed * 0.16;

      ringMesh.rotation.z = elapsed * 0.12 + scrollFactor * 0.8;

      particles.rotation.y = elapsed * 0.025 + currentPointer.x * 0.08;
      particles.rotation.x = currentPointer.y * 0.05 - scrollFactor * 0.18;

      camera.position.x = currentPointer.x * 0.45;
      camera.position.y = currentPointer.y * 0.3 - scrollFactor * 0.7;
      camera.lookAt(0, -scrollFactor * 0.4, 0);

      renderer.render(scene, camera);
    }

    if (prefersReducedMotion) {
      renderFrame();
    } else {
      const animate = () => {
        renderFrame();
        frameId = window.requestAnimationFrame(animate);
      };
      frameId = window.requestAnimationFrame(animate);
    }

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      icosaGeo.dispose();
      icosaWire.dispose();
      icosaMat.dispose();
      innerGeo.dispose();
      innerWire.dispose();
      innerMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();

      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return <div ref={containerRef} className="scene-3d-canvas" aria-hidden="true" />;
}
