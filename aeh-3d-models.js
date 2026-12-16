/* AL AMEEN EDU HELP — Three.js chapter-wise 3D models, Batch 1 (Class X priority).
   Exact registry: class|subject|chapter title -> model id. A chapter never
   borrows another chapter's model. Interactive: drag rotate, wheel/pinch zoom,
   slider (model parameter), labels toggle. Mobile-first, touch supported. */
import * as THREE from './three.module.js';

export const REGISTRY = {
  'X|Physical Science|Light': 'prism-light',
  'X|Physical Science|Current Electricity': 'circuit',
  'X|Physical Science|Atomic Nucleus': 'atom',
  'X|Life Science|Control and Coordination in Living Organisms': 'heart',
  'X|Life Science|Continuity of Life': 'cell-dna',
  'X|Life Science|Heredity and Common Genetic Diseases': 'cell-dna',
  'X|Geography|Exogenetic Processes and Resultant Landforms': 'river-landform',
  'X|Geography|India: Physical and Economic Environment': 'earth-globe',
  'X|Mathematics|Theorems Related to Circle': 'geometry-circle',
  'X|Mathematics|Theorems Related to Angles in a Circle': 'geometry-circle',
  'X|Mathematics|Theorems Related to Cyclic Quadrilaterals': 'geometry-circle',
  'X|Mathematics|Theorems Related to Tangent of a Circle': 'geometry-circle',
  'X|Mathematics|Application of Trigonometric Ratios: Heights and Distances': 'trig-heights',
  'X|Mathematics|Right Circular Cylinder': 'solid-mensuration',
  'X|Mathematics|Right Circular Cone': 'solid-mensuration',
  'X|Mathematics|Sphere': 'solid-mensuration',
  'X|Mathematics|Rectangular Parallelopiped or Cuboid': 'solid-mensuration',
  'X|Mathematics|Problems Related to Different Solid Objects': 'solid-mensuration',
  'X|English|Articles, Prepositions and Phrasal Verbs': 'preposition-table-ball',
};
/* Kidney is taught inside Life Science control/coordination + excretion topics;
   exposed as its own model id for the chapter scene selector / future exact key. */
export const MODEL_INFO = {
  'prism-light': { title: 'Light — Prism & Spectrum', bn: 'আলো: প্রিজম ও বর্ণালি', slider: 'Angle of incidence' },
  'circuit': { title: 'Current Electricity — Circuit', bn: 'তড়িৎ বর্তনী', slider: 'Voltage' },
  'atom': { title: 'Atomic Nucleus — Atom', bn: 'পরমাণু', slider: 'Electron speed / shells' },
  'heart': { title: 'Heart & Circulation', bn: 'হৃৎপিণ্ড ও রক্ত সংবহন', slider: 'Heart rate' },
  'kidney': { title: 'Kidney — Excretion', bn: 'বৃক্ক (কিডনি)', slider: 'Filtration rate' },
  'cell-dna': { title: 'Cell & DNA', bn: 'কোষ ও DNA', slider: 'Zoom to DNA' },
  'earth-globe': { title: 'Earth — Globe & Orbit', bn: 'পৃথিবী', slider: 'Season / tilt' },
  'river-landform': { title: 'River & Landforms', bn: 'নদী ও ভূমিরূপ', slider: 'Water flow' },
  'geometry-circle': { title: 'Circle Theorems', bn: 'বৃত্তের উপপাদ্য', slider: 'Angle at centre' },
  'trig-heights': { title: 'Heights & Distances', bn: 'উচ্চতা ও দূরত্ব', slider: 'Angle of elevation' },
  'solid-mensuration': { title: 'Solid Mensuration', bn: 'ঘনবস্তুর পরিমিতি', slider: 'Choose solid' },
  'preposition-table-ball': { title: 'Prepositions — Table & Ball', bn: 'Preposition: in / on / under', slider: 'Ball position' },
};

