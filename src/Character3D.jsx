
import * as THREE from "three";

export default function createCharacter3D() {
  const group = new THREE.Group();
  const parts = {};

  const materials = {
    skin: new THREE.MeshStandardMaterial({ color: "#f5cbb6", roughness: 0.7 }),
    skinLight: new THREE.MeshStandardMaterial({ color: "#ffe2d2", roughness: 0.65 }),
    black: new THREE.MeshStandardMaterial({ color: "#101018", roughness: 0.55 }),
    black2: new THREE.MeshStandardMaterial({ color: "#20202b", roughness: 0.48 }),
    fabric: new THREE.MeshStandardMaterial({ color: "#090a10", roughness: 0.88 }),
    silver: new THREE.MeshStandardMaterial({ color: "#b9c4d0", metalness: 0.88, roughness: 0.24 }),
    steel: new THREE.MeshStandardMaterial({ color: "#596879", metalness: 0.9, roughness: 0.3 }),
    gold: new THREE.MeshStandardMaterial({ color: "#d7ad63", metalness: 0.75, roughness: 0.28 }),
    eye: new THREE.MeshStandardMaterial({ color: "#62dfff", emissive: "#168dbd", emissiveIntensity: 0.7 }),
    white: new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.2 }),
    pink: new THREE.MeshStandardMaterial({ color: "#df8994", roughness: 0.8 }),
    glow: new THREE.MeshStandardMaterial({ color: "#8e5bff", emissive: "#6124db", emissiveIntensity: 1.5 })
  };

  function mesh(geometry, material, position, parent = group) {
    const object = new THREE.Mesh(geometry, material);
    object.position.set(...position);
    object.castShadow = true;
    object.receiveShadow = true;
    parent.add(object);
    return object;
  }

  function sphere(radius, material, position, scale = [1, 1, 1], parent = group) {
    const object = mesh(new THREE.SphereGeometry(radius, 32, 24), material, position, parent);
    object.scale.set(...scale);
    return object;
  }

  function capsule(radius, length, material, position, parent = group) {
    return mesh(new THREE.CapsuleGeometry(radius, length, 8, 16), material, position, parent);
  }

  function box(size, material, position, parent = group) {
    return mesh(new THREE.BoxGeometry(...size), material, position, parent);
  }

  function cylinder(radiusTop, radiusBottom, height, material, position, parent = group, segments = 24) {
    return mesh(
      new THREE.CylinderGeometry(radiusTop, radiusBottom, height, segments),
      material,
      position,
      parent
    );
  }

  function torus(radius, tube, material, position, parent = group) {
    return mesh(new THREE.TorusGeometry(radius, tube, 12, 64), material, position, parent);
  }

  // BODY AND NECK
  capsule(0.12, 0.18, materials.skin, [0, 1.73, 0]);

  parts.body = capsule(0.29, 0.52, materials.fabric, [0, 1.3, 0]);
  sphere(0.32, materials.black, [0, 1.32, 0.02], [1, 1.08, 0.75]);

  // BLACK ROYAL COAT
  const coat = box([0.52, 0.72, 0.19], materials.black, [0, 1.29, 0]);
  coat.rotation.z = 0.02;

  box([0.035, 0.63, 0.025], materials.gold, [-0.22, 1.3, 0.105]);
  box([0.035, 0.63, 0.025], materials.gold, [0.22, 1.3, 0.105]);

  // COAT COLLAR
  const collarLeft = box([0.17, 0.22, 0.08], materials.black2, [-0.12, 1.62, 0.12]);
  const collarRight = box([0.17, 0.22, 0.08], materials.black2, [0.12, 1.62, 0.12]);
  collarLeft.rotation.z = -0.35;
  collarRight.rotation.z = 0.35;

  // COAT TAILS
  const tailLeft = box([0.19, 0.72, 0.12], materials.black, [-0.19, 0.72, -0.03]);
  const tailRight = box([0.19, 0.72, 0.12], materials.black2, [0.19, 0.72, -0.03]);
  tailLeft.rotation.z = 0.12;
  tailRight.rotation.z = -0.12;

  // GOLD BUTTONS
  for (let i = 0; i < 4; i++) {
    sphere(0.024, materials.gold, [0, 1.48 - i * 0.14, 0.17]);
  }

  // BELT
  box([0.45, 0.1, 0.31], materials.black2, [0, 0.93, 0]);
  box([0.13, 0.13, 0.035], materials.gold, [0, 0.93, 0.17]);

  // HEAD
  const head = new THREE.Group();
  group.add(head);
  head.position.set(0, 2.05, 0);

  sphere(0.35, materials.skin, [0, 0, 0.025], [0.91, 1.04, 0.84], head);

  // CHEEKS
  sphere(0.075, materials.pink, [-0.21, -0.11, 0.275], [1, 0.55, 0.35], head);
  sphere(0.075, materials.pink, [0.21, -0.11, 0.275], [1, 0.55, 0.35], head);

  // EARS
  sphere(0.07, materials.skin, [-0.32, 0, 0], [0.65, 1, 0.65], head);
  sphere(0.07, materials.skin, [0.32, 0, 0], [0.65, 1, 0.65], head);

  // BIG CUTE EYES
  for (const x of [-0.135, 0.135]) {
    sphere(0.078, materials.white, [x, -0.015, 0.3], [0.9, 1.15, 0.45], head);
    sphere(0.052, materials.eye, [x, -0.02, 0.337], [0.8, 1.1, 0.5], head);
    sphere(0.027, materials.black, [x, -0.02, 0.36], [0.85, 1.1, 0.5], head);
    sphere(0.016, materials.white, [x - 0.014, 0.005, 0.377], [1, 1, 0.5], head);
  }

  // EYEBROWS
  const browL = box([0.13, 0.022, 0.025], materials.black, [-0.14, 0.11, 0.31], head);
  const browR = box([0.13, 0.022, 0.025], materials.black, [0.14, 0.11, 0.31], head);
  browL.rotation.z = 0.1;
  browR.rotation.z = -0.1;

  // NOSE AND SMILE
  sphere(0.022, materials.skinLight, [0, -0.1, 0.33], [0.8, 0.8, 0.6], head);
  const smile = new THREE.Group();
  head.add(smile);
  const mouth = mesh(new THREE.TorusGeometry(0.035, 0.008, 8, 20, Math.PI), materials.pink, [0, -0.17, 0.325], smile);
  mouth.rotation.z = Math.PI;

  // BLACK HEAD VEIL
  sphere(0.39, materials.black, [0, 0.19, -0.045], [1.06, 0.76, 1.02], head);

  // VEIL FRAME AROUND FACE
  const hood = new THREE.Mesh(
    new THREE.TorusGeometry(0.345, 0.065, 16, 48, Math.PI),
    materials.black2
  );
  hood.position.set(0, 0.015, 0.12);
  hood.rotation.z = Math.PI;
  head.add(hood);

  // VEIL SIDES
  const veilLeft = sphere(0.12, materials.black, [-0.32, -0.17, 0.02], [0.75, 2.2, 0.65], head);
  const veilRight = sphere(0.12, materials.black, [0.32, -0.17, 0.02], [0.75, 2.2, 0.65], head);
  veilLeft.rotation.z = -0.12;
  veilRight.rotation.z = 0.12;

  // VEIL BACK FALL
  const veilBack = new THREE.Group();
  head.add(veilBack);
  veilBack.position.set(0, 0.03, -0.28);

  const veilCloth = box([0.48, 0.9, 0.09], materials.black, [0, -0.35, -0.04], veilBack);
  veilCloth.rotation.x = -0.12;

  // SMALL HAIR DETAILS
  const hair = sphere(0.30, materials.black2, [0, 0.29, -0.12], [1.05, 0.6, 1], head);

  for (const x of [-0.23, -0.08, 0.08, 0.23]) {
    const strand = sphere(0.105, materials.black2, [x, 0.14, 0.22], [0.7, 1.35, 0.55], head);
    strand.rotation.z = x * 0.7;
  }

  // ARMS
  parts.leftArm = new THREE.Group();
  parts.rightArm = new THREE.Group();
  group.add(parts.leftArm, parts.rightArm);

  parts.leftArm.position.set(-0.39, 1.46, 0);
  parts.rightArm.position.set(0.39, 1.46, 0);

  for (const arm of [parts.leftArm, parts.rightArm]) {
    capsule(0.105, 0.42, materials.black, [0, -0.24, 0], arm);
    sphere(0.105, materials.black2, [0, -0.06, 0], [1, 1.1, 1], arm);
    sphere(0.09, materials.skin, [0, -0.51, 0.035], [0.9, 1, 0.75], arm);

    for (let i = 0; i < 4; i++) {
      const finger = capsule(0.018, 0.07, materials.skin, [-0.05 + i * 0.033, -0.59, 0.05], arm);
      finger.rotation.z = (i - 1.5) * 0.08;
    }

    const wrist = torus(0.105, 0.016, materials.gold, [0, -0.45, 0], arm);
    wrist.rotation.x = Math.PI / 2;
  }

  // LEGS
  parts.leftLeg = new THREE.Group();
  parts.rightLeg = new THREE.Group();
  group.add(parts.leftLeg, parts.rightLeg);

  parts.leftLeg.position.set(-0.16, 0.72, 0);
  parts.rightLeg.position.set(0.16, 0.72, 0);

  for (const leg of [parts.leftLeg, parts.rightLeg]) {
    capsule(0.12, 0.46, materials.black, [0, -0.25, 0], leg);
    sphere(0.15, materials.black2, [0, -0.53, 0.08], [1.05, 0.68, 1.4], leg);
    box([0.18, 0.035, 0.025], materials.gold, [0, -0.49, 0.19], leg);
  }

  // CIRCULAR SAW - HELD BESIDE THE CHARACTER
  const weapon = new THREE.Group();
  group.add(weapon);
  weapon.position.set(0.69, 1.03, 0.13);
  weapon.rotation.z = -0.18;

  const blade = new THREE.Group();
  weapon.add(blade);

  const bladeRadius = 0.53;
  const teeth = 28;

  const sawMaterial = new THREE.MeshStandardMaterial({
    color: "#d7e0e9",
    metalness: 0.96,
    roughness: 0.19
  });

  // Main metal disc
  mesh(
    new THREE.CylinderGeometry(bladeRadius * 0.82, bladeRadius * 0.82, 0.09, 64),
    sawMaterial,
    [0, 0, 0],
    blade
  );

  // Serrated teeth
  for (let i = 0; i < teeth; i++) {
    const angle = (i / teeth) * Math.PI * 2;
    const tooth = mesh(
      new THREE.ConeGeometry(0.075, 0.18, 4),
      materials.silver,
      [
        Math.cos(angle) * bladeRadius,
        0,
        Math.sin(angle) * bladeRadius
      ],
      blade
    );
    tooth.rotation.y = -angle;
    tooth.rotation.z = Math.PI / 2;
  }

  // Inner rings
  const ring = torus(0.32, 0.035, materials.steel, [0, 0.065, 0], blade);
  const center = cylinder(0.12, 0.12, 0.12, materials.gold, [0, 0.08, 0], blade);
  sphere(0.065, materials.glow, [0, 0.15, 0], [1, 0.35, 1], blade);

  // Handle
  const handle = new THREE.Group();
  weapon.add(handle);
  handle.position.set(0, -0.65, 0);
  handle.rotation.z = -0.15;

  capsule(0.075, 0.58, materials.black, [0, -0.12, 0], handle);
  torus(0.09, 0.018, materials.gold, [0, 0.12, 0], handle);

  // Hand grip near weapon
  parts.rightArm.rotation.z = -0.65;
  parts.rightArm.rotation.x = -0.25;

  // MAGIC EMBLEM
  const emblem = new THREE.Group();
  group.add(emblem);
  emblem.position.set(0, 1.4, 0.21);

  const crystal = mesh(
    new THREE.OctahedronGeometry(0.075, 1),
    materials.glow,
    [0, 0, 0],
    emblem
  );
  torus(0.12, 0.012, materials.gold, [0, 0, 0.015], emblem);

  // AURA
  const aura = torus(0.67, 0.013, materials.glow, [0, 0.08, 0]);
  aura.rotation.x = Math.PI / 2;

  const particles = [];
  for (let i = 0; i < 12; i++) {
    particles.push(
      sphere(0.025, i % 2 ? materials.glow : materials.eye, [0, 0, 0])
    );
  }

  let movement = "idle";

  function setMovement(action) {
    movement = action || "idle";
  }

  function update(time, delta = 0.016) {
    const moving = movement === "walk" || movement === "run";
    const speed = movement === "run" ? 12 : 7;

    if (moving) {
      const swing = Math.sin(time * speed);
      parts.leftArm.rotation.x = swing * 0.5;
      parts.leftLeg.rotation.x = -swing * 0.45;
      parts.rightLeg.rotation.x = swing * 0.45;
      group.position.y = Math.abs(Math.sin(time * speed * 2)) * 0.07;
    } else {
      parts.leftArm.rotation.x = Math.sin(time * 1.5) * 0.025;
      parts.leftLeg.rotation.x = 0;
      parts.rightLeg.rotation.x = 0;
      group.position.y = movement === "jump"
        ? Math.abs(Math.sin(time * 5)) * 1.5
        : Math.sin(time * 1.8) * 0.025;
    }

    parts.body.rotation.z = Math.sin(time * 1.2) * 0.012;
    head.rotation.y = Math.sin(time * 0.8) * 0.025;
    head.rotation.x = Math.sin(time * 1.1) * 0.012;

    aura.rotation.z = time * 0.35;
    crystal.rotation.y = time * 0.8;
    crystal.rotation.x = Math.sin(time * 1.5) * 0.12;

    blade.rotation.y = time * 0.55;

    particles.forEach((particle, i) => {
      const angle = time * 0.5 + (i / particles.length) * Math.PI * 2;
      const radius = 0.72 + Math.sin(time * 2 + i) * 0.08;

      particle.position.set(
        Math.cos(angle) * radius,
        0.25 + ((time * 0.35 + i * 0.19) % 1.8),
        Math.sin(angle) * radius
      );
    });
  }

  function dispose() {
    const geometries = new Set();
    const materialSet = new Set();

    group.traverse((object) => {
      if (object.isMesh) {
        geometries.add(object.geometry);
        if (Array.isArray(object.material)) {
          object.material.forEach(m => materialSet.add(m));
        } else if (object.material) {
          materialSet.add(object.material);
        }
      }
    });

    geometries.forEach(g => g.dispose());
    materialSet.forEach(m => m.dispose());
  }

  return {
    group,
    setMovement,
    update,
    dispose
  };
}
