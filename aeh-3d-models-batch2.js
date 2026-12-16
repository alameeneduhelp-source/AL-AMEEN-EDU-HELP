/* AL AMEEN EDU HELP — Three.js chapter-wise 3D models, Batch 2 (IX/VIII).
   Exact registry only: class|subject|chapter title -> model id.
   Interactive: drag rotate, wheel/pinch zoom, slider, labels toggle. */
import * as THREE from './three.module.js';

export const REGISTRY = {
  'IX|Life Science|Physiological Processes of Life': 'kidney-excretion',
  'IX|Physical Science|Sound': 'sound-wave',
  'IX|Physical Science|Heat': 'heat-expansion',
  'VIII|Physical Science|Physical Environment: Heat': 'heat-expansion',
  'IX|Physical Science|Mole Concept': 'mole-solution',
  'IX|Physical Science|Solution': 'mole-solution',
  'IX|Physical Science|Acids, Bases and Salts': 'mole-solution',
  'IX|Geography|Movements of the Earth': 'earth-movements',
  'IX|Geography|Earth as a Planet': 'earth-movements',
  'IX|Mathematics|Theory of Sets': 'set-venn',
  'IX|Mathematics|Theory of Probability': 'probability-dice',
  'IX|Mathematics|Different Properties of Parallelogram': 'parallelogram',
  'VIII|Physical Science|Physical Environment: Force and Pressure': 'force-pressure',
  'VIII|Physical Science|Physical Environment: Forces Active Without Contact': 'force-pressure',
  'VIII|Life Science|World of Microbes': 'microbes',
  'VIII|Geography|Interior of the Earth': 'earth-interior',
  'VIII|Geography|Unstable Earth': 'earth-interior',
  'VIII|Geography|Rocks': 'earth-interior',
  'VIII|Mathematics|Properties of Parallel Lines and Transversals': 'parallel-transversal',
};
export const MODEL_INFO = {
  'kidney-excretion': { title: 'Kidney & Excretion', bn: 'বৃক্ক ও রেচন', slider: 'Filtration rate' },
  'sound-wave': { title: 'Sound Wave', bn: 'শব্দ তরঙ্গ', slider: 'Frequency' },
  'heat-expansion': { title: 'Heat & Expansion', bn: 'তাপ ও প্রসারণ', slider: 'Temperature' },
  'mole-solution': { title: 'Mole & Solution', bn: 'মোল ও দ্রবণ', slider: 'Concentration' },
  'earth-movements': { title: 'Earth Movements', bn: 'পৃথিবীর গতি', slider: 'Season / orbit position' },
  'set-venn': { title: 'Sets — Venn Diagram', bn: 'সেট ও ভেন চিত্র', slider: 'Overlap (A ∩ B)' },
  'probability-dice': { title: 'Probability — Dice', bn: 'সম্ভাবনা', slider: 'Roll the dice' },
  'parallelogram': { title: 'Parallelogram Properties', bn: 'সামান্তরিকের ধর্ম', slider: 'Angle at A' },
  'force-pressure': { title: 'Force & Pressure', bn: 'বল ও চাপ', slider: 'Applied force' },
  'microbes': { title: 'World of Microbes', bn: 'অণুজীবের জগৎ', slider: 'Growth / zoom' },
  'earth-interior': { title: 'Interior of the Earth', bn: 'পৃথিবীর অভ্যন্তর', slider: 'Cutaway depth' },
  'parallel-transversal': { title: 'Parallel Lines & Transversal', bn: 'সমান্তরাল রেখা ও তির্যক', slider: 'Transversal angle' },
};

const M = {
  std: (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .45, metalness: .08, ...o }),
  glass: (c = 0xbfe6ff, op = .32) => new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: op, roughness: .08, side: THREE.DoubleSide }),
  glow: c => new THREE.MeshBasicMaterial({ color: c }),
};
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
function mesh(geo, mat, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); return m; }
function label(text, pos, scale = 1) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 112;
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(8,20,48,.85)'; g.beginPath(); g.roundRect(6, 14, 500, 84, 26); g.fill();
  g.strokeStyle = 'rgba(255,209,102,.9)'; g.lineWidth = 4; g.stroke();
  g.fillStyle = '#fff'; g.font = 'bold 42px system-ui,sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 58, 480);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthTest: false }));
  sp.position.copy(pos); sp.scale.set(1.9 * scale, .42 * scale, 1); sp.renderOrder = 10;
  sp.userData.isLabel = true; return sp;
}
function beam(from, to, color, radius = .04, opacity = .95) {
  const dir = new THREE.Vector3().subVectors(to, from), len = dir.length();
  const m = mesh(new THREE.CylinderGeometry(radius, radius, len, 10, 1, true),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity }));
  m.position.copy(from).addScaledVector(dir, .5);
  m.quaternion.setFromUnitVectors(V3(0, 1, 0), dir.normalize()); return m;
}
function tube(points, radius, color, closed = false) {
  const curve = new THREE.CatmullRomCurve3(points, closed);
  return { mesh: mesh(new THREE.TubeGeometry(curve, 90, radius, 10, closed), M.std(color)), curve };
}
function box(w, h, d, c, x, y, z) { return mesh(new THREE.BoxGeometry(w, h, d), M.std(c), x, y, z); }
function ball(r, c, x, y, z, glow = false) { return mesh(new THREE.SphereGeometry(r, 24, 18), glow ? M.glow(c) : M.std(c), x, y, z); }

