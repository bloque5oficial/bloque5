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
  [-2.46, 0.004, 0.004, -0.004, 2.0, -0.03],
  [-2.2, 0.07, 0.07, -0.06, 2.0, -0.03],
  [-1.95, 0.12, 0.12, -0.1, 2.1, -0.02],
  [-1.7, 0.165, 0.165, -0.13, 2.2, -0.01],
  [-1.4, 0.2, 0.2, -0.16, 2.4, 0],          // cabina
  [-1.1, 0.23, 0.22, -0.19, 2.6, 0],
  [-0.8, 0.27, 0.23, -0.24, 3.0, 0],        // tomas de aire (pieza aparte bajo la panza)
  [-0.45, 0.3, 0.23, -0.3, 3.2, 0],
  [0.2, 0.31, 0.22, -0.32, 3.1, 0],         // motores: ancho casi constante hasta la cola
  [1.0, 0.31, 0.2, -0.3, 2.9, 0],
  [1.7, 0.31, 0.18, -0.26, 2.7, 0],
  [2.1, 0.3, 0.16, -0.22, 2.5, 0],
  [2.2, 0.29, 0.15, -0.21, 2.4, 0],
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
  const pos = [], idx = [], uv = [];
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
      uv.push(i / N, j / M);
    }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
    const a = i * (M + 1) + j, b = a + M + 1;
    idx.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// Líneas de paneles muy sutiles (textura generada, sin imágenes externas)
function texturaPaneles() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 512;
  const x = c.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, 1024, 512);
  x.strokeStyle = '#c3c9d2'; x.lineWidth = 2;
  const linea = (a, b, c2, d) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c2, d); x.stroke(); };
  for (const f of [0.2, 0.34, 0.47, 0.6, 0.74, 0.87]) linea(f * 1024, 0, f * 1024, 512);   // cuadernas
  for (const f of [0.12, 0.38, 0.62, 0.88]) linea(0.34 * 1024, f * 512, 1024, f * 512);   // largueros
  x.lineWidth = 1.5;
  for (const [a, b, w, h] of [[400, 100, 50, 34], [560, 90, 70, 40], [560, 380, 70, 40], [700, 210, 44, 30], [830, 120, 60, 36], [830, 360, 60, 36], [300, 40, 40, 30], [300, 440, 40, 30]])
    x.strokeRect(a, b, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// Cielo para los reflejos del metal: arriba claro, horizonte azul Bloque 5, abajo navy
export function entornoCielo(renderer) {
  const pm = new THREE.PMREMGenerator(renderer);
  const s = new THREE.Scene();
  const g = new THREE.SphereGeometry(10, 48, 24);
  const p = g.attributes.position, col = [];
  const alto = new THREE.Color(0xf2f4f8), medio = new THREE.Color(0x8d9bb8), bajo = new THREE.Color(0x1a2440), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) / 10;
    if (y > 0) c.copy(medio).lerp(alto, Math.pow(y, 0.7)); else c.copy(medio).lerp(bajo, Math.pow(-y, 0.5));
    col.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const sol = new THREE.Mesh(new THREE.SphereGeometry(1.2, 16, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 6, 5.5) }));
  sol.position.set(5, 7, 4);
  s.add(sol);
  const env = pm.fromScene(s, 0.03).texture;
  pm.dispose();
  return env;
}

