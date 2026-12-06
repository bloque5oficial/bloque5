/* Bloque 5 · Eurofighter estilizado en 3D (three.js) para el hero de la home.
   El progreso del scroll (0 → 1) se recibe con setProgreso() desde movimiento.js. */
import * as THREE from 'three';

const AZUL = 0x0c2392, NAVY = 0x000c3f, AMARILLO = 0xffcc00;

// Caza genérico inspirado en el Eurofighter Typhoon (15,96 m de largo, 10,95 m de envergadura).
// Fuselaje "esculpido" por secciones: morro afilado, cabina estrecha y una panza ancha y plana
// donde van dos tomas de aire ventrales y los dos motores, integrados dentro del fuselaje.
// Ejes: morro hacia -Z, cola hacia +Z, Y hacia arriba, X hacia la derecha. 1 unidad ≈ 3,4 m.
const lerp = (a, b, t) => a + (b - a) * t;
const suave = t => t * t * (3 - 2 * t);

// Sección del fuselaje en cada punto z: semiancho, altura superior, altura inferior y "cuadratura"
const ESTACIONES = [
  //   z     semiancho  arriba  abajo  forma  centro (el morro cae ligeramente)
  [-2.45, 0.004, 0.004, -0.004, 2.0, -0.09],
  [-2.25, 0.075, 0.07, -0.07, 2.0, -0.08],
  [-2.0, 0.135, 0.125, -0.12, 2.1, -0.06],
  [-1.75, 0.175, 0.17, -0.15, 2.2, -0.035],
  [-1.45, 0.2, 0.21, -0.17, 2.4, -0.01],   // cabina
  [-1.17, 0.23, 0.22, -0.2, 2.6, 0],
  [-1.04, 0.25, 0.22, -0.22, 2.8, 0],
  [-1.0, 0.28, 0.22, -0.37, 3.4, 0],       // bocas de las tomas de aire (escalón hacia delante)
  [-0.6, 0.3, 0.225, -0.38, 3.4, 0],
  [0.0, 0.31, 0.225, -0.36, 3.1, 0],       // zona de motores: solo algo más ancha que la cabina
  [0.9, 0.31, 0.21, -0.32, 2.9, 0],
  [1.6, 0.29, 0.18, -0.27, 2.7, 0],
  [2.05, 0.26, 0.15, -0.21, 2.5, 0],
  [2.22, 0.24, 0.13, -0.18, 2.4, 0],
];
function seccion(z) {
  let i = 0;
  while (i < ESTACIONES.length - 2 && z > ESTACIONES[i + 1][0]) i++;
  const A = ESTACIONES[i], B = ESTACIONES[i + 1];
  const t = suave(Math.min(1, Math.max(0, (z - A[0]) / (B[0] - A[0]))));
  return [1, 2, 3, 4, 5].map(k => lerp(A[k], B[k], t));
}
function geometriaFuselaje() {
  const N = 90, M = 48, z0 = ESTACIONES[0][0], z1 = ESTACIONES[ESTACIONES.length - 1][0];
  const pos = [], idx = [];
  for (let i = 0; i <= N; i++) {
    const z = lerp(z0, z1, i / N);
    const [w, arriba, abajo, n, cy] = seccion(z);
    for (let j = 0; j <= M; j++) {
      const th = (j / M) * Math.PI * 2;
      const c = Math.cos(th), s = Math.sin(th);
      const e = 2 / n;
      const x = w * Math.sign(c) * Math.pow(Math.abs(c), e);
      const y = (s >= 0 ? arriba : -abajo) * Math.sign(s) * Math.pow(Math.abs(s), s >= 0 ? 2 / 2.2 : e);
      pos.push(x, y + cy, z);
    }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
    const a = i * (M + 1) + j, b = a + M + 1;
    idx.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export function crearAvion() {
  const avion = new THREE.Group();
  const gris = new THREE.MeshStandardMaterial({ color: 0x9ea7b3, metalness: 0.3, roughness: 0.5, side: THREE.DoubleSide });
  const grisOsc = new THREE.MeshStandardMaterial({ color: 0x737c8a, metalness: 0.35, roughness: 0.55 });
  const radomo = new THREE.MeshStandardMaterial({ color: 0x858d98, metalness: 0.2, roughness: 0.65 });
  const negro = new THREE.MeshStandardMaterial({ color: 0x05070c, metalness: 0.1, roughness: 0.95, side: THREE.DoubleSide });
  const tobera = new THREE.MeshStandardMaterial({ color: 0x4a4e57, metalness: 0.85, roughness: 0.3, side: THREE.DoubleSide });
  const cristal = new THREE.MeshStandardMaterial({ color: 0x1c2a4a, metalness: 0.95, roughness: 0.06, emissive: 0x24368c, emissiveIntensity: 0.25 });

  const torno = (perfil, mat, segs = 32) => {
    const g = new THREE.LatheGeometry(perfil.map(([r, z]) => new THREE.Vector2(Math.max(r, 0.0005), z)), segs);
    g.rotateX(Math.PI / 2);
    return new THREE.Mesh(g, mat);
  };
  const lamina = (puntos, grosor, mat) => {
    const sh = new THREE.Shape(puntos.map(([x, z]) => new THREE.Vector2(x, z)));
    const g = new THREE.ExtrudeGeometry(sh, { depth: grosor, bevelEnabled: true, bevelThickness: grosor * 0.4, bevelSize: 0.015, bevelSegments: 2, curveSegments: 6 });
    g.translate(0, 0, -grosor / 2);
    g.rotateX(Math.PI / 2);
    return new THREE.Mesh(g, mat);
  };

  // --- Fuselaje esculpido ---
  avion.add(new THREE.Mesh(geometriaFuselaje(), gris));
  // Radomo (punta del morro) en un gris algo más oscuro
  const punta = torno([[0.0005, -2.46], [0.05, -2.32], [0.09, -2.15]], radomo, 32);
  punta.scale.set(1, 0.92, 1);
  punta.position.y = -0.08;
  avion.add(punta);

  // Lomo dorsal suave detrás de la cabina
  const lomo = torno([[0.0005, -1.05], [0.07, -0.8], [0.09, 0.4], [0.07, 1.4], [0.0005, 1.95]], gris, 24);
  lomo.scale.set(1.15, 1, 1);
  lomo.position.y = 0.2;
  avion.add(lomo);

  // Cabina de burbuja
  const cab = new THREE.Mesh(new THREE.SphereGeometry(0.15, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), cristal);
  cab.scale.set(1.05, 1.25, 3.3);
  cab.position.set(0, 0.14, -1.45);   // hundida en el fuselaje para que no flote
  avion.add(cab);

  // --- Dos tomas de aire ventrales, integradas bajo el fuselaje ---
  // Bocas: dos aberturas oscuras separadas por un divisor central, con el labio inferior adelantado
  for (const sx of [-1, 1]) {
    const boca = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.14), negro);
    boca.position.set(sx * 0.117, -0.29, -1.045);
    avion.add(boca);
  }
  const divisor = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.16, 0.22), gris);
  divisor.position.set(0, -0.29, -0.97);
  avion.add(divisor);
  const labio = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.025, 0.14), grisOsc);
  labio.position.set(0, -0.37, -1.06);
  labio.rotation.x = -0.12;
  avion.add(labio);

  // --- Ala delta recortada (borde de ataque ~53°) ---
  const ala = lamina([
    [0.3, -0.35], [1.6, 1.38], [1.66, 1.45], [1.66, 1.92], [0.3, 1.98],
    [-0.3, 1.98], [-1.66, 1.92], [-1.66, 1.45], [-1.6, 1.38], [-0.3, -0.35],
  ], 0.045, gris);
  ala.position.y = -0.12;
  avion.add(ala);
  for (const sx of [-1, 1]) {
    const flap = lamina([[0.45 * sx, 1.76], [1.6 * sx, 1.72], [1.6 * sx, 1.92], [0.45 * sx, 1.97]], 0.05, grisOsc);
    flap.position.y = -0.12;
    avion.add(flap);
  }
  // Pods en las puntas del ala
  for (const x of [-1.68, 1.68]) {
    const pod = torno([[0.0005, 1.0], [0.04, 1.2], [0.045, 1.7], [0.035, 2.02]], grisOsc, 16);
    pod.position.set(x, -0.12, 0);
    avion.add(pod);
  }

  // --- Canards, a los lados de las tomas de aire, bajo la cabina ---
  const canard = lamina([
    [0.18, -0.2], [0.78, 0.18], [0.8, 0.33], [0.18, 0.3],
    [-0.18, 0.3], [-0.8, 0.33], [-0.78, 0.18], [-0.18, -0.2],
  ], 0.028, gris);
  canard.position.set(0, -0.02, -1.22);
  avion.add(canard);

  // --- Deriva: borde de ataque en flecha y punta inclinada y redondeada (no cuadrada) ---
  const sh = new THREE.Shape();
  sh.moveTo(0.8, 0);
  sh.lineTo(1.78, 0.9);                       // borde de ataque
  sh.quadraticCurveTo(1.86, 0.97, 1.95, 0.96); // punta redondeada
  sh.lineTo(2.12, 0.86);                      // punta inclinada hacia atrás
  sh.lineTo(2.1, 0.0);                        // borde de salida (timón)
  sh.lineTo(0.8, 0);
  const gD = new THREE.ExtrudeGeometry(sh, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.012, bevelSegments: 2, curveSegments: 8 });
  gD.translate(0, 0, -0.02);
  gD.rotateY(-Math.PI / 2);
  const deriva = new THREE.Mesh(gD, gris);
  deriva.position.y = 0.18;
  avion.add(deriva);
  const timon = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.6, 0.16), grisOsc);
  timon.position.set(0, 0.55, 2.03);
  avion.add(timon);

  // --- Dos toberas juntas, saliendo apenas del final del fuselaje ---
  const fuego = new THREE.MeshBasicMaterial({ color: AMARILLO, transparent: true, opacity: 0.9 });
  for (const x of [-0.115, 0.115]) {
    const tob = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.105, 0.18, 24, 1, true), tobera);
    tob.rotation.x = Math.PI / 2;
    tob.position.set(x, -0.05, 2.28);
    avion.add(tob);
    const fondo = new THREE.Mesh(new THREE.CircleGeometry(0.095, 24), negro);
    fondo.position.set(x, -0.05, 2.2);
    avion.add(fondo);
    const llama = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.4, 20, 1, true), fuego);
    llama.rotation.x = Math.PI / 2;
    llama.position.set(x, -0.05, 2.58);
    llama.name = 'llama';
    avion.add(llama);
  }
  const luz = new THREE.PointLight(AMARILLO, 3, 3);
  luz.position.set(0, 0, 2.8);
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
  const puntas = [new THREE.Vector3(-1.68, -0.12, 2.0), new THREE.Vector3(1.68, -0.12, 2.0)];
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
