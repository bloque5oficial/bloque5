/* Bloque 5 · Eurofighter estilizado en 3D (three.js) para el hero de la home.
   El progreso del scroll (0 → 1) se recibe con setProgreso() desde movimiento.js. */
import * as THREE from 'three';

const AZUL = 0x0c2392, NAVY = 0x000c3f, AMARILLO = 0xffcc00;

// Caza genérico inspirado en el Eurofighter: ala delta recortada con pods en las puntas,
// canards detrás de la cabina, toma de aire ventral ("sonrisa"), dos motores y una sola deriva.
// Ejes: morro hacia -Z, cola hacia +Z, Y hacia arriba, X hacia la derecha.
export function crearAvion() {
  const avion = new THREE.Group();
  const gris = new THREE.MeshStandardMaterial({ color: 0x9ea7b3, metalness: 0.35, roughness: 0.5 });
  const grisOsc = new THREE.MeshStandardMaterial({ color: 0x6f7886, metalness: 0.35, roughness: 0.55 });
  const radomo = new THREE.MeshStandardMaterial({ color: 0x8a929d, metalness: 0.2, roughness: 0.65 });
  const negro = new THREE.MeshStandardMaterial({ color: 0x07090f, metalness: 0.2, roughness: 0.9 });
  const tobera = new THREE.MeshStandardMaterial({ color: 0x3b3f47, metalness: 0.8, roughness: 0.35, side: THREE.DoubleSide });
  const cristal = new THREE.MeshStandardMaterial({ color: 0x1c2a4a, metalness: 0.95, roughness: 0.06, emissive: 0x24368c, emissiveIntensity: 0.25 });

  const torno = (perfil, mat, segs = 40) => {
    const g = new THREE.LatheGeometry(perfil.map(([r, z]) => new THREE.Vector2(Math.max(r, 0.0005), z)), segs);
    g.rotateX(Math.PI / 2);           // eje Y del perfil → eje Z
    return new THREE.Mesh(g, mat);
  };
  const lamina = (puntos, grosor, mat) => {   // forma en planta (x, z) extruida con poco grosor
    const sh = new THREE.Shape(puntos.map(([x, z]) => new THREE.Vector2(x, z)));
    const g = new THREE.ExtrudeGeometry(sh, { depth: grosor, bevelEnabled: true, bevelThickness: grosor * 0.4, bevelSize: 0.015, bevelSegments: 2, curveSegments: 4 });
    g.translate(0, 0, -grosor / 2);
    g.rotateX(Math.PI / 2);           // plano XY → plano XZ (y de la forma pasa a z)
    return new THREE.Mesh(g, mat);
  };

  // --- Fuselaje: morro largo y afilado, se ensancha hacia los motores ---
  const perfil = [];
  const L = 4.6, z0 = -2.45;
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    let r;
    if (t < 0.24) r = 0.24 * Math.pow(Math.sin((t / 0.24) * Math.PI / 2), 0.85);   // radomo ojival
    else if (t < 0.55) r = 0.24 + (t - 0.24) * 0.12;
    else if (t < 0.93) r = 0.277;
    else r = 0.277 - (t - 0.93) * 0.6;
    perfil.push([r, z0 + t * L]);
  }
  const fus = torno(perfil, gris);
  fus.scale.set(1.25, 0.92, 1);
  avion.add(fus);
  const punta = torno([[0.0005, z0 - 0.01], [0.075, z0 + 0.22], [0.11, z0 + 0.42]], radomo);
  punta.scale.set(1.25, 0.92, 1);
  avion.add(punta);

  // Góndolas de los motores (parte trasera más ancha y plana)
  for (const x of [-0.17, 0.17]) {
    const g = torno([[0.14, 0.2], [0.2, 0.7], [0.2, 1.9], [0.17, 2.15]], gris, 28);
    g.position.set(x, -0.07, 0);
    avion.add(g);
  }

  // Lomo dorsal desde la cabina hasta la deriva
  const lomo = torno([[0.0005, -1.2], [0.1, -0.9], [0.12, 0.6], [0.09, 1.5], [0.0005, 2.0]], gris, 24);
  lomo.scale.set(1.1, 1, 1);
  lomo.position.y = 0.17;
  avion.add(lomo);

  // Cabina de burbuja
  const cab = new THREE.Mesh(new THREE.SphereGeometry(0.16, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), cristal);
  cab.scale.set(1, 1.05, 3.4);
  cab.position.set(0, 0.17, -1.4);
  avion.add(cab);

  // Toma de aire ventral rectangular con labio inferior ("sonrisa")
  const toma = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.22, 1.9), gris);
  toma.position.set(0, -0.24, -0.2);
  avion.add(toma);
  const rampa = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.18, 0.5), gris);
  rampa.geometry.translate(0, 0, 0.25);
  rampa.position.set(0, -0.17, -1.15);
  rampa.rotation.x = 0.35;
  avion.add(rampa);
  const boca = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.17), negro);
  boca.position.set(0, -0.26, -1.155);
  boca.rotation.y = Math.PI;
  avion.add(boca);
  const labio = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.54, 12), grisOsc);
  labio.rotation.z = Math.PI / 2;
  labio.position.set(0, -0.35, -1.15);
  avion.add(labio);

  // --- Ala delta recortada (borde de ataque a ~53°) ---
  const ala = lamina([
    [0.18, -0.25], [1.72, 1.45], [1.78, 1.5], [1.78, 1.95], [0.18, 2.0],
    [-0.18, 2.0], [-1.78, 1.95], [-1.78, 1.5], [-1.72, 1.45], [-0.18, -0.25],
  ], 0.05, gris);
  ala.position.y = -0.1;
  avion.add(ala);
  // Flaperones (franja más oscura en el borde de salida)
  for (const sx of [-1, 1]) {
    const flap = lamina([[0.35 * sx, 1.78], [1.72 * sx, 1.74], [1.72 * sx, 1.95], [0.35 * sx, 2.0]].map(([x, z]) => [x, z]), 0.055, grisOsc);
    flap.position.y = -0.1;
    avion.add(flap);
  }
  // Pods de guerra electrónica en las puntas del ala
  for (const x of [-1.8, 1.8]) {
    const pod = torno([[0.0005, 1.05], [0.045, 1.25], [0.05, 1.7], [0.04, 2.05]], grisOsc, 16);
    pod.position.set(x, -0.1, 0);
    avion.add(pod);
  }

  // --- Canards justo detrás de la cabina ---
  const canard = lamina([
    [0.2, -0.22], [0.86, 0.22], [0.88, 0.38], [0.2, 0.34],
    [-0.2, 0.34], [-0.88, 0.38], [-0.86, 0.22], [-0.2, -0.22],
  ], 0.03, gris);
  canard.position.set(0, 0.02, -1.3);
  avion.add(canard);

  // --- Deriva única, grande y en flecha ---
  const sh = new THREE.Shape([[0.8, 0], [2.08, 0], [2.17, 0.9], [1.87, 0.94]].map(([z, y]) => new THREE.Vector2(z, y)));
  const gD = new THREE.ExtrudeGeometry(sh, { depth: 0.045, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.012, bevelSegments: 2 });
  gD.translate(0, 0, -0.0225);
  gD.rotateY(-Math.PI / 2);          // x de la forma → z
  const deriva = new THREE.Mesh(gD, gris);
  deriva.position.y = 0.2;
  avion.add(deriva);
  const timon = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.62, 0.2), grisOsc);
  timon.position.set(0, 0.58, 2.04);
  timon.rotation.x = -0.1;
  avion.add(timon);

  // --- Dos toberas con postcombustión ---
  const fuego = new THREE.MeshBasicMaterial({ color: AMARILLO, transparent: true, opacity: 0.9 });
  for (const x of [-0.17, 0.17]) {
    const tob = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.13, 0.3, 24, 1, true), tobera);
    tob.rotation.x = Math.PI / 2;
    tob.position.set(x, -0.07, 2.28);
    avion.add(tob);
    const llama = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.45, 20, 1, true), fuego);
    llama.rotation.x = Math.PI / 2;
    llama.position.set(x, -0.07, 2.62);
    llama.name = 'llama';
    avion.add(llama);
  }
  const luz = new THREE.PointLight(AMARILLO, 3, 3);
  luz.position.set(0, 0, 2.9);
  avion.add(luz);
  return avion;
}

