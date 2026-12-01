import * as THREE from "three";
import { damp, makeTextSprite, setCastShadow, disposeObject3D } from "@/lib/threeHelpers";

function buildItemMesh(name, palette) {
  const g = new THREE.Group();
  const amber = new THREE.MeshStandardMaterial({ color: palette.amberBright, roughness: 0.35, metalness: 0.25 });
  const cobalt = new THREE.MeshStandardMaterial({ color: palette.cobalt, roughness: 0.4, metalness: 0.15 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55, metalness: 0.2 });
  const white = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5, metalness: 0.05 });
  const mint = new THREE.MeshStandardMaterial({ color: palette.green, roughness: 0.35, metalness: 0.12 });

  if (name === "Kunci") {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.04, 10, 20), amber);
    ring.position.set(-0.18, 0.18, 0);
    const blade = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.42, 10), amber);
    blade.rotation.z = Math.PI / 2;
    blade.position.set(0.08, 0.18, 0);
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.04), amber);
    tooth.position.set(0.22, 0.11, 0);
    g.add(ring, blade, tooth);
  } else if (name === "Helm") {
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.58),
      cobalt
    );
    dome.position.y = 0.06;
    const visor = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.34, 0.12, 20, 1, false, -0.8, 1.6), amber);
    visor.position.set(0, 0.12, 0.02);
    g.add(dome, visor);
  } else if (name === "Tas") {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.54, 0.28), cobalt);
    body.position.y = 0.27;
    const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.24, 0.1), amber);
    pocket.position.set(0, 0.16, 0.16);
    const strap = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.03, 8, 16, Math.PI), dark);
    strap.position.set(0, 0.54, 0);
    g.add(body, pocket, strap);
  } else if (name === "Jaket") {
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.52, 0.16), cobalt);
    torso.position.y = 0.28;
    const sleeveL = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.42, 0.14), cobalt);
    sleeveL.position.set(-0.28, 0.26, 0);
    sleeveL.rotation.z = 0.15;
    const sleeveR = sleeveL.clone();
    sleeveR.position.x = 0.28;
    sleeveR.rotation.z = -0.15;
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.04, 8, 16), amber);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 0.55;
    g.add(torso, sleeveL, sleeveR, collar);
  } else if (name === "Payung") {
    const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.28, 10), amber);
    canopy.position.y = 0.52;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.54, 8), dark);
    shaft.position.y = 0.25;
    const hook = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.025, 8, 12, Math.PI), dark);
    hook.rotation.z = Math.PI;
    hook.position.set(0.07, 0.04, 0);
    g.add(canopy, shaft, hook);
  } else if (name === "Topi") {
    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52),
      cobalt
    );
    crown.position.y = 0.08;
    const brim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.32, 0.04, 18, 1, false, -0.95, 1.9),
      amber
    );
    brim.position.set(0, 0.09, 0.14);
    const button = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), amber);
    button.position.y = 0.36;
    g.add(crown, brim, button);
  } else if (name === "Botol") {
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.44, 18), mint);
    body.position.y = 0.22;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.13, 0.1, 16), mint);
    neck.position.y = 0.49;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.08, 16), amber);
    cap.position.y = 0.57;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.14, 18), white);
    band.position.y = 0.24;
    g.add(body, neck, cap, band);
  } else {
    // Sepatu
    [-0.14, 0.14].forEach((ox) => {
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.07, 0.42), white);
      sole.position.set(ox, 0.04, 0);
      const upper = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.28), cobalt);
      upper.position.set(ox, 0.13, -0.05);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.09, 0.12), amber);
      cap.position.set(ox, 0.1, 0.14);
      g.add(sole, upper, cap);
    });
  }

  return setCastShadow(g);
}

