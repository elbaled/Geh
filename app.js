import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';

const FALLBACK_PLAN = {
  project: "samir",
  owner: "ahmed",
  overallSize: { width: 8.0, depth: 11.0, totalArea: 88.0, ceilingHeight: { value: 3.0 } },
  walls: [
    {
      id: "W_NORTH", type: "exterior", thickness: 0.25, start: [0.125, 0.125], end: [7.875, 0.125],
      openings: [
        { id: "WIN_RECEP_N", type: "window", distanceFromStart: 1.15, width: 1.4, sill: 0.9, head: 2.15 },
        { id: "WIN_BED1_N", type: "window", distanceFromStart: 5.4, width: 1.4, sill: 0.9, head: 2.15 }
      ]
    },
    { id: "W_SOUTH", type: "exterior", thickness: 0.25, start: [0.125, 10.875], end: [7.875, 10.875], openings: [] },
    {
      id: "W_WEST", type: "exterior", thickness: 0.25, start: [0.125, 0.125], end: [0.125, 10.875],
      openings: [
        { id: "WIN_RECEP_W", type: "window", distanceFromStart: 1.1, width: 1.4, sill: 0.9, head: 2.15 },
        { id: "D_ENTRANCE", type: "door", distanceFromStart: 6.1, width: 1.0, sill: 0.0, head: 2.2 },
        { id: "WIN_BED2_W", type: "window", distanceFromStart: 8.3, width: 1.4, sill: 0.9, head: 2.15 }
      ]
    },
    { id: "W_EAST", type: "exterior", thickness: 0.25, start: [7.875, 0.125], end: [7.875, 10.875], openings: [] },
    {
      id: "W_RECEP_EAST", type: "interior", thickness: 0.12, start: [3.31, 0.125], end: [3.31, 3.71],
      openings: [{ id: "D_RECEP", type: "door", distanceFromStart: 2.55, width: 0.9, sill: 0.0, head: 2.15 }]
    },
    {
      id: "W_BED1_WEST", type: "interior", thickness: 0.12, start: [4.61, 0.125], end: [4.61, 3.71],
      openings: [{ id: "D_BED1", type: "door", distanceFromStart: 2.55, width: 0.9, sill: 0.0, head: 2.15 }]
    },
    {
      id: "W_TOP_DIVIDER", type: "interior", thickness: 0.12, start: [0.125, 3.71], end: [7.875, 3.71],
      openings: [{ id: "D_LOBBY_HALL", type: "door", distanceFromStart: 3.3, width: 0.9, sill: 0.0, head: 2.15 }]
    },
    {
      id: "W_STAIR_EAST", type: "interior", thickness: 0.12, start: [3.31, 3.71], end: [3.31, 7.23],
      openings: [{ id: "ARCH_STAIR_HALL", type: "arch", distanceFromStart: 2.2, width: 1.2, sill: 0.0, head: 2.4 }]
    },
    {
      id: "W_STAIR_SOUTH", type: "interior", thickness: 0.12, start: [0.125, 7.23], end: [3.31, 7.23],
      openings: [{ id: "D_BED2", type: "door", distanceFromStart: 2.15, width: 0.9, sill: 0.0, head: 2.15 }]
    },
    { id: "W_BED2_EAST", type: "interior", thickness: 0.12, start: [3.31, 7.23], end: [3.31, 10.875], openings: [] },
    { id: "W_BATH_NORTH", type: "interior", thickness: 0.12, start: [3.31, 8.69], end: [5.15, 8.69], openings: [] },
    {
      id: "W_BATH_EAST", type: "interior", thickness: 0.12, start: [5.15, 8.69], end: [5.15, 10.875],
      openings: [{ id: "D_BATH", type: "door", distanceFromStart: 1.25, width: 0.75, sill: 0.0, head: 2.1 }]
    },
    {
      id: "W_KITCHEN_NORTH", type: "interior", thickness: 0.12, start: [5.15, 7.42], end: [7.875, 7.42],
      openings: [{ id: "ARCH_KITCHEN", type: "arch", distanceFromStart: 0.1, width: 1.1, sill: 0.0, head: 2.3 }]
    }
  ],
  rooms: [
    { id: "reception", name: "ريسبشن", rect: [0.25, 0.25, 3.25, 3.65], floorType: "marble" },
    { id: "upper_lobby", name: "طرقة", rect: [3.37, 0.25, 4.55, 3.65], floorType: "marble" },
    { id: "bedroom_1", name: "غرفة نوم 1", rect: [4.67, 0.25, 7.75, 3.65], floorType: "wood" },
    { id: "stairwell", name: "بئر السلم", rect: [0.25, 3.77, 3.25, 7.17], floorType: "stone" },
    { id: "living_hall_main", name: "صالة", rect: [3.37, 3.77, 7.75, 7.36], floorType: "marble" },
    { id: "living_hall_passage", name: "صالة", rect: [3.37, 7.36, 5.09, 8.63], floorType: "marble" },
    { id: "bedroom_2", name: "غرفة نوم 2", rect: [0.25, 7.29, 3.25, 10.75], floorType: "wood" },
    { id: "bathroom", name: "حمام", rect: [3.37, 8.75, 5.09, 10.75], floorType: "tile" },
    { id: "kitchen", name: "مطبخ", rect: [5.21, 7.48, 7.75, 10.75], floorType: "tile" }
  ],
  outdoor: [
    { id: "street_north", name: "شارع", rect: [-4.0, -4.0, 12.0, 0.0] },
    { id: "street_west", name: "شارع جانبي", rect: [-4.0, 0.0, 0.0, 11.0] },
    { id: "entrance_steps", name: "سلم المدخل", rect: [-0.85, 5.8, 0.0, 7.4], shape: "semicircular" }
  ]
};

const DOOR_SWINGS = {
  D_ENTRANCE:   { hinge: 'start', angle:  Math.PI * 0.44 },
  D_RECEP:      { hinge: 'end',   angle: -Math.PI * 0.44 },
  D_BED1:       { hinge: 'end',   angle:  Math.PI * 0.44 },
  D_LOBBY_HALL: { hinge: 'start', angle: -Math.PI * 0.44 },
  D_BED2:       { hinge: 'start', angle:  Math.PI * 0.44 },
  D_BATH:       { hinge: 'end',   angle: -Math.PI * 0.44 }
};

const ROOM_ALIASES = {
  great: 'living_hall_main',
  living: 'living_hall_main',
  hall: 'living_hall_main'
};

const EYE_HEIGHT = 1.6;
const PLAYER_RADIUS = 0.24;
const WALK_SPEED = 2.6;

const TOP_DOWN_CAM_POS = new THREE.Vector3(4.0, 16.5, 5.52);
const TOP_DOWN_TARGET  = new THREE.Vector3(4.0, 0.0, 5.5);
const DOLLHOUSE_CAM_POS = new THREE.Vector3(-4.8, 12.2, 13.8);
const DOLLHOUSE_TARGET  = new THREE.Vector3(4.0, 0.8, 5.5);

const colliders = [];
const floorMeshes = [];
const visitedRooms = new Set();
const growablePieces = [];

function addColliderBox(cx, cz, widthX, depthZ, label = '') {
  colliders.push({
    minX: cx - widthX * 0.5,
    maxX: cx + widthX * 0.5,
    minZ: cz - depthZ * 0.5,
    maxZ: cz + depthZ * 0.5,
    label
  });
}

function resolveCollisions(pos, radius = PLAYER_RADIUS) {
  for (let pass = 0; pass < 3; pass++) {
    for (const box of colliders) {
      const closestX = Math.max(box.minX, Math.min(pos.x, box.maxX));
      const closestZ = Math.max(box.minZ, Math.min(pos.z, box.maxZ));
      const dx = pos.x - closestX;
      const dz = pos.z - closestZ;
      const distSq = dx * dx + dz * dz;

      if (distSq < radius * radius) {
        const dist = Math.sqrt(distSq);
        if (dist > 1e-5) {
          const push = radius - dist;
          pos.x += (dx / dist) * push;
          pos.z += (dz / dist) * push;
        } else {
          const penLeft = Math.abs(pos.x - box.minX);
          const penRight = Math.abs(box.maxX - pos.x);
          const penTop = Math.abs(pos.z - box.minZ);
          const penBot = Math.abs(box.maxZ - pos.z);
          const minPen = Math.min(penLeft, penRight, penTop, penBot);
          if (minPen === penLeft) pos.x = box.minX - radius;
          else if (minPen === penRight) pos.x = box.maxX + radius;
          else if (minPen === penTop) pos.z = box.minZ - radius;
          else pos.z = box.maxZ + radius;
        }
      }
    }
  }
  pos.x = Math.max(-5.5, Math.min(12.5, pos.x));
  pos.z = Math.max(-5.5, Math.min(15.5, pos.z));
}

async function loadPlan() {
  try {
    const res = await fetch('./plan/plan.json');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  } catch {
    return FALLBACK_PLAN;
  }
}