/* 1 Kidney + nephron: exact IX Physiological Processes (excretion) */
function buildKidney() {
  const g = new THREE.Group();
  const geo = new THREE.SphereGeometry(1.35, 48, 36), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    x -= Math.exp(-y * y * 1.5) * Math.max(0, x) * .55;
    p.setXYZ(i, x * .82, y * 1.22, z * .62);
  }
  geo.computeVertexNormals();
  const kidney = mesh(geo, M.std(0x9e2b3a, { roughness: .3 }), -1.7, .25, 0); g.add(kidney);
  const inner = mesh(geo.clone(), M.std(0xd98a94), -1.62, .25, .28); inner.scale.setScalar(.72); g.add(inner);
  const artery = tube([V3(-.15, .85, 0), V3(-.95, .65, .1)], .13, 0xe53935);
  const vein = tube([V3(-.95, .1, .1), V3(-.1, -.05, 0)], .15, 0x3949ab);
  const ureter = tube([V3(-1.05, -.35, .1), V3(-.55, -1.5, .1), V3(-.35, -2.45, .1)], .1, 0xf2c14e);
  g.add(artery.mesh, vein.mesh, ureter.mesh);
  // nephron enlarged at right: glomerulus ball + tubule loop
  const glom = new THREE.Group(); glom.position.set(1.75, 1.15, 0); g.add(glom);
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4, r = .38 * Math.cbrt(i / 26) + .08;
    glom.add(ball(.11, i % 2 ? 0xef5350 : 0xff8a80, Math.cos(a) * r, Math.sin(a * 1.6) * r, Math.sin(a) * r));
  }
  const capsule = ball(.58, 0xffd9de, 1.75, 1.15, 0); capsule.material = M.glass(0xffd9de, .28); g.add(capsule);
  const tubule = tube([V3(1.95, .75, 0), V3(2.75, .25, 0), V3(2.35, -.85, 0), V3(1.65, -1.75, 0), V3(2.25, -2.45, 0)], .11, 0xffb74d);
  g.add(tubule.mesh);
  const drops = [];
  for (let i = 0; i < 22; i++) { const d = ball(.075, 0xffd54f, 0, 0, 0, true); drops.push(d); g.add(d); }
  g.add(label('Kidney', V3(-1.8, 2.25, 0)), label('Renal artery', V3(-.1, 1.45, 0), .9),
    label('Renal vein', V3(-.05, -.55, 0), .9), label('Ureter → bladder', V3(-.2, -2.75, 0), .95),
    label('Glomerulus', V3(1.75, 2.15, 0), .95), label('Nephron tubule', V3(2.55, -1.15, 0), .95));
  return { group: g, update(t, v) {
    const s = 1 + Math.sin(t * 2.2) * .018; kidney.scale.set(s, s, s);
    drops.forEach((d, i) => {
      const u = (i / drops.length + t * (.025 + v * .0014)) % 1;
      d.position.copy(tubule.curve.getPointAt(u));
    });
    glom.rotation.y = t * .5;
  } };
}

/* 2 Sound: tuning fork, compressions/rarefactions, ear */
function buildSound() {
  const g = new THREE.Group();
  const fork = new THREE.Group(); fork.position.set(-3.3, 0, 0); g.add(fork);
  fork.add(box(.18, 2.5, .18, 0xb0bec5, -.35, .75, 0), box(.18, 2.5, .18, 0xb0bec5, .35, .75, 0),
    box(.9, .25, .25, 0x90a4ae, 0, -.55, 0), box(.22, 1.5, .22, 0x607d8b, 0, -1.4, 0));
  const particles = [];
  for (let i = 0; i < 90; i++) {
    const x = -2.2 + (i % 30) * .17, y = -1.25 + Math.floor(i / 30) * 1.15;
    const p = ball(.075, 0x7fd4ff, x, y, (i % 3 - 1) * .22, true);
    p.userData = { x, y }; particles.push(p); g.add(p);
  }
  const ear = mesh(new THREE.TorusGeometry(.72, .24, 14, 36, Math.PI * 1.45), M.std(0xf2b28a), 3.55, .15, 0);
  ear.rotation.z = -2.25; g.add(ear, ball(.28, 0xd98a5f, 3.45, .1, .12));
  const wave = new THREE.Group(); g.add(wave);
  g.add(label('Tuning fork', V3(-2.85, 2.45, 0), .9), label('Compression', V3(-.7, 2.25, 0), .95),
    label('Rarefaction', V3(1.35, -2.25, 0), .95), label('Ear', V3(3.15, 1.65, 0), .75));
  return { group: g, update(t, v) {
    const f = 1.2 + v * .045, amp = .16 + v * .0018;
    fork.rotation.z = Math.sin(t * f * 6) * .025;
    particles.forEach(p => {
      p.position.x = p.userData.x + Math.sin(p.userData.x * f * 1.45 - t * f * 5) * amp;
    });
    wave.clear();
    for (let i = 0; i < 34; i++) {
      const x1 = -2.2 + i * .16, x2 = x1 + .16;
      wave.add(beam(V3(x1, Math.sin(x1 * f * 1.45 - t * f * 5) * .55 - 1.85, 0),
                    V3(x2, Math.sin(x2 * f * 1.45 - t * f * 5) * .55 - 1.85, 0), 0xffd166, .025));
    }
  } };
}

