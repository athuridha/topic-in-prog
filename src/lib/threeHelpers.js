import * as THREE from "three";

export const THEME_PALETTES = {
  light: {
    bg: 0xf4f7fe,
    plinthTop: 0xffffff,
    plinthSide: 0xd5dff9,
    metal: 0x3b4fd1,
    cobalt: 0x2638a8,
    accent: 0xea7612,
    amberBright: 0xf9a62b,
    green: 0x199661,
    inkHex: "#151E3F",
    badgeBg: "#FFFFFF",
    badgeBorder: "#2638A8",
    road: 0xcbd5f0,
  },
  dark: {
    bg: 0x121317,
    plinthTop: 0x1d1f26,
    plinthSide: 0x2b2e3a,
    metal: 0x5c8aff,
    cobalt: 0x6da3ff,
    accent: 0xf79d45,
    amberBright: 0xffb35c,
    green: 0x3ecf8e,
    inkHex: "#F3F4F6",
    badgeBg: "#16171B",
    badgeBorder: "#6DA3FF",
    road: 0x2f3342,
  },
};

export function damp(current, target, lambda, dt) {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));
}

export function makeTextSprite(text, { bg = "#FFFFFF", fg = "#151E3F", border = "#2638A8", scale = 1 } = {}) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = 512;
  canvas.height = 144;

  const r = 34;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();
  ctx.roundRect(12, 12, canvas.width - 24, canvas.height - 24, r);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = border;
  ctx.stroke();

  ctx.fillStyle = fg;
  ctx.font = "700 48px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 2, canvas.width - 52);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;

  const mat = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.1 * scale, 0.59 * scale, 1);
  return sprite;
}

export function createCylinderBetween(p1, p2, radius, material) {
  const dir = new THREE.Vector3().subVectors(p2, p1);
  const len = dir.length();
  const geom = new THREE.CylinderGeometry(radius, radius, Math.max(len, 0.001), 12);
  const mesh = new THREE.Mesh(geom, material);
  mesh.position.copy(p1).addScaledVector(dir, 0.5);
  if (len > 0.0001) {
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  }
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function setCastShadow(obj) {
  obj.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
  return obj;
}

export function disposeObject3D(root) {
  if (!root) return;
  root.traverse((obj) => {
    if (obj.geometry) {
      obj.geometry.dispose();
    }
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        if (m.map) m.map.dispose();
        m.dispose();
      });
    }
  });
}
