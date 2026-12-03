// Pure geometry and camera math, shared by the renderer and Node checks.
export const NEAR = 0.08;
export const FAR = 160;
export const FOV = Math.PI / 3;
export const controlledKeys = new Set([
  "KeyW", "KeyA", "KeyS", "KeyD", "ArrowLeft", "ArrowRight",
  "ArrowUp", "ArrowDown", "ShiftLeft", "ShiftRight", "Space", "KeyR",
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
  const shift = keys.has("ShiftLeft") || keys.has("ShiftRight");
  const distance = dt * (shift && !keys.has("Space") ? 8 : 3.5);
  if (keys.has("Space")) {
    camera.y = Math.max(0.2, Math.min(40, camera.y + dt * 3.5 * (shift ? -1 : 1)));
  }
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

// Each visible stroke segment becomes a closed wall with its original footprint.
// Height is normalized to one here and scaled to the default camera height in the shader.
export function drawingMeshes(paths, mazeLayout = false) {
  const segments = [];
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const path of paths) {
    if (!Number.isFinite(path.thickness) || path.thickness <= 0) continue;
    const points = Array.from(path.points);
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1], b = points[i];
      if (![a.x, a.y, b.x, b.y].every(Number.isFinite)) continue;
      const length = Math.hypot(b.x - a.x, b.y - a.y);
      if (!Number.isFinite(length) || length < 1e-9) continue;
      segments.push({ a, b, thickness: path.thickness, color: path.color });
      const radius = path.thickness / 2;
      minX = Math.min(minX, a.x - radius, b.x - radius);
      maxX = Math.max(maxX, a.x + radius, b.x + radius);
      minY = Math.min(minY, a.y - radius, b.y - radius);
      maxY = Math.max(maxY, a.y + radius, b.y + radius);
    }
  }
  if (!segments.length) return [];
  const extent = Math.max(maxX - minX, maxY - minY, 1);
  if (!Number.isFinite(extent)) return [];
  // Maze coordinates use 160-unit cells (four world units). Its entrance at
  // drawing (0, -400) maps exactly to the default camera X/Z, independent of
  // wall thickness. Other drawings retain their automatic fit and centering.
  const scale = mazeLayout ? 1 / 40 : 10 / extent;
  const centerX = mazeLayout ? 0 : minX / 2 + maxX / 2;
  const centerY = mazeLayout ? 0 : minY / 2 + maxY / 2;
  const offsetX = mazeLayout ? initialCamera().x : 0;
  const offsetZ = mazeLayout ? initialCamera().z + 400 * scale : 0;
  return segments.map(({ a, b, thickness, color }) => {
    const ax = (a.x - centerX) * scale + offsetX, az = (a.y - centerY) * scale + offsetZ;
    const bx = (b.x - centerX) * scale + offsetX, bz = (b.y - centerY) * scale + offsetZ;
    const length = Math.hypot(bx - ax, bz - az);
    const halfWidth = Math.max(0.0125, thickness * scale / 2);
    const nx = -(bz - az) / length * halfWidth;
    const nz = (bx - ax) / length * halfWidth;
    const footprint = [[ax + nx, az + nz], [bx + nx, bz + nz], [bx - nx, bz - nz], [ax - nx, az - nz]];
    const rgb = /^#[0-9a-f]{6}$/i.test(color)
      ? [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16) / 255)
      : [0.54, 0.87, 1];
    return {
      color: rgb, faces: boxFaces,
      vertices: [0, 1].flatMap(y => footprint.map(([x, z]) => [x, y, z])),
    };
  });
}

export function buildGeometry(paths = [], mazeLayout = false) {
  const triangles = [], lines = [];
  const vertex = (target, point, color) => target.push(...point, ...color);
  const meshes = drawingMeshes(paths, mazeLayout);
  for (const mesh of meshes) {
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
  return { triangles: new Float32Array(triangles), lines: new Float32Array(lines), segmentCount: meshes.length };
}
