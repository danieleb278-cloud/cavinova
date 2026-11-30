import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

// Imported only after hydration; WebGL and textures never enter the SSR path.
export function mountScienceScene(host: HTMLDivElement, step: number) {
  const theme = getComputedStyle(host);
  const color = (token: string) => new THREE.Color(theme.getPropertyValue(token).trim());
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.8;
  renderer.domElement.setAttribute("aria-hidden", "true");
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  scene.background = color("--background");
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40);
  camera.position.set(0, 3.5, 8.5);
  camera.lookAt(0, 0.55, 0);
  const environment = new RoomEnvironment();
  const generator = new THREE.PMREMGenerator(renderer);
  const environmentMap = generator.fromScene(environment, 0.04);
  scene.environment = environmentMap.texture;
  environment.dispose();
  generator.dispose();
  scene.add(new THREE.HemisphereLight(color("--card"), color("--rose"), 0.85));
  const light = new THREE.DirectionalLight(color("--card"), 2);
  light.position.set(-3, 6, 5);
  scene.add(light);
  const rim = new THREE.DirectionalLight(color("--teal"), 1);
  rim.position.set(4, 3, -4);
  scene.add(rim);

  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = textureCanvas.height = 256;
  const context = textureCanvas.getContext("2d");
  if (context) {
    const image = context.createImageData(256, 256);
    // Deterministic fine-grain texture: illustrative, not a microscopy image.
    for (let i = 0; i < image.data.length; i += 4) {
      const n = 125 + Math.sin(i * 1.793) * 24 + Math.cos(i * 0.327) * 16;
      image.data[i] = image.data[i + 1] = image.data[i + 2] = n;
      image.data[i + 3] = 255;
    }
    context.putImageData(image, 0, 0);
  }
  const texture = new THREE.CanvasTexture(textureCanvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(5, 4);
  const world = new THREE.Group();
  scene.add(world);
  const tissue = new THREE.MeshPhysicalMaterial({
    color: color("--rose"),
    roughness: 0.65,
    bumpMap: texture,
    bumpScale: 0.09,
    clearcoat: 0.15,
  });
  const surfaceMaterial = new THREE.MeshPhysicalMaterial({
    color: color("--blush"),
    roughness: 0.46,
    bumpMap: texture,
    bumpScale: 0.14,
    clearcoat: 0.32,
  });
  const base = new THREE.Mesh(new THREE.BoxGeometry(7.5, 0.55, 3.8), tissue);
  base.position.y = -0.4;
  world.add(base);
  const surface = new THREE.Mesh(new THREE.BoxGeometry(7.5, 0.14, 3.8), surfaceMaterial);
  surface.position.y = -0.06;
  world.add(surface);
  const serumMaterial = new THREE.MeshPhysicalMaterial({
    color: color("--teal"),
    transmission: 0.98,
    thickness: 0.02,
    roughness: 0.09,
    ior: 1.33,
    transparent: true,
    opacity: 0.15,
    depthWrite: false,
  });
  const serum = new THREE.Mesh(new THREE.BoxGeometry(7.45, 0.07, 3.75), serumMaterial);
  serum.position.y = 0.055;
  world.add(serum);
  const bubbleMaterial = new THREE.MeshPhysicalMaterial({
    color: color("--card"),
    metalness: 0,
    roughness: 0.035,
    transmission: 0.95,
    thickness: 0.12,
    ior: 1.12,
    iridescence: 0.45,
    iridescenceIOR: 1.3,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
  });
  const spheres = [
    [-2.6, 0.52, 0.4, 0.4],
    [-1.5, 0.76, -0.6, 0.53],
    [-0.45, 0.43, 0.8, 0.31],
    [0.45, 0.84, -0.15, 0.59],
    [1.65, 0.52, 0.65, 0.39],
    [2.6, 0.65, -0.6, 0.46],
  ] as const;
  const bubbles = spheres.map(([x, y, z, radius]) => {
    const bubble = new THREE.Mesh(new THREE.SphereGeometry(radius, 40, 28), bubbleMaterial);
    bubble.position.set(x, y, z);
    world.add(bubble);
    return bubble;
  });
  const waves = Array.from({ length: 3 }, (_, i) => {
    const material = new THREE.MeshBasicMaterial({
      color: color("--teal"),
      transparent: true,
      opacity: 0.3,
    });
    const mesh = new THREE.Mesh(new THREE.TorusGeometry(1.25 + i * 0.22, 0.015, 8, 72), material);
    mesh.rotation.x = Math.PI / 2;
    mesh.visible = step > 0;
    world.add(mesh);
    return mesh;
  });
  const particleMaterial = new THREE.MeshPhysicalMaterial({
    color: color("--rose-deep"),
    roughness: 0.25,
    clearcoat: 0.65,
  });
  const particles = Array.from({ length: 16 }, (_, i) => {
    const particle = new THREE.Mesh(new THREE.SphereGeometry(0.047, 12, 8), particleMaterial);
    particle.position.set(-2.9 + (i % 8) * 0.82, 0.16, i < 8 ? 0.75 : -0.75);
    world.add(particle);
    return particle;
  });
  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let visible = true;
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false;
  });
  visibility.observe(host);
  let pointer = 0;
  const onPointer = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || motion.matches) return;
    const bounds = host.getBoundingClientRect();
    pointer = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.08;
  };
  const resetPointer = () => {
    pointer = 0;
  };
  host.addEventListener("pointermove", onPointer);
  host.addEventListener("pointerleave", resetPointer);
  const start = performance.now();
  renderer.setAnimationLoop(() => {
    if (!visible) return;
    const time = motion.matches ? 1.4 : (performance.now() - start) / 1000;
    world.rotation.y += (pointer - world.rotation.y) * 0.05;
    bubbles.forEach((bubble, i) => {
      const pulse = step > 0 ? Math.sin(time * (step === 1 ? 3 : 5) + i * 0.7) * 0.045 : 0;
      bubble.scale.set(1 + pulse, 1 - pulse * 0.6, 1 + pulse);
    });
    waves.forEach((wave, i) => {
      const phase = (time * 0.42 + i / 3) % 1;
      wave.position.y = 2.9 - phase * 2.6;
      wave.scale.setScalar(0.75 + phase * 0.85);
      wave.material.opacity = Math.sin(phase * Math.PI) * 0.3;
    });
    particles.forEach((particle, i) => {
      // Suggest transport only; no modeled dosage, pore geometry or validated depth.
      const travel = step === 3 ? Math.min(1, Math.max(0, (time - i * 0.09) / 2.5)) : 0;
      particle.position.y = 0.16 - travel * 0.48;
    });
    renderer.render(scene, camera);
  });
  return () => {
    observer.disconnect();
    visibility.disconnect();
    host.removeEventListener("pointermove", onPointer);
    host.removeEventListener("pointerleave", resetPointer);
    renderer.setAnimationLoop(null);
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh) object.geometry.dispose();
    });
    [tissue, surfaceMaterial, serumMaterial, bubbleMaterial, particleMaterial].forEach((material) =>
      material.dispose(),
    );
    waves.forEach((wave) => wave.material.dispose());
    texture.dispose();
    environmentMap.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
