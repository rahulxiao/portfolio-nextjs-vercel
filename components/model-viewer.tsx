"use client";

import { useEffect, useRef, useState } from "react";

// three.js is only downloaded once the viewer scrolls into view.
export function ModelViewer({ src, texture, label }: { src: string; texture: string; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "error">("idle");

  useEffect(() => {
    const host = box.current;
    if (!host) return;
    let stop = () => {};
    let cancelled = false;

    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      setState("loading");
      try {
        const THREE = await import("three");
        const { FBXLoader } = await import("three/examples/jsm/loaders/FBXLoader.js");
        const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");
        if (cancelled) return;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;
        host.appendChild(renderer.domElement);
        renderer.domElement.style.cssText = "width:100%;height:100%;display:block;touch-action:pan-y";

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 5000);
        scene.add(new THREE.HemisphereLight(0xfff4e0, 0x6b5a45, 1.8));
        const sun = new THREE.DirectionalLight(0xffffff, 2.6);
        sun.position.set(3, 5, 4);
        scene.add(sun);
        const rim = new THREE.DirectionalLight(0xffb27a, 2.2); // warm rim light for depth
        rim.position.set(-4, 2, -3);
        scene.add(rim);

        const tex = await new THREE.TextureLoader().loadAsync(texture);
        tex.colorSpace = THREE.SRGBColorSpace;
        const model = await new FBXLoader().loadAsync(src);
        if (cancelled) return;
        model.traverse((o) => {
          const m = o as import("three").Mesh;
          if (m.isMesh) m.material = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 });
        });

        // Centre the model and frame it whatever its units are.
        const bb = new THREE.Box3().setFromObject(model);
        const size = bb.getSize(new THREE.Vector3());
        const centre = bb.getCenter(new THREE.Vector3());
        model.position.sub(centre);
        scene.add(model);
        const r = Math.max(size.x, size.y, size.z);
        camera.position.set(0, r * 0.12, r * 1.75);
        camera.near = r / 100;
        camera.far = r * 20;
        camera.updateProjectionMatrix();

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.enableZoom = false;
        controls.enablePan = false;
        controls.autoRotate = !matchMedia("(prefers-reduced-motion: reduce)").matches;
        controls.autoRotateSpeed = 1.5;
        const bob = !matchMedia("(prefers-reduced-motion: reduce)").matches;
        const y0 = model.position.y;

        const resize = () => {
          const { clientWidth: w, clientHeight: h } = host;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(host);

        let raf = 0;
        let visible = true;
        const vis = new IntersectionObserver(([v]) => (visible = v.isIntersecting));
        vis.observe(host);
        const loop = () => {
          raf = requestAnimationFrame(loop);
          if (!visible) return;
          if (bob) model.position.y = y0 + Math.sin(performance.now() / 900) * r * 0.025;
          controls.update();
          renderer.render(scene, camera);
        };
        loop();
        setState("ready");

        stop = () => {
          cancelAnimationFrame(raf);
          ro.disconnect();
          vis.disconnect();
          controls.dispose();
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch {
        if (!cancelled) setState("error");
      }
    });
    io.observe(host);

    return () => {
      cancelled = true;
      io.disconnect();
      stop();
    };
  }, [src, texture]);

  return (
    <div>
      <div className="relative aspect-[4/5] w-full">
        <div aria-hidden className="absolute left-1/2 top-1/2 aspect-square w-[84%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15" />
        <div aria-hidden className="absolute bottom-[14%] left-1/2 h-4 w-1/2 -translate-x-1/2 rounded-[50%] bg-ink/20 blur-md" />
        <div ref={box} role="img" aria-label={label} className="absolute inset-0 cursor-grab active:cursor-grabbing">
          {state !== "ready" && (
            <p className="label absolute inset-0 flex items-center justify-center">
              {state === "error" ? "3D model unavailable" : "Loading 3D model…"}
            </p>
          )}
        </div>
      </div>
      <p className="label mt-2">Fig. 2 — {label} · drag to rotate</p>
    </div>
  );
}
