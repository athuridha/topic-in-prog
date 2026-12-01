"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { THEME_PALETTES, disposeObject3D } from "@/lib/threeHelpers";
import { ResetIcon } from "@/components/Icons";

export function RealLife3DCanvas({
  heightClass = "h-[300px] sm:h-[370px]",
  cameraPos = [0, 4.3, 7.6],
  cameraTarget = [0, 0.7, 0],
  stateData,
  buildScene,
  onSelectObject,
  ariaLabel,
}) {
  const hostRef = useRef(null);
  const stateRef = useRef(stateData);
  const selectRef = useRef(onSelectObject);
  const builderRef = useRef(buildScene);
  const controlsRef = useRef(null);
  const cameraRef = useRef(null);
  const [webglReady, setWebglReady] = useState(true);
  const [themeMode, setThemeMode] = useState("light");

  stateRef.current = stateData;
  selectRef.current = onSelectObject;
  builderRef.current = buildScene;

  useEffect(() => {
    const syncTheme = () => {
      const attr = document.documentElement.getAttribute("data-theme");
      setThemeMode(attr === "dark" ? "dark" : "light");
    };
    syncTheme();
    const obs = new MutationObserver(syncTheme);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglReady(false);
      return undefined;
    }

    const palette = THEME_PALETTES[themeMode] || THEME_PALETTES.light;
    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 240);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    renderer.domElement.style.touchAction = "pan-y";

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(palette.bg);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(...cameraPos);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...cameraTarget);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 4.2;
    controls.maxDistance = 13.5;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI * 0.46;
    controls.update();
    controlsRef.current = controls;

    // Three-point studio lighting following art-direction contrast rules
    const hemi = new THREE.HemisphereLight(
      themeMode === "dark" ? 0xdde6ff : 0xffffff,
      themeMode === "dark" ? 0x1a1c24 : 0xdbe3f5,
      themeMode === "dark" ? 1.05 : 1.25
    );
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, themeMode === "dark" ? 1.85 : 1.75);
    keyLight.position.set(5.5, 9, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 26;
    const d = 6.5;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(palette.cobalt, themeMode === "dark" ? 0.65 : 0.35);
    rimLight.position.set(-6, 4.5, -5);
    scene.add(rimLight);

    // Studio display plinth
    const plinth = new THREE.Group();
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(10.8, 0.32, 5.4),
      new THREE.MeshStandardMaterial({
        color: palette.plinthTop,
        roughness: 0.72,
        metalness: 0.06,
      })
    );
    slab.position.y = -0.16;
    slab.receiveShadow = true;
    plinth.add(slab);

    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(10.94, 0.14, 5.54),
      new THREE.MeshStandardMaterial({
        color: palette.plinthSide,
        roughness: 0.55,
        metalness: 0.12,
      })
    );
    trim.position.y = -0.35;
    trim.receiveShadow = true;
    plinth.add(trim);
    scene.add(plinth);

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    const controller = builderRef.current(worldGroup, palette, stateRef.current);

    // Raycast click on 3D meshes carrying userData.pickId
    const raycaster = new THREE.Raycaster();
    const pointerDown = { x: 0, y: 0 };

    const onDown = (e) => {
      pointerDown.x = e.clientX;
      pointerDown.y = e.clientY;
    };
    const onUp = (e) => {
      const dist = Math.hypot(e.clientX - pointerDown.x, e.clientY - pointerDown.y);
      if (dist > 6 || !selectRef.current) return;
      const rect = renderer.domElement.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(worldGroup.children, true);
      for (const hit of hits) {
        let cur = hit.object;
        while (cur && cur !== worldGroup) {
          if (cur.userData?.pickId !== undefined) {
            selectRef.current(cur.userData.pickId);
            return;
          }
          cur = cur.parent;
        }
      }
    };
    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointerup", onUp);

    const resizeObs = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 280);
        const h = Math.max(entry.contentRect.height, 220);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      }
    });
    resizeObs.observe(container);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let last = performance.now();

    const loop = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      controller?.update?.(stateRef.current, dt, now / 1000, reduceMotion);
      controls.update();
      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointerup", onUp);
      controls.dispose();
      controlsRef.current = null;
      cameraRef.current = null;
      controller?.dispose?.();
      disposeObject3D(scene);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [themeMode]);

  const handleResetCamera = () => {
    if (!cameraRef.current || !controlsRef.current) return;
    cameraRef.current.position.set(...cameraPos);
    controlsRef.current.target.set(...cameraTarget);
    controlsRef.current.update();
  };

  if (!webglReady) {
    return (
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)] p-6 text-center text-sm text-[var(--ink-muted)]">
        Tampilan 3D WebGL tidak didukung di browser ini. Gunakan tombol aksi di atas untuk menjalankan simulasi.
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)]">
      <div
        ref={hostRef}
        role="img"
        aria-label={ariaLabel}
        className={`w-full cursor-grab active:cursor-grabbing ${heightClass}`}
      />
      <button
        type="button"
        onClick={handleResetCamera}
        aria-label="Reset sudut kamera 3D"
        className="font-mono-code absolute right-3 top-3 inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)]/90 px-3 text-[11px] font-semibold text-[var(--ink)] backdrop-blur-sm hover:border-[var(--cobalt)]"
      >
        <ResetIcon size={12} />
        <span>Reset Kamera 3D</span>
      </button>
      <p className="font-mono-code pointer-events-none absolute bottom-2.5 right-3 rounded-full border border-[var(--line)] bg-[var(--surface)]/90 px-3 py-1 text-[10px] font-semibold text-[var(--ink-muted)] backdrop-blur-sm">
        Seret untuk putar 3D · Gulir untuk zoom · Klik objek 3D
      </p>
    </div>
  );
}