function createFloorTexture(type) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (type === 'wood') {
    ctx.fillStyle = '#b6895b';
    ctx.fillRect(0, 0, size, size);
    const planks = 8;
    const ph = size / planks;
    for (let i = 0; i < planks; i++) {
      const y = i * ph;
      const tone = 165 + ((i * 19) % 28);
      ctx.fillStyle = `rgb(${tone}, ${Math.round(tone * 0.72)}, ${Math.round(tone * 0.45)})`;
      ctx.fillRect(0, y + 1, size, ph - 2);
      ctx.fillStyle = 'rgba(55, 34, 16, 0.45)';
      ctx.fillRect(0, y, size, 2);
      ctx.fillRect(((i % 2) * 0.5 + 0.25) * size, y, 2, ph);
    }
  } else if (type === 'marble') {
    ctx.fillStyle = '#f3efe8';
    ctx.fillRect(0, 0, size, size);
    for (let v = 0; v < 18; v++) {
      ctx.strokeStyle = v % 2 === 0 ? 'rgba(182, 172, 158, 0.26)' : 'rgba(212, 196, 172, 0.22)';
      ctx.lineWidth = 1 + (v % 3);
      ctx.beginPath();
      let x = (v * 47) % size;
      let y = 0;
      ctx.moveTo(x, y);
      while (y < size) {
        y += 64;
        x += Math.sin(y * 0.02 + v) * 26;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(160, 152, 142, 0.45)';
    ctx.lineWidth = 3;
    ctx.strokeRect(1.5, 1.5, size - 3, size - 3);
    ctx.beginPath();
    ctx.moveTo(size / 2, 0); ctx.lineTo(size / 2, size);
    ctx.moveTo(0, size / 2); ctx.lineTo(size, size / 2);
    ctx.stroke();
  } else if (type === 'tile') {
    ctx.fillStyle = '#e5e9ec';
    ctx.fillRect(0, 0, size, size);
    const cells = 4;
    const step = size / cells;
    for (let r = 0; r < cells; r++) {
      for (let c = 0; c < cells; c++) {
        const shade = 228 + ((r + c) % 2) * 6;
        ctx.fillStyle = `rgb(${shade}, ${shade + 3}, ${shade + 6})`;
        ctx.fillRect(c * step + 2, r * step + 2, step - 4, step - 4);
      }
    }
    ctx.strokeStyle = '#9aa5b1';
    ctx.lineWidth = 3;
    for (let i = 0; i <= cells; i++) {
      ctx.beginPath(); ctx.moveTo(i * step, 0); ctx.lineTo(i * step, size); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * step); ctx.lineTo(size, i * step); ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#b8bec4';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 2400; i++) {
      ctx.fillStyle = i % 3 === 0 ? 'rgba(60,65,72,0.22)' : 'rgba(255,255,255,0.25)';
      ctx.fillRect((i * 73) % size, (i * 137) % size, 3, 3);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGrassTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#4c7c34';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 3200; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#5c913e' : '#3d6828';
    ctx.fillRect((i * 53) % size, (i * 97) % size, 2, 5);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(24, 24);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFallbackPlanCanvasTexture(plan) {
  const canvas = document.createElement('canvas');
  canvas.width = 800;
  canvas.height = 1100;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 800, 1100);

  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 800; x += 50) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1100); ctx.stroke();
  }
  for (let y = 0; y <= 1100; y += 50) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(800, y); ctx.stroke();
  }

  ctx.fillStyle = '#0f172a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const r of plan.rooms) {
    if (r.id === 'living_hall_passage') continue;
    const [x1, z1, x2, z2] = r.rect;
    const cx = ((x1 + x2) * 0.5) * 100;
    const cy = ((z1 + z2) * 0.5) * 100;
    ctx.font = 'bold 22px "Segoe UI", Tahoma, Arial, sans-serif';
    ctx.fillText(r.name, cx, cy - 10);
    ctx.font = '14px "Segoe UI", Tahoma, Arial, sans-serif';
    ctx.fillStyle = '#475569';
    const area = ((x2 - x1) * (z2 - z1)).toFixed(1);
    ctx.fillText(`${area} m²`, cx, cy + 16);
    ctx.fillStyle = '#0f172a';
  }

  ctx.fillStyle = '#000000';
  for (const c of colliders) {
    if (c.label === 'wall') {
      ctx.fillRect(c.minX * 100, c.minZ * 100, (c.maxX - c.minX) * 100, (c.maxZ - c.minZ) * 100);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function buildPlanGroundOverlay(plan) {
  const fallbackTex = createFallbackPlanCanvasTexture(plan);
  const mat = new THREE.MeshBasicMaterial({
    map: fallbackTex,
    transparent: true,
    opacity: 1.0,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2
  });

  new THREE.TextureLoader().load(
    './plan/plan.svg',
    (svgTex) => {
      svgTex.colorSpace = THREE.SRGBColorSpace;
      svgTex.anisotropy = 4;
      mat.map = svgTex;
      mat.needsUpdate = true;
    },
    undefined,
    () => {}
  );

  const plane = new THREE.Mesh(new THREE.PlaneGeometry(8.0, 11.0), mat);
  plane.rotation.x = -Math.PI * 0.5;
  plane.position.set(4.0, 0.014, 5.5);
  plane.renderOrder = 5;
  plane.userData.isPlanOverlay = true;
  scene.add(plane);

  return { mesh: plane, material: mat };
}

function createRoundedBoxGeometry(width, height, depth, radius = 0.03, smoothness = 3) {
  const r = Math.min(radius, width * 0.45, height * 0.45, depth * 0.45);
  const shape = new THREE.Shape();
  const eps = 0.0001;
  const w = width - r * 2;
  const h = height - r * 2;
  shape.absarc(eps, eps, eps, -Math.PI / 2, -Math.PI, true);
  shape.absarc(eps, h, eps, Math.PI, Math.PI / 2, true);
  shape.absarc(w, h, eps, Math.PI / 2, 0, true);
  shape.absarc(w, eps, eps, 0, -Math.PI / 2, true);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.002, depth - r * 2),
    bevelEnabled: true,
    bevelSegments: smoothness,
    steps: 1,
    bevelSize: r,
    bevelThickness: r,
    curveSegments: smoothness
  });
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

function makeRoundedPiece(w, h, d, radius, material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(createRoundedBoxGeometry(w, h, d, radius, 3), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function registerGrowable(obj) {
  const pivot = new THREE.Group();
  const pos = obj.position.clone();
  pivot.position.set(pos.x, 0.006, pos.z);
  obj.position.set(0, pos.y - 0.006, 0);
  pivot.add(obj);
  growablePieces.push({ obj: pivot, index: growablePieces.length });
  return pivot;
}

const canvas = document.getElementById('scene-canvas');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  logarithmicDepthBuffer: true
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xf3d7b6, 0.008);

const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.08, 250);
camera.position.copy(DOLLHOUSE_CAM_POS);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.maxPolarAngle = Math.PI * 0.485;
controls.minDistance = 0.6;
controls.maxDistance = 42;
controls.target.copy(DOLLHOUSE_TARGET);