const M = {
  std: (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .45, metalness: .08, ...o }),
  glass: (c = 0xbfe6ff) => new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: .38, roughness: .08, metalness: 0, side: THREE.DoubleSide }),
  glow: (c) => new THREE.MeshBasicMaterial({ color: c }),
};
function mesh(geo, mat, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); return m; }
function label(text, pos, scale = 1, color = '#ffffff') {
  const c = document.createElement('canvas'); c.width = 512; c.height = 112;
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(8,20,48,.82)'; const r = 26;
  g.beginPath(); g.roundRect(6, 14, 500, 84, r); g.fill();
  g.strokeStyle = 'rgba(255,209,102,.9)'; g.lineWidth = 4; g.stroke();
  g.fillStyle = color; g.font = 'bold 44px system-ui, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 58, 480);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthTest: false }));
  sp.position.copy(pos); sp.scale.set(1.9 * scale, .42 * scale, 1); sp.renderOrder = 10;
  sp.userData.isLabel = true; return sp;
}
function beam(from, to, color, radius = .035, opacity = .95) {
  const dir = new THREE.Vector3().subVectors(to, from), len = dir.length();
  const m = mesh(new THREE.CylinderGeometry(radius, radius, len, 10, 1, true),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity }));
  m.position.copy(from).addScaledVector(dir, .5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return m;
}
function tube(points, radius, color, closed = false) {
  const curve = new THREE.CatmullRomCurve3(points, closed);
  return { mesh: mesh(new THREE.TubeGeometry(curve, 80, radius, 10, closed), M.std(color)), curve };
}
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

/* ---------------- 1. Light: prism + spectrum + lens ---------------- */
function buildPrism() {
  const g = new THREE.Group();
  const shape = new THREE.Shape([new THREE.Vector2(-1, -1), new THREE.Vector2(1, -1), new THREE.Vector2(0, 1.1)]);
  const prism = mesh(new THREE.ExtrudeGeometry(shape, { depth: 1.4, bevelEnabled: false }), M.glass());
  prism.position.z = -.7; g.add(prism);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(prism.geometry),
    new THREE.LineBasicMaterial({ color: 0x9fd8ff })); edges.position.copy(prism.position); g.add(edges);
  const lens = mesh(new THREE.SphereGeometry(1.05, 40, 28), M.glass(0xd8f3dc));
  lens.scale.set(.28, 1, 1); lens.position.set(3.4, -.2, 0); g.add(lens);
  const dyn = new THREE.Group(); g.add(dyn);
  g.add(label('Prism', V3(0, 1.75, 0)), label('White light', V3(-3.1, 1.5, 0)),
    label('Spectrum (VIBGYOR)', V3(2.2, 1.65, 0), 1.0), label('Convex lens', V3(3.4, -1.7, 0), .9));
  const colors = [0x8b00ff, 0x4b0082, 0x2456ff, 0x00c853, 0xffeb3b, 0xff9800, 0xff1744];
  return { group: g, camDist: 11.8, update(t, v) {
    dyn.clear();
    const a = THREE.MathUtils.degToRad(14 + v * .38);           // incidence angle
    const src = V3(-4.4, Math.tan(a) * 3.4 - .1, 0), hit = V3(-.55, .25, 0);
    dyn.add(beam(src, hit, 0xffffff, .05));
    dyn.add(mesh(new THREE.SphereGeometry(.14, 16, 12), M.glow(0xfff59d), src.x, src.y, 0));
    colors.forEach((c, i) => {
      const spread = (i - 3) * (.05 + v * .0012);
      const end = V3(3.4, .35 - Math.tan(a) * .8 + spread * 5, (i - 3) * .09);
      dyn.add(beam(V3(.45, .05, 0), end, c, .032, .9));
      dyn.add(beam(end, V3(4.9, end.y * .35, end.z * .4), c, .026, .75)); // through lens, converging
    });
  } };
}