/* 3 Heat expansion: ball-and-ring + thermometer + bimetallic strip */
function buildHeat() {
  const g = new THREE.Group();
  const stand = box(.18, 3.4, .18, 0x607d8b, -2.8, -.2, 0); g.add(stand, box(1.5, .18, .8, 0x455a64, -2.8, -1.95, 0));
  const ring = mesh(new THREE.TorusGeometry(.72, .11, 14, 44), M.std(0xb0bec5), -1.55, .65, 0);
  ring.rotation.x = Math.PI / 2; g.add(ring, beam(V3(-2.8, 1.35, 0), V3(-1.55, .8, 0), 0x90a4ae, .06));
  const metalBall = ball(.58, 0xef5350, -1.55, 1.55, 0); g.add(metalBall);
  const flame = mesh(new THREE.ConeGeometry(.42, 1.05, 24), M.glow(0xff9100), -1.55, -1.25, 0); g.add(flame);
  // thermometer
  const tubeGlass = mesh(new THREE.CylinderGeometry(.2, .2, 3.6, 20), M.glass(), 1.15, .15, 0); g.add(tubeGlass);
  const mercury = mesh(new THREE.CylinderGeometry(.11, .11, 1, 14), M.glow(0xff1744), 1.15, -1.1, 0); g.add(mercury);
  g.add(ball(.34, 0xff1744, 1.15, -1.82, 0, true));
  for (let i = 0; i < 6; i++) g.add(box(.42, .035, .035, 0xffffff, 1.48, -1.45 + i * .62, .12));
  // bimetallic strip bending
  const strip = new THREE.Group(); strip.position.set(2.75, -1.65, 0); g.add(strip);
  const segA = [], segB = [];
  for (let i = 0; i < 9; i++) {
    const a = box(.34, .09, .42, 0xf2b134, 0, 0, 0), b = box(.34, .09, .42, 0x8d6e63, 0, 0, 0);
    segA.push(a); segB.push(b); strip.add(a, b);
  }
  g.add(label('Metal ball expands', V3(-1.75, 2.65, 0), 1.05), label('Ring', V3(-.35, .65, 0), .75),
    label('Thermometer', V3(1.2, 2.45, 0), .95), label('Bimetallic strip', V3(2.9, 1.35, 0), 1.0));
  return { group: g, update(t, v) {
    const hot = v / 100;
    metalBall.scale.setScalar(.82 + hot * .42);
    metalBall.position.y = 1.62 - Math.max(0, .55 - hot) * 1.55;
    metalBall.material.color.setHSL(.02, .85, .38 + hot * .2);
    flame.scale.set(1, .65 + hot * .8 + Math.sin(t * 11) * .08, 1);
    const h = .45 + hot * 2.9; mercury.scale.y = h; mercury.position.y = -1.62 + h / 2;
    segA.forEach((s, i) => {
      const a = hot * i * .16;
      s.position.set(Math.sin(a) * i * .3, i * .31 * Math.cos(a * .55), 0); s.rotation.z = -a;
      segB[i].position.set(s.position.x + .1, s.position.y, 0); segB[i].rotation.z = -a;
    });
  } };
}

/* 4 Mole & solution: beaker, solute particles, mole count */
function buildMole() {
  const g = new THREE.Group();
  const beaker = mesh(new THREE.CylinderGeometry(1.75, 1.45, 3.3, 40, 1, true), M.glass(0xcfefff, .2), -.8, -.25, 0);
  g.add(beaker, mesh(new THREE.CylinderGeometry(1.45, 1.45, .12, 40), M.glass(0xcfefff, .35), -.8, -1.9, 0));
  const liquid = mesh(new THREE.CylinderGeometry(1.55, 1.34, 2.15, 40),
    new THREE.MeshStandardMaterial({ color: 0x2196f3, transparent: true, opacity: .42 }), -.8, -.78, 0);
  g.add(liquid);
  const solute = [], solvent = [];
  for (let i = 0; i < 64; i++) {
    const a = i * 2.399, r = 1.15 * Math.sqrt((i % 23) / 23);
    const s = ball(.13, i % 2 ? 0xffd166 : 0xff7043, -.8 + Math.cos(a) * r, -1.55 + (i % 9) * .24, Math.sin(a) * r, true);
    s.userData = { a, r, y: s.position.y, ph: i }; solute.push(s); g.add(s);
  }
  for (let i = 0; i < 42; i++) {
    const a = i * 1.7, r = 1.2 * Math.sqrt((i % 17) / 17);
    const s = ball(.075, 0xb3e5fc, -.8 + Math.cos(a) * r, -1.6 + (i % 8) * .27, Math.sin(a) * r, true);
    s.userData = { a, r, y: s.position.y, ph: i * 2 }; solvent.push(s); g.add(s);
  }
  // balance + mole packet at right
  g.add(box(2.3, .16, .7, 0x90a4ae, 2.65, .55, 0), box(.18, 1.7, .18, 0x607d8b, 2.65, -.35, 0),
    box(1.3, .16, .9, 0x455a64, 2.65, -1.3, 0));
  const panL = mesh(new THREE.CylinderGeometry(.62, .45, .16, 28), M.std(0xf2b134), 1.75, .05, 0);
  const panR = panL.clone(); panR.position.x = 3.55; g.add(panL, panR);
  for (let i = 0; i < 12; i++) g.add(ball(.13, 0xffffff, 1.45 + (i % 4) * .22, .28 + Math.floor(i / 4) * .2, (i % 2) * .2 - .1));
  g.add(box(.75, .55, .55, 0x7e57c2, 3.55, .42, 0));
  g.add(label('Solution', V3(-.8, 2.15, 0)), label('Solute particles', V3(-2.65, -.6, 0), .95),
    label('1 mole = 6.022×10²³', V3(2.65, 1.75, 0), 1.1), label('Molar mass (g)', V3(2.65, -1.95, 0), .95));
  return { group: g, update(t, v) {
    const shown = Math.round(6 + v * .58);
    solute.forEach((s, i) => {
      s.visible = i < shown;
      const a = s.userData.a + t * .22;
      s.position.set(-.8 + Math.cos(a) * s.userData.r,
        s.userData.y + Math.sin(t * 1.7 + s.userData.ph) * .09, Math.sin(a) * s.userData.r);
    });
    solvent.forEach(s => {
      const a = s.userData.a - t * .13;
      s.position.set(-.8 + Math.cos(a) * s.userData.r,
        s.userData.y + Math.cos(t * 1.4 + s.userData.ph) * .07, Math.sin(a) * s.userData.r);
    });
    liquid.material.opacity = .28 + v * .0035;
  } };
}

