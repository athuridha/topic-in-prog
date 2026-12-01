import * as THREE from "three";
import { damp, disposeObject3D, makeTextSprite, setCastShadow } from "@/lib/threeHelpers";

const SHIRT_COLORS = [0xea7612, 0x3b4fd1, 0x199661, 0x8b5cf6, 0x0ea5e9];

function buildCustomerMesh(person, idx, palette) {
  const g = new THREE.Group();
  g.userData.pickId = idx;

  const bodyMat = new THREE.MeshStandardMaterial({
    color: SHIRT_COLORS[person.id % SHIRT_COLORS.length],
    roughness: 0.45,
  });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xfbd3b4, roughness: 0.65 });
  const baseMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });

  const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 0.1, 20), baseMat);
  stand.position.y = 0.05;

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.44, 6, 14), bodyMat);
  torso.position.y = 0.56;

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 18, 14), skinMat);
  head.position.y = 1.08;

  const basket = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.22, 0.24),
    new THREE.MeshStandardMaterial({ color: palette.amberBright, roughness: 0.35 })
  );
  basket.position.set(-0.32, 0.44, 0);

  const tag = makeTextSprite(`#${person.id} ${person.name}`, {
    bg: palette.badgeBg,
    fg: palette.inkHex,
    border: idx === 0 ? "#EA7612" : palette.badgeBorder,
    scale: 0.66,
  });
  tag.position.set(0, 1.68, 0);

  g.add(stand, torso, head, basket, tag);
  return setCastShadow(g);
}

export function buildQueue3D(world, palette, initialState) {
  // Runway queue mat
  const runway = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 0.06, 1.8),
    new THREE.MeshStandardMaterial({ color: palette.road, roughness: 0.85 })
  );
  runway.position.set(0.6, 0.03, 0);
  world.add(setCastShadow(runway));

  // Left: Store Checkout Counter + POS Monitor (FRONT)
  const desk = new THREE.Group();
  const deskBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 0.88, 1.9),
    new THREE.MeshStandardMaterial({ color: palette.cobalt, roughness: 0.45 })
  );
  deskBody.position.set(-3.45, 0.44, 0);

  const deskTop = new THREE.Mesh(
    new THREE.BoxGeometry(1.42, 0.1, 2.04),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 })
  );
  deskTop.position.set(-3.45, 0.92, 0);

  const monitor = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.44, 0.56),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 })
  );
  monitor.position.set(-3.35, 1.24, -0.35);

  const frontBadge = makeTextSprite("FRONT · Kasir", {
    bg: "#EA7612",
    fg: "#FFFFFF",
    border: "#EA7612",
    scale: 0.68,
  });
  frontBadge.position.set(-3.45, 2.02, 0);
  desk.add(deskBody, deskTop, monitor, frontBadge);
  world.add(setCastShadow(desk));

  // Right: Masuk (REAR) Gate Pillars
  const gateL = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.1, 1.5, 12),
    new THREE.MeshStandardMaterial({ color: palette.metal, roughness: 0.4 })
  );
  gateL.position.set(4.1, 0.75, -0.82);
  const gateR = gateL.clone();
  gateR.position.z = 0.82;
  const rearBadge = makeTextSprite("REAR · Masuk", {
    bg: palette.badgeBg,
    fg: palette.inkHex,
    border: palette.badgeBorder,
    scale: 0.64,
  });
  rearBadge.position.set(4.1, 2.0, 0);
  world.add(setCastShadow(gateL), setCastShadow(gateR), rearBadge);

  const dynGroup = new THREE.Group();
  world.add(dynGroup);

  const customerMap = new Map();
  let signature = "";

  const syncLine = (line) => {
    const sig = line.map((p) => p.id).join("|");
    if (sig === signature) return;
    signature = sig;

    const currentIds = new Set(line.map((p) => p.id));
    for (const [id, entry] of customerMap.entries()) {
      if (!currentIds.has(id)) {
        dynGroup.remove(entry.mesh);
        disposeObject3D(entry.mesh);
        customerMap.delete(id);
      }
    }

    line.forEach((person, idx) => {
      const targetX = -1.7 + idx * 1.28;
      if (!customerMap.has(person.id)) {
        const mesh = buildCustomerMesh(person, idx, palette);
        mesh.position.set(4.2, 0, 0);
        dynGroup.add(mesh);
        customerMap.set(person.id, { mesh, targetX, idx });
      } else {
        const entry = customerMap.get(person.id);
        entry.targetX = targetX;
        entry.idx = idx;
      }
    });
  };

  syncLine(initialState.line);

  return {
    update(state, dt, time, reduceMotion) {
      syncLine(state.line);
      for (const [, entry] of customerMap.entries()) {
        entry.mesh.position.x = reduceMotion
          ? entry.targetX
          : damp(entry.mesh.position.x, entry.targetX, 7.5, dt);
        const bob = !reduceMotion ? Math.abs(Math.sin(time * 3 + entry.idx)) * 0.05 : 0;
        entry.mesh.position.y = entry.idx === 0 ? bob * 1.6 : bob * 0.4;
      }
    },
  };
}