/* ---------------- 2. Electric circuit ---------------- */
function buildCircuit() {
  const g = new THREE.Group();
  const path = [V3(-2.6, -1.4, 0), V3(2.6, -1.4, 0), V3(2.6, 1.5, 0), V3(-2.6, 1.5, 0)];
  const wire = tube(path, .055, 0xf2b134, true); g.add(wire.mesh);
  const battery = mesh(new THREE.BoxGeometry(1.5, .8, .8), M.std(0x2456a6), 0, -1.4, 0); g.add(battery);
  g.add(mesh(new THREE.BoxGeometry(.18, .3, .3), M.std(0xdfe6ee), -.45, -.85, 0),
        mesh(new THREE.BoxGeometry(.18, .3, .3), M.std(0x37474f), .45, -.85, 0));
  const bulbGlass = mesh(new THREE.SphereGeometry(.62, 32, 24),
    new THREE.MeshStandardMaterial({ color: 0xfff3b0, transparent: true, opacity: .55, emissive: 0xffc400, emissiveIntensity: .4 }), 2.6, .2, 0);
  const filament = mesh(new THREE.TorusGeometry(.22, .035, 8, 24), M.glow(0xff9100), 2.6, .2, 0);
  const base = mesh(new THREE.CylinderGeometry(.3, .34, .45, 20), M.std(0x90a4ae), 2.6, -.55, 0);
  g.add(bulbGlass, filament, base);
  const lever = mesh(new THREE.BoxGeometry(1.1, .09, .16), M.std(0xef5350), -1.7, 1.72, 0);
  lever.geometry.translate(.55, 0, 0); lever.position.set(-2.25, 1.5, 0); g.add(lever);
  g.add(mesh(new THREE.SphereGeometry(.13, 14, 10), M.std(0x37474f), -2.25, 1.5, 0),
        mesh(new THREE.SphereGeometry(.13, 14, 10), M.std(0x37474f), -1.1, 1.5, 0));
  const electrons = [];
  for (let i = 0; i < 26; i++) { const e = mesh(new THREE.SphereGeometry(.085, 10, 8), M.glow(0x40c4ff)); electrons.push(e); g.add(e); }
  g.add(label('Battery', V3(0, -2.35, 0)), label('Bulb', V3(2.6, 1.25, 0)),
    label('Switch', V3(-1.7, 2.35, 0)), label('Electron flow →', V3(0, 2.15, 0), 1.05));
  return { group: g, update(t, v) {
    const on = v > 8, bright = on ? .25 + v / 100 * 2.2 : .03;
    bulbGlass.material.emissiveIntensity = bright;
    filament.material.color.setHSL(.09, 1, on ? .35 + v / 220 : .18);
    lever.rotation.z = on ? 0 : .5;
    electrons.forEach((e, i) => {
      const u = ((i / electrons.length) + (on ? t * (.02 + v * .0016) : 0)) % 1;
      e.position.copy(wire.curve.getPointAt(u)); e.visible = on;
    });
  } };
}

/* ---------------- 3. Atom ---------------- */
function buildAtom() {
  const g = new THREE.Group();
  const nucleus = new THREE.Group(); g.add(nucleus);
  for (let i = 0; i < 22; i++) {
    const s = mesh(new THREE.SphereGeometry(.21, 18, 14), M.std(i % 2 ? 0xef5350 : 0x42a5f5));
    const a = i * 2.399, r = .42 * Math.cbrt(i / 22) + .12;
    s.position.set(Math.cos(a) * r, Math.sin(a * 1.7) * r * .8, Math.sin(a) * r); nucleus.add(s);
  }
  const shells = [], electrons = [];
  [1.25, 2.0, 2.75].forEach((r, si) => {
    const ring = mesh(new THREE.TorusGeometry(r, .016, 8, 90),
      new THREE.MeshBasicMaterial({ color: 0x8ecbff, transparent: true, opacity: .55 }));
    ring.rotation.set(si * .65, si * 1.05, 0); g.add(ring); shells.push(ring);
    const n = [2, 8, 8][si];
    for (let i = 0; i < n; i++) {
      const e = mesh(new THREE.SphereGeometry(.11, 14, 10), M.glow(0xffd166));
      e.userData = { r, phase: i / n * Math.PI * 2, tilt: ring.rotation.clone() };
      electrons.push(e); g.add(e);
    }
  });
  g.add(label('Nucleus (p + n)', V3(0, -1.05, 0), 1.05), label('Electron shell', V3(2.1, 2.2, 0), .9),
    label('e⁻', V3(-2.9, -1.6, 0), .7));
  return { group: g, update(t, v) {
    nucleus.rotation.y = t * .35;
    const speed = .25 + v * .022, active = v < 34 ? 1 : v < 67 ? 2 : 3;
    shells.forEach((s, i) => s.material.opacity = i < active ? .8 : .18);
    electrons.forEach(e => {
      const { r, phase, tilt } = e.userData;
      const a = phase + t * speed * (3.2 / r);
      e.position.set(Math.cos(a) * r, Math.sin(a) * r, 0)
        .applyEuler(new THREE.Euler(tilt.x, tilt.y, tilt.z));
    });
  } };
}