/* 5 Earth movements: orbit, tilted axis, rotation, seasons */
function buildEarthMovements() {
  const g = new THREE.Group();
  const sun = ball(.78, 0xffc400, 0, 0, 0, true); g.add(sun);
  const rays = new THREE.Group(); g.add(rays);
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    rays.add(beam(V3(Math.cos(a) * .9, Math.sin(a) * .9, 0), V3(Math.cos(a) * 1.25, Math.sin(a) * 1.25, 0), 0xffd54f, .035));
  }
  const orbit = mesh(new THREE.TorusGeometry(3.05, .022, 8, 120),
    new THREE.MeshBasicMaterial({ color: 0x8ecbff, transparent: true, opacity: .65 }));
  orbit.rotation.x = Math.PI / 2; orbit.scale.set(1, .78, 1); g.add(orbit);
  const earthPivot = new THREE.Group(); g.add(earthPivot);
  const earth = new THREE.Group(); earthPivot.add(earth);
  const globe = ball(.72, 0x1e88e5, 0, 0, 0); earth.add(globe);
  [[.35, .28, .58], [-.42, .05, .52], [.05, -.42, .58], [-.15, .5, .42]].forEach(p => {
    const land = ball(.24, 0x43a047, p[0], p[1], p[2]); land.scale.z = .35; earth.add(land);
  });
  const axis = beam(V3(0, -1.25, 0), V3(0, 1.25, 0), 0xffffff, .03); earth.add(axis);
  earth.rotation.z = THREE.MathUtils.degToRad(23.5);
  const moon = ball(.2, 0xe0e0e0, 1.25, .25, 0); earthPivot.add(moon);
  g.add(label('Sun', V3(0, 1.45, 0), .8), label('23.5° axis', V3(3.15, 1.9, 0), .9),
    label('Revolution: 365¼ days', V3(0, -2.75, 0), 1.1), label('Rotation: 24 hours', V3(-2.45, 2.15, 0), .95));
  return { group: g, update(t, v) {
    const a = v / 100 * Math.PI * 2 + t * .035;
    earthPivot.position.set(Math.cos(a) * 3.05, 0, Math.sin(a) * 2.38);
    globe.rotation.y = t * .9;
    moon.position.set(Math.cos(t * 1.4) * 1.25, .25 + Math.sin(t * 1.4) * .18, Math.sin(t * 1.4) * .8);
    rays.rotation.z = t * .12;
    sun.scale.setScalar(1 + Math.sin(t * 2.4) * .035);
  } };
}

/* 6 Sets Venn */
function buildVenn() {
  const g = new THREE.Group();
  g.add(box(7.6, 4.7, .08, 0x10265c, 0, 0, -.55));
  const mkCircle = (c, x) => {
    const m = mesh(new THREE.CylinderGeometry(1.72, 1.72, .16, 56),
      new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: .48 }), x, .15, 0);
    m.rotation.x = Math.PI / 2; return m;
  };
  const A = mkCircle(0x42a5f5, -1.35), B = mkCircle(0xff7043, 1.35); g.add(A, B);
  const dots = [];
  for (let i = 0; i < 30; i++) {
    const d = ball(.11, 0xffffff, 0, 0, .25, true);
    d.userData = { side: i % 3, ph: i * 2.399, r: .35 + (i % 7) * .16 };
    dots.push(d); g.add(d);
  }
  g.add(label('Universal set U', V3(0, 2.75, 0), 1.05), label('Set A', V3(-2.55, 1.75, 0), .9),
    label('Set B', V3(2.55, 1.75, 0), .9), label('A ∩ B', V3(0, -1.65, 0), .9),
    label('A ∪ B', V3(0, -2.45, 0), .9));
  return { group: g, update(t, v) {
    const gap = 2.55 - v * .021;
    A.position.x = -gap / 2; B.position.x = gap / 2;
    dots.forEach(d => {
      const cx = d.userData.side === 0 ? A.position.x - .55 : d.userData.side === 1 ? B.position.x + .55 : 0;
      d.position.set(cx + Math.cos(d.userData.ph + t * .25) * d.userData.r * .55,
        .15 + Math.sin(d.userData.ph * 1.7 + t * .2) * d.userData.r * .8, .28);
      d.visible = d.userData.side !== 2 || v > 18;
    });
  } };
}