function addSkyDome() {
  const skyGeo = new THREE.SphereGeometry(120, 32, 20);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      topColor: { value: new THREE.Color(0x2c5c94) },
      midColor: { value: new THREE.Color(0xf6b97a) },
      bottomColor: { value: new THREE.Color(0xffe4bd) }
    },
    vertexShader: `
      varying vec3 vWorldPosition;
      void main() {
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 bottomColor;
      varying vec3 vWorldPosition;
      void main() {
        float h = normalize(vWorldPosition).y;
        vec3 col = mix(bottomColor, midColor, smoothstep(-0.05, 0.16, h));
        col = mix(col, topColor, smoothstep(0.16, 0.72, h));
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  const skyMesh = new THREE.Mesh(skyGeo, skyMat);
  skyMesh.userData.isSky = true;
  scene.add(skyMesh);
}

function setupLighting() {
  const hemi = new THREE.HemisphereLight(0xffe9c8, 0x5d6e4e, 0.8);
  hemi.position.set(4, 20, 5.5);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xffbe6b, 2.75);
  sun.position.set(-14, 10.5, 15);
  sun.target.position.set(4.0, 0.0, 5.5);
  scene.add(sun.target);

  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 2;
  sun.shadow.camera.far = 48;
  sun.shadow.camera.left = -16;
  sun.shadow.camera.right = 16;
  sun.shadow.camera.top = 16;
  sun.shadow.camera.bottom = -16;
  sun.shadow.bias = -0.00035;
  sun.shadow.normalBias = 0.018;
  scene.add(sun);

  const interiorFill = new THREE.PointLight(0xffdfb0, 1.25, 20, 1.1);
  interiorFill.position.set(4.8, 2.55, 5.5);
  scene.add(interiorFill);
}

function buildWallsAndOpenings(plan) {
  const H = plan.overallSize.ceilingHeight?.value || 3.0;
  const houseGroup = new THREE.Group();

  const extMat = new THREE.MeshStandardMaterial({ color: 0xf1ece1, roughness: 0.86 });
  const intMat = new THREE.MeshStandardMaterial({ color: 0xf8f6f0, roughness: 0.82 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x3b2f26, roughness: 0.45 });
  const doorLeafMat = new THREE.MeshStandardMaterial({ color: 0x7a5438, roughness: 0.42 });
  const handleMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.25, metalness: 0.85 });
  const winFrameMat = new THREE.MeshStandardMaterial({ color: 0x262c34, roughness: 0.35, metalness: 0.65 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xdbeeff, transparent: true, opacity: 0.34, roughness: 0.08, side: THREE.DoubleSide
  });

  function addWallSegment(cx, cz, segLen, yBottom, yTop, thickness, angle, mat, registerCollider = false) {
    const h = yTop - yBottom;
    if (segLen <= 0.002 || h <= 0.002) return;
    const geo = new THREE.BoxGeometry(segLen, h, thickness);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(cx, yBottom + h * 0.5, cz);
    mesh.rotation.y = -angle;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.bakeTarget = true;
    mesh.userData.partName = 'wall';
    houseGroup.add(mesh);

    if (registerCollider && yBottom < 0.05 && yTop > 0.4) {
      const isHorizontal = Math.abs(Math.cos(angle)) > 0.5;
      const wx = isHorizontal ? segLen : thickness;
      const wz = isHorizontal ? thickness : segLen;
      addColliderBox(cx, cz, wx, wz, 'wall');
    }
  }

  for (const wall of plan.walls) {
    let [x1, z1] = wall.start;
    let [x2, z2] = wall.end;
    const origX1 = x1;
    const origZ1 = z1;

    if (wall.type === 'interior') {
      x1 = Math.max(0.252, Math.min(7.748, x1));
      z1 = Math.max(0.252, Math.min(10.748, z1));
      x2 = Math.max(0.252, Math.min(7.748, x2));
      z2 = Math.max(0.252, Math.min(10.748, z2));
    }

    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const angle = Math.atan2(dz, dx);
    const ux = dx / len;
    const uz = dz / len;
    const mat = wall.type === 'exterior' ? extMat : intMat;

    const openings = (wall.openings || [])
      .map((op) => {
        const worldStartDist = Math.hypot(x1 - origX1, z1 - origZ1);
        const startAlong = Math.max(0, op.distanceFromStart - worldStartDist);
        const endAlong = Math.min(len, startAlong + op.width);
        return { ...op, startAlong, endAlong };
      })
      .sort((a, b) => a.startAlong - b.startAlong);

    let cursor = 0;

    for (const op of openings) {
      if (op.startAlong > cursor + 0.002) {
        const pierLen = op.startAlong - cursor;
        const mid = cursor + pierLen * 0.5;
        addWallSegment(x1 + ux * mid, z1 + uz * mid, pierLen, 0, H, wall.thickness, angle, mat, true);
      }

      const opLen = op.endAlong - op.startAlong;
      const opMid = op.startAlong + opLen * 0.5;
      const ox = x1 + ux * opMid;
      const oz = z1 + uz * opMid;

      if (op.sill > 0.005) {
        addWallSegment(ox, oz, opLen, 0, op.sill, wall.thickness, angle, mat, true);
      }
      if (H - op.head > 0.005) {
        addWallSegment(ox, oz, opLen, op.head, H, wall.thickness, angle, mat, false);
      }

      const opGroup = new THREE.Group();
      opGroup.position.set(ox, 0, oz);
      opGroup.rotation.y = -angle;

      if (op.type === 'window') {
        const winH = op.head - op.sill;
        const frameT = 0.05;
        const frameD = wall.thickness * 0.45;
        const topBar = new THREE.Mesh(new THREE.BoxGeometry(opLen, frameT, frameD), winFrameMat);
        topBar.position.y = op.head - frameT * 0.5;
        const botBar = new THREE.Mesh(new THREE.BoxGeometry(opLen, frameT, frameD + 0.03), winFrameMat);
        botBar.position.y = op.sill + frameT * 0.5;
        const jambGeo = new THREE.BoxGeometry(frameT, winH, frameD);
        const leftJamb = new THREE.Mesh(jambGeo, winFrameMat);
        leftJamb.position.set(-opLen * 0.5 + frameT * 0.5, op.sill + winH * 0.5, 0);
        const rightJamb = new THREE.Mesh(jambGeo, winFrameMat);
        rightJamb.position.set(opLen * 0.5 - frameT * 0.5, op.sill + winH * 0.5, 0);
        const centerMullion = new THREE.Mesh(new THREE.BoxGeometry(0.035, winH, frameD * 0.8), winFrameMat);
        centerMullion.position.set(0, op.sill + winH * 0.5, 0);
        const glass = new THREE.Mesh(new THREE.PlaneGeometry(opLen - frameT, winH - frameT), glassMat);
        glass.position.set(0, op.sill + winH * 0.5, 0);
        opGroup.add(topBar, botBar, leftJamb, rightJamb, centerMullion, glass);
      } else if (op.type === 'door') {
        const doorH = op.head - op.sill;
        const jambT = 0.04;
        const jambD = wall.thickness + 0.014;
        const lJamb = new THREE.Mesh(new THREE.BoxGeometry(jambT, doorH, jambD), trimMat);
        lJamb.position.set(-opLen * 0.5 + jambT * 0.5, doorH * 0.5, 0);
        const rJamb = new THREE.Mesh(new THREE.BoxGeometry(jambT, doorH, jambD), trimMat);
        rJamb.position.set(opLen * 0.5 - jambT * 0.5, doorH * 0.5, 0);
        const hJamb = new THREE.Mesh(new THREE.BoxGeometry(opLen, jambT, jambD), trimMat);
        hJamb.position.set(0, doorH - jambT * 0.5, 0);
        opGroup.add(lJamb, rJamb, hJamb);

        const swingCfg = DOOR_SWINGS[op.id] || { hinge: 'start', angle: Math.PI * 0.44 };
        const leafW = opLen - jambT * 2;
        const leafH = doorH - jambT;
        const pivot = new THREE.Group();
        pivot.position.set(swingCfg.hinge === 'start' ? -leafW * 0.5 : leafW * 0.5, 0, 0);
        pivot.rotation.y = swingCfg.angle;

        const leafOffset = swingCfg.hinge === 'start' ? leafW * 0.5 : -leafW * 0.5;
        const leaf = makeRoundedPiece(leafW, leafH, 0.042, 0.008, doorLeafMat, leafOffset, leafH * 0.5 + 0.006, 0);
        const handleX = swingCfg.hinge === 'start' ? leafW - 0.11 : -leafW + 0.11;
        const handle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.025, 0.12), handleMat);
        handle.position.set(handleX, 1.02, 0);
        pivot.add(leaf, handle);
        opGroup.add(pivot);
      } else if (op.type === 'arch') {
        const archH = op.head;
        const jambD = wall.thickness + 0.012;
        const lTrim = new THREE.Mesh(new THREE.BoxGeometry(0.035, archH, jambD), trimMat);
        lTrim.position.set(-opLen * 0.5 + 0.0175, archH * 0.5, 0);
        const rTrim = new THREE.Mesh(new THREE.BoxGeometry(0.035, archH, jambD), trimMat);
        rTrim.position.set(opLen * 0.5 - 0.0175, archH * 0.5, 0);
        const tTrim = new THREE.Mesh(new THREE.BoxGeometry(opLen, 0.035, jambD), trimMat);
        tTrim.position.set(0, archH - 0.0175, 0);
        opGroup.add(lTrim, rTrim, tTrim);
      }

      houseGroup.add(opGroup);
      cursor = op.endAlong;
    }

    if (len - cursor > 0.002) {
      const rem = len - cursor;
      const mid = cursor + rem * 0.5;
      addWallSegment(x1 + ux * mid, z1 + uz * mid, rem, 0, H, wall.thickness, angle, mat, true);
    }
  }

  scene.add(houseGroup);
  return houseGroup;
}

function buildFloorsCeilingsAndRoof(plan) {
  const H = plan.overallSize.ceilingHeight?.value || 3.0;
  const archGroup = new THREE.Group();
  const roofGroup = new THREE.Group();
  roofGroup.visible = false;

  const textures = {
    wood: createFloorTexture('wood'),
    marble: createFloorTexture('marble'),
    tile: createFloorTexture('tile'),
    stone: createFloorTexture('stone')
  };
  const ceilingMat = new THREE.MeshStandardMaterial({ color: 0xfbfaf7, roughness: 0.9, side: THREE.DoubleSide });

  plan.rooms.forEach((room, idx) => {
    const [x1, z1, x2, z2] = room.rect;
    const w = x2 - x1;
    const d = z2 - z1;
    const cx = (x1 + x2) * 0.5;
    const cz = (z1 + z2) * 0.5;

    const tex = textures[room.floorType].clone();
    tex.needsUpdate = true;
    tex.repeat.set(Math.max(1, w / 1.4), Math.max(1, d / 1.4));

    const floorMat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: room.floorType === 'marble' ? 0.28 : room.floorType === 'tile' ? 0.38 : 0.55,
      metalness: 0.04
    });

    const floorY = 0.004 + idx * 0.0004;
    const floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), floorMat);
    floorMesh.rotation.x = -Math.PI * 0.5;
    floorMesh.position.set(cx, floorY, cz);
    floorMesh.receiveShadow = true;
    floorMesh.userData.isWalkFloor = true;
    floorMesh.userData.bakeTarget = true;
    floorMesh.userData.partName = 'floor';
    archGroup.add(floorMesh);
    floorMeshes.push(floorMesh);

    const ceilMesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), ceilingMat);
    ceilMesh.rotation.x = Math.PI * 0.5;
    ceilMesh.position.set(cx, H - 0.006, cz);
    ceilMesh.userData.bakeTarget = true;
    ceilMesh.userData.partName = 'ceiling';
    roofGroup.add(ceilMesh);
  });

  const stairGroup = new THREE.Group();
  const stepMat = new THREE.MeshStandardMaterial({ map: textures.stone, roughness: 0.45 });
  stairGroup.add(makeRoundedPiece(1.0, 0.14, 1.0, 0.01, stepMat, 0.76, 1.45, 4.28));
  for (let i = 0; i < 8; i++) {
    stairGroup.add(makeRoundedPiece(0.96, 0.16, 0.26, 0.01, stepMat, 0.76, 0.17 * (i + 0.5), 6.75 - i * 0.25));
    stairGroup.add(makeRoundedPiece(0.96, 0.16, 0.26, 0.01, stepMat, 1.78, 1.52 + 0.18 * (i + 0.5), 4.92 + i * 0.25));
  }
  stairGroup.position.set(1.25, 0.006, 5.5);
  stairGroup.children.forEach((c) => { c.position.x -= 1.25; c.position.z -= 5.5; });
  scene.add(registerGrowable(stairGroup));

  addColliderBox(0.85, 5.25, 1.15, 2.8, 'staircase');

  const roofMat = new THREE.MeshStandardMaterial({ color: 0xe6dfd3, roughness: 0.85 });
  const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(8.36, 0.20, 11.36), roofMat);
  roofSlab.position.set(4.0, H + 0.105, 5.5);
  roofSlab.castShadow = true;
  roofSlab.receiveShadow = true;
  roofGroup.add(roofSlab);

  scene.add(archGroup);
  scene.add(roofGroup);
  return { archGroup, roofGroup };
}

function buildOutdoor() {
  const outdoorGroup = new THREE.Group();

  const lawnMat = new THREE.MeshStandardMaterial({ map: createGrassTexture(), roughness: 0.92 });
  const lawn = new THREE.Mesh(new THREE.PlaneGeometry(75, 75), lawnMat);
  lawn.rotation.x = -Math.PI * 0.5;
  lawn.position.set(4.0, -0.04, 5.5);
  lawn.receiveShadow = true;
  lawn.userData.isWalkFloor = true;
  outdoorGroup.add(lawn);
  floorMeshes.push(lawn);

  const sidewalkMat = new THREE.MeshStandardMaterial({ color: 0xd4cfc7, roughness: 0.84 });
  const sidewalk = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.03, 12.6), sidewalkMat);
  sidewalk.position.set(4.0, -0.015, 5.5);
  sidewalk.receiveShadow = true;
  sidewalk.userData.isWalkFloor = true;
  outdoorGroup.add(sidewalk);
  floorMeshes.push(sidewalk);

  const asphaltMat = new THREE.MeshStandardMaterial({ color: 0x2d3238, roughness: 0.88 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.7 });

  const streetN = new THREE.Mesh(new THREE.BoxGeometry(36, 0.02, 5.5), asphaltMat);
  streetN.position.set(4.0, -0.025, -3.65);
  streetN.receiveShadow = true;
  outdoorGroup.add(streetN);

  for (let sx = -12; sx <= 20; sx += 2.6) {
    const dash = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.005, 0.14), stripeMat);
    dash.position.set(sx, -0.012, -3.65);
    outdoorGroup.add(dash);
  }

  const streetW = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.02, 36), asphaltMat);
  streetW.position.set(-3.4, -0.025, 5.5);
  streetW.receiveShadow = true;
  outdoorGroup.add(streetW);

  for (let sz = -10; sz <= 22; sz += 2.6) {
    const dash = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.005, 1.3), stripeMat);
    dash.position.set(-3.4, -0.012, sz);
    outdoorGroup.add(dash);
  }

  const stepStoneMat = new THREE.MeshStandardMaterial({ color: 0xe6dec8, roughness: 0.55 });
  [0.95, 0.72, 0.48].forEach((rad, i) => {
    const cyl = new THREE.Mesh(
      new THREE.CylinderGeometry(rad, rad, 0.07, 28, 1, false, Math.PI, Math.PI),
      stepStoneMat
    );
    cyl.position.set(-0.005, i * 0.07 + 0.025, 6.725);
    cyl.castShadow = true;
    cyl.receiveShadow = true;
    outdoorGroup.add(cyl);
  });

  const hedgeMat = new THREE.MeshStandardMaterial({ color: 0x2e5a23, roughness: 0.85 });
  outdoorGroup.add(makeRoundedPiece(9.2, 0.7, 0.55, 0.14, hedgeMat, 4.0, 0.35, 12.1));
  outdoorGroup.add(makeRoundedPiece(0.55, 0.7, 12.6, 0.14, hedgeMat, 9.1, 0.35, 5.5));

  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3d28, roughness: 0.9 });
  const foliageMat1 = new THREE.MeshStandardMaterial({ color: 0x3b6e28, roughness: 0.82 });
  const foliageMat2 = new THREE.MeshStandardMaterial({ color: 0x4d8432, roughness: 0.8 });

  for (const [tx, tz, scale] of [[-7.4, -0.5, 1.15], [-7.6, 5.2, 1.3], [-7.2, 11.4, 1.05], [11.2, 1.5, 1.25], [11.5, 8.8, 1.1]]) {
    const tree = new THREE.Group();
    tree.position.set(tx, -0.03, tz);
    tree.scale.setScalar(scale);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 1.9, 10), trunkMat);
    trunk.position.y = 0.95;
    trunk.castShadow = true;
    const c1 = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 1), foliageMat1);
    c1.position.set(0, 2.45, 0);
    c1.castShadow = true;
    const c2 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.85, 1), foliageMat2);
    c2.position.set(0.55, 2.95, 0.35);
    c2.castShadow = true;
    tree.add(trunk, c1, c2);
    outdoorGroup.add(tree);
  }

  scene.add(outdoorGroup);
}

const gltfLoader = new GLTFLoader();
const modelCache = new Map();

function loadPolyHavenAsset(assetId) {
  if (modelCache.has(assetId)) return modelCache.get(assetId);
  const url = `https://dl.polyhaven.org/file/ph-assets/Models/gltf/1k/${assetId}/${assetId}_1k.gltf`;
  const promise = new Promise((resolve, reject) => {
    gltfLoader.load(url, (gltf) => resolve(gltf.scene), undefined, reject);
  });
  modelCache.set(assetId, promise);
  return promise;
}