/* ---------------- 4. Heart & circulation ---------------- */
function heartShape() {
  const geo = new THREE.SphereGeometry(1.25, 48, 36), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const taper = y < 0 ? 1 + y * .38 : 1 - y * .12;         // pointed apex below
    x *= taper * .92; z *= taper * .8; y *= 1.18;
    if (y > .9) y = .9 + (y - .9) * .45;                      // flatter top (atria)
    p.setXYZ(i, x - y * .14, y, z);
  }
  geo.computeVertexNormals(); return geo;
}
function buildHeart() {
  const g = new THREE.Group(), heart = new THREE.Group(); g.add(heart);
  heart.add(mesh(heartShape(), M.std(0xc62828, { roughness: .32 })));
  const right = mesh(heartShape(), M.std(0x6a4fb5, { roughness: .35 }));
  right.scale.set(.62, .92, .86); right.position.set(.62, .05, .18); heart.add(right);
  const aorta = tube([V3(-.25, 1.15, 0), V3(-.3, 1.95, 0), V3(.35, 2.25, 0), V3(.8, 1.8, 0)], .21, 0xe53935);
  const vena = tube([V3(.75, 2.2, -.2), V3(.72, 1.2, -.15)], .17, 0x3949ab);
  const pulm = tube([V3(.25, 1.25, .25), V3(1.15, 1.75, .3), V3(1.75, 1.55, .2)], .15, 0x5e35b1);
  heart.add(aorta.mesh, vena.mesh, pulm.mesh);
  const loopPts = [V3(.8, 1.8, 0), V3(2.9, 1.5, 0), V3(3.3, -.4, 0), V3(2.2, -2.1, 0), V3(.4, -2.3, 0), V3(.72, -1.2, -.15), V3(.72, .6, -.15)];
  const loop = tube(loopPts, .09, 0x8e6cc8); g.add(loop.mesh);
  const drops = [];
  for (let i = 0; i < 30; i++) {
    const d = mesh(new THREE.SphereGeometry(.09, 10, 8), M.glow(i % 3 ? 0xff5252 : 0x448aff));
    drops.push(d); g.add(d);
  }
  g.add(label('Aorta', V3(.2, 2.75, 0), .85), label('Right side (blue)', V3(2.15, .75, 0), .95),
    label('Left ventricle', V3(-1.95, -.75, 0), .95), label('To body →', V3(2.9, -1.5, 0), .8),
    label('Apex', V3(-.55, -2.05, 0), .8));
  return { group: g, update(t, v) {
    const rate = .7 + v * .028, beat = Math.pow(Math.max(0, Math.sin(t * rate * Math.PI * 2)), 3);
    const s = 1 + beat * .09; heart.scale.set(s, 1 + beat * .06, s);
    drops.forEach((d, i) => {
      const u = (i / drops.length + t * (.03 + v * .0011)) % 1;
      d.position.copy(loop.curve.getPointAt(u));
    });
  } };
}

/* ---------------- 5. Kidney ---------------- */
function buildKidney() {
  const g = new THREE.Group();
  const geo = new THREE.SphereGeometry(1.35, 48, 36), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const dent = Math.exp(-(y * y) * 1.6) * Math.max(0, x) * .55;  // hilum indentation
    p.setXYZ(i, x * .78 - dent, y * 1.22, z * .62);
  }
  geo.computeVertexNormals();
  const kidney = mesh(geo, M.std(0x8e2434, { roughness: .3 })); kidney.rotation.z = .18; g.add(kidney);
  const cortex = mesh(geo.clone(), M.glass(0xffb3ba)); cortex.scale.setScalar(1.03); cortex.rotation.z = .18; g.add(cortex);
  const ureter = tube([V3(.45, -.25, 0), V3(.95, -1.2, 0), V3(1.0, -2.5, 0)], .13, 0xf6c177);
  const artery = tube([V3(2.4, .75, 0), V3(1.2, .45, 0), V3(.55, .25, 0)], .14, 0xe53935);
  const vein = tube([V3(2.4, -.75, 0), V3(1.2, -.45, 0), V3(.55, -.2, 0)], .16, 0x3949ab);
  g.add(ureter.mesh, artery.mesh, vein.mesh);
  const drops = [];
  for (let i = 0; i < 22; i++) { const d = mesh(new THREE.SphereGeometry(.075, 10, 8), M.glow(0xffd54f)); drops.push(d); g.add(d); }
  g.add(label('Kidney', V3(-1.5, 1.7, 0)), label('Renal artery', V3(2.35, 1.35, 0), .95),
    label('Renal vein', V3(2.35, -1.35, 0), .95), label('Ureter → bladder', V3(1.75, -2.55, 0), 1.0),
    label('Nephrons filter blood', V3(-1.7, -1.9, 0), 1.0));
  return { group: g, update(t, v) {
    const pulse = 1 + Math.sin(t * 2.2) * .015; kidney.scale.setScalar(pulse);
    drops.forEach((d, i) => {
      const u = (i / drops.length + t * (.025 + v * .0013)) % 1;
      d.position.copy(ureter.curve.getPointAt(u));
      d.material.color.setHSL(.13, .95, .45 + v / 260);
    });
  } };
}