/* 7 Probability dice + outcome bars */
function buildProbability() {
  const g = new THREE.Group();
  const dice = new THREE.Group(); dice.position.set(-2.15, .55, 0); g.add(dice);
  dice.add(box(1.85, 1.85, 1.85, 0xf5f7fa, 0, 0, 0));
  const pipPos = { 1: [[0, 0]], 2: [[-.5, .5], [.5, -.5]], 3: [[-.55, .55], [0, 0], [.55, -.55]],
    4: [[-.5, .5], [.5, .5], [-.5, -.5], [.5, -.5]],
    5: [[-.55, .55], [.55, .55], [0, 0], [-.55, -.55], [.55, -.55]],
    6: [[-.5, .62], [.5, .62], [-.5, 0], [.5, 0], [-.5, -.62], [.5, -.62]] };
  const pips = [];
  for (let f = 1; f <= 6; f++) pipPos[f].forEach(p => {
    const pip = ball(.14, 0x10204a, p[0], p[1], .95); pip.scale.z = .35;
    pip.userData.face = f; pips.push(pip); dice.add(pip);
  });
  const bars = [], caps = [];
  for (let i = 0; i < 6; i++) {
    const b = box(.48, 1, .48, [0x42a5f5, 0x66bb6a, 0xffd166, 0xff7043, 0xab47bc, 0x26c6da][i],
      .75 + i * .68, -1.55, 0);
    bars.push(b); g.add(b);
    const cap = label(String(i + 1), V3(.75 + i * .68, -2.35, 0), .48); caps.push(cap); g.add(cap);
  }
  g.add(box(4.6, .08, .7, 0xffffff, 2.45, -2.02, 0));
  const faceLabel = label('P(6) = 1/6', V3(-2.15, 2.35, 0), 1.0); g.add(faceLabel);
  g.add(label('Favourable / Total', V3(-2.15, -1.75, 0), 1.05),
    label('Outcomes 1–6 equally likely', V3(2.45, 2.35, 0), 1.1));
  let lastFace = 6;
  return { group: g, update(t, v) {
    const rolling = v > 4 && v < 96;
    const face = rolling ? 1 + Math.floor(Math.abs(Math.sin(t * 7 + v)) * 6) % 6
                         : 1 + Math.round(v / 20) % 6;
    lastFace = face;
    dice.rotation.set(rolling ? Math.sin(t * 6) * .35 : .18, rolling ? Math.cos(t * 5) * .4 : -.28, rolling ? Math.sin(t * 4) * .25 : .05);
    dice.position.y = .55 + (rolling ? Math.abs(Math.sin(t * 5)) * .55 : 0);
    pips.forEach(p => p.visible = p.userData.face === face);
    bars.forEach((b, i) => {
      const h = .55 + ((i * 37 + Math.round(v)) % 5) * .34 + (i + 1 === face ? .85 : 0);
      b.scale.y = h; b.position.y = -2 + h / 2;
      b.material.emissive = new THREE.Color(i + 1 === face ? 0x333333 : 0x000000);
    });
  } };
}

/* 8 Parallelogram properties */
function buildParallelogram() {
  const g = new THREE.Group(), dyn = new THREE.Group(); g.add(dyn);
  g.add(label('AB ∥ DC', V3(0, 2.55, 0)), label('AD ∥ BC', V3(-2.95, -.15, 0), .85),
    label('Diagonals bisect each other', V3(0, -2.65, 0), 1.15),
    label('Opposite sides equal', V3(2.55, 1.95, 0), .9));
  return { group: g, update(t, v) {
    dyn.clear();
    const skew = -1.25 + v * .025, w = 2.35, h = 1.45;
    const A = V3(-w - skew / 2, -h, 0), B = V3(w - skew / 2, -h, 0),
          C = V3(w + skew / 2, h, 0), D = V3(-w + skew / 2, h, 0);
    const shape = new THREE.Shape([new THREE.Vector2(A.x, A.y), new THREE.Vector2(B.x, B.y),
      new THREE.Vector2(C.x, C.y), new THREE.Vector2(D.x, D.y)]);
    dyn.add(mesh(new THREE.ShapeGeometry(shape),
      new THREE.MeshStandardMaterial({ color: 0x2456a6, transparent: true, opacity: .55, side: THREE.DoubleSide }), 0, 0, -.08));
    [[A, B], [B, C], [C, D], [D, A]].forEach(e => dyn.add(beam(e[0], e[1], 0xffd166, .055)));
    dyn.add(beam(A, C, 0x7fd4ff, .04), beam(B, D, 0xff8a80, .04));
    [A, B, C, D].forEach((p, i) => {
      dyn.add(ball(.14, 0xffffff, p.x, p.y, .12, true));
      dyn.add(label('ABCD'[i], V3(p.x + (p.x < 0 ? -.42 : .42), p.y + (p.y < 0 ? -.42 : .42), .15), .55));
    });
    const mid = V3((A.x + C.x) / 2, 0, .18);
    dyn.add(ball(.17, 0xff5252, mid.x, mid.y, mid.z, true), label('O', V3(mid.x + .45, .42, .2), .55));
    // equal-side tick marks
    [V3((A.x + B.x) / 2, -h, .15), V3((D.x + C.x) / 2, h, .15)].forEach(p =>
      dyn.add(beam(V3(p.x - .12, p.y - .18, .15), V3(p.x + .12, p.y + .18, .15), 0xffffff, .035)));
  } };
}