function addGrowPiece(parent, mesh) {
  parent.add(registerGrowable(mesh));
}

function placeFurnitureWithStandIn(parent, { assetId, position, rotationY = 0, targetWidth, standInBuilder, colliderSize }) {
  const holder = new THREE.Group();
  holder.position.set(position[0], position[1], position[2]);
  holder.rotation.y = rotationY;
  parent.add(holder);
  growablePieces.push({ obj: holder, index: growablePieces.length });

  if (colliderSize) {
    const rotEven = Math.abs(Math.sin(rotationY)) < 0.5;
    const wx = rotEven ? colliderSize[0] : colliderSize[1];
    const wz = rotEven ? colliderSize[1] : colliderSize[0];
    addColliderBox(position[0], position[2], wx, wz, assetId || 'furniture');
  }

  const standIn = standInBuilder();
  holder.add(standIn);

  if (assetId) {
    loadPolyHavenAsset(assetId)
      .then((original) => {
        const clone = original.clone(true);
        clone.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });
        const box = new THREE.Box3().setFromObject(clone);
        const size = new THREE.Vector3();
        box.getSize(size);
        if (targetWidth && size.x > 0.001) {
          const s = targetWidth / size.x;
          clone.scale.setScalar(s);
        }
        const groundedBox = new THREE.Box3().setFromObject(clone);
        const center = new THREE.Vector3();
        groundedBox.getCenter(center);
        clone.position.set(-center.x, -groundedBox.min.y, -center.z);

        holder.remove(standIn);
        holder.add(clone);
      })
      .catch(() => {});
  }
}