/* ---------------- 6. Cell & DNA ---------------- */
function buildCellDNA() {
  const g = new THREE.Group();
  const cell = mesh(new THREE.SphereGeometry(2.35, 48, 36), M.glass(0xa7e8bd)); g.add(cell);
  const nucleus = mesh(new THREE.SphereGeometry(.95, 36, 28), M.std(0x7e57c2, { transparent: true, opacity: .88 }), -.5, .25, 0);
  g.add(nucleus);
  for (let i = 0; i < 7; i++) {
    const mito = mesh(new THREE.CapsuleGeometry(.22, .55, 6, 14), M.std(0xfb8c00));
    const a = i / 7 * Math.PI * 2;
    mito.position.set(Math.cos(a) * 1.55, Math.sin(a * 1.3) * 1.25, Math.sin(a) * 1.1);
    mito.rotation.set(a, a * .7, a * 1.3); g.add(mito);
  }
  for (let i = 0; i < 40; i++) {
    const r = mesh(new THREE.SphereGeometry(.06, 8, 6), M.glow(0xfff176));
    const a = i * 2.4; r.position.set(Math.cos(a) * 1.9, Math.sin(a * 1.7) * 1.7, Math.sin(a) * 1.5); g.add(r);
  }
  const dna = new THREE.Group(); dna.position.set(2.9, 0, 0); g.add(dna);
  const baseColors = [0xef5350, 0x42a5f5, 0x66bb6a, 0xffca28];
  for (let i = 0; i < 26; i++) {
    const y = -2 + i * .16, a = i * .55;
    const p1 = V3(Math.cos(a) * .55, y, Math.sin(a) * .55), p2 = V3(-Math.cos(a) * .55, y, -Math.sin(a) * .55);
    dna.add(mesh(new THREE.SphereGeometry(.13, 14, 10), M.std(0x26a69a), p1.x, p1.y, p1.z));
    dna.add(mesh(new THREE.SphereGeometry(.13, 14, 10), M.std(0x26a69a), p2.x, p2.y, p2.z));
    dna.add(beam(p1, V3(0, y, 0), baseColors[i % 4], .055, 1));
    dna.add(beam(V3(0, y, 0), p2, baseColors[(i + 2) % 4], .055, 1));
  }
  g.add(label('Cell membrane', V3(-1.9, 2.6, 0), 1.0), label('Nucleus', V3(-.5, 1.75, 0), .9),
    label('Mitochondria', V3(-2.5, -1.9, 0), .95), label('DNA double helix', V3(2.55, 2.65, 0), .95),
    label('A–T · G–C', V3(2.9, -2.65, 0), .9));
  return { group: g, camDist: 10.5, update(t, v) {
    dna.rotation.y = t * .8;
    const zoom = v / 100;
    cell.scale.setScalar(1 - zoom * .35); nucleus.scale.setScalar(1 - zoom * .2);
    dna.position.x = 2.9 - zoom * 1.5; dna.scale.setScalar(1 + zoom * .45);
    g.position.x = -zoom * .6;
  } };
}

/* ---------------- 7. Earth globe ---------------- */
function earthTexture() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#1565c0'); grad.addColorStop(.5, '#1e88e5'); grad.addColorStop(1, '#1565c0');
  g.fillStyle = grad; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = '#43a047';
  const blobs = [[150,150,120,80],[230,300,80,110],[500,140,150,90],[560,260,95,120],[720,150,190,110],[830,330,90,60],[430,110,70,45]];
  blobs.forEach(([x,y,w,h]) => { for (let i=0;i<26;i++){ g.beginPath();
    g.ellipse(x+(Math.sin(i*7.3)*w*.5), y+(Math.cos(i*5.1)*h*.5), w*.22, h*.22, i, 0, 7); g.fill(); }});
  g.fillStyle = 'rgba(255,255,255,.92)'; g.fillRect(0, 0, 1024, 34); g.fillRect(0, 478, 1024, 34);
  g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 2;
  for (let i = 1; i < 12; i++) { g.beginPath(); g.moveTo(i * 85, 0); g.lineTo(i * 85, 512); g.stroke(); }
  for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(0, i * 85); g.lineTo(1024, i * 85); g.stroke(); }
  g.strokeStyle = '#ffd166'; g.lineWidth = 5;
  g.beginPath(); g.moveTo(0, 256); g.lineTo(1024, 256); g.stroke();   // equator
  return new THREE.CanvasTexture(c);
}
function buildEarth() {
  const g = new THREE.Group(), tilt = new THREE.Group(); g.add(tilt);
  const earth = mesh(new THREE.SphereGeometry(1.9, 56, 40),
    new THREE.MeshStandardMaterial({ map: earthTexture(), roughness: .65 }));
  tilt.add(earth);
  tilt.add(beam(V3(0, -2.7, 0), V3(0, 2.7, 0), 0xffd166, .025));
  const orbit = mesh(new THREE.TorusGeometry(3.4, .018, 8, 100),
    new THREE.MeshBasicMaterial({ color: 0x90caf9, transparent: true, opacity: .6 }));
  orbit.rotation.x = Math.PI / 2 - .18; g.add(orbit);
  const moon = mesh(new THREE.SphereGeometry(.42, 28, 20), M.std(0xcfd8dc, { roughness: .9 })); g.add(moon);
  const sun = mesh(new THREE.SphereGeometry(.55, 24, 18), M.glow(0xffd54f), -4.6, 1.6, -1.5); g.add(sun);
  g.add(label('North Pole', V3(.9, 2.85, 0), .9), label('Equator', V3(2.5, -.15, 0), .9),
    label('Axis 23.5°', V3(-1.9, 2.5, 0), .9), label('Moon', V3(3.6, 1.15, 0), .8));
  return { group: g, camDist: 11, update(t, v) {
    earth.rotation.y = t * .45;
    tilt.rotation.z = THREE.MathUtils.degToRad(23.5) * (v / 50 - 1) * -1;
    const a = t * .55;
    moon.position.set(Math.cos(a) * 3.4, Math.sin(a) * .6, Math.sin(a) * 3.4);
    sun.scale.setScalar(1 + Math.sin(t * 3) * .05);
  } };
}