/* 9 Force & pressure: piston, area, gauge; magnet for non-contact */
function buildPressure() {
  const g = new THREE.Group();
  const tank = mesh(new THREE.CylinderGeometry(1.55, 1.55, 2.7, 40, 1, true), M.glass(0xcfefff, .18), -1.35, -.55, 0);
  g.add(tank, mesh(new THREE.CylinderGeometry(1.55, 1.55, .14, 40), M.std(0x607d8b), -1.35, -1.92, 0));
  const water = mesh(new THREE.CylinderGeometry(1.42, 1.42, 1.55, 40),
    new THREE.MeshStandardMaterial({ color: 0x2196f3, transparent: true, opacity: .55 }), -1.35, -1.08, 0);
  g.add(water);
  const piston = mesh(new THREE.CylinderGeometry(1.42, 1.42, .3, 40), M.std(0xf2b134), -1.35, .55, 0);
  const rod = mesh(new THREE.CylinderGeometry(.14, .14, 1.7, 16), M.std(0xb0bec5), -1.35, 1.45, 0);
  g.add(piston, rod);
  const arrow = new THREE.Group(); g.add(arrow);
  arrow.add(beam(V3(-1.35, 2.85, 0), V3(-1.35, 2.15, 0), 0xff5252, .09));
  const head = mesh(new THREE.ConeGeometry(.28, .55, 20), M.glow(0xff5252), -1.35, 1.95, 0);
  head.rotation.x = Math.PI; arrow.add(head);
  const jets = [];
  for (let i = 0; i < 3; i++) {
    const j = tube([V3(.18, -1.65 + i * .55, 0), V3(1.15, -1.75 + i * .5, 0), V3(1.9, -2.15 + i * .42, 0)], .055, 0x7fd4ff);
    jets.push(j); g.add(j.mesh);
  }
  // pressure gauge
  const gauge = mesh(new THREE.CylinderGeometry(.78, .78, .18, 40), M.std(0xf5f7fa), 2.85, .85, 0);
  gauge.rotation.x = Math.PI / 2; g.add(gauge);
  const needle = beam(V3(2.85, .85, .16), V3(3.35, 1.25, .16), 0xff1744, .045); g.add(needle);
  // horseshoe magnet (non-contact force)
  const mag = mesh(new THREE.TorusGeometry(.58, .2, 14, 36, Math.PI), M.std(0xd32f2f), 2.85, -1.25, 0);
  mag.rotation.z = Math.PI; g.add(mag, box(.4, .65, .4, 0xd32f2f, 2.27, -1.55, 0),
    box(.4, .65, .4, 0x3949ab, 3.43, -1.55, 0));
  g.add(label('Force F', V3(-1.35, 3.25, 0), .9), label('Area A', V3(-3.05, .55, 0), .85),
    label('Pressure = F/A', V3(-.65, -2.7, 0), 1.05), label('Gauge', V3(2.85, 2.05, 0), .8),
    label('Magnet: non-contact', V3(2.85, -2.55, 0), 1.0));
  return { group: g, update(t, v) {
    const press = v / 100;
    piston.position.y = .75 - press * .72; rod.position.y = 1.62 - press * .72;
    arrow.position.y = -press * .45; arrow.scale.setScalar(.75 + press * .55);
    water.scale.y = 1 - press * .22; water.position.y = -1.08 - press * .16;
    jets.forEach((j, i) => { j.mesh.scale.x = .35 + press * 1.15; j.mesh.visible = v > 8; });
    const a = THREE.MathUtils.degToRad(215 - press * 250);
    needle.position.set(2.85 + Math.cos(a) * .3, .85 + Math.sin(a) * .3, .16);
    needle.rotation.z = a - Math.PI / 2;
    mag.position.y = -1.25 + Math.sin(t * 2) * .06;
  } };
}

/* 10 Microbes: bacteria, virus, fungi, amoeba */
function buildMicrobes() {
  const g = new THREE.Group();
  const dish = mesh(new THREE.CylinderGeometry(3.55, 3.55, .18, 56), M.glass(0xd8f3dc, .22), 0, -1.95, 0);
  g.add(dish);
  const microbes = new THREE.Group(); g.add(microbes);
  // bacteria rods with flagella
  const bacteria = [];
  for (let i = 0; i < 7; i++) {
    const b = new THREE.Group();
    const body = mesh(new THREE.CapsuleGeometry(.22, .75, 6, 16), M.std(i % 2 ? 0x66bb6a : 0x26a69a));
    body.rotation.z = Math.PI / 2; b.add(body);
    for (let k = 0; k < 4; k++)
      b.add(tube([V3(-.55, 0, 0), V3(-.95, .22 - k * .14, .12 - k * .07), V3(-1.3, .1 - k * .1, 0)], .025, 0xa5d6a7).mesh);
    b.userData = { ph: i * 1.37, r: 1.15 + (i % 3) * .55 };
    bacteria.push(b); microbes.add(b);
  }
  // virus: sphere + spikes
  const virus = new THREE.Group(); virus.position.set(2.25, 1.15, 0); microbes.add(virus);
  virus.add(ball(.52, 0xab47bc, 0, 0, 0));
  for (let i = 0; i < 18; i++) {
    const a = i * 2.399, y = 1 - (i / 17) * 2, r = Math.sqrt(1 - y * y);
    const dir = V3(Math.cos(a) * r, y, Math.sin(a) * r);
    virus.add(beam(dir.clone().multiplyScalar(.48), dir.clone().multiplyScalar(.82), 0xce93d8, .035));
    virus.add(ball(.09, 0xffd166, dir.x * .88, dir.y * .88, dir.z * .88, true));
  }
  // fungi mushroom + hyphae
  const fungi = new THREE.Group(); fungi.position.set(-2.55, -.55, 0); microbes.add(fungi);
  fungi.add(mesh(new THREE.CylinderGeometry(.22, .34, 1.25, 18), M.std(0xf5e6c8), 0, 0, 0));
  const cap = ball(.85, 0xe53935, 0, .78, 0); cap.scale.y = .48; fungi.add(cap);
  [[-.35, 1.02, .35], [.3, 1.08, .3], [0, 1.16, -.25]].forEach(p => fungi.add(ball(.11, 0xffffff, p[0], p[1], p[2])));
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2;
    fungi.add(tube([V3(0, -.62, 0), V3(Math.cos(a) * .7, -.85, Math.sin(a) * .45),
      V3(Math.cos(a) * 1.15, -.95, Math.sin(a) * .7)], .03, 0xfff3e0).mesh);
  }
  // amoeba blob
  const amoeba = ball(.68, 0x4fc3f7, .55, -1.05, .35); amoeba.material = M.glass(0x4fc3f7, .55);
  microbes.add(amoeba, ball(.24, 0x7e57c2, .55, -1.05, .55));
  g.add(label('Bacteria', V3(-.35, 2.35, 0), .95), label('Virus', V3(2.3, 2.5, 0), .85),
    label('Fungi', V3(-2.35, 1.05, 0), .8), label('Amoeba (protozoa)', V3(.75, -2.55, 0), 1.05),
    label('Petri dish', V3(2.85, -1.95, 0), .9));
  return { group: g, update(t, v) {
    const grow = .72 + v * .006;
    microbes.scale.setScalar(grow);
    bacteria.forEach((b, i) => {
      const a = b.userData.ph + t * .28;
      b.position.set(Math.cos(a) * b.userData.r - .25, .65 + Math.sin(t * 1.5 + i) * .28, Math.sin(a) * .65);
      b.rotation.z = Math.sin(t + i) * .45; b.rotation.y = -a;
    });
    virus.rotation.y = t * .8; virus.position.y = 1.15 + Math.sin(t * 1.8) * .14;
    amoeba.scale.set(1 + Math.sin(t * 2.2) * .16, .78 + Math.cos(t * 1.9) * .12, .8);
    amoeba.position.x = .55 + Math.sin(t * .55) * .35;
  } };
}