export function crearAvion() {
  const avion = new THREE.Group();
  const gris = new THREE.MeshStandardMaterial({ color: 0x9ea7b3, metalness: 0.45, roughness: 0.42, side: THREE.DoubleSide });
  const grisPaneles = gris.clone();
  grisPaneles.map = texturaPaneles();
  const grisOsc = new THREE.MeshStandardMaterial({ color: 0x737c8a, metalness: 0.45, roughness: 0.5 });
  const radomo = new THREE.MeshStandardMaterial({ color: 0x858d98, metalness: 0.2, roughness: 0.65 });
  const negro = new THREE.MeshStandardMaterial({ color: 0x05070c, metalness: 0.1, roughness: 0.95, side: THREE.DoubleSide });
  const tobera = new THREE.MeshStandardMaterial({ color: 0x4a4e57, metalness: 0.85, roughness: 0.3, side: THREE.DoubleSide });
  const cristal = new THREE.MeshStandardMaterial({ color: 0x55658a, metalness: 1, roughness: 0.05, emissive: 0x2a2410, emissiveIntensity: 0.3 });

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
  avion.add(new THREE.Mesh(geometriaFuselaje(), grisPaneles));
  // Radomo (punta del morro) en un gris algo más oscuro
  const punta = torno([[0.0005, -2.46], [0.05, -2.32], [0.09, -2.15]], radomo, 32);
  punta.scale.set(1, 0.92, 1);
  punta.position.y = -0.03;
  avion.add(punta);

  // Lomo dorsal suave detrás de la cabina
  const lomo = torno([[0.0005, -1.05], [0.07, -0.8], [0.09, 0.4], [0.07, 1.4], [0.0005, 1.95]], gris, 24);
  lomo.scale.set(1.15, 1, 1);
  lomo.position.y = 0.2;
  avion.add(lomo);

  // Cabina en lágrima: parabrisas que nace del morro y se funde con el lomo, con su arco
  const cabina = new THREE.Group();
  cabina.add(torno([[0.0005, -1.8], [0.06, -1.7], [0.118, -1.54], [0.148, -1.34], [0.146, -1.14], [0.118, -0.94], [0.065, -0.78], [0.0005, -0.68]], cristal, 40));
  const arco = new THREE.Mesh(new THREE.TorusGeometry(0.139, 0.006, 8, 32, Math.PI), grisOsc);
  arco.position.z = -1.4;
  cabina.add(arco);
  cabina.scale.set(0.98, 1.4, 1);
  cabina.position.y = 0.155;
  avion.add(cabina);

  // --- Toma de aire ventral en "sonrisa": una pieza con dos bocas, labio inferior adelantado ---
  const perfil = new THREE.Shape();
  perfil.moveTo(-0.215, -0.17);
  perfil.lineTo(0.215, -0.17);
  perfil.quadraticCurveTo(0.24, -0.172, 0.235, -0.2);
  perfil.quadraticCurveTo(0.225, -0.29, 0.15, -0.34);         // costados que se cierran hacia abajo
  perfil.quadraticCurveTo(0.08, -0.365, 0, -0.362);
  perfil.quadraticCurveTo(-0.08, -0.365, -0.15, -0.34);
  perfil.quadraticCurveTo(-0.225, -0.29, -0.235, -0.2);
  perfil.quadraticCurveTo(-0.24, -0.172, -0.215, -0.17);
  const boca = sx => {
    const h = new THREE.Path();
    const pts = [[0.016, -0.19], [0.205, -0.19], [0.196, -0.25], [0.13, -0.312], [0.016, -0.325]];
    h.moveTo(sx * pts[0][0], pts[0][1]);
    pts.slice(1).forEach(([x, y]) => h.lineTo(sx * x, y));
    h.lineTo(sx * pts[0][0], pts[0][1]);
    return h;
  };
  const bocas = [boca(1), boca(-1)];
  perfil.holes.push(...bocas);
  const L = 0.95, z0 = -1.0;
  const gT = new THREE.ExtrudeGeometry(perfil, { depth: L, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.006, bevelSegments: 3, steps: 10, curveSegments: 12 });
  const pT = gT.attributes.position;
  for (let i = 0; i < pT.count; i++) {
    let x = pT.getX(i), y = pT.getY(i), z = pT.getZ(i) + z0;
    if (z < z0 + 0.05) z += (y + 0.17) * 0.45;                     // boca inclinada: abajo más adelantada
    const t = suave(Math.min(1, Math.max(0, (z - (z0 + 0.3)) / 0.65)));
    y = -0.17 + (y + 0.17) * (1 - 0.45 * t);                        // al final se esconde en la panza
    x *= 1 - 0.12 * t;
    pT.setXYZ(i, x, y, z);
  }
  gT.computeVertexNormals();
  avion.add(new THREE.Mesh(gT, gris));
  // Fondo oscuro de los conductos, algo hundido
  const gFondo = new THREE.ShapeGeometry(bocas.map(h => new THREE.Shape(h.getPoints())));
  const pF = gFondo.attributes.position;
  for (let i = 0; i < pF.count; i++) pF.setZ(i, z0 + 0.03 + (pF.getY(i) + 0.17) * 0.45);   // paralelo a la boca
  avion.add(new THREE.Mesh(gFondo, negro));

  // --- Ala delta (flecha ~53°) en dos mitades con ligero anhedro, como en las vistas reales ---
  // Cada mitad lleva su flaperón, su pod de punta y dos carenados de actuadores por debajo
  for (const sx of [-1, 1]) {
    const mitad = new THREE.Group();
    const m = pts => pts.map(([x, z]) => [x * sx, z]);
    mitad.add(lamina(m([[0.3, -0.46], [1.58, 1.08], [1.63, 1.14], [1.63, 1.6], [0.3, 1.6]]), 0.045, gris));
    mitad.add(lamina(m([[0.42, 1.44], [1.56, 1.44], [1.56, 1.6], [0.42, 1.6]]), 0.05, grisOsc));
    const pod = torno([[0.0005, 0.88], [0.04, 1.02], [0.048, 1.2], [0.048, 1.6], [0.035, 1.76], [0.0005, 1.8]], grisOsc, 16);
    pod.position.x = 1.65 * sx;
    mitad.add(pod);
    for (const x of [0.72, 1.18]) {
      const act = torno([[0.0005, 0.95], [0.022, 1.12], [0.026, 1.5], [0.018, 1.7], [0.0005, 1.76]], gris, 12);
      act.position.set(x * sx, -0.035, 0);
      mitad.add(act);
    }
    mitad.position.y = -0.15;
    mitad.rotation.z = -sx * 0.05;
    avion.add(mitad);
  }

  // --- Canards: muy adelantados, bajo la cabina y algo caídos hacia fuera ---
  for (const sx of [-1, 1]) {
    const c = lamina([[0.18, -1.78], [0.64, -1.3], [0.66, -1.22], [0.18, -1.08]].map(([x, z]) => [x * sx, z]), 0.026, gris);
    const g = new THREE.Group();
    g.add(c);
    g.position.y = -0.03;
    g.rotation.z = -sx * 0.12;
    avion.add(g);
  }

  // --- Deriva: grande, muy retrasada, con la punta sobresaliendo por detrás de las toberas ---
  const sh = new THREE.Shape();
  sh.moveTo(1.28, 0);
  sh.lineTo(2.26, 0.74);                        // borde de ataque
  sh.quadraticCurveTo(2.32, 0.8, 2.42, 0.8);    // punta
  sh.lineTo(2.6, 0.78);
  sh.lineTo(2.25, 0.0);                         // borde de salida (timón)
  sh.lineTo(1.28, 0);
  const gD = new THREE.ExtrudeGeometry(sh, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.012, bevelSegments: 2, curveSegments: 8 });
  gD.translate(0, 0, -0.02);
  gD.rotateY(-Math.PI / 2);
  const deriva = new THREE.Mesh(gD, gris);
  deriva.position.y = 0.16;
  avion.add(deriva);
  // Timón: franja más oscura junto al borde de salida
  const sT = new THREE.Shape();
  sT.moveTo(2.08, 0.08); sT.lineTo(2.29, 0.08); sT.lineTo(2.55, 0.66); sT.lineTo(2.36, 0.66); sT.lineTo(2.08, 0.08);
  const gT2 = new THREE.ExtrudeGeometry(sT, { depth: 0.05, bevelEnabled: false });
  gT2.translate(0, 0, -0.025);
  gT2.rotateY(-Math.PI / 2);
  const timon = new THREE.Mesh(gT2, grisOsc);
  timon.position.y = 0.16;
  avion.add(timon);

  // --- Dos toberas grandes, casi juntas, con anillo y postcombustión en capas ---
  const nucleo = new THREE.MeshBasicMaterial({ color: 0xfff3c4, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
  const fuego = new THREE.MeshBasicMaterial({ color: AMARILLO, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
  const brasa = new THREE.MeshBasicMaterial({ color: 0xff9d2e, side: THREE.DoubleSide });
  for (const x of [-0.15, 0.15]) {
    const tob = new THREE.Mesh(new THREE.CylinderGeometry(0.122, 0.138, 0.24, 32, 1, true), tobera);
    tob.rotation.x = Math.PI / 2;
    tob.position.set(x, -0.04, 2.3);
    avion.add(tob);
    const anillo = new THREE.Mesh(new THREE.TorusGeometry(0.123, 0.01, 8, 32), tobera);
    anillo.position.set(x, -0.04, 2.42);
    avion.add(anillo);
    const fondo = new THREE.Mesh(new THREE.CircleGeometry(0.115, 28), brasa);
    fondo.position.set(x, -0.04, 2.26);
    avion.add(fondo);
    for (const [r, l, m] of [[0.06, 0.24, nucleo], [0.105, 0.46, fuego]]) {
      const llama = new THREE.Mesh(new THREE.ConeGeometry(r, l, 20, 1, true), m);
      llama.rotation.x = Math.PI / 2;
      llama.position.set(x, -0.04, 2.42 + l / 2);
      llama.name = 'llama';
      avion.add(llama);
    }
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

  escena.environment = entornoCielo(renderer);
  escena.environmentIntensity = 0.9;
  escena.add(new THREE.HemisphereLight(0xcfe0ff, NAVY, 0.8));
  const sol = new THREE.DirectionalLight(0xffffff, 2.2);
  sol.position.set(4, 6, 5);
  escena.add(sol);
  const contra = new THREE.DirectionalLight(AZUL, 2);
  contra.position.set(-5, -2, -4);
  escena.add(contra);

  const avion = crearAvion();
  escena.add(avion);
  const llamas = avion.children.filter(c => c.name === 'llama');

  // Estelas: partículas suaves que nacen en las puntas de ala; se rellenan los huecos entre
  // fotogramas para que se vea un hilo continuo y se apagan poco a poco
  const POR_TRAMO = ligero ? 3 : 5;
  const N = ligero ? 900 : 2200;
  const DECAE = ligero ? 0.009 : 0.0055;
  const pos = new Float32Array(N * 3).fill(9999);
  const col = new Float32Array(N * 3);
  const vida = new Float32Array(N);
  const geoEstela = new THREE.BufferGeometry();
  geoEstela.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geoEstela.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const cEst = document.createElement('canvas');
  cEst.width = cEst.height = 64;
  const gx = cEst.getContext('2d'), grad = gx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)'); grad.addColorStop(0.4, 'rgba(255,255,255,.45)'); grad.addColorStop(1, 'rgba(255,255,255,0)');
  gx.fillStyle = grad; gx.fillRect(0, 0, 64, 64);
  const estela = new THREE.Points(geoEstela, new THREE.PointsMaterial({
    size: 0.13, map: new THREE.CanvasTexture(cEst), vertexColors: true, transparent: true,
    blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  escena.add(estela);
  let iEstela = 0;
  const puntas = [new THREE.Vector3(-1.65, -0.23, 1.78), new THREE.Vector3(1.65, -0.23, 1.78)];
  const previas = [null, null];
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
      puntas.forEach((p, k) => {
        tmp.copy(p).applyMatrix4(avion.matrixWorld);
        const antes = previas[k] || tmp.clone();
        for (let s2 = 1; s2 <= POR_TRAMO; s2++) {
          const f = s2 / POR_TRAMO;
          pos[iEstela * 3] = antes.x + (tmp.x - antes.x) * f;
          pos[iEstela * 3 + 1] = antes.y + (tmp.y - antes.y) * f;
          pos[iEstela * 3 + 2] = antes.z + (tmp.z - antes.z) * f;
          vida[iEstela] = 1;
          iEstela = (iEstela + 1) % N;
        }
        previas[k] = tmp.clone();
      });
      for (let i = 0; i < N; i++) {
        if (vida[i] > 0) {
          vida[i] -= DECAE;
          pos[i * 3 + 1] += 0.0015;
          const v = Math.max(0, vida[i]) * 0.55;
          col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = v;
          if (vida[i] <= 0) pos[i * 3] = 9999;
        }
      }
      geoEstela.attributes.color.needsUpdate = true;
      geoEstela.attributes.position.needsUpdate = true;
      estrellas.rotation.y = t * 0.004;
    }
    renderer.render(escena, camara);
  }
  requestAnimationFrame(frame);

  return { setProgreso: p => { objetivo = p; } };
}