function buildModernFurniture() {
  const furn = new THREE.Group();

  const matWalnut    = new THREE.MeshStandardMaterial({ color: 0x5c3e28, roughness: 0.45 });
  const matOak       = new THREE.MeshStandardMaterial({ color: 0xc89d6c, roughness: 0.5 });
  const matFabric    = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.85 });
  const matSofaBeige = new THREE.MeshStandardMaterial({ color: 0xd6cfc2, roughness: 0.82 });
  const matWhite     = new THREE.MeshStandardMaterial({ color: 0xf5f5f4, roughness: 0.35 });
  const matCharcoal  = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.3 });
  const matMarbleTop = new THREE.MeshStandardMaterial({ color: 0xfaf8f5, roughness: 0.22 });
  const matChrome    = new THREE.MeshStandardMaterial({ color: 0xd4d8dd, roughness: 0.2, metalness: 0.88 });
  const matRugWarm   = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.95 });
  const matBedding   = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.85 });
  const matPlant     = new THREE.MeshStandardMaterial({ color: 0x2f6f31, roughness: 0.78 });

  // 1. RECEPTION (ريسبشن)
  addGrowPiece(furn, makeRoundedPiece(2.0, 0.01, 1.5, 0.004, matRugWarm, 1.75, 0.011, 1.85));
  const sofa = new THREE.Group();
  sofa.position.set(2.85, 0.006, 1.48);
  sofa.add(makeRoundedPiece(0.82, 0.38, 1.95, 0.06, matSofaBeige, -0.09, 0.20, 0));
  sofa.add(makeRoundedPiece(0.18, 0.44, 1.95, 0.05, matSofaBeige, 0.23, 0.55, 0));
  furn.add(sofa);
  growablePieces.push({ obj: sofa, index: growablePieces.length });
  addColliderBox(2.76, 1.48, 0.82, 1.95, 'sofa');

  placeFurnitureWithStandIn(furn, {
    assetId: 'modern_coffee_table_01',
    position: [1.72, 0.006, 1.65],
    rotationY: Math.PI * 0.5,
    targetWidth: 1.05,
    colliderSize: [1.05, 0.58],
    standInBuilder: () => {
      const g = new THREE.Group();
      g.add(makeRoundedPiece(1.05, 0.05, 0.58, 0.02, matMarbleTop, 0, 0.38, 0));
      g.add(makeRoundedPiece(0.88, 0.35, 0.44, 0.02, matCharcoal, 0, 0.18, 0));
      return g;
    }
  });

  placeFurnitureWithStandIn(furn, {
    assetId: 'modern_wooden_cabinet',
    position: [1.35, 0.006, 3.38],
    rotationY: Math.PI,
    targetWidth: 1.55,
    colliderSize: [1.55, 0.42],
    standInBuilder: () => {
      const g = new THREE.Group();
      g.add(makeRoundedPiece(1.55, 0.48, 0.40, 0.025, matWalnut, 0, 0.24, 0));
      g.add(makeRoundedPiece(1.30, 0.74, 0.04, 0.015, matCharcoal, 0, 0.92, 0.06));
      return g;
    }
  });

  placeFurnitureWithStandIn(furn, {
    assetId: 'modern_arm_chair_01',
    position: [0.85, 0.006, 0.85],
    rotationY: Math.PI * 0.25,
    targetWidth: 0.76,
    colliderSize: [0.74, 0.74],
    standInBuilder: () => {
      const g = new THREE.Group();
      g.add(makeRoundedPiece(0.74, 0.38, 0.74, 0.06, matFabric, 0, 0.20, 0));
      g.add(makeRoundedPiece(0.74, 0.42, 0.16, 0.05, matFabric, 0, 0.54, -0.28));
      return g;
    }
  });

  placeFurnitureWithStandIn(furn, {
    assetId: 'potted_plant_01',
    position: [0.58, 0.006, 3.25],
    targetWidth: 0.45,
    standInBuilder: () => {
      const g = new THREE.Group();
      g.add(makeRoundedPiece(0.30, 0.34, 0.30, 0.06, matWhite, 0, 0.17, 0));
      g.add(makeRoundedPiece(0.42, 0.55, 0.42, 0.14, matPlant, 0, 0.56, 0));
      return g;
    }
  });

  // 2. BEDROOM 1 (غرفة نوم 1)
  addGrowPiece(furn, makeRoundedPiece(2.1, 0.01, 2.2, 0.004, matRugWarm, 6.20, 0.011, 1.70));
  const bed1 = new THREE.Group();
  bed1.position.set(6.70, 0.006, 1.70);
  bed1.add(makeRoundedPiece(0.14, 1.15, 1.72, 0.04, matFabric, 0.94, 0.57, 0));
  bed1.add(makeRoundedPiece(2.02, 0.32, 1.64, 0.04, matWalnut, -0.08, 0.17, 0));
  bed1.add(makeRoundedPiece(1.94, 0.24, 1.56, 0.06, matBedding, -0.10, 0.43, 0));
  furn.add(bed1);
  growablePieces.push({ obj: bed1, index: growablePieces.length });
  addColliderBox(6.62, 1.70, 2.02, 1.66, 'bed1');

  for (const nz of [0.56, 2.84]) {
    placeFurnitureWithStandIn(furn, {
      assetId: 'side_table_01',
      position: [7.46, 0.006, nz],
      rotationY: -Math.PI * 0.5,
      targetWidth: 0.44,
      colliderSize: [0.44, 0.44],
      standInBuilder: () => makeRoundedPiece(0.42, 0.48, 0.42, 0.025, matWalnut, 0, 0.24, 0)
    });
  }
  addGrowPiece(furn, makeRoundedPiece(1.80, 2.20, 0.54, 0.03, matOak, 6.65, 1.11, 3.34));
  addColliderBox(6.65, 3.34, 1.80, 0.54, 'wardrobe1');

  // 3. LIVING HALL (صالة)
  addGrowPiece(furn, makeRoundedPiece(2.1, 0.01, 2.5, 0.004, matRugWarm, 6.15, 0.011, 5.55));
  const diningTable = new THREE.Group();
  diningTable.position.set(6.15, 0.006, 5.55);
  diningTable.add(makeRoundedPiece(1.05, 0.06, 1.90, 0.03, matMarbleTop, 0, 0.75, 0));
  diningTable.add(makeRoundedPiece(0.52, 0.72, 1.10, 0.02, matWalnut, 0, 0.36, 0));
  furn.add(diningTable);
  growablePieces.push({ obj: diningTable, index: growablePieces.length });
  addColliderBox(6.15, 5.55, 1.25, 2.05, 'dining_table');

  for (const cz of [4.95, 5.55, 6.15]) {
    placeFurnitureWithStandIn(furn, {
      assetId: 'dining_chair_02',
      position: [5.42, 0.006, cz],
      rotationY: Math.PI * 0.5,
      targetWidth: 0.46,
      standInBuilder: () => makeRoundedPiece(0.42, 0.45, 0.42, 0.02, matFabric, 0, 0.23, 0)
    });
    placeFurnitureWithStandIn(furn, {
      assetId: 'dining_chair_02',
      position: [6.88, 0.006, cz],
      rotationY: -Math.PI * 0.5,
      targetWidth: 0.46,
      standInBuilder: () => makeRoundedPiece(0.42, 0.45, 0.42, 0.02, matFabric, 0, 0.23, 0)
    });
  }

  placeFurnitureWithStandIn(furn, {
    assetId: 'mid_century_lounge_chair',
    position: [4.25, 0.006, 4.45],
    rotationY: Math.PI * 0.25,
    targetWidth: 0.85,
    colliderSize: [0.82, 0.82],
    standInBuilder: () => makeRoundedPiece(0.82, 0.65, 0.82, 0.08, matFabric, 0, 0.33, 0)
  });

  placeFurnitureWithStandIn(furn, {
    assetId: 'potted_plant_04',
    position: [7.35, 0.006, 4.15],
    targetWidth: 0.50,
    standInBuilder: () => {
      const g = new THREE.Group();
      g.add(makeRoundedPiece(0.32, 0.36, 0.32, 0.06, matWhite, 0, 0.18, 0));
      g.add(makeRoundedPiece(0.46, 0.62, 0.46, 0.15, matPlant, 0, 0.60, 0));
      return g;
    }
  });

  // 4. BEDROOM 2 (غرفة نوم 2)
  addGrowPiece(furn, makeRoundedPiece(1.9, 0.01, 2.0, 0.004, matRugWarm, 1.75, 0.011, 9.15));
  const bed2 = new THREE.Group();
  bed2.position.set(1.70, 0.006, 9.75);
  bed2.add(makeRoundedPiece(1.52, 1.08, 0.14, 0.04, matFabric, 0, 0.54, 0.89));
  bed2.add(makeRoundedPiece(1.48, 0.30, 1.96, 0.04, matOak, 0, 0.15, -0.11));
  bed2.add(makeRoundedPiece(1.40, 0.22, 1.88, 0.05, matBedding, 0, 0.40, -0.13));
  furn.add(bed2);
  growablePieces.push({ obj: bed2, index: growablePieces.length });
  addColliderBox(1.70, 9.64, 1.50, 1.98, 'bed2');

  addGrowPiece(furn, makeRoundedPiece(0.52, 2.20, 1.55, 0.03, matOak, 2.95, 1.11, 9.65));
  addColliderBox(2.95, 9.65, 0.52, 1.55, 'wardrobe2');

  // 5. BATHROOM (حمام)
  addGrowPiece(furn, makeRoundedPiece(0.82, 0.52, 0.42, 0.025, matWalnut, 3.85, 0.56, 8.98));
  addGrowPiece(furn, makeRoundedPiece(0.84, 0.04, 0.44, 0.015, matWhite, 3.85, 0.84, 8.98));
  addColliderBox(3.85, 8.98, 0.84, 0.44, 'vanity');

  addGrowPiece(furn, makeRoundedPiece(0.54, 0.38, 0.38, 0.08, matWhite, 3.66, 0.30, 9.75));
  addColliderBox(3.66, 9.75, 0.54, 0.38, 'toilet');

  addGrowPiece(furn, makeRoundedPiece(0.86, 0.05, 0.58, 0.015, matWhite, 3.82, 0.03, 10.42));

  // 6. KITCHEN (مطبخ)
  addGrowPiece(furn, makeRoundedPiece(0.60, 0.86, 3.18, 0.02, matOak, 7.42, 0.44, 9.12));
  addGrowPiece(furn, makeRoundedPiece(0.62, 0.05, 3.20, 0.015, matMarbleTop, 7.41, 0.89, 9.12));
  addColliderBox(7.42, 9.12, 0.62, 3.20, 'kitchen_east');

  addGrowPiece(furn, makeRoundedPiece(1.80, 0.86, 0.60, 0.02, matOak, 6.18, 0.44, 10.42));
  addGrowPiece(furn, makeRoundedPiece(1.82, 0.05, 0.62, 0.015, matMarbleTop, 6.18, 0.89, 10.41));
  addColliderBox(6.18, 10.42, 1.82, 0.62, 'kitchen_south');

  addGrowPiece(furn, makeRoundedPiece(0.68, 1.92, 0.70, 0.035, matChrome, 7.36, 0.97, 7.88));
  addColliderBox(7.36, 7.88, 0.70, 0.72, 'fridge');

  scene.add(furn);
  return furn;
}