/* 11 Earth interior cutaway */
function buildEarthInterior() {
  const g = new THREE.Group();
  const layers = [
    [2.35, 0x43a047, 'Crust'], [2.02, 0xfb8c00, 'Mantle'],
    [1.38, 0xff7043, 'Outer core'], [.78, 0xffd54f, 'Inner core']];
  const spheres = layers.map(([r, c], i) => {
    const s = mesh(new THREE.SphereGeometry(r, 48, 36, Math.PI * .15, Math.PI * (1.55 - i * .18)),
      M.std(c, { roughness: .55, side: THREE.DoubleSide }));
    s.rotation.y = 2.35;
    s.position.x = -i * .12; g.add(s); return s;
  });
  // continent patches on crust
  [[.8, .9, 2.05], [-1.25, .35, 1.9], [.15, -1.35, 1.85]].forEach(p => {
    const land = ball(.55, 0x2e7d32, p[0], p[1], p[2]); land.scale.z = .28; g.add(land);
  });
  const wedge = new THREE.Group(); g.add(wedge);
  const volcano = mesh(new THREE.ConeGeometry(.62, 1.05, 28), M.std(0x6d4c41), -2.65, 1.75, .7);
  g.add(volcano, ball(.2, 0xff5722, -2.65, 2.35, .7, true));
  const lava = tube([V3(-2.65, 2.3, .7), V3(-2.2, 1.65, .85), V3(-1.85, 1.05, .9)], .07, 0xff5722);
  g.add(lava.mesh);
  g.add(label('Crust', V3(2.55, 1.85, 0), .85), label('Mantle', V3(2.75, .75, 0), .9),
    label('Outer core (liquid)', V3(2.55, -.45, 0), 1.05), label('Inner core (solid)', V3(1.55, -1.75, 0), 1.05),
    label('Volcano / magma', V3(-2.65, 3.05, 0), 1.0));
  return { group: g, update(t, v) {
    const cut = v / 100;
    spheres.forEach((s, i) => {
      s.position.x = -i * (.12 + cut * .34);
      s.position.y = i * cut * .1;
      s.rotation.y = 2.35 + Math.sin(t * .3 + i) * .06;
    });
    wedge.clear();
    if (v > 12) {
      wedge.add(beam(V3(0, 0, 2.42), V3(1.65, 1.65, 1.15), 0xffffff, .03));
      wedge.add(beam(V3(0, 0, 2.42), V3(1.9, -.75, 1.2), 0xffffff, .03));
    }
    lava.mesh.scale.y = .75 + Math.sin(t * 3) * .08 + cut * .25;
  } };
}

/* 12 Parallel lines + transversal angles */
function buildParallel() {
  const g = new THREE.Group(), dyn = new THREE.Group(); g.add(dyn);
  g.add(label('Line l ∥ m', V3(-2.9, 2.45, 0), .95),
    label('Corresponding angles equal', V3(1.15, 2.65, 0), 1.15),
    label('Alternate interior angles equal', V3(0, -2.75, 0), 1.2),
    label('Co-interior: sum 180°', V3(2.95, -1.7, 0), 1.05));
  return { group: g, update(t, v) {
    dyn.clear();
    const y1 = 1.15, y2 = -1.15;
    dyn.add(beam(V3(-3.7, y1, 0), V3(3.7, y1, 0), 0x42a5f5, .055));
    dyn.add(beam(V3(-3.7, y2, 0), V3(3.7, y2, 0), 0x66bb6a, .055));
    dyn.add(label('l', V3(3.95, y1, 0), .5), label('m', V3(3.95, y2, 0), .5));
    const ang = THREE.MathUtils.degToRad(38 + v * .72); // 38..110 deg
    const dx = Math.cos(ang), dy = Math.sin(ang);
    const c1 = V3(-dy * .0, y1, 0), c2 = V3((y2 - y1) / Math.tan(ang), y2, 0);
    const top = V3(c1.x + dx * 2.1, c1.y + dy * 2.1, 0);
    const bot = V3(c2.x - dx * 2.1, c2.y - dy * 2.1, 0);
    dyn.add(beam(bot, top, 0xffd166, .055));
    dyn.add(label('t (transversal)', V3(top.x + .75, top.y + .25, 0), .95));
    // angle arcs at both intersections, same colour = equal corresponding angles
    [[c1, 0xff5252], [c2, 0xff5252]].forEach(([c, col]) => {
      const pts = [];
      for (let i = 0; i <= 18; i++) {
        const a = i / 18 * ang;
        pts.push(V3(c.x + Math.cos(a) * .62, c.y + Math.sin(a) * .62, .12));
      }
      dyn.add(tube(pts, .035, col).mesh);
      dyn.add(ball(.11, 0xffffff, c.x, c.y, .14, true));
    });
    const deg = Math.round(THREE.MathUtils.radToDeg(ang));
    dyn.add(label(deg + '°', V3(c1.x + .95, y1 + .48, .15), .62));
    dyn.add(label(deg + '°', V3(c2.x + .95, y2 + .48, .15), .62));
    dyn.add(label((180 - deg) + '°', V3(c2.x - 1.0, y2 + .48, .15), .62));
  } };
}