/* ---------------- 8. River & landform ---------------- */
function buildRiver() {
  const g = new THREE.Group();
  const geo = new THREE.PlaneGeometry(9, 6, 90, 60), p = geo.attributes.position;
  const riverX = y => Math.sin(y * .9) * 1.15;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i);
    const valley = Math.exp(-Math.pow(x - riverX(y), 2) / .55) * -1.15;
    const hills = Math.max(0, (y - .6)) * .55 + Math.sin(x * 1.6 + y) * .16 + Math.cos(y * 2.2) * .12;
    p.setZ(i, hills + valley + .55);
  }
  geo.computeVertexNormals();
  const terrain = mesh(geo, M.std(0x558b2f, { roughness: .95, flatShading: true }));
  terrain.rotation.x = -Math.PI / 2; terrain.position.y = -1.1; g.add(terrain);
  const pts = [];
  for (let i = 0; i <= 40; i++) { const y = 3 - i * .15; pts.push(V3(riverX(y), -.62 + Math.max(0, y - .6) * .5, -y)); }
  const river = tube(pts, .21, 0x1e88e5); river.mesh.material = M.std(0x1e88e5, { roughness: .15, transparent: true, opacity: .92 });
  g.add(river.mesh);
  const falls = mesh(new THREE.BoxGeometry(.75, 1.5, .12),
    new THREE.MeshStandardMaterial({ color: 0xb3e5fc, transparent: true, opacity: .75, roughness: .1 }),
    riverX(1.15), .15, -1.15);
  g.add(falls);
  const drops = [];
  for (let i = 0; i < 34; i++) { const d = mesh(new THREE.SphereGeometry(.075, 8, 6), M.glow(0x81d4fa)); drops.push(d); g.add(d); }
  g.add(label('Mountain source', V3(-2.6, 2.5, -2.6), 1.0), label('Waterfall', V3(2.3, .9, -1.2), .95),
    label('Meander', V3(-2.7, -.2, .9), .9), label('Flood plain / delta', V3(2.4, -.75, 2.6), 1.05));
  return { group: g, camDist: 11.5, update(t, v) {
    falls.scale.y = .55 + v / 100 * .8; falls.material.opacity = .35 + v / 160;
    river.mesh.scale.set(1, .75 + v / 220, 1);
    drops.forEach((d, i) => {
      const u = (i / drops.length + t * (.02 + v * .0012)) % 1;
      d.position.copy(river.curve.getPointAt(u)); d.position.y += .16;
    });
  } };
}