function createIntroController(wallsGroup, planOverlay, roofGroup, setRoofFn) {
  const params = new URLSearchParams(window.location.search);
  const noIntro = params.has('nointro');
  const introParam = params.get('intro');
  const customSeconds = introParam && !Number.isNaN(Number(introParam)) ? Math.max(1.5, Number(introParam)) : 5.6;

  let active = false;
  let elapsed = 0;
  let duration = customSeconds;

  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeOutBack = (t) => {
    const c1 = 1.45;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };
  const clamp01 = (v) => Math.max(0, Math.min(1, v));

  function applyFinishedState() {
    active = false;
    document.body.classList.remove('intro-playing');
    wallsGroup.scale.set(1, 1, 1);
    planOverlay.mesh.visible = false;
    planOverlay.material.opacity = 0;
    for (const item of growablePieces) {
      item.obj.visible = true;
      item.obj.scale.set(1, 1, 1);
    }
    controls.enabled = true;
  }

  function start(dur = customSeconds) {
    duration = dur;
    elapsed = 0;
    active = true;
    document.body.classList.add('intro-playing');

    if (setRoofFn) setRoofFn(false);
    roofGroup.visible = false;
    controls.enabled = false;

    planOverlay.mesh.visible = true;
    planOverlay.material.opacity = 1.0;
    wallsGroup.scale.set(1, 0.001, 1);

    for (const item of growablePieces) {
      item.obj.visible = false;
      item.obj.scale.set(0.001, 0.001, 0.001);
    }

    camera.position.copy(TOP_DOWN_CAM_POS);
    controls.target.copy(TOP_DOWN_TARGET);
    camera.lookAt(TOP_DOWN_TARGET);
  }

  function update(dt) {
    if (!active) return false;
    elapsed += dt;
    const p = clamp01(elapsed / duration);

    const wallT = easeOutCubic(clamp01((p - 0.14) / 0.36));
    wallsGroup.scale.set(1, Math.max(0.001, wallT), 1);

    const total = Math.max(1, growablePieces.length);
    for (const item of growablePieces) {
      const stagger = (item.index / total) * 0.16;
      const localT = clamp01((p - (0.40 + stagger)) / 0.20);
      if (localT <= 0.001) {
        item.obj.visible = false;
      } else {
        item.obj.visible = true;
        const s = Math.max(0.001, easeOutBack(localT));
        item.obj.scale.set(s, s, s);
      }
    }

    const fadeT = clamp01((p - 0.62) / 0.22);
    planOverlay.material.opacity = 1 - fadeT;
    planOverlay.mesh.visible = fadeT < 0.995;

    const camT = easeInOutCubic(clamp01((p - 0.52) / 0.48));
    camera.position.lerpVectors(TOP_DOWN_CAM_POS, DOLLHOUSE_CAM_POS, camT);
    controls.target.lerpVectors(TOP_DOWN_TARGET, DOLLHOUSE_TARGET, camT);
    camera.lookAt(controls.target);

    if (p >= 1) {
      applyFinishedState();
      return false;
    }
    return true;
  }

  return {
    shouldAutoPlay: !noIntro && !params.has('room'),
    start,
    update,
    skip: applyFinishedState
  };
}