export const BUILDERS = {
  'kidney-excretion': buildKidney, 'sound-wave': buildSound,
  'heat-expansion': buildHeat, 'mole-solution': buildMole,
  'earth-movements': buildEarthMovements, 'set-venn': buildVenn,
  'probability-dice': buildProbability, 'parallelogram': buildParallelogram,
  'force-pressure': buildPressure, 'microbes': buildMicrobes,
  'earth-interior': buildEarthInterior, 'parallel-transversal': buildParallel,
};
export class ModelViewer {
  constructor(container, modelId, opts = {}) {
    this.container = container; this.modelId = modelId;
    this.value = opts.value ?? 50; this.labelsOn = true;
    const w = container.clientWidth || 640, h = container.clientHeight || 420;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: !!opts.preserve });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.setSize(w, h);
    container.appendChild(this.renderer.domElement);
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0a1836);
    this.camera = new THREE.PerspectiveCamera(46, w / h, .1, 100);
    const built = BUILDERS[modelId]();
    this.model = built; this.scene.add(built.group);
    this.dist = built.camDist || 10.8; this.theta = .55; this.phi = 1.12;
    this.scene.add(new THREE.AmbientLight(0xffffff, .85));
    const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(5, 7, 6); this.scene.add(key);
    const fill = new THREE.DirectionalLight(0x9fd8ff, .8); fill.position.set(-6, -2, -4); this.scene.add(fill);
    // soft ground glow disc
    const disc = mesh(new THREE.CircleGeometry(4.6, 48),
      new THREE.MeshBasicMaterial({ color: 0x123a75, transparent: true, opacity: .55 }));
    disc.rotation.x = -Math.PI / 2; disc.position.y = -3.05; this.scene.add(disc);
    this.bindPointer();
    this.clock = new THREE.Clock(); this.running = true;
    this.loop = this.loop.bind(this); requestAnimationFrame(this.loop);
  }
  bindPointer() {
    const el = this.renderer.domElement, pointers = new Map();
    el.style.touchAction = 'none'; el.style.cursor = 'grab'; el.style.display = 'block';
    let lastDist = 0;
    el.addEventListener('pointerdown', e => { pointers.set(e.pointerId, [e.clientX, e.clientY]); el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', e => {
      if (!pointers.has(e.pointerId)) return;
      const [lx, ly] = pointers.get(e.pointerId);
      pointers.set(e.pointerId, [e.clientX, e.clientY]);
      if (pointers.size === 1) {
        this.theta -= (e.clientX - lx) * .008;
        this.phi = THREE.MathUtils.clamp(this.phi - (e.clientY - ly) * .008, .25, 2.75);
      } else if (pointers.size === 2) {
        const pts = [...pointers.values()];
        const d = Math.hypot(pts[0][0] - pts[1][0], pts[0][1] - pts[1][1]);
        if (lastDist) this.dist = THREE.MathUtils.clamp(this.dist * lastDist / d, 5, 18);
        lastDist = d;
      }
    });
    const up = e => { pointers.delete(e.pointerId); lastDist = 0; };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('wheel', e => {
      e.preventDefault();
      this.dist = THREE.MathUtils.clamp(this.dist * (e.deltaY > 0 ? 1.09 : .92), 5, 18);
    }, { passive: false });
  }
  setValue(v) { this.value = v; }
  setLabels(on) {
    this.labelsOn = on;
    this.scene.traverse(o => { if (o.userData.isLabel) o.visible = on; });
  }
  resize() {
    const w = this.container.clientWidth, h = this.container.clientHeight;
    if (!w || !h) return;
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }
  loop() {
    if (!this.running) return;
    requestAnimationFrame(this.loop);
    const t = this.clock.getElapsedTime();
    this.model.update(t, this.value);
    if (!this.labelsOn) this.setLabels(false);
    this.camera.position.set(
      this.dist * Math.sin(this.phi) * Math.sin(this.theta),
      this.dist * Math.cos(this.phi),
      this.dist * Math.sin(this.phi) * Math.cos(this.theta));
    this.camera.lookAt(0, 0, 0);
    this.renderer.render(this.scene, this.camera);
  }
  dispose() {
    this.running = false;
    this.scene.traverse(o => { o.geometry?.dispose?.(); if (o.material) [].concat(o.material).forEach(m => { m.map?.dispose?.(); m.dispose?.(); }); });
    this.renderer.dispose(); this.renderer.domElement.remove();
  }
}
export function modelFor(cls, subject, chapterTitle) {
  return REGISTRY[cls + '|' + subject + '|' + chapterTitle] || null; // exact only
}