/* ---------------- 9. Circle geometry ---------------- */
function buildCircle() {
  const g = new THREE.Group(), R = 2.3;
  const disc = mesh(new THREE.CircleGeometry(R, 72),
    new THREE.MeshStandardMaterial({ color: 0x1b3a6b, transparent: true, opacity: .55, side: THREE.DoubleSide }));
  g.add(disc);
  g.add(mesh(new THREE.TorusGeometry(R, .045, 12, 100), M.std(0xffd166)));
  const O = V3(0, 0, .06), A = V3(-R, 0, .06), B = V3(R, 0, .06);
  const dyn = new THREE.Group(); g.add(dyn);
  g.add(mesh(new THREE.SphereGeometry(.11, 16, 12), M.glow(0xffffff), 0, 0, .08));
  g.add(label('Centre O', V3(0, -.55, .2), .85), label('Diameter AB', V3(0, -2.95, 0), .95),
    label('Tangent', V3(2.75, 1.9, 0), .85), label('∠APB = 90°', V3(0, 3.15, 0), 1.0));
  return { group: g, update(t, v) {
    dyn.clear();
    const a = THREE.MathUtils.degToRad(25 + v * 1.3);
    const P = V3(Math.cos(a) * R, Math.sin(a) * R, .06);
    dyn.add(beam(A, B, 0x90caf9, .035), beam(A, P, 0x69f0ae, .04), beam(B, P, 0xff8a80, .04),
      beam(O, P, 0xffd166, .035));
    const tangentDir = V3(-Math.sin(a), Math.cos(a), 0);
    dyn.add(beam(P.clone().addScaledVector(tangentDir, -1.5), P.clone().addScaledVector(tangentDir, 1.5), 0xce93d8, .035));
    dyn.add(mesh(new THREE.SphereGeometry(.14, 16, 12), M.glow(0x69f0ae), P.x, P.y, .1));
    dyn.add(label('P', P.clone().add(V3(.45, .45, .2)), .65));
    const arcPts = [];
    for (let i = 0; i <= 24; i++) { const th = a * i / 24; arcPts.push(V3(Math.cos(th) * .62, Math.sin(th) * .62, .08)); }
    dyn.add(tube(arcPts, .025, 0xffd166).mesh);
  } };
}

/* ---------------- 10. Trigonometry heights ---------------- */
function buildTrig() {
  const g = new THREE.Group();
  const ground = mesh(new THREE.BoxGeometry(9.5, .18, 4.6), M.std(0x33691e, { roughness: .95 }), 0, -2.05, 0);
  g.add(ground);
  const tower = new THREE.Group(); tower.position.set(2.9, -1.96, 0); g.add(tower);
  tower.add(mesh(new THREE.BoxGeometry(1.5, 3.6, 1.5), M.std(0xb0bec5), 0, 1.8, 0));
  for (let r = 0; r < 4; r++) for (let cix = 0; cix < 2; cix++)
    tower.add(mesh(new THREE.BoxGeometry(.42, .5, .06), M.glow(0xfff59d), -.38 + cix * .76, .65 + r * .82, .78));
  tower.add(mesh(new THREE.ConeGeometry(1.25, .8, 4), M.std(0xc62828), 0, 4.0, 0));
  const observer = new THREE.Group(); observer.position.set(-3.1, -1.96, 0); g.add(observer);
  observer.add(mesh(new THREE.CapsuleGeometry(.21, .75, 6, 14), M.std(0x2456a6), 0, .75, 0));
  observer.add(mesh(new THREE.SphereGeometry(.27, 20, 16), M.std(0xf2c094), 0, 1.62, 0));
  const dyn = new THREE.Group(); g.add(dyn);
  g.add(label('Height h', V3(4.35, .2, 0), .95), label('Distance d', V3(0, -2.75, 0), .95),
    label('tan θ = h / d', V3(-.4, 2.9, 0), 1.1));
  return { group: g, camDist: 11.5, update(t, v) {
    dyn.clear();
    const eye = V3(-3.1, -.34, 0), top = V3(2.9, 1.64 + v * .012, 0);
    tower.scale.y = .72 + v * .006;
    dyn.add(beam(eye, top, 0xffd166, .04));
    dyn.add(beam(eye, V3(2.9, -.34, 0), 0x90caf9, .03));
    const ang = Math.atan2(top.y - eye.y, top.x - eye.x), pts = [];
    for (let i = 0; i <= 20; i++) { const th = ang * i / 20; pts.push(V3(eye.x + Math.cos(th) * 1.15, eye.y + Math.sin(th) * 1.15, 0)); }
    dyn.add(tube(pts, .028, 0xff8a80).mesh);
    dyn.add(label('θ = ' + Math.round(THREE.MathUtils.radToDeg(ang)) + '°', V3(-1.55, .35, 0), .95));
  } };
}

