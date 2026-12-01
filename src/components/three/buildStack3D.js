import * as THREE from "three";
import { damp, disposeObject3D, makeTextSprite, setCastShadow } from "@/lib/threeHelpers";

const PLATE_COLORS = [0xf8fafc, 0x6da3ff, 0x3ecf8e, 0xf79d45, 0xf472b6];

function createPlateMesh(colorHex, labelText, idx) {
  const g = new THREE.Group();
  g.userData.pickId = idx;

  // True curved ceramic plate via LatheGeometry
  const pts = [
    new THREE.Vector2(0.0, 0.02),
    new THREE.Vector2(0.72, 0.03),
    new THREE.Vector2(1.08, 0.16),
    new THREE.Vector2(1.16, 0.2),
    new THREE.Vector2(1.15, 0.25),
    new THREE.Vector2(1.04, 0.22),
    new THREE.Vector2(0.68, 0.09),
    new THREE.Vector2(0.0, 0.08),
  ];
  const geom = new THREE.LatheGeometry(pts, 32);
  const mat = new THREE.MeshStandardMaterial({
    color: colorHex,
    roughness: 0.22,
    metalness: 0.08,
  });
  const mesh = new THREE.Mesh(geom, mat);
  mesh.userData.pickId = idx;

  const badge = makeTextSprite(labelText, {
    bg: "#FFFFFF",
    fg: "#151E3F",
    border: "#2638A8",
    scale: 0.62,
  });
  badge.position.set(1.75, 0.18, 0);

  g.add(mesh, badge);
  return setCastShadow(g);
}

export function buildStack3D(world, palette, initialState) {
  // Kitchen coaster base + 2 chrome guide pillars
  const tray = new THREE.Mesh(
    new THREE.CylinderGeometry(1.38, 1.46, 0.2, 32),
    new THREE.MeshStandardMaterial({ color: palette.metal, roughness: 0.45, metalness: 0.25 })
  );
  tray.position.y = 0.1;

  const rodMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.75 });
  const rodL = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.75, 12), rodMat);
  rodL.position.set(-1.26, 1.42, 0);
  const rodR = rodL.clone();
  rodR.position.x = 1.26;
  world.add(setCastShadow(tray), setCastShadow(rodL), setCastShadow(rodR));

  // TOP floating indicator
  const topGroup = new THREE.Group();
  const topArrow = new THREE.Mesh(
    new THREE.ConeGeometry(0.18, 0.36, 12),
    new THREE.MeshStandardMaterial({ color: palette.amberBright, roughness: 0.3 })
  );
  topArrow.rotation.z = Math.PI / 2;
  topArrow.position.set(-1.68, 0, 0);

  const topSign = makeTextSprite("TOP", {
    bg: "#EA7612",
    fg: "#FFFFFF",
    border: "#EA7612",
    scale: 0.56,
  });
  topSign.position.set(-2.5, 0, 0);
  topGroup.add(topArrow, topSign);
  world.add(topGroup);

  const dynGroup = new THREE.Group();
  world.add(dynGroup);

  let plateMeshes = [];
  let signature = "";

  const rebuild = (plates) => {
    const sig = plates.join("|");
    if (sig === signature) return;
    const prevCount = plateMeshes.length;
    signature = sig;

    while (dynGroup.children.length > 0) {
      const c = dynGroup.children[0];
      dynGroup.remove(c);
      disposeObject3D(c);
    }

    plateMeshes = plates.map((name, i) => {
      const mesh = createPlateMesh(PLATE_COLORS[i % PLATE_COLORS.length], name, i);
      const targetY = 0.2 + i * 0.3;
      // Newly pushed top plate spawns above and drops down smoothly
      const spawnY = i === plates.length - 1 && plates.length > prevCount ? targetY + 1.4 : targetY;
      mesh.position.set(0, spawnY, 0);
      dynGroup.add(mesh);
      return { mesh, targetY };
    });
  };

  rebuild(initialState.plates);

  return {
    update(state, dt, time, reduceMotion) {
      rebuild(state.plates);
      plateMeshes.forEach((p, idx) => {
        const isTop = idx === plateMeshes.length - 1;
        const bob = isTop && !reduceMotion ? Math.sin(time * 2.8) * 0.025 : 0;
        p.mesh.position.y = reduceMotion
          ? p.targetY
          : damp(p.mesh.position.y, p.targetY + bob, 9, dt);
      });

      const topY = plateMeshes.length > 0 ? 0.32 + (plateMeshes.length - 1) * 0.3 : 0.4;
      topGroup.position.y = damp(topGroup.position.y, topY, 9, dt);
      topGroup.visible = plateMeshes.length > 0;
    },
  };
}
