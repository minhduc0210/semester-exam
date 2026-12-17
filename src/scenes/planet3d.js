import * as THREE from "../../node_modules/three/build/three.module.js";

/** Deterministic PRNG (Mulberry32) so renders are 100% reproducible across frames */
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createPlanetScene(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
    powerPreference: "high-performance"
  });
  renderer.setSize(1920, 1080, false);
  renderer.setPixelRatio(1);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1920 / 1080, 0.1, 100);
  camera.position.set(0, 0.35, 7.2);

  // Lighting: cosmic indigo + sunflower gold rim light
  const ambient = new THREE.AmbientLight(0xc4b5fd, 0.85);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xfde68a, 1.5);
  keyLight.position.set(4, 3, 5);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.2);
  rimLight.position.set(-5, -2, -3);
  scene.add(rimLight);

  // Planet Group (CONGB812 inspired miniature planet)
  const planetGroup = new THREE.Group();
  scene.add(planetGroup);

  const coreGeo = new THREE.IcosahedronGeometry(1.48, 2);
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x3b4cca,
    emissive: 0x1e1b4b,
    emissiveIntensity: 0.45,
    roughness: 0.35,
    metalness: 0.2,
    flatShading: true
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  planetGroup.add(coreMesh);

  const wireGeo = new THREE.IcosahedronGeometry(1.54, 2);
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x7dd3fc,
    wireframe: true,
    transparent: true,
    opacity: 0.35
  });
  const wireMesh = new THREE.Mesh(wireGeo, wireMat);
  planetGroup.add(wireMesh);

  // Orbital rings
  const ring1Geo = new THREE.TorusGeometry(2.35, 0.025, 16, 120);
  const ring1Mat = new THREE.MeshBasicMaterial({
    color: 0xfbbf24,
    transparent: true,
    opacity: 0.72
  });
  const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
  ring1.rotation.set(Math.PI * 0.42, 0.25, 0);
  planetGroup.add(ring1);

  const ring2Geo = new THREE.TorusGeometry(2.75, 0.015, 16, 120);
  const ring2Mat = new THREE.MeshBasicMaterial({
    color: 0xc4b5fd,
    transparent: true,
    opacity: 0.45
  });
  const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
  ring2.rotation.set(-Math.PI * 0.36, -0.35, 0.2);
  planetGroup.add(ring2);

  // Deterministic Starfield Particles
  const rand = mulberry32(8122026);
  const starCount = 320;
  const positions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    positions[i * 3] = (rand() - 0.5) * 20;
    positions[i * 3 + 1] = (rand() - 0.5) * 12;
    positions[i * 3 + 2] = (rand() - 0.5) * 12 - 2;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xfef3c7,
    size: 0.06,
    transparent: true,
    opacity: 0.85
  });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  function renderAt(timeSec, camZ = 7.2, planetScale = 1, opacity = 1) {
    planetGroup.rotation.y = timeSec * 0.28;
    planetGroup.rotation.x = Math.sin(timeSec * 0.2) * 0.12;
    planetGroup.scale.setScalar(planetScale);

    ring1.rotation.z = timeSec * 0.18;
    ring2.rotation.z = -timeSec * 0.12;
    stars.rotation.y = timeSec * 0.03;

    camera.position.z = camZ;
    canvas.style.opacity = String(opacity);
    renderer.render(scene, camera);
  }

  renderAt(0);
  return { renderAt };
}