/* ---------------- 11. Solid mensuration ---------------- */
function buildSolid() {
  const g = new THREE.Group();
  const solids = [
    { name: 'Cylinder  V = πr²h', make: () => mesh(new THREE.CylinderGeometry(1.35, 1.35, 2.9, 44), M.std(0x42a5f5, { transparent: true, opacity: .9 })) },
    { name: 'Cone  V = ⅓πr²h', make: () => mesh(new THREE.ConeGeometry(1.55, 3.1, 44), M.std(0xfb8c00, { transparent: true, opacity: .92 })) },
    { name: 'Sphere  V = 4⁄3πr³', make: () => mesh(new THREE.SphereGeometry(1.75, 48, 36), M.std(0x66bb6a, { transparent: true, opacity: .92 })) },
    { name: 'Cuboid  V = l × b × h', make: () => mesh(new THREE.BoxGeometry(3.1, 2.1, 2.0), M.std(0xab47bc, { transparent: true, opacity: .92 })) },
  ];
  const dyn = new THREE.Group(); g.add(dyn);
  let shown = -1;
  return { group: g, update(t, v) {
    const idx = Math.min(3, Math.floor(v / 25));
    if (idx !== shown) {
      shown = idx; dyn.clear();
      const s = solids[idx].make(); s.position.y = .15; dyn.add(s);
      const wire = new THREE.LineSegments(new THREE.EdgesGeometry(s.geometry, 24),
        new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .5 }));
      wire.position.copy(s.position); dyn.add(wire);
      dyn.add(beam(V3(0, .15, 0), V3(1.45, .15, 0), 0xffd166, .04));
      dyn.add(label(solids[idx].name, V3(0, 2.75, 0), 1.15));
      dyn.add(label('r', V3(.75, -.35, .3), .7));
      dyn.add(label('h', V3(-2.15, .4, 0), .7));
    }
    dyn.rotation.y = t * .55;
  } };
}

/* ---------------- 12. Preposition table & ball ---------------- */
function buildPreposition() {
  const g = new THREE.Group();
  const wood = M.std(0x8d5a2b, { roughness: .7 });
  g.add(mesh(new THREE.BoxGeometry(3.6, .22, 2.2), wood, 0, .55, 0));
  [[-1.6, -.9], [1.6, -.9], [-1.6, .9], [1.6, .9]].forEach(([x, z]) =>
    g.add(mesh(new THREE.BoxGeometry(.22, 2.1, .22), wood, x, -.55, z)));
  const floor = mesh(new THREE.BoxGeometry(8, .16, 5), M.std(0x37474f, { roughness: .95 }), 0, -1.68, 0);
  g.add(floor);
  const box = mesh(new THREE.BoxGeometry(1.15, 1.0, 1.15), M.std(0x26a69a, { transparent: true, opacity: .55 }), -2.9, -1.1, 0);
  g.add(box);
  const ball = mesh(new THREE.SphereGeometry(.52, 36, 28), M.std(0xe53935, { roughness: .25 }));
  g.add(ball);
  const stripe = mesh(new THREE.TorusGeometry(.52, .07, 10, 40), M.std(0xffffff));
  ball.add(stripe);
  const stops = [
    { word: 'ON the table', pos: V3(0, 1.18, 0) },
    { word: 'UNDER the table', pos: V3(0, -1.08, 0) },
    { word: 'BESIDE the table', pos: V3(2.55, -1.08, 0) },
    { word: 'IN the box', pos: V3(-2.9, -1.05, 0) },
    { word: 'BEHIND the table', pos: V3(0, -1.08, -1.85) },
    { word: 'IN FRONT OF the table', pos: V3(0, -1.08, 1.85) },
  ];
  const dyn = new THREE.Group(); g.add(dyn);
  g.add(label('Table', V3(0, 2.15, 0), .9), label('Box', V3(-2.9, .05, 0), .85));
  let shownWord = '';
  return { group: g, camDist: 10.5, update(t, v) {
    const f = v / 100 * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(f)), u = f - i;
    const ease = u * u * (3 - 2 * u);
    ball.position.lerpVectors(stops[i].pos, stops[i + 1].pos, ease);
    ball.position.y += Math.sin(ease * Math.PI) * .55;      // hop between positions
    ball.rotation.z = -t * 1.2;
    const word = stops[Math.round(f)].word;
    if (word !== shownWord) { shownWord = word; dyn.clear(); dyn.add(label('The ball is ' + word, V3(0, -2.65, 0), 1.2)); }
  } };
}

export const BUILDERS = {
  'prism-light': buildPrism, 'circuit': buildCircuit, 'atom': buildAtom,
  'heart': buildHeart, 'kidney': buildKidney, 'cell-dna': buildCellDNA,
  'earth-globe': buildEarth, 'river-landform': buildRiver,
  'geometry-circle': buildCircle, 'trig-heights': buildTrig,
  'solid-mensuration': buildSolid, 'preposition-table-ball': buildPreposition,
};

/* ---------------- Viewer: drag rotate, zoom, slider, labels ---------------- */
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