function setupTourExportAndBakedLighting(wallsGroup, archGroup, roofGroup) {
  const params = new URLSearchParams(window.location.search);
  const forceLive = params.has('live');

  function exportGLB(filename = 'house_raw.glb') {
    return new Promise((resolve, reject) => {
      const prevRoofVis = roofGroup.visible;
      roofGroup.visible = true;

      const exportGroup = new THREE.Group();
      exportGroup.name = 'samir_house_export';

      scene.traverse((obj) => {
        if (!obj.isMesh) return;
        if (obj.userData.isSky || obj.userData.isHelper || obj.userData.isPlanOverlay) return;

        const clone = obj.clone();
        obj.updateWorldMatrix(true, false);
        clone.applyMatrix4(obj.matrixWorld);
        clone.position.setFromMatrixPosition(obj.matrixWorld);
        clone.quaternion.setFromRotationMatrix(obj.matrixWorld);
        clone.scale.setFromMatrixScale(obj.matrixWorld);

        clone.userData = {
          role: obj.userData.bakeTarget ? 'bake_target' : 'shadow_caster',
          partName: obj.userData.partName || obj.name || 'mesh'
        };
        exportGroup.add(clone);
      });

      const exporter = new GLTFExporter();
      exporter.parse(
        exportGroup,
        (gltfBinary) => {
          roofGroup.visible = prevRoofVis;
          const blob = new Blob([gltfBinary], { type: 'model/gltf-binary' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = filename;
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 4000);
          resolve(blob);
        },
        (err) => {
          roofGroup.visible = prevRoofVis;
          reject(err);
        },
        { binary: true, onlyVisible: false }
      );
    });
  }

  async function tryLoadBakedLightmap() {
    if (forceLive) return false;
    try {
      const [glbRes, texRes] = await Promise.all([
        fetch('./models/house_baked.glb', { method: 'HEAD' }),
        fetch('./models/lightmap_denoised.jpg', { method: 'HEAD' })
      ]);
      if (!glbRes.ok || !texRes.ok) return false;

      const lightmapTex = await new THREE.TextureLoader().loadAsync('./models/lightmap_denoised.jpg');
      lightmapTex.flipY = false;
      lightmapTex.colorSpace = THREE.SRGBColorSpace;
      lightmapTex.channel = 1;

      const bakedGltf = await new Promise((res, rej) => {
        new GLTFLoader().load('./models/house_baked.glb', res, undefined, rej);
      });

      wallsGroup.visible = false;
      archGroup.visible = false;
      roofGroup.visible = false;

      const bakedRoot = bakedGltf.scene;
      bakedRoot.traverse((child) => {
        if (child.isMesh && child.geometry?.attributes?.uv1) {
          const oldMat = child.material;
          child.material = new THREE.MeshStandardMaterial({
            map: oldMat?.map || null,
            color: oldMat?.color || new THREE.Color(0xffffff),
            roughness: oldMat?.roughness ?? 0.85,
            metalness: oldMat?.metalness ?? 0.02,
            lightMap: lightmapTex,
            lightMapIntensity: 1.35
          });
          child.castShadow = false;
          child.receiveShadow = false;
        }
      });

      scene.add(bakedRoot);
      scene.traverse((obj) => {
        if (obj.isDirectionalLight) obj.intensity = 0.35;
        if (obj.isHemisphereLight) obj.intensity = 0.25;
      });
      return true;
    } catch {
      return false;
    }
  }

  window.tour = {
    exportGLB,
    isLiveMode: forceLive,
    reloadBaked: tryLoadBakedLightmap
  };

  tryLoadBakedLightmap();
}

function setupWalkAndNavigation(plan, roofGroup, introCtrl) {
  let mode = 'dollhouse';
  let roofVisible = false;

  const playerPos = new THREE.Vector3(5.2, EYE_HEIGHT, 5.4);
  let yaw = 0.55;
  let pitch = -0.04;

  let transition = null;
  let tapWalkTarget = null;

  const ringGeo = new THREE.RingGeometry(0.16, 0.25, 28);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xe5b94c, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
  const targetRing = new THREE.Mesh(ringGeo, ringMat);
  targetRing.rotation.x = -Math.PI * 0.5;
  targetRing.position.y = 0.025;
  targetRing.visible = false;
  targetRing.userData.isHelper = true;
  scene.add(targetRing);

  const btnWalk = document.getElementById('btn-walk');
  const btnDollhouse = document.getElementById('btn-dollhouse');
  const btnRoof = document.getElementById('btn-roof');
  const btnIntro = document.getElementById('btn-intro');
  const btnShare = document.getElementById('btn-share');
  const roomBar = document.getElementById('room-bar');
  const currentRoomLabel = document.getElementById('current-room-label');
  const minimapRoomLabel = document.getElementById('minimap-room');
  const toastEl = document.getElementById('toast');
  const minimapCanvas = document.getElementById('minimap-canvas');
  const mctx = minimapCanvas.getContext('2d');

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  function setRoof(visible) {
    roofVisible = visible;
    roofGroup.visible = roofVisible;
    btnRoof.classList.toggle('active', roofVisible);
    btnRoof.querySelector('.label').textContent = roofVisible ? 'Roof: ON' : 'Roof: OFF';
  }

  function syncCameraFromYawPitch() {
    camera.position.copy(playerPos);
    const dir = new THREE.Vector3(
      -Math.sin(yaw) * Math.cos(pitch),
      Math.sin(pitch),
      -Math.cos(yaw) * Math.cos(pitch)
    );
    controls.target.copy(playerPos).add(dir);
  }

  function enterWalkMode(targetPos = null, targetYaw = null) {
    introCtrl.skip();
    mode = 'walk';
    controls.enabled = false;
    btnWalk.classList.add('active');
    btnDollhouse.classList.remove('active');
    if (!roofVisible) setRoof(true);

    if (targetPos) {
      const startPos = camera.position.clone();
      const endPos = new THREE.Vector3(targetPos[0], EYE_HEIGHT, targetPos[1]);
      resolveCollisions(endPos);
      const endYaw = targetYaw !== null ? targetYaw : yaw;
      transition = { t: 0, startPos, endPos, startYaw: yaw, endYaw, startPitch: pitch, endPitch: -0.04 };
    } else {
      syncCameraFromYawPitch();
    }
  }

  function enterDollhouseMode() {
    introCtrl.skip();
    mode = 'dollhouse';
    tapWalkTarget = null;
    targetRing.visible = false;
    btnDollhouse.classList.add('active');
    btnWalk.classList.remove('active');
    setRoof(false);
    controls.enabled = true;
    transition = {
      t: 0,
      toDollhouse: true,
      startPos: camera.position.clone(),
      endPos: DOLLHOUSE_CAM_POS.clone(),
      startTarget: controls.target.clone(),
      endTarget: DOLLHOUSE_TARGET.clone()
    };
  }

  const roomPills = new Map();
  const navRooms = plan.rooms.filter((r) => r.id !== 'living_hall_passage');

  function getRoomAt(x, z) {
    for (const r of plan.rooms) {
      const [x1, z1, x2, z2] = r.rect;
      if (x >= x1 && x <= x2 && z >= z1 && z <= z2) {
        return r.id === 'living_hall_passage'
          ? plan.rooms.find((m) => m.id === 'living_hall_main')
          : r;
      }
    }
    return null;
  }

  function markRoomVisited(room) {
    if (!room) return;
    const canonicalId = room.id === 'living_hall_passage' ? 'living_hall_main' : room.id;
    if (!visitedRooms.has(canonicalId)) {
      visitedRooms.add(canonicalId);
      const pill = roomPills.get(canonicalId);
      if (pill && !pill.querySelector('.check')) {
        const badge = document.createElement('span');
        badge.className = 'check';
        badge.textContent = '✓';
        pill.prepend(badge);
      }
    }
    roomPills.forEach((p, id) => p.classList.toggle('active', id === canonicalId));
    currentRoomLabel.textContent = `${room.name} (${canonicalId})`;
    minimapRoomLabel.textContent = room.name;
  }

  const ROOM_SPAWNS = {
    reception:        { pos: [1.65, 2.45], yaw: -0.4 },
    upper_lobby:      { pos: [3.96, 2.35], yaw: 0.0 },
    bedroom_1:        { pos: [5.45, 2.15], yaw: -1.1 },
    stairwell:        { pos: [2.45, 5.85], yaw: 1.57 },
    living_hall_main: { pos: [4.65, 5.85], yaw: -0.9 },
    bedroom_2:        { pos: [1.55, 8.15], yaw: 2.6 },
    bathroom:         { pos: [4.55, 9.75], yaw: 1.3 },
    kitchen:          { pos: [6.05, 8.65], yaw: -1.2 }
  };

  for (const room of navRooms) {
    const pill = document.createElement('button');
    pill.className = 'room-pill';
    pill.textContent = room.name;
    pill.addEventListener('click', () => {
      const spawn = ROOM_SPAWNS[room.id] || {
        pos: [(room.rect[0] + room.rect[2]) * 0.5, (room.rect[1] + room.rect[3]) * 0.5],
        yaw: 0
      };
      tapWalkTarget = null;
      targetRing.visible = false;
      enterWalkMode(spawn.pos, spawn.yaw);
      markRoomVisited(room);
      const url = new URL(window.location.href);
      url.searchParams.set('room', room.id);
      window.history.replaceState({}, '', url);
    });
    roomBar.appendChild(pill);
    roomPills.set(room.id, pill);
  }

  btnWalk.addEventListener('click', () => enterWalkMode());
  btnDollhouse.addEventListener('click', () => enterDollhouseMode());
  btnRoof.addEventListener('click', () => setRoof(!roofVisible));
  btnIntro.addEventListener('click', () => {
    mode = 'dollhouse';
    transition = null;
    tapWalkTarget = null;
    targetRing.visible = false;
    btnDollhouse.classList.add('active');
    btnWalk.classList.remove('active');
    setRoof(false);
    introCtrl.start();
  });

  btnShare.addEventListener('click', async () => {
    const activeRoom = getRoomAt(playerPos.x, playerPos.z) || navRooms[0];
    const url = new URL(window.location.href);
    url.searchParams.delete('intro');
    url.searchParams.set('room', activeRoom.id);
    window.history.replaceState({}, '', url);
    try {
      await navigator.clipboard.writeText(url.toString());
      showToast(`Copied link: ?room=${activeRoom.id}`);
    } catch {
      showToast(`Link ready: ?room=${activeRoom.id}`);
    }
  });

  const keys = new Set();
  window.addEventListener('keydown', (e) => {
    keys.add(e.code);
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
      if (mode !== 'walk') enterWalkMode();
      tapWalkTarget = null;
      targetRing.visible = false;
    }
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));

  const joyZone = document.getElementById('joystick-zone');
  const joyStick = document.getElementById('joystick-stick');
  const joyVec = { x: 0, y: 0 };
  let joyPointerId = null;

  function updateJoystick(clientX, clientY) {
    const rect = joyZone.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const maxR = 36;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    joyStick.style.transform = `translate(${dx}px, ${dy}px)`;
    joyVec.x = dx / maxR;
    joyVec.y = dy / maxR;
  }

  joyZone.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    joyPointerId = e.pointerId;
    joyZone.setPointerCapture(e.pointerId);
    if (mode !== 'walk') enterWalkMode();
    tapWalkTarget = null;
    targetRing.visible = false;
    updateJoystick(e.clientX, e.clientY);
  });
  joyZone.addEventListener('pointermove', (e) => {
    if (e.pointerId === joyPointerId) updateJoystick(e.clientX, e.clientY);
  });
  const resetJoy = (e) => {
    if (e.pointerId === joyPointerId) {
      joyPointerId = null;
      joyVec.x = 0;
      joyVec.y = 0;
      joyStick.style.transform = 'translate(0px, 0px)';
    }
  };
  joyZone.addEventListener('pointerup', resetJoy);
  joyZone.addEventListener('pointercancel', resetJoy);

  const raycaster = new THREE.Raycaster();
  let lookPointerId = null;
  let downPos = { x: 0, y: 0 };
  let lastLook = { x: 0, y: 0 };
  let dragged = false;

  canvas.addEventListener('pointerdown', (e) => {
    if (lookPointerId !== null) return;
    lookPointerId = e.pointerId;
    downPos = { x: e.clientX, y: e.clientY };
    lastLook = { x: e.clientX, y: e.clientY };
    dragged = false;
  });

  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerId !== lookPointerId) return;
    const dx = e.clientX - lastLook.x;
    const dy = e.clientY - lastLook.y;
    if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) {
      dragged = true;
    }
    if (mode === 'walk' && dragged) {
      transition = null;
      yaw -= dx * 0.0045;
      pitch = Math.max(-0.95, Math.min(0.95, pitch - dy * 0.004));
      syncCameraFromYawPitch();
    }
    lastLook = { x: e.clientX, y: e.clientY };
  });

  canvas.addEventListener('pointerup', (e) => {
    if (e.pointerId !== lookPointerId) return;
    lookPointerId = null;

    if (!dragged) {
      const ndc = new THREE.Vector2(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1
      );
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(floorMeshes, false);
      if (hits.length > 0) {
        const pt = hits[0].point;
        if (mode !== 'walk') {
          enterWalkMode([pt.x, pt.z]);
        } else {
          tapWalkTarget = new THREE.Vector3(pt.x, EYE_HEIGHT, pt.z);
          targetRing.position.set(pt.x, 0.025, pt.z);
          targetRing.visible = true;
        }
      }
    }
  });

  function drawMinimap() {
    const W = minimapCanvas.width;
    const H = minimapCanvas.height;
    mctx.clearRect(0, 0, W, H);
    mctx.fillStyle = '#f8fafc';
    mctx.fillRect(0, 0, W, H);

    const pad = 12;
    const scale = Math.min((W - pad * 2) / 9.5, (H - pad * 2) / 12.5);
    const toX = (wx) => pad + (wx + 0.8) * scale;
    const toY = (wz) => pad + (wz + 0.8) * scale;

    for (const r of plan.rooms) {
      const [x1, z1, x2, z2] = r.rect;
      const cid = r.id === 'living_hall_passage' ? 'living_hall_main' : r.id;
      mctx.fillStyle = visitedRooms.has(cid) ? '#dcfce7' : '#e2e8f0';
      mctx.fillRect(toX(x1), toY(z1), (x2 - x1) * scale, (z2 - z1) * scale);
    }

    mctx.fillStyle = '#0f172a';
    for (const c of colliders) {
      if (c.label === 'wall') {
        mctx.fillRect(
          toX(c.minX),
          toY(c.minZ),
          Math.max(1.5, (c.maxX - c.minX) * scale),
          Math.max(1.5, (c.maxZ - c.minZ) * scale)
        );
      }
    }

    const px = toX(playerPos.x);
    const py = toY(playerPos.z);
    const headAngle = -yaw - Math.PI * 0.5;

    mctx.save();
    mctx.translate(px, py);
    mctx.rotate(headAngle);
    mctx.fillStyle = 'rgba(234, 179, 8, 0.36)';
    mctx.beginPath();
    mctx.moveTo(0, 0);
    mctx.arc(0, 0, 22, -0.45, 0.45);
    mctx.closePath();
    mctx.fill();
    mctx.restore();

    mctx.fillStyle = '#dc2626';
    mctx.beginPath();
    mctx.arc(px, py, 4.5, 0, Math.PI * 2);
    mctx.fill();
    mctx.strokeStyle = '#ffffff';
    mctx.lineWidth = 1.5;
    mctx.stroke();
  }

  const rawRoomParam = new URLSearchParams(window.location.search).get('room');
  const initialRoomParam = ROOM_ALIASES[rawRoomParam] || rawRoomParam;
  if (initialRoomParam && ROOM_SPAWNS[initialRoomParam]) {
    const rObj = plan.rooms.find((r) => r.id === initialRoomParam);
    const sp = ROOM_SPAWNS[initialRoomParam];
    playerPos.set(sp.pos[0], EYE_HEIGHT, sp.pos[1]);
    yaw = sp.yaw;
    enterWalkMode();
    if (rObj) markRoomVisited(rObj);
  } else {
    markRoomVisited(plan.rooms.find((r) => r.id === 'living_hall_main'));
    if (introCtrl.shouldAutoPlay) {
      introCtrl.start();
    } else {
      introCtrl.skip();
    }
  }

  window.testAllDoors = function testAllDoors() {
    const doorRoutes = [
      { id: 'D_ENTRANCE',      name: 'Main Entrance (West)',     from: [-0.65, 6.725], to: [0.85, 6.725] },
      { id: 'D_RECEP',         name: 'Reception Door',           from: [3.95, 3.125],  to: [2.65, 3.125] },
      { id: 'D_BED1',          name: 'Bedroom 1 Door',           from: [3.95, 3.125],  to: [5.25, 3.125] },
      { id: 'D_LOBBY_HALL',    name: 'Upper Lobby -> Hall Door', from: [3.875, 3.10],  to: [3.875, 4.35] },
      { id: 'ARCH_STAIR_HALL', name: 'Stairwell <-> Hall Arch',  from: [3.95, 6.51],   to: [2.65, 6.51] },
      { id: 'D_BED2',          name: 'Bedroom 2 Door',           from: [2.725, 6.60],  to: [2.725, 7.85] },
      { id: 'D_BATH',          name: 'Bathroom Door',            from: [5.75, 10.315], to: [4.55, 10.315] },
      { id: 'ARCH_KITCHEN',    name: 'Kitchen Arch',             from: [5.80, 6.80],   to: [5.80, 8.05] }
    ];

    return doorRoutes.map((route) => {
      const simPos = new THREE.Vector3(route.from[0], EYE_HEIGHT, route.from[1]);
      const goal = new THREE.Vector3(route.to[0], EYE_HEIGHT, route.to[1]);
      const steps = 40;
      for (let s = 1; s <= steps; s++) {
        simPos.lerp(goal, 1 / (steps - s + 1));
        resolveCollisions(simPos, PLAYER_RADIUS);
      }
      const residual = Math.hypot(simPos.x - goal.x, simPos.z - goal.z);
      return {
        Door: route.id,
        Location: route.name,
        ResidualError_m: Number(residual.toFixed(4)),
        Status: residual < 0.05 ? 'PASS' : 'BLOCKED'
      };
    });
  };
  window.__doorTestResults = window.testAllDoors();

  return {
    setRoof,
    update(dt) {
      const isPlayingIntro = introCtrl.update(dt);
      if (isPlayingIntro) {
        drawMinimap();
        return;
      }

      if (transition) {
        transition.t = Math.min(1, transition.t + dt * 2.4);
        const ease = 1 - Math.pow(1 - transition.t, 3);
        if (transition.toDollhouse) {
          camera.position.lerpVectors(transition.startPos, transition.endPos, ease);
          controls.target.lerpVectors(transition.startTarget, transition.endTarget, ease);
        } else {
          playerPos.lerpVectors(transition.startPos, transition.endPos, ease);
          yaw = transition.startYaw + (transition.endYaw - transition.startYaw) * ease;
          pitch = transition.startPitch + (transition.endPitch - transition.startPitch) * ease;
          syncCameraFromYawPitch();
        }
        if (transition.t >= 1) transition = null;
      } else if (mode === 'walk') {
        let forwardInput = joyVec.y;
        let strafeInput = joyVec.x;

        if (keys.has('KeyW') || keys.has('ArrowUp')) forwardInput -= 1;
        if (keys.has('KeyS') || keys.has('ArrowDown')) forwardInput += 1;
        if (keys.has('KeyA') || keys.has('ArrowLeft')) strafeInput -= 1;
        if (keys.has('KeyD') || keys.has('ArrowRight')) strafeInput += 1;

        const mag = Math.hypot(forwardInput, strafeInput);
        if (mag > 0.01) {
          const normF = forwardInput / Math.max(1, mag);
          const normS = strafeInput / Math.max(1, mag);
          const sinY = Math.sin(yaw);
          const cosY = Math.cos(yaw);

          playerPos.x += (-sinY * -normF + cosY * normS) * WALK_SPEED * dt;
          playerPos.z += (-cosY * -normF - sinY * normS) * WALK_SPEED * dt;
          resolveCollisions(playerPos);
          syncCameraFromYawPitch();
        } else if (tapWalkTarget) {
          const toTarget = new THREE.Vector2(tapWalkTarget.x - playerPos.x, tapWalkTarget.z - playerPos.z);
          const dist = toTarget.length();
          if (dist < 0.08) {
            tapWalkTarget = null;
            targetRing.visible = false;
          } else {
            toTarget.normalize();
            const prevX = playerPos.x;
            const prevZ = playerPos.z;
            playerPos.x += toTarget.x * WALK_SPEED * dt;
            playerPos.z += toTarget.y * WALK_SPEED * dt;
            resolveCollisions(playerPos);

            if (Math.hypot(playerPos.x - prevX, playerPos.z - prevZ) < WALK_SPEED * dt * 0.15) {
              tapWalkTarget = null;
              targetRing.visible = false;
            } else {
              const desiredYaw = Math.atan2(-toTarget.x, -toTarget.y);
              yaw += Math.atan2(Math.sin(desiredYaw - yaw), Math.cos(desiredYaw - yaw)) * Math.min(1, dt * 6);
              syncCameraFromYawPitch();
            }
          }
        }

        const activeRoom = getRoomAt(playerPos.x, playerPos.z);
        if (activeRoom) markRoomVisited(activeRoom);
      }

      drawMinimap();
    }
  };
}

async function init() {
  const plan = await loadPlan();
  addSkyDome();
  setupLighting();
  const wallsGroup = buildWallsAndOpenings(plan);
  const { archGroup, roofGroup } = buildFloorsCeilingsAndRoof(plan);
  buildOutdoor();
  buildModernFurniture();
  const planOverlay = buildPlanGroundOverlay(plan);

  let setRoofFn = null;
  const introCtrl = createIntroController(wallsGroup, planOverlay, roofGroup, (v) => {
    if (setRoofFn) setRoofFn(v);
  });
  const nav = setupWalkAndNavigation(plan, roofGroup, introCtrl);
  setRoofFn = nav.setRoof;

  setupTourExportAndBakedLighting(wallsGroup, archGroup, roofGroup);

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, clock.getDelta());
    nav.update(dt);
    if (controls.enabled) controls.update();
    renderer.render(scene, camera);
  }
  animate();
}

init();
