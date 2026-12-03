import { NEAR, FAR, FOV, controlledKeys, initialCamera, moveCamera, buildGeometry } from "./scene_math.mjs";

const extrusionHeight = initialCamera().y;
let camera = initialCamera();
let active = false;
let canvas = null;
let renderer = null;
let frameId = null;
let previousTime = null;
const keys = new Set();
let drawingPaths = [];
let mazeLayout = false;
let drawingRevision = 0;
let segmentCount = 0;

export function setDrawing(paths, maze = false) {
  mazeLayout = maze;
  drawingPaths = Array.from(paths, path => ({ ...path, points: Array.from(path.points) }));
  drawingRevision++;
}

const vertexShader = `
  attribute vec3 aPosition;
  attribute vec3 aColor;
  uniform vec3 uCamera;
  uniform vec2 uAngles;
  uniform float uAspect;
  uniform float uHeight;
  varying vec3 vColor;
  varying float vDepth;
  void main() {
    vec3 world = aPosition;
    if (world.y > 0.0) world.y *= uHeight;
    vec3 p = world - uCamera;
    float cy = cos(uAngles.x), sy = sin(uAngles.x);
    float cp = cos(uAngles.y), sp = sin(uAngles.y);
    float forward = p.x * sy + p.z * cy;
    vec3 view = vec3(p.x * cy - p.z * sy, p.y * cp - forward * sp, p.y * sp + forward * cp);
    float f = ${1 / Math.tan(FOV / 2)};
    gl_Position = vec4(view.x * f / uAspect, view.y * f,
      ${((FAR + NEAR) / (FAR - NEAR)).toFixed(10)} * view.z - ${(2 * FAR * NEAR / (FAR - NEAR)).toFixed(10)}, view.z);
    vColor = aColor;
    vDepth = view.z;
  }
`;
const fragmentShader = `
  precision mediump float;
  varying vec3 vColor;
  varying float vDepth;
  void main() {
    float fog = smoothstep(18.0, 85.0, vDepth);
    gl_FragColor = vec4(mix(vColor, vec3(0.025, 0.04, 0.065), fog), 1.0);
  }
`;

function status(message) {
  const element = document.getElementById("scene-status");
  if (element && element.textContent !== message) element.textContent = message;
}

function makeRenderer(element) {
  const gl = element.getContext("webgl", { alpha: false, antialias: true });
  if (!gl) throw new Error("WebGL is unavailable. Enable hardware acceleration to use the 3D scene.");
  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const message = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(message);
    }
    return shader;
  }
  const program = gl.createProgram();
  const shaders = [compile(gl.VERTEX_SHADER, vertexShader), compile(gl.FRAGMENT_SHADER, fragmentShader)];
  shaders.forEach(shader => gl.attachShader(program, shader));
  gl.linkProgram(program);
  shaders.forEach(shader => gl.deleteShader(shader));
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const position = gl.getAttribLocation(program, "aPosition");
  const color = gl.getAttribLocation(program, "aColor");
  const cameraLocation = gl.getUniformLocation(program, "uCamera");
  const angles = gl.getUniformLocation(program, "uAngles");
  const aspect = gl.getUniformLocation(program, "uAspect");
  const heightLocation = gl.getUniformLocation(program, "uHeight");
  let uploadedRevision = -1;
  function upload(data, buffer = gl.createBuffer()) {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return { buffer, count: data.length / 6 };
  }
  let triangles = null, lines = null;
  function updateGeometry() {
    if (uploadedRevision === drawingRevision) return;
    const geometry = buildGeometry(drawingPaths, mazeLayout);
    triangles = upload(geometry.triangles, triangles?.buffer);
    lines = upload(geometry.lines, lines?.buffer);
    segmentCount = geometry.segmentCount;
    uploadedRevision = drawingRevision;
  }
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.clearColor(0.025, 0.04, 0.065, 1);
  function draw(buffer, mode) {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer.buffer);
    gl.enableVertexAttribArray(position);
    gl.enableVertexAttribArray(color);
    gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 24, 0);
    gl.vertexAttribPointer(color, 3, gl.FLOAT, false, 24, 12);
    gl.drawArrays(mode, 0, buffer.count);
  }
  return () => {
    updateGeometry();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(element.clientWidth * dpr));
    const height = Math.max(1, Math.round(element.clientHeight * dpr));
    if (element.width !== width || element.height !== height) {
      element.width = width; element.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform3f(cameraLocation, camera.x, camera.y, camera.z);
    gl.uniform2f(angles, camera.yaw, camera.pitch);
    gl.uniform1f(aspect, width / height);
    gl.uniform1f(heightLocation, extrusionHeight);
    // Push filled surfaces slightly back so outlines do not flicker against them.
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(1, 1);
    draw(triangles, gl.TRIANGLES);
    gl.disable(gl.POLYGON_OFFSET_FILL);
    draw(lines, gl.LINES);
  };
}

function bindControls(element) {
  function syncShift(event) {
    if (event.shiftKey === false) {
      keys.delete("ShiftLeft"); keys.delete("ShiftRight");
    } else if (event.shiftKey && !keys.has("ShiftLeft") && !keys.has("ShiftRight")) {
      keys.add("ShiftLeft");
    }
  }
  element.addEventListener("pointerdown", () => element.focus({ preventScroll: true }));
  element.addEventListener("keydown", event => {
    if (!active || !controlledKeys.has(event.code) || event.ctrlKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    syncShift(event);
    if (event.code === "KeyR") resetCamera();
    else keys.add(event.code);
  });
  element.addEventListener("keyup", event => {
    keys.delete(event.code);
    syncShift(event);
    if (active && controlledKeys.has(event.code)) event.preventDefault();
  });
  element.addEventListener("blur", () => keys.clear());
  window.addEventListener("blur", () => keys.clear());
  document.addEventListener("visibilitychange", () => { keys.clear(); previousTime = null; });
  element.addEventListener("webglcontextlost", event => {
    event.preventDefault(); renderer = null; keys.clear();
    status("Graphics paused — waiting for the graphics context to recover.");
  });
  element.addEventListener("webglcontextrestored", () => {
    try { renderer = makeRenderer(element); status(""); }
    catch (error) { status(error.message); }
  });
}

function frame(time) {
  frameId = null;
  if (!active) return;
  if (!canvas) {
    const element = document.getElementById("scene-canvas");
    if (element) {
      canvas = element;
      bindControls(canvas);
      try { renderer = makeRenderer(canvas); }
      catch (error) { status(error.message); }
    }
  }
  const dt = previousTime === null ? 0 : (time - previousTime) / 1000;
  previousTime = time;
  if (canvas && renderer && canvas.clientWidth && canvas.clientHeight && !document.hidden) {
    moveCamera(camera, keys, dt);
    renderer();
    const height = `Camera height ${camera.y.toFixed(1)} · fixed extrusion ${extrusionHeight.toFixed(1)}`;
    status(!segmentCount
      ? "No visible strokes. Choose a drawing or add paths in the drawing editor."
      : document.activeElement === canvas
        ? `X ${camera.x.toFixed(1)} / Z ${camera.z.toFixed(1)} · ${height}`
        : `Click the scene to explore · ${height}`);
  }
  frameId = requestAnimationFrame(frame);
}

export function setActive(value) {
  active = value;
  keys.clear();
  previousTime = null;
  if (frameId !== null) cancelAnimationFrame(frameId);
  frameId = active ? requestAnimationFrame(frame) : null;
}

export function resetCamera() {
  camera = initialCamera();
  keys.clear();
  if (active && canvas) canvas.focus({ preventScroll: true });
}
