import * as THREE from "three";
import { createCylinderBetween, damp, makeTextSprite, setCastShadow } from "@/lib/threeHelpers";

const CITY_SPECS = [
  { id: "A", name: "Rumah", x: -3.2, z: -1.1 },
  { id: "B", name: "Pasar", x: 0.0, z: -1.25 },
  { id: "C", name: "Stasiun", x: 3.2, z: -1.0 },
  { id: "D", name: "Sekolah", x: -2.8, z: 1.2 },
  { id: "E", name: "Mall", x: 0.1, z: 1.15 },
  { id: "F", name: "Kampus", x: 3.25, z: 1.25 },
];

const CITY_ROADS = [
  ["A", "B"],
  ["A", "D"],
  ["B", "C"],
  ["B", "E"],
  ["D", "E"],
  ["C", "F"],
  ["E", "F"],
];

function buildLandmark(spec, palette) {
  const g = new THREE.Group();
  g.position.set(spec.x, 0, spec.z);
  g.userData.pickId = spec.id;

  const mainMat = new THREE.MeshStandardMaterial({ color: palette.cobalt, roughness: 0.45 });
  const roofMat = new THREE.MeshStandardMaterial({ color: palette.amberBright, roughness: 0.4 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 });

  const pad = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.72, 0.08, 24),
    new THREE.MeshStandardMaterial({ color: palette.road, roughness: 0.7 })
  );
  pad.position.y = 0.04;
  g.add(pad);

  if (spec.id === "A") {
    // Rumah
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.46, 0.64), whiteMat);
    body.position.y = 0.31;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.58, 0.42, 4), roofMat);
    roof.rotation.y = Math.PI / 4;
    roof.position.y = 0.75;
    g.add(body, roof);
  } else if (spec.id === "B") {
    // Pasar awning pavilion
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.32, 0.66), mainMat);
    base.position.y = 0.24;
    const awning = new THREE.Mesh(new THREE.ConeGeometry(0.7, 0.32, 4), roofMat);
    awning.rotation.y = Math.PI / 4;
    awning.position.y = 0.6;
    g.add(base, awning);
  } else if (spec.id === "C") {
    // Stasiun arched roof
    const hall = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.36, 0.64), whiteMat);
    hall.position.y = 0.26;
    const barrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.36, 0.86, 16, 1, false, 0, Math.PI),
      mainMat
    );
    barrel.rotation.z = Math.PI / 2;
    barrel.position.y = 0.44;
    g.add(hall, barrel);
  } else if (spec.id === "D") {
    // Sekolah clock tower
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.4, 0.54), mainMat);
    wing.position.y = 0.28;
    const tower = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.72, 0.32), whiteMat);
    tower.position.y = 0.64;
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.32, 4), roofMat);
    spire.rotation.y = Math.PI / 4;
    spire.position.y = 1.16;
    g.add(wing, tower, spire);
  } else if (spec.id === "E") {
    // Mall twin modern towers
    const t1 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.94, 0.48), mainMat);
    t1.position.set(-0.22, 0.55, 0);
    const t2 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.76, 0.48), whiteMat);
    t2.position.set(0.22, 0.46, 0);
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.14, 0.26), roofMat);
    bridge.position.set(0, 0.68, 0);
    g.add(t1, t2, bridge);
  } else {
    // Kampus dome hall
    const hall = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.44, 0.66), whiteMat);
    hall.position.y = 0.3;
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.34, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
      roofMat
    );
    dome.position.y = 0.52;
    g.add(hall, dome);
  }

  const label = makeTextSprite(spec.name, {
    bg: palette.badgeBg,
    fg: palette.inkHex,
    border: palette.badgeBorder,
    scale: 0.62,
  });
  label.position.set(0, 1.48, 0);
  g.add(label);

  return { group: setCastShadow(g), padMat: pad.material, mainMat };
}

export function buildGraph3D(world, palette) {
  const landmarks = {};
  const roads = [];

  CITY_SPECS.forEach((spec) => {
    landmarks[spec.id] = { spec, ...buildLandmark(spec, palette) };
    world.add(landmarks[spec.id].group);
  });

  CITY_ROADS.forEach(([a, b]) => {
    const sa = CITY_SPECS.find((s) => s.id === a);
    const sb = CITY_SPECS.find((s) => s.id === b);
    const mat = new THREE.MeshStandardMaterial({ color: palette.road, roughness: 0.7 });
    const ribbon = createCylinderBetween(
      new THREE.Vector3(sa.x, 0.04, sa.z),
      new THREE.Vector3(sb.x, 0.04, sb.z),
      0.09,
      mat
    );
    world.add(ribbon);
    roads.push({ a, b, mat });
  });

  // 3D Courier Pod that glides along roads between places
  const courier = new THREE.Group();
  const podBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.22, 0.48),
    new THREE.MeshStandardMaterial({ color: palette.amberBright, roughness: 0.3 })
  );
  podBody.position.y = 0.24;
  const beacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 14, 12),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: palette.amberBright,
      emissiveIntensity: 0.6,
    })
  );
  beacon.position.y = 0.44;
  courier.add(podBody, beacon);
  setCastShadow(courier);
  courier.position.set(CITY_SPECS[0].x, 0.85, CITY_SPECS[0].z);
  world.add(courier);

  return {
    update(state, dt, time, reduceMotion) {
      const visited = state.visited || ["A"];
      const curId = state.curId || "A";
      const curSpec = CITY_SPECS.find((s) => s.id === curId) || CITY_SPECS[0];

      roads.forEach((r) => {
        const lit = visited.includes(r.a) && visited.includes(r.b);
        const col = new THREE.Color(lit ? palette.cobalt : palette.road);
        r.mat.color.lerp(col, reduceMotion ? 1 : Math.min(1, dt * 8));
      });

      Object.values(landmarks).forEach((entry) => {
        const isCur = entry.spec.id === curId;
        const isVis = visited.includes(entry.spec.id);
        const padCol = new THREE.Color(
          isCur ? palette.amberBright : isVis ? palette.cobalt : palette.road
        );
        entry.padMat.color.lerp(padCol, reduceMotion ? 1 : Math.min(1, dt * 8));

        const targetScale = isCur ? 1.1 : 1.0;
        entry.group.scale.setScalar(damp(entry.group.scale.x, targetScale, 8, dt));
      });

      courier.position.x = reduceMotion
        ? curSpec.x
        : damp(courier.position.x, curSpec.x, 7, dt);
      courier.position.z = reduceMotion
        ? curSpec.z
        : damp(courier.position.z, curSpec.z, 7, dt);
      courier.position.y = 1.05 + (reduceMotion ? 0 : Math.sin(time * 4) * 0.08);
    },
  };
}