export function iniciarAvion(canvas, { ligero = false, estatico = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !ligero, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, ligero ? 1 : 1.6));
  const escena = new THREE.Scene();
  const camara = new THREE.PerspectiveCamera(35, 1, 0.1, 200);
  camara.position.set(0, 0.6, 12);

  escena.add(new THREE.HemisphereLight(0xcfe0ff, NAVY, 1.4));
  const sol = new THREE.DirectionalLight(0xffffff, 2.2);
  sol.position.set(4, 6, 5);
  escena.add(sol);
  const contra = new THREE.DirectionalLight(AZUL, 2);
  contra.position.set(-5, -2, -4);
  escena.add(contra);

  const avion = crearAvion();
  escena.add(avion);
  const llamas = avion.children.filter(c => c.name === 'llama');

  // Estelas: partículas que nacen en las puntas de ala y se quedan en el aire
  const N = ligero ? 260 : 600;
  const pos = new Float32Array(N * 3).fill(9999);
  const vida = new Float32Array(N);
  const geoEstela = new THREE.BufferGeometry();
  geoEstela.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const estela = new THREE.Points(geoEstela, new THREE.PointsMaterial({ color: 0xffffff, size: 0.07, transparent: true, opacity: 0.65, depthWrite: false }));
  escena.add(estela);
  let iEstela = 0;
  const puntas = [new THREE.Vector3(-1.8, -0.1, 2.0), new THREE.Vector3(1.8, -0.1, 2.0)];
  const tmp = new THREE.Vector3();

  // Estrellas de fondo
  const nE = ligero ? 250 : 600;
  const ePos = new Float32Array(nE * 3);
  for (let i = 0; i < nE; i++) { ePos[i * 3] = (Math.random() - 0.5) * 80; ePos[i * 3 + 1] = (Math.random() - 0.3) * 40; ePos[i * 3 + 2] = -20 - Math.random() * 60; }
  const gE = new THREE.BufferGeometry();
  gE.setAttribute('position', new THREE.BufferAttribute(ePos, 3));
  const estrellas = new THREE.Points(gE, new THREE.PointsMaterial({ color: 0xffffff, size: 0.12, transparent: true, opacity: 0.7 }));
  escena.add(estrellas);

  let estrecho = false, progreso = 0, objetivo = 0, raton = { x: 0, y: 0 }, visible = true, t0 = performance.now();

  function ajustar() {
    const { clientWidth: w, clientHeight: h } = canvas;
    renderer.setSize(w, h, false);
    camara.aspect = w / h;
    // En pantallas estrechas alejamos la cámara para que el avión quepa
    estrecho = w / h < 0.8;
    camara.position.z = estrecho ? 19 : 12;
    camara.updateProjectionMatrix();
  }
  ajustar();
  window.addEventListener('resize', ajustar);
  if (!estatico) window.addEventListener('pointermove', e => {
    raton.x = e.clientX / window.innerWidth - 0.5;
    raton.y = e.clientY / window.innerHeight - 0.5;
  });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);

  // Trayectoria según el scroll: entra planeando, se acerca, alabea y sale hacia arriba
  function colocar(p, t) {
    const bob = estatico ? 0 : Math.sin(t * 1.3) * 0.12;
    // En móvil el avión empieza centrado, por encima del texto
    const x = estrecho ? THREE.MathUtils.lerp(0.6, -0.8, p) : THREE.MathUtils.lerp(3.4, -1.5, p) + Math.sin(p * Math.PI) * -1.2;
    const y = (estrecho ? THREE.MathUtils.lerp(3.2, 7.5, p * p) : THREE.MathUtils.lerp(-0.9, 4.2, p * p)) + bob;
    const z = THREE.MathUtils.lerp(0, 2.6, Math.sin(p * Math.PI * 0.85));
    avion.position.set(x, y, z);
    avion.rotation.set(
      -0.35 - p * 0.9 + raton.y * 0.3,             // cabeceo
      Math.PI - 0.75 + p * 1.1 + raton.x * 0.5,   // guiñada (morro hacia la dirección de vuelo)
      0.25 + Math.sin(p * Math.PI) * 1.1 + Math.sin(t * 0.9) * 0.05 - raton.x * 0.3 // alabeo
    );
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) return;
    const t = (now - t0) / 1000;
    progreso += (objetivo - progreso) * 0.08;
    colocar(progreso, t);
    llamas.forEach(l => { l.scale.set(1, 1 + Math.sin(t * 40) * 0.15, 1); });
    if (!estatico) {
      avion.updateMatrixWorld();
      for (const p of puntas) {
        tmp.copy(p).applyMatrix4(avion.matrixWorld);
        pos.set([tmp.x, tmp.y, tmp.z], iEstela * 3);
        vida[iEstela] = 1;
        iEstela = (iEstela + 1) % N;
      }
      for (let i = 0; i < N; i++) { if (vida[i] > 0) { vida[i] -= 0.006; pos[i * 3 + 1] += 0.002; if (vida[i] <= 0) pos[i * 3] = 9999; } }
      geoEstela.attributes.position.needsUpdate = true;
      estrellas.rotation.y = t * 0.004;
    }
    renderer.render(escena, camara);
  }
  requestAnimationFrame(frame);

  return { setProgreso: p => { objetivo = p; } };
}
