
import * as THREE from "three";

export default function createCharacter3D() {
  const character = new THREE.Group();
  const parts = {};

  const mat = {
    skin: new THREE.MeshStandardMaterial({ color: "#f3cbb5", roughness: 0.72 }),
    skinLight: new THREE.MeshStandardMaterial({ color: "#ffe0cf", roughness: 0.65 }),
    hair: new THREE.MeshStandardMaterial({ color: "#f1f7ff", roughness: 0.32, metalness: 0.16 }),
    hairDark: new THREE.MeshStandardMaterial({ color: "#9dbbdc", roughness: 0.4 }),
    hairLight: new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.25, metalness: 0.12 }),
    black: new THREE.MeshStandardMaterial({ color: "#11111d", roughness: 0.5 }),
    dark: new THREE.MeshStandardMaterial({ color: "#080b16", roughness: 0.55 }),
    purple: new THREE.MeshStandardMaterial({ color: "#482078", roughness: 0.4 }),
    purpleLight: new THREE.MeshStandardMaterial({ color: "#a76cff", emissive: "#5420a0", emissiveIntensity: 1.1 }),
    gold: new THREE.MeshStandardMaterial({ color: "#e8bd68", metalness: 0.75, roughness: 0.24 }),
    blue: new THREE.MeshStandardMaterial({ color: "#5eeaff", emissive: "#13bfff", emissiveIntensity: 2.2 }),
    eyeWhite: new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.2 }),
    eyeDark: new THREE.MeshStandardMaterial({ color: "#10213d", roughness: 0.2 }),
    mouth: new THREE.MeshStandardMaterial({ color: "#8c4653", roughness: 0.7 })
  };

  function add(geometry, material, position, parent = character) {
    const object = new THREE.Mesh(geometry, material);
    object.position.set(...position);
    object.castShadow = true;
    object.receiveShadow = true;
    parent.add(object);
    return object;
  }

  function sphere(radius, material, position, scale = [1, 1, 1], parent = character) {
    const object = add(
      new THREE.SphereGeometry(radius, 32, 24),
      material,
      position,
      parent
    );
    object.scale.set(...scale);
    return object;
  }

  function capsule(radius, length, material, position, parent = character) {
    return add(
      new THREE.CapsuleGeometry(radius, length, 8, 16),
      material,
      position,
      parent
    );
  }

  function box(size, material, position, parent = character) {
    return add(new THREE.BoxGeometry(...size), material, position, parent);
  }

  function cylinder(rt, rb, height, material, position, parent = character) {
    return add(
      new THREE.CylinderGeometry(rt, rb, height, 20),
      material,
      position,
      parent
    );
  }

  function torus(radius, tube, material, position, parent = character) {
    return add(
      new THREE.TorusGeometry(radius, tube, 10, 40),
      material,
      position,
      parent
    );
  }

  // NECK
  capsule(0.13, 0.18, mat.skin, [0, 1.73, 0]);

  // BODY
  parts.body = capsule(0.30, 0.54, mat.black, [0, 1.30, 0]);

  // ROYAL JACKET
  sphere(0.33, mat.black, [0, 1.28, 0.02], [1, 1.05, 0.65]);

  box([0.20, 0.70, 0.07], mat.purple, [-0.12, 1.29, 0.24]);
  box([0.20, 0.70, 0.07], mat.purple, [0.12, 1.29, 0.24]);

  // GOLD JACKET EDGES
  box([0.025, 0.67, 0.025], mat.gold, [-0.29, 1.29, 0.23]);
  box([0.025, 0.67, 0.025], mat.gold, [0.29, 1.29, 0.23]);
  box([0.39, 0.025, 0.03], mat.gold, [0, 0.94, 0.25]);

  // COAT TAILS
  const tailL = box([0.20, 0.72, 0.10], mat.purple, [-0.21, 0.75, -0.07]);
  const tailR = box([0.20, 0.72, 0.10], mat.black, [0.21, 0.75, -0.07]);
  tailL.rotation.z = 0.12;
  tailR.rotation.z = -0.12;

  // GOLD SHOULDER DETAILS
  sphere(0.17, mat.purple, [-0.34, 1.52, 0], [1, 0.8, 1]);
  sphere(0.17, mat.purple, [0.34, 1.52, 0], [1, 0.8, 1]);

  sphere(0.07, mat.gold, [-0.39, 1.54, 0.12]);
  sphere(0.07, mat.gold, [0.39, 1.54, 0.12]);

  // COLLAR
  const collarL = box([0.16, 0.22, 0.09], mat.purple, [-0.12, 1.64, 0.15]);
  const collarR = box([0.16, 0.22, 0.09], mat.purple, [0.12, 1.64, 0.15]);
  collarL.rotation.z = -0.35;
  collarR.rotation.z = 0.35;

  // GOLD BUTTONS
  for (let i = 0; i < 4; i++) {
    sphere(0.025, mat.gold, [0, 1.48 - i * 0.15, 0.315]);
  }

  // BELT
  box([0.43, 0.10, 0.35], mat.dark, [0, 0.94, 0]);
  box([0.12, 0.13, 0.04], mat.gold, [0, 0.94, 0.20]);
  sphere(0.035, mat.blue, [0, 0.94, 0.23]);

  // HEAD
  const head = new THREE.Group();
  character.add(head);
  head.position.set(0, 2.06, 0);

  sphere(0.35, mat.skin, [0, 0, 0.02], [0.91, 1.04, 0.82], head);

  // CHEEKS
  sphere(0.075, mat.skinLight, [-0.22, -0.10, 0.265], [1, 0.65, 0.4], head);
  sphere(0.075, mat.skinLight, [0.22, -0.10, 0.265], [1, 0.65, 0.4], head);

  // EARS
  sphere(0.075, mat.skin, [-0.33, 0, 0], [0.65, 1, 0.65], head);
  sphere(0.075, mat.skin, [0.33, 0, 0], [0.65, 1, 0.65], head);

  // EYES - WHITE BASE
  for (const x of [-0.135, 0.135]) {
    const eye = sphere(0.075, mat.eyeWhite, [x, -0.015, 0.295], [0.90, 1.15, 0.42], head);
    eye.rotation.z = x < 0 ? 0.10 : -0.10;

    sphere(0.050, mat.eyeDark, [x, -0.018, 0.328], [0.78, 1.10, 0.48], head);
    sphere(0.037, mat.blue, [x, -0.018, 0.346], [0.80, 1.10, 0.48], head);
    sphere(0.015, mat.dark, [x, -0.018, 0.362], [0.85, 1.10, 0.4], head);
    sphere(0.015, mat.eyeWhite, [x - 0.012, 0.006, 0.375], [1, 1, 0.5], head);
  }

  // EYEBROWS
  const browL = box([0.13, 0.025, 0.025], mat.hairDark, [-0.14, 0.105, 0.30], head);
  const browR = box([0.13, 0.025, 0.025], mat.hairDark, [0.14, 0.105, 0.30], head);
  browL.rotation.z = 0.12;
  browR.rotation.z = -0.12;

  // NOSE
  sphere(0.025, mat.skinLight, [0, -0.105, 0.32], [0.75, 0.9, 0.6], head);

  // MOUTH
  const mouth = box([0.075, 0.012, 0.012], mat.mouth, [0, -0.18, 0.322], head);

  // HAIR BASE
  sphere(0.375, mat.hair, [0, 0.19, -0.035], [1.04, 0.72, 0.98], head);

  // HAIR FRONT FRINGE
  const fringePositions = [
    [-0.22, 0.13, 0.255, -0.35],
    [-0.08, 0.08, 0.30, -0.12],
    [0.08, 0.11, 0.29, 0.15],
    [0.22, 0.15, 0.24, 0.38]
  ];

  fringePositions.forEach((p, i) => {
    const fringe = sphere(
      0.16,
      i === 2 ? mat.hairDark : mat.hair,
      [p[0], p[1], p[2]],
      [0.72, 1.35, 0.58],
      head
    );
    fringe.rotation.z = p[3];
  });

  // SPIKY ANIME HAIR
  const spikePositions = [
    [-0.27, 0.38, -0.02, -0.55, -0.2],
    [-0.13, 0.48, -0.02, -0.30, -0.1],
    [0.02, 0.50, -0.02, 0.05, 0],
    [0.18, 0.45, -0.03, 0.40, 0.1],
    [0.30, 0.35, -0.02, 0.65, 0.2],
    [-0.34, 0.22, -0.03, -0.85, 0.1],
    [0.35, 0.22, -0.03, 0.85, -0.1],
    [-0.19, 0.31, -0.20, -0.45, 0.45],
    [0.16, 0.32, -0.20, 0.40, -0.45]
  ];

  spikePositions.forEach((p, i) => {
    const spike = add(
      new THREE.ConeGeometry(0.115, 0.43 + (i % 3) * 0.07, 16),
      i % 3 === 0 ? mat.hairDark : mat.hair,
      [p[0], p[1], p[2]],
      head
    );
    spike.rotation.z = p[3];
    spike.rotation.x = p[4];
  });

  // SIDE HAIR LOCKS
  const lockL = sphere(0.12, mat.hair, [-0.29, -0.04, 0.08], [0.7, 1.8, 0.7], head);
  const lockR = sphere(0.12, mat.hair, [0.29, -0.04, 0.08], [0.7, 1.8, 0.7], head);
  lockL.rotation.z = -0.16;
  lockR.rotation.z = 0.16;

  // ARMS
  parts.leftArm = new THREE.Group();
  parts.rightArm = new THREE.Group();
  character.add(parts.leftArm, parts.rightArm);

  parts.leftArm.position.set(-0.40, 1.45, 0);
  parts.rightArm.position.set(0.40, 1.45, 0);

  for (const arm of [parts.leftArm, parts.rightArm]) {
    capsule(0.105, 0.45, mat.black, [0, -0.25, 0], arm);
    sphere(0.105, mat.purple, [0, -0.06, 0], [1, 1.1, 1], arm);

    // HAND PALM
    sphere(0.105, mat.skin, [0, -0.54, 0.025], [0.9, 1, 0.7], arm);

    // FINGERS
    for (let i = 0; i < 4; i++) {
      const finger = capsule(
        0.023,
        0.075,
        mat.skin,
        [-0.06 + i * 0.04, -0.63, 0.04],
        arm
      );
      finger.rotation.z = (i - 1.5) * 0.08;
    }

    // GOLD WRIST BAND
    const band = torus(0.105, 0.018, mat.gold, [0, -0.47, 0], arm);
    band.rotation.x = Math.PI / 2;
  }

  // LEGS
  parts.leftLeg = new THREE.Group();
  parts.rightLeg = new THREE.Group();
  character.add(parts.leftLeg, parts.rightLeg);

  parts.leftLeg.position.set(-0.16, 0.72, 0);
  parts.rightLeg.position.set(0.16, 0.72, 0);

  for (const leg of [parts.leftLeg, parts.rightLeg]) {
    capsule(0.12, 0.48, mat.dark, [0, -0.25, 0], leg);

    // BOOTS
    sphere(0.15, mat.black, [0, -0.53, 0.08], [1.05, 0.68, 1.45], leg);
    box([0.18, 0.035, 0.025], mat.gold, [0, -0.49, 0.19], leg);

    // BOOT TOP DETAIL
    torus(0.115, 0.012, mat.gold, [0, -0.40, 0], leg);
  }

  // CHEST EMBLEM
  const emblemGroup = new THREE.Group();
  character.add(emblemGroup);
  emblemGroup.position.set(0, 1.40, 0.31);

  const emblem = add(
    new THREE.OctahedronGeometry(0.09, 1),
    mat.blue,
    [0, 0, 0],
    emblemGroup
  );

  torus(0.13, 0.012, mat.gold, [0, 0, 0.005], emblemGroup);

  // ROYAL SHOULDER CHAINS
  const chainL = torus(0.10, 0.012, mat.gold, [-0.34, 1.48, 0.14]);
  const chainR = torus(0.10, 0.012, mat.gold, [0.34, 1.48, 0.14]);

  // MAGIC AURA
  const aura = torus(0.65, 0.014, mat.purpleLight, [0, 0.08, 0]);
  aura.rotation.x = Math.PI / 2;

  // FLOATING MAGIC PARTICLES
  const particles = [];
  for (let i = 0; i < 14; i++) {
    const particle = sphere(
      0.025 + (i % 3) * 0.008,
      i % 2 === 0 ? mat.blue : mat.purpleLight,
      [0, 0, 0]
    );
    particles.push(particle);
  }

  // ANIMATION
  let movement = "idle";

  function setMovement(action) {
    movement = action || "idle";
  }

  function update(time, delta = 0.016) {
    const moving = movement === "walk" || movement === "run";
    const running = movement === "run";
    const speed = running ? 12 : 7;

    if (moving) {
      const swing = Math.sin(time * speed);

      parts.leftArm.rotation.x = swing * 0.60;
      parts.rightArm.rotation.x = -swing * 0.60;

      parts.leftLeg.rotation.x = -swing * 0.48;
      parts.rightLeg.rotation.x = swing * 0.48;

      character.position.y = Math.abs(Math.sin(time * speed * 2)) * 0.07;
    } else {
      parts.leftArm.rotation.x = Math.sin(time * 1.5) * 0.035;
      parts.rightArm.rotation.x = -Math.sin(time * 1.5) * 0.035;

      parts.leftLeg.rotation.x = 0;
      parts.rightLeg.rotation.x = 0;

      character.position.y = movement === "jump"
        ? Math.abs(Math.sin(time * 5)) * 1.5
        : Math.sin(time * 1.8) * 0.025;
    }

    // BODY AND HEAD IDLE MOTION
    parts.body.rotation.z = Math.sin(time * 1.2) * 0.012;
    head.rotation.y = Math.sin(time * 0.8) * 0.025;
    head.rotation.x = Math.sin(time * 1.1) * 0.012;

    character.rotation.y = Math.sin(time * 0.35) * 0.035;

    // MAGIC EFFECTS
    aura.rotation.z = time * 0.35;
    aura.material.opacity = 0.65 + Math.sin(time * 2) * 0.2;
    aura.material.transparent = true;

    emblem.rotation.y = time * 0.8;
    emblem.rotation.x = Math.sin(time * 1.5) * 0.12;

    particles.forEach((particle, i) => {
      const angle = time * 0.5 + (i / particles.length) * Math.PI * 2;
      const radius = 0.72 + Math.sin(time * 2 + i) * 0.08;

      particle.position.set(
        Math.cos(angle) * radius,
        0.25 + ((time * 0.35 + i * 0.19) % 1.8),
        Math.sin(angle) * radius
      );

      particle.material.opacity = 0.45 + Math.sin(time * 3 + i) * 0.35;
      particle.material.transparent = true;
    });
  }

  function dispose() {
    character.traverse((object) => {
      if (object.isMesh) {
        object.geometry.dispose();
      }
    });

    Object.values(mat).forEach((material) => material.dispose());
  }

  return {
    group: character,
    setMovement,
    update,
    dispose
  };
}
