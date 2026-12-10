import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Lightweight Three.js scene: a floating wireframe icosahedron with orbital
 * rings, a satellite and a particle halo. Mouse-parallax on desktop only.
 */
export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);
    renderer.domElement.className = "hero-scene-canvas";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 7);

    const group = new THREE.Group();
    scene.add(group);

    const disposables: Array<{ dispose: () => void }> = [];

    const icoGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const edgeGeo = new THREE.EdgesGeometry(icoGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.85,
    });
    const wire = new THREE.LineSegments(edgeGeo, wireMat);
    group.add(wire);

    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x140a2b,
      transparent: true,
      opacity: 0.65,
    });
    const core = new THREE.Mesh(icoGeo, coreMat);
    group.add(core);

    const innerGeo = new THREE.IcosahedronGeometry(1.0, 0);
    const innerEdge = new THREE.EdgesGeometry(innerGeo);
    const innerMat = new THREE.LineBasicMaterial({
      color: 0xd8b4fe,
      transparent: true,
      opacity: 0.35,
    });
    const inner = new THREE.LineSegments(innerEdge, innerMat);
    group.add(inner);

    const ringGeo = new THREE.TorusGeometry(2.6, 0.006, 8, 180);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.6,
    });
    const ringA = new THREE.Mesh(ringGeo, ringMat);
    ringA.rotation.x = 1.15;
    ringA.rotation.y = 0.4;
    group.add(ringA);

    const ringB = new THREE.Mesh(ringGeo, ringMat);
    ringB.rotation.x = -0.6;
    ringB.rotation.y = 1.1;
    ringB.scale.setScalar(0.78);
    group.add(ringB);

    const satGeo = new THREE.OctahedronGeometry(0.16, 0);
    const satMat = new THREE.MeshBasicMaterial({
      color: 0xc084fc,
      wireframe: true,
      transparent: true,
      opacity: 0.9,
    });
    const satellite = new THREE.Mesh(satGeo, satMat);
    group.add(satellite);

    const particleCount = 280;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.2 + Math.random() * 2.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.8;
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xb69dff,
      size: 0.03,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    group.add(particles);

    disposables.push(
      icoGeo,
      edgeGeo,
      wireMat,
      coreMat,
      innerGeo,
      innerEdge,
      innerMat,
      ringGeo,
      ringMat,
      satGeo,
      satMat,
      particleGeo,
      particleMat
    );

    const renderStatic = () => {
      group.rotation.set(0.18, 0.5, 0);
      satellite.position.set(2.2, 0.9, 1.2);
      renderer.render(scene, camera);
    };

    const resize = () => {
      const { clientWidth, clientHeight } = container;
      if (!clientWidth || !clientHeight) return;
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      if (reduced) renderStatic();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();

    const mouse = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (fine && !reduced) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    const clock = new THREE.Clock();
    let raf = 0;
    let inView = true;

    const animate = () => {
      if (!inView) return;
      const t = clock.getElapsedTime();
      mouse.x += (target.x - mouse.x) * 0.04;
      mouse.y += (target.y - mouse.y) * 0.04;

      group.rotation.y = t * 0.14 + mouse.x * 0.4;
      group.rotation.x = Math.sin(t * 0.24) * 0.1 - mouse.y * 0.28;
      group.position.y = Math.sin(t * 0.55) * 0.12;
      group.position.x = Math.cos(t * 0.4) * 0.06;

      inner.rotation.y = -t * 0.5;
      inner.rotation.z = t * 0.3;
      ringA.rotation.z = t * 0.18;
      ringB.rotation.z = -t * 0.14;
      particles.rotation.y = t * 0.05;

      const orbit = t * 0.5;
      satellite.position.set(Math.cos(orbit) * 2.6, Math.sin(orbit * 0.9) * 1.2, Math.sin(orbit) * 2.2);
      satellite.rotation.x = t;
      satellite.rotation.y = t * 0.7;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };

    if (reduced) {
      renderStatic();
    } else {
      raf = requestAnimationFrame(animate);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !reduced) {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(animate);
        } else {
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        cancelAnimationFrame(raf);
      } else if (inView && !reduced) {
        raf = requestAnimationFrame(animate);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={containerRef} className="hero-scene" aria-hidden="true" />;
}