export function buildArray3D(world, palette, initialState) {
  const BAY_COUNT = 5;
  const SPACING = 1.65;
  const startX = -((BAY_COUNT - 1) * SPACING) / 2;

  const cabinetMat = new THREE.MeshStandardMaterial({
    color: palette.plinthTop === 0xffffff ? 0xe5ebf8 : 0x252836,
    roughness: 0.6,
    metalness: 0.15,
  });
  const innerMat = new THREE.MeshStandardMaterial({
    color: palette.plinthTop === 0xffffff ? 0xd4def5 : 0x1a1d27,
    roughness: 0.8,
  });

  const bays = [];
  let itemSlots = [];

  for (let i = 0; i < BAY_COUNT; i++) {
    const bx = startX + i * SPACING;
    const bay = new THREE.Group();
    bay.position.set(bx, 0, 0);
    bay.userData.pickId = i;

    const back = new THREE.Mesh(new THREE.BoxGeometry(1.48, 1.56, 0.12), cabinetMat);
    back.position.set(0, 0.84, -0.64);
    const floor = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.12, 1.36), cabinetMat);
    floor.position.set(0, 0.06, 0);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.12, 1.36), cabinetMat);
    roof.position.set(0, 1.62, 0);
    const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.5, 1.32), innerMat);
    sideL.position.set(-0.7, 0.84, 0);
    const sideR = sideL.clone();
    sideR.position.x = 0.7;
    bay.add(back, floor, roof, sideL, sideR);

    const doorPivot = new THREE.Group();
    doorPivot.position.set(-0.68, 0.84, 0.66);
    doorPivot.userData.pickId = i;

    const doorMat = new THREE.MeshStandardMaterial({
      color: palette.cobalt,
      roughness: 0.42,
      metalness: 0.2,
    });
    const doorMesh = new THREE.Mesh(new THREE.BoxGeometry(1.34, 1.38, 0.08), doorMat);
    doorMesh.position.set(0.68, 0, 0);
    doorMesh.userData.pickId = i;

    const handle = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.34, 0.08),
      new THREE.MeshStandardMaterial({ color: palette.amberBright, roughness: 0.3, metalness: 0.5 })
    );
    handle.position.set(1.18, 0, 0.07);

    const idxTag = makeTextSprite(`[${i}]`, {
      bg: palette.badgeBg,
      fg: palette.inkHex,
      border: palette.badgeBorder,
      scale: 0.44,
    });
    idxTag.position.set(0.68, 0.36, 0.12);

    doorPivot.add(doorMesh, handle, idxTag);
    bay.add(doorPivot);

    const itemBadge = makeTextSprite(initialState.lockers[i] || "", {
      bg: palette.badgeBg,
      fg: palette.inkHex,
      border: palette.badgeBorder,
      scale: 0.72,
    });
    itemBadge.position.set(bx, 2.08, 0);

    setCastShadow(bay);
    world.add(bay, itemBadge);
    bays.push({ doorPivot, doorMat, badge: itemBadge, bx });
  }

  let signature = "";
  const rebuildItems = (lockers) => {
    const nextSig = lockers.join("|");
    if (nextSig === signature) return;
    signature = nextSig;

    itemSlots.forEach((slot) => {
      world.remove(slot.mesh);
      disposeObject3D(slot.mesh);
    });
    itemSlots = lockers.map((name, i) => {
      const mesh = buildItemMesh(name, palette);
      mesh.position.set(startX + i * SPACING, 0.16, 0.06);
      mesh.userData.pickId = i;
      world.add(mesh);

      const old = bays[i].badge;
      world.remove(old);
      disposeObject3D(old);
      const nextBadge = makeTextSprite(`[${i}] ${name}`, {
        bg: palette.badgeBg,
        fg: palette.inkHex,
        border: palette.badgeBorder,
        scale: 0.72,
      });
      nextBadge.position.set(bays[i].bx, 2.08, 0);
      bays[i].badge = nextBadge;
      world.add(nextBadge);

      return { mesh, targetX: startX + i * SPACING };
    });
  };

  rebuildItems(initialState.lockers);

  return {
    update(state, dt, time, reduceMotion) {
      rebuildItems(state.lockers);
      bays.forEach((b, i) => {
        const isFound = state.foundIdx === i;
        const isOpen = i === state.activeIdx || isFound;
        const targetRot = isOpen ? -Math.PI * 0.62 : 0;
        b.doorPivot.rotation.y = reduceMotion
          ? targetRot
          : damp(b.doorPivot.rotation.y, targetRot, 8, dt);

        const targetColor = new THREE.Color(
          isFound ? palette.green : isOpen ? palette.accent : palette.cobalt
        );
        b.doorMat.color.lerp(targetColor, reduceMotion ? 1 : Math.min(1, dt * 8));
      });

      itemSlots.forEach((slot, i) => {
        const isOpen = i === state.activeIdx || i === state.foundIdx;
        const lift = isOpen && !reduceMotion ? 0.22 + Math.sin(time * 4) * 0.06 : isOpen ? 0.2 : 0.16;
        const zPop = isOpen ? 0.26 : 0.04;
        slot.mesh.position.y = damp(slot.mesh.position.y, lift, 8, dt);
        slot.mesh.position.z = damp(slot.mesh.position.z, zPop, 8, dt);
        if (isOpen && !reduceMotion) {
          slot.mesh.rotation.y = Math.sin(time * 2.2) * 0.32;
        } else {
          slot.mesh.rotation.y = damp(slot.mesh.rotation.y, 0, 6, dt);
        }
      });
    },
  };
}
