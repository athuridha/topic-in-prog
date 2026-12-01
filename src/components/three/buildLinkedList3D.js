import * as THREE from "three";
import {
  createCylinderBetween,
  damp,
  disposeObject3D,
  makeTextSprite,
  setCastShadow,
} from "@/lib/threeHelpers";

function makePod(title, idx, palette) {
  const group = new THREE.Group();
  group.userData.pickId = idx;

  // Data housing + NEXT socket box
  const deckMat = new THREE.MeshStandardMaterial({
    color: palette.plinthTop === 0xffffff ? 0xffffff : 0x262a36,
    roughness: 0.45,
    metalness: 0.12,
  });
  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.34, 1.05), deckMat);
  deck.position.set(-0.18, 0.25, 0);
  deck.userData.pickId = idx;

  const socketMat = new THREE.MeshStandardMaterial({
    color: palette.cobalt,
    roughness: 0.35,
    metalness: 0.25,
  });
  const socket = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.34, 1.05), socketMat);
  socket.position.set(0.6, 0.25, 0);
  socket.userData.pickId = idx;

  // Vinyl platter spinning on top of DATA section
  const vinyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.4, 0.4, 0.05, 24),
    new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.3, metalness: 0.35 })
  );
  vinyl.position.set(-0.18, 0.45, 0);

  const labelDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 0.06, 18),
    new THREE.MeshStandardMaterial({ color: palette.amberBright, roughness: 0.3 })
  );
  labelDisc.position.set(-0.18, 0.46, 0);

  const label = makeTextSprite(title, {
    bg: palette.badgeBg,
    fg: palette.inkHex,
    border: palette.badgeBorder,
    scale: 0.72,
  });
  label.position.set(0, 1.15, 0);

  group.add(deck, socket, vinyl, labelDisc, label);
  return { group: setCastShadow(group), deckMat, vinyl, socketMat };
}

export function buildLinkedList3D(world, palette, initialState) {
  const dynGroup = new THREE.Group();
  world.add(dynGroup);

  const headSign = makeTextSprite("HEAD", {
    bg: "#EA7612",
    fg: "#FFFFFF",
    border: "#EA7612",
    scale: 0.56,
  });
  world.add(headSign);

  const arrowMesh = new THREE.Mesh(
    new THREE.ConeGeometry(0.16, 0.32, 12),
    new THREE.MeshStandardMaterial({ color: palette.amberBright, roughness: 0.3 })
  );
  arrowMesh.rotation.x = Math.PI;
  world.add(arrowMesh);

  let signature = "";
  let pods = [];
  let headXTarget = 0;

  const rebuild = (songs) => {
    const sig = songs.join("|");
    if (sig === signature) return;
    signature = sig;

    while (dynGroup.children.length > 0) {
      const c = dynGroup.children[0];
      dynGroup.remove(c);
      disposeObject3D(c);
    }
    pods = [];

    const count = songs.length;
    const spacing = count > 4 ? 1.92 : 2.18;
    const totalW = count * spacing;
    const startX = -totalW / 2 + spacing * 0.45;

    const arrowMat = new THREE.MeshStandardMaterial({
      color: palette.amberBright,
      roughness: 0.35,
      metalness: 0.25,
    });

    songs.forEach((song, i) => {
      const px = startX + i * spacing;
      const pod = makePod(song, i, palette);
      pod.group.position.set(px, 0, 0);
      dynGroup.add(pod.group);
      pods.push({ ...pod, px });

      const from = new THREE.Vector3(px + 0.78, 0.25, 0);
      const to = new THREE.Vector3(px + spacing - 0.82, 0.25, 0);
      const shaft = createCylinderBetween(from, to, 0.045, arrowMat);
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.22, 12), arrowMat);
      cone.position.copy(to);
      cone.rotation.z = -Math.PI / 2;
      dynGroup.add(shaft, cone);
    });

    // NULL end block
    const nullX = count === 0 ? 0 : startX + count * spacing;
    const nullBlock = new THREE.Mesh(
      new THREE.BoxGeometry(0.85, 0.34, 0.85),
      new THREE.MeshStandardMaterial({
        color: palette.road,
        roughness: 0.75,
        transparent: true,
        opacity: 0.7,
      })
    );
    nullBlock.position.set(nullX, 0.2, 0);
    const nullTag = makeTextSprite("NULL", {
      bg: palette.badgeBg,
      fg: palette.inkHex,
      border: palette.badgeBorder,
      scale: 0.5,
    });
    nullTag.position.set(nullX, 0.85, 0);
    dynGroup.add(setCastShadow(nullBlock), nullTag);

    headXTarget = count === 0 ? nullX : startX - 0.18;
  };

  rebuild(initialState.songs);

  return {
    update(state, dt, time, reduceMotion) {
      rebuild(state.songs);
      headSign.position.x = damp(headSign.position.x, headXTarget, 8, dt);
      headSign.position.y = 1.8 + (reduceMotion ? 0 : Math.sin(time * 2.5) * 0.06);
      arrowMesh.position.set(headSign.position.x, headSign.position.y - 0.42, 0);

      pods.forEach((pod, idx) => {
        const active = idx === state.cursor;
        const targetY = active ? 0.24 : 0;
        pod.group.position.y = damp(pod.group.position.y, targetY, 8, dt);
        if (active && !reduceMotion) {
          pod.vinyl.rotation.y += dt * 4.5;
        }
        const targetDeck = new THREE.Color(
          active
            ? palette.amberBright
            : palette.plinthTop === 0xffffff
              ? 0xffffff
              : 0x262a36
        );
        pod.deckMat.color.lerp(targetDeck, reduceMotion ? 1 : Math.min(1, dt * 8));
      });
    },
  };
}
