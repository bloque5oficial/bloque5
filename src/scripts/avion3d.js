/* Bloque 5 · Eurofighter estilizado en 3D (three.js) para el hero de la home.
   El progreso del scroll (0 → 1) se recibe con setProgreso() desde movimiento.js. */
import * as THREE from 'three';

const AZUL = 0x0c2392, NAVY = 0x000c3f, AMARILLO = 0xffcc00;

function crearAvion() {
  const avion = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: 0x8e9ab8, metalness: 0.55, roughness: 0.38 });
  const oscuro = new THREE.MeshStandardMaterial({ color: 0x2a3550, metalness: 0.4, roughness: 0.5 });
  const cabina = new THREE.MeshStandardMaterial({ color: 0x0a1030, metalness: 0.9, roughness: 0.08, emissive: 0x1a2a80, emissiveIntensity: 0.25 });

  // Fuselaje: perfil de revolución a lo largo del eje Z (morro hacia -Z)
  const perfil = [];
  const L = 4.2;
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const r = t < 0.22 ? 0.26 * Math.sqrt(t / 0.22) : t > 0.92 ? 0.26 - (t - 0.92) * 0.5 : 0.26;
    perfil.push(new THREE.Vector2(Math.max(r, 0.001), t * L));
  }
  const fus = new THREE.Mesh(new THREE.LatheGeometry(perfil, 32), metal);
  fus.rotation.x = Math.PI / 2;  // el perfil (eje Y) pasa al eje Z: morro en -Z, cola en +Z
  fus.position.z = -L / 2;
  avion.add(fus);

  // Cabina
  const cab = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), cabina);
  cab.scale.set(0.9, 0.9, 2.6);
  cab.position.set(0, 0.16, -1.25);
  avion.add(cab);

  const extruir = (puntos, grosor, mat) => {
    const s = new THREE.Shape(puntos.map(([x, y]) => new THREE.Vector2(x, y)));
    const g = new THREE.ExtrudeGeometry(s, { depth: grosor, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 });
    g.translate(0, 0, -grosor / 2);
    return new THREE.Mesh(g, mat);
  };

  // Ala delta (vista en planta: x = envergadura, y = longitud hacia la cola)
  const ala = extruir([[0, -0.45], [2.05, 1.55], [1.85, 1.75], [0, 1.6], [-1.85, 1.75], [-2.05, 1.55]], 0.06, metal);
  ala.rotation.x = Math.PI / 2;
  ala.position.y = -0.05;
  avion.add(ala);

  // Canards
  const canard = extruir([[0, -0.05], [0.75, 0.32], [0.68, 0.42], [0, 0.32], [-0.68, 0.42], [-0.75, 0.32]], 0.03, metal);
  canard.rotation.x = Math.PI / 2;
  canard.position.set(0, 0.02, -1.35);
  avion.add(canard);

  // Deriva vertical
  const deriva = extruir([[0, 0], [0.95, 0], [1.3, 1.05], [1.05, 1.05]], 0.05, oscuro);
  deriva.rotation.y = -Math.PI / 2;
  deriva.position.set(0, 0.2, 0.75);
  avion.add(deriva);

  // Toberas con brillo
  const fuego = new THREE.MeshBasicMaterial({ color: AMARILLO });
  for (const x of [-0.13, 0.13]) {
    const tob = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.25, 20, 1, true), oscuro);
    tob.rotation.x = Math.PI / 2;
    tob.position.set(x, -0.04, 2.15);
    avion.add(tob);
    const llama = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.6, 16), fuego);
    llama.rotation.x = Math.PI / 2;
    llama.position.set(x, -0.04, 2.55);
    llama.name = 'llama';
    avion.add(llama);
  }
  const luz = new THREE.PointLight(AMARILLO, 3, 3);
  luz.position.set(0, 0, 2.7);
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
  const puntas = [new THREE.Vector3(-2.0, -0.05, 1.6), new THREE.Vector3(2.0, -0.05, 1.6)];
  const tmp = new THREE.Vector3();

  // Estrellas de fondo
  const nE = ligero ? 250 : 600;
  const ePos = new Float32Array(nE * 3);
  for (let i = 0; i < nE; i++) { ePos[i * 3] = (Math.random() - 0.5) * 80; ePos[i * 3 + 1] = (Math.random() - 0.3) * 40; ePos[i * 3 + 2] = -20 - Math.random() * 60; }
  const gE = new THREE.BufferGeometry();
  gE.setAttribute('position', new THREE.BufferAttribute(ePos, 3));
  const estrellas = new THREE.Points(gE, new THREE.PointsMaterial({ color: 0xffffff, size: 0.12, transparent: true, opacity: 0.7 }));
  escena.add(estrellas);

  let progreso = 0, objetivo = 0, raton = { x: 0, y: 0 }, visible = true, t0 = performance.now();

  function ajustar() {
    const { clientWidth: w, clientHeight: h } = canvas;
    renderer.setSize(w, h, false);
    camara.aspect = w / h;
    // En pantallas estrechas alejamos la cámara para que el avión quepa
    camara.position.z = w / h < 0.8 ? 19 : 12;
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
    const x = THREE.MathUtils.lerp(3.4, -1.5, p) + Math.sin(p * Math.PI) * -1.2;
    const y = THREE.MathUtils.lerp(-0.9, 4.2, p * p) + bob;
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
