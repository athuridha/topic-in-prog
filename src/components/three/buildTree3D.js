import * as THREE from "three";
import { createCylinderBetween, damp, makeTextSprite, setCastShadow } from "@/lib/threeHelpers";

const FOLDER_LAYOUT = [
  { id: "laptop", label: "Laptop/", kind: "folder", parent: null, pos: [0, 2.7, 0] },
  { id: "dokumen", label: "Dokumen/", kind: "folder", parent: "laptop", pos: [-2.15, 1.55, 0.2] },
  { id: "foto", label: "Foto/", kind: "folder", parent: "laptop", pos: [2.15, 1.55, 0.2] },
  { id: "tugas", label: "Tugas.pdf", kind: "file", parent: "dokumen", pos: [-3.25, 0.42, 0.4] },
  { id: "cv", label: "CV.pdf", kind: "file", parent: "dokumen", pos: [-1.08, 0.42, 0.4] },
  { id: "liburan", label: "Liburan.jpg", kind: "file", parent: "foto", pos: [1.08, 0.42, 0.4] },
  { id: "wisuda", label: "Wisuda.jpg", kind: "file", parent: "foto", pos: [3.25, 0.42, 0.4] },
];

function createFolderOrFile(node, palette) {
  const g = new THREE.Group();
  g.position.set(...node.pos);
  g.userData.pickId = node.id;

  const mat = new THREE.MeshStandardMaterial({
    color: palette.cobalt,
    roughness: 0.4,
    metalness: 0.15,
  });

  if (node.kind === "folder") {
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.72, 0.16), mat);
    back.userData.pickId = node.id;
    const tab = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.18, 0.16), mat);
    tab.position.set(-0.32, 0.43, 0);
    tab.userData.pickId = node.id;
    const front = new THREE.Mesh(
      new THREE.BoxGeometry(1.12, 0.62, 0.1),
      new THREE.MeshStandardMaterial({ color: palette.amberBright, roughness: 0.4 })
    );
    front.position.set(0, -0.04, 0.14);
    front.rotation.x = 0.12;
    front.userData.pickId = node.id;
    g.add(back, tab, front);
  } else {
    const sheet = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.92, 0.14), mat);
    sheet.userData.pickId = node.id;
    const band = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 0.14, 0.16),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 })
    );
    band.position.set(0, 0.18, 0.01);
    g.add(sheet, band);
  }

  const label = makeTextSprite(node.label, {
    bg: palette.badgeBg,
    fg: palette.inkHex,
    border: palette.badgeBorder,
    scale: 0.64,
  });
  label.position.set(0, 0.78, 0.18);
  g.add(label);

  return { group: setCastShadow(g), mat, baseY: node.pos[1] };
}

export function buildTree3D(world, palette) {
  const nodes = {};
  const edges = [];

  FOLDER_LAYOUT.forEach((spec) => {
    nodes[spec.id] = { spec, ...createFolderOrFile(spec, palette) };
    world.add(nodes[spec.id].group);
  });

  FOLDER_LAYOUT.filter((n) => n.parent).forEach((spec) => {
    const parent = FOLDER_LAYOUT.find((n) => n.id === spec.parent);
    const mat = new THREE.MeshStandardMaterial({ color: palette.road, roughness: 0.5 });
    const pipe = createCylinderBetween(
      new THREE.Vector3(...parent.pos),
      new THREE.Vector3(...spec.pos),
      0.045,
      mat
    );
    world.add(pipe);
    edges.push({ childId: spec.id, parentId: spec.parent, mat });
  });

  return {
    update(state, dt, time, reduceMotion) {
      const activePath = state.activePath || ["laptop"];
      const selId = state.selectedId || "laptop";

      edges.forEach((e) => {
        const lit = activePath.includes(e.childId) && activePath.includes(e.parentId);
        const target = new THREE.Color(lit ? palette.amberBright : palette.road);
        e.mat.color.lerp(target, reduceMotion ? 1 : Math.min(1, dt * 10));
      });

      Object.values(nodes).forEach((entry) => {
        const isSel = entry.spec.id === selId;
        const onPath = activePath.includes(entry.spec.id);
        const targetColor = new THREE.Color(
          isSel ? palette.amberBright : onPath ? palette.cobalt : palette.road
        );
        entry.mat.color.lerp(targetColor, reduceMotion ? 1 : Math.min(1, dt * 10));

        const targetScale = isSel ? 1.12 : 1.0;
        const s = damp(entry.group.scale.x, targetScale, 9, dt);
        entry.group.scale.setScalar(s);

        const bob = isSel && !reduceMotion ? Math.sin(time * 3.5) * 0.08 : 0;
        entry.group.position.y = damp(entry.group.position.y, entry.baseY + bob, 9, dt);
      });
    },
  };
}
