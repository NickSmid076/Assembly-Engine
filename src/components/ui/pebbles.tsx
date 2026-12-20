"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * A stack of smooth stones in 3D, loaded from a glTF file. It turns slowly while
 * it is on screen and leans toward the pointer. One still frame under reduced
 * motion, and nothing at all where WebGL is not available.
 */
export function Pebbles({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    let dispose = () => {};
    let gone = false;

    (async () => {
      const [THREE, { GLTFLoader }, { RoomEnvironment }] = await Promise.all([
        import("three"),
        import("three/addons/loaders/GLTFLoader.js"),
        import("three/addons/environments/RoomEnvironment.js"),
      ]);
      if (gone) return;
      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        return;
      }
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      const canvas = renderer.domElement;
      canvas.className =
        "size-full opacity-0 transition-opacity duration-700 ease-out";
      box.append(canvas);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const room = new RoomEnvironment();
      const env = pmrem.fromScene(room, 0.04);
      scene.environment = env.texture;
      scene.environmentIntensity = 0.9;
      room.dispose();
      pmrem.dispose();
      const sun = new THREE.DirectionalLight(0xffffff, 1.6);
      sun.position.set(3, 5, 4);
      scene.add(sun);

      const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
      camera.position.set(0, 2.1, 7.4);
      camera.lookAt(0, 1.15, 0);

      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let lean = 0;
      let model: import("three").Object3D | undefined;
      const draw = (ms = 0) => {
        if (model) {
          model.rotation.y = still ? 0.5 : ms / 9000 + lean * 0.35;
          model.position.y = still ? 0 : Math.sin(ms / 2600) * 0.03;
        }
        renderer.render(scene, camera);
      };

      const size = new ResizeObserver(() => {
        const { clientWidth: w, clientHeight: h } = box;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        draw();
      });
      size.observe(box);

      // Only spend frames while the stones are on screen.
      const view = new IntersectionObserver(([entry]) =>
        renderer.setAnimationLoop(entry.isIntersecting && !still ? draw : null),
      );
      const stop = new AbortController();
      window.addEventListener(
        "pointermove",
        (e) => (lean = (e.clientX / innerWidth) * 2 - 1),
        { passive: true, signal: stop.signal },
      );

      dispose = () => {
        stop.abort();
        size.disconnect();
        view.disconnect();
        renderer.setAnimationLoop(null);
        scene.traverse((child) => {
          const mesh = child as import("three").Mesh;
          if (!mesh.geometry) return;
          mesh.geometry.dispose();
          for (const m of [mesh.material].flat()) m.dispose();
        });
        env.dispose();
        renderer.dispose();
        canvas.remove();
      };

      try {
        const gltf = await new GLTFLoader().loadAsync("/models/pebbles.glb");
        if (gone) return;
        model = gltf.scene;
        scene.add(model);
        view.observe(box);
        draw();
        canvas.style.opacity = "1";
      } catch {
        dispose();
      }
    })();

    return () => {
      gone = true;
      dispose();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
    />
  );
}
