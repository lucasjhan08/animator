// Pure geometry and camera math, shared by the renderer and Node checks.
export const NEAR = 0.08;
export const FAR = 160;
export const FOV = Math.PI / 3;
export const controlledKeys = new Set([
  "KeyW", "KeyA", "KeyS", "KeyD", "ArrowLeft", "ArrowRight",
  "ArrowUp", "ArrowDown", "ShiftLeft", "ShiftRight", "KeyR",
]);

export function initialCamera() {
  return { x: 0, y: 2.6, z: -11, yaw: 0, pitch: -0.065 };
}

export function moveCamera(camera, keys, elapsed) {
  const dt = Math.max(0, Math.min(elapsed, 0.05));
  const pressed = (key) => Number(keys.has(key));
  camera.yaw += (pressed("ArrowRight") - pressed("ArrowLeft")) * dt * 1.5;
  camera.yaw = Math.atan2(Math.sin(camera.yaw), Math.cos(camera.yaw));
  camera.pitch += (pressed("ArrowUp") - pressed("ArrowDown")) * dt * 1.25;
  camera.pitch = Math.max(-Math.PI / 2 + 0.05, Math.min(Math.PI / 2 - 0.05, camera.pitch));
  let forward = pressed("KeyW") - pressed("KeyS");
  let right = pressed("KeyD") - pressed("KeyA");
  const length = Math.hypot(forward, right) || 1;
  const distance = dt * (keys.has("ShiftLeft") || keys.has("ShiftRight") ? 8 : 3.5);
  forward *= distance / length;
  right *= distance / length;
  camera.x += Math.sin(camera.yaw) * forward + Math.cos(camera.yaw) * right;
  camera.z += Math.cos(camera.yaw) * forward - Math.sin(camera.yaw) * right;
}

// Camera looks along local +Z. The shader uses these same two rotations.
export function cameraSpace(point, camera) {
  const x = point[0] - camera.x, y = point[1] - camera.y, z = point[2] - camera.z;
  const forward = x * Math.sin(camera.yaw) + z * Math.cos(camera.yaw);
  return [
    x * Math.cos(camera.yaw) - z * Math.sin(camera.yaw),
    y * Math.cos(camera.pitch) - forward * Math.sin(camera.pitch),
    y * Math.sin(camera.pitch) + forward * Math.cos(camera.pitch),
  ];
}

export function projectPoint(point, camera, aspect) {
  const [x, y, z] = cameraSpace(point, camera);
  if (z < NEAR || z > FAR) return null;
  const f = 1 / Math.tan(FOV / 2);
  return [x * f / (aspect * z), y * f / z];
}

export const boxFaces = [
  [0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4],
  [3, 7, 6, 2], [0, 4, 7, 3], [1, 2, 6, 5],
];

function box(origin, u, v, w) {
  return [[0,0,0], [1,0,0], [1,1,0], [0,1,0], [0,0,1], [1,0,1], [1,1,1], [0,1,1]]
    .map(([a,b,c]) => origin.map((value, i) => value + a*u[i] + b*v[i] + c*w[i]));
}

export function sceneMeshes() {
  return [
    { name: "Cube", color: [0.28, 0.78, 0.96], faces: boxFaces,
      vertices: box([-5.2, 0, 1], [2.4, 0, 0], [0, 2.4, 0], [0, 0, 2.4]) },
    { name: "Tetrahedron", color: [1, 0.64, 0.3],
      vertices: [[0, 2.8, 4], [-1.62, 0, 3.065], [1.62, 0, 3.065], [0, 0, 5.87]],
      faces: [[0, 2, 1], [0, 3, 2], [0, 1, 3], [1, 2, 3]] },
    { name: "Parallelepiped", color: [0.65, 0.52, 0.98], faces: boxFaces,
      vertices: box([2.7, 0, 0.8], [2.6, 0, 0.4], [0.9, 2.6, 0.2], [-0.45, 0, 2.1]) },
  ];
}

export function buildGeometry() {
  const triangles = [], lines = [];
  const vertex = (target, point, color) => target.push(...point, ...color);
  for (const mesh of sceneMeshes()) {
    const center = [0, 1, 2].map(i => mesh.vertices.reduce((sum, p) => sum + p[i], 0) / mesh.vertices.length);
    const edges = new Set();
    for (const face of mesh.faces) {
      const points = face.map(i => mesh.vertices[i]);
      const a = points[1].map((v, i) => v - points[0][i]);
      const b = points[2].map((v, i) => v - points[0][i]);
      let normal = [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
      if (normal.reduce((sum, n, i) => sum + n * (points[0][i] - center[i]), 0) < 0) normal = normal.map(n => -n);
      const length = Math.hypot(...normal);
      const light = Math.max(0, normal.reduce((sum, n, i) => sum + n * [-0.4, 0.8, -0.45][i], 0) / length);
      const color = mesh.color.map(c => c * (0.38 + light * 0.62));
      for (let i = 1; i < points.length - 1; i++) {
        for (const p of [points[0], points[i], points[i + 1]]) vertex(triangles, p, color);
      }
      face.forEach((index, i) => {
        const next = face[(i + 1) % face.length];
        const key = [Math.min(index, next), Math.max(index, next)].join(":");
        if (!edges.has(key)) {
          edges.add(key);
          const edgeColor = mesh.color.map(c => Math.min(1, c * 0.7 + 0.3));
          vertex(lines, mesh.vertices[index], edgeColor);
          vertex(lines, mesh.vertices[next], edgeColor);
        }
      });
    }
  }
  // Opaque floor and a fine grid provide spatial reference from every direction.
  for (const p of [[-80,-0.02,-80], [80,-0.02,-80], [80,-0.02,80], [-80,-0.02,-80], [80,-0.02,80], [-80,-0.02,80]]) {
    vertex(triangles, p, [0.045, 0.065, 0.09]);
  }
  for (let i = -60; i <= 60; i++) {
    const color = i % 5 === 0 ? [0.16, 0.23, 0.29] : [0.09, 0.13, 0.18];
    for (const p of [[i,0,-60], [i,0,60], [-60,0,i], [60,0,i]]) vertex(lines, p, color);
  }
  return { triangles: new Float32Array(triangles), lines: new Float32Array(lines) };
}
