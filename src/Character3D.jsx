
import * as THREE from "three";

export default function createCharacter3D() {
  const character = new THREE.Group();
  const materials = {
    skin: new THREE.MeshStandardMaterial({ color: "#f5d2bd", roughness: 0.75 }),
    hair: new THREE.MeshStandardMaterial({ color: "#e9f3ff", roughness: 0.42, metalness: 0.12 }),
    hairShade: new THREE.MeshStandardMaterial({ color: "#a9c7e8", roughness: 0.5 }),
    black: new THREE.MeshStandardMaterial({ color: "#171522", roughness: 0.65 }),
    purple: new THREE.MeshStandardMaterial({ color: "#542b91", roughness: 0.45 }),
    purpleLight: new THREE.MeshStandardMaterial({ color: "#a46aff", emissive: "#32105e", emissiveIntensity: 0.7 }),
    gold: new THREE.MeshStandardMaterial({ color: "#e8bd68", metalness: 0.7, roughness: 0.3 }),
    blue: new THREE.MeshStandardMaterial({ color: "#75eaff", emissive: "#20baff", emissiveIntensity: 2 }),
    white: new THREE.MeshStandardMaterial({ color: "#f5f4ff", roughness: 0.4 }),
    dark: new THREE.MeshStandardMaterial({ color: "#090b17", roughness: 0.55 })
  };

  const parts = {};

  function mesh(geometry, material, position, parent = character) {
    const object = new THREE.Mesh(geometry, material);
    object.position.set(...position);
    object.castShadow = true;
    object.receiveShadow = true;
    parent.add(object);
    return object;
  }

  function sphere(radius, material, position, scale = [1, 1, 1], parent = character) {
    const object = mesh(new THREE.SphereGeometry(radius, 24, 18), material, position, parent);
    object.scale.set(...scale);
    return object;
  }

  function capsule(radius, length, material, position, parent = character) {
    return mesh(new THREE.CapsuleGeometry(radius, length, 6, 12), material, position, parent);
  }

  function box(size, material, position, parent = character) {
    return mesh(new THREE.BoxGeometry(...size), material, position, parent);
  }

  // Body and neck
  capsule(0.13, 0.14, materials.skin, [0, 1.68, 0]);
  parts.body = capsule(0.34, 0.55, materials.black, [0, 1.28, 0]);

  // Royal jacket
  box([0.57, 0.72, 0.16], materials.black, [0, 1.25, 0.19]);
  box([0.18, 0.66, 0.035], materials.purple, [-0.14, 1.25, 0.29]);
  box([0.18, 0.66, 0.035], materials.purple, [0.14, 1.25, 0.29]);

  // Coat tails
  const leftTail = box([0.22, 0.85, 0.10], materials.purple, [-0.22, 0.72, -0.01]);
  const rightTail = box([0.22, 0.85, 0.10], materials.black, [0.22, 0.72, -0.01]);
  leftTail.rotation.z = 0.08;
  rightTail.rotation.z = -0.08;

  // Gold jacket borders
  box([0.035, 0.68, 0.045], materials.gold, [-0.28, 1.25, 0.25]);
  box([0.035, 0.68, 0.045], materials.gold, [0.28, 1.25, 0.25]);
  box([0.38, 0.035, 0.04], materials.gold, [0, 0.91, 0.27]);

  // Royal buttons
  for (let i = 0; i < 3; i++) {
    sphere(0.035, materials.gold, [0, 1.45 - i * 0.16, 0.32]);
  }

  // Collar
  const collarL = box([0.17, 0.22, 0.08], materials.purple, [-0.12, 1.62, 0.15]);
  const collarR = box([0.17, 0.22, 0.08], materials.purple, [0.12, 1.62, 0.15]);
  collarL.rotation.z = -0.35;
  collarR.rotation.z = 0.35;

  // Head and face
  sphere(0.37, materials.skin, [0, 2.05, 0.015], [0.9, 1.05, 0.82]);

  // Ears
  sphere(0.085, materials.skin, [-0.34, 2.03, 0]);
  sphere(0.085, materials.skin, [0.34, 2.03, 0]);

  // Hair base
  sphere(0.39, materials.hair, [0, 2.28, -0.045], [1.03, 0.72, 0.94]);

  // Front hair fringe
  const fringe1 = sphere(0.19, materials.hair, [-0.19, 2.25, 0.27], [0.75, 1.25, 0.65]);
  fringe1.rotation.z = -0.35;
  const fringe2 = sphere(0.19, materials.hair, [0.02, 2.21, 0.31], [0.65, 1.2, 0.65]);
  fringe2.rotation.z = 0.08;
  const fringe3 = sphere(0.18, materials.hairShade, [0.19, 2.28, 0.24], [0.7, 1.1, 0.6]);
  fringe3.rotation.z = 0.35;

  // Spiky anime hairstyle
  for (let i = 0; i < 7; i++) {
    const angle = (i / 7) * Math.PI * 2;
    const spike = mesh(
      new THREE.ConeGeometry(0.15, 0.48 + (i % 3) * 0.08, 12),
      i % 2 === 0 ? materials.hair : materials.hairShade,
      [Math.cos(angle) * 0.22, 2.52 + (i % 3) * 0.035, Math.sin(angle) * 0.17]
    );
    spike.rotation.z = Math.sin(angle) * 0.55;
    spike.rotation.x = Math.cos(angle) * 0.45;
  }

  // Glowing anime eyes
  for (const x of [-0.135, 0.135]) {
    sphere(0.068, materials.dark, [x, 2.04, 0.318], [1, 1.15, 0.5]);
    sphere(0.047, materials.blue, [x, 2.04, 0.35], [0.8, 1.15, 0.45]);
    sphere(0.018, materials.white, [x - 0.012, 2.065, 0.37]);
  }

  // Eyebrows
  const browL = box([0.14, 0.025, 0.025], materials.hairShade, [-0.14, 2.15, 0.31]);
  const browR = box([0.14, 0.025, 0.025], materials.hairShade, [0.14, 2.15, 0.31]);
  browL.rotation.z = 0.12;
  browR.rotation.z = -0.12;

  // Nose and mouth
  sphere(0.035, materials.skin, [0, 1.97, 0.34], [0.7, 0.7, 0.6]);
  const mouth = box([0.09, 0.012, 0.012], materials.dark, [0, 1.91, 0.33]);

  // Shoulders
  sphere(0.19, materials.purple, [-0.37, 1.52, 0], [1, 0.85, 1]);
  sphere(0.19, materials.purple, [0.37, 1.52, 0], [1, 0.85, 1]);
  sphere(0.08, materials.gold, [-0.39, 1.55, 0.13]);
  sphere(0.08, materials.gold, [0.39, 1.55, 0.13]);

  // Arms
  parts.leftArm = new THREE.Group();
  parts.rightArm = new THREE.Group();
  character.add(parts.leftArm, parts.rightArm);
  parts.leftArm.position.set(-0.43, 1.42, 0);
  parts.rightArm.position.set(0.43, 1.42, 0);

  capsule(0.105, 0.48, materials.black, [0, -0.28, 0], parts.leftArm);
  capsule(0.105, 0.48, materials.black, [0, -0.28, 0], parts.rightArm);
  sphere(0.12, materials.dark, [0, -0.58, 0.02], [1, 0.9, 0.9], parts.leftArm);
  sphere(0.12, materials.dark, [0, -0.58, 0.02], [1, 0.9, 0.9], parts.rightArm);

  // Gold wrist bands
  const wristL = mesh(new THREE.TorusGeometry(0.105, 0.018, 8, 20), materials.gold, [0, -0.48, 0], parts.leftArm);
  const wristR = mesh(new THREE.TorusGeometry(0.105, 0.018, 8, 20), materials.gold, [0, -0.48, 0], parts.rightArm);
  wristL.rotation.x = Math.PI / 2;
  wristR.rotation.x = Math.PI / 2;

  // Legs
  parts.leftLeg = new THREE.Group();
  parts.rightLeg = new THREE.Group();
  character.add(parts.leftLeg, parts.rightLeg);
  parts.leftLeg.position.set(-0.17, 0.69, 0);
  parts.rightLeg.position.set(0.17, 0.69, 0);

  capsule(0.13, 0.58, materials.dark, [0, -0.28, 0], parts.leftLeg);
  capsule(0.13, 0.58, materials.dark, [0, -0.28, 0], parts.rightLeg);

  // Boots
  sphere(0.17, materials.black, [0, -0.59, 0.075], [1, 0.65, 1.35], parts.leftLeg);
  sphere(0.17, materials.black, [0, -0.59, 0.075], [1, 0.65, 1.35], parts.rightLeg);
  box([0.19, 0.035, 0.025], materials.gold, [0, -0.53, 0.19], parts.leftLeg);
  box([0.19, 0.035, 0.025], materials.gold, [0, -0.53, 0.19], parts.rightLeg);

  // Magical chest emblem
  const emblem = mesh(new THREE.OctahedronGeometry(0.095, 1), materials.blue, [0, 1.38, 0.34]);
  emblem.rotation.z = Math.PI / 4;

  // Royal belt
  box([0.4, 0.09, 0.36], materials.dark, [0, 0.91, 0]);
  box([0.10, 0.12, 0.045], materials.gold, [0, 0.91, 0.21]);

  // Magical aura ring
  const aura = mesh(
    new THREE.TorusGeometry(0.65, 0.012, 8, 64),
    materials.purpleLight,
    [0, 0.08, 0]
  );
  aura.rotation.x = Math.PI / 2;

  // Scale for lobby
  character.scale.setScalar(1);
  let movement = "idle";

  function setMovement(action) {
    movement = action || "idle";
  }

  function update(time, delta = 0.016) {
    const moving = movement === "walk" || movement === "run";
    const speed = movement === "run" ? 12 : 7;

    if (moving) {
      parts.leftArm.rotation.x = Math.sin(time * speed) * 0.55;
      parts.rightArm.rotation.x = -Math.sin(time * speed) * 0.55;
      parts.leftLeg.rotation.x = -Math.sin(time * speed) * 0.45;
      parts.rightLeg.rotation.x = Math.sin(time * speed) * 0.45;
    } else {
      parts.leftArm.rotation.x = Math.sin(time * 1.5) * 0.035;
      parts.rightArm.rotation.x = -Math.sin(time * 1.5) * 0.035;
      parts.leftLeg.rotation.x = 0;
      parts.rightLeg.rotation.x = 0;
    }

    character.position.y = movement === "jump"
      ? Math.abs(Math.sin(time * 5)) * 1.5
      : Math.sin(time * 1.8) * 0.025;

    character.rotation.y = Math.sin(time * 0.35) * 0.035;
    aura.rotation.z = time * 0.35;
    aura.material.opacity = 0.65 + Math.sin(time * 2) * 0.2;
    aura.material.transparent = true;
    emblem.rotation.y = time * 0.8;
  }

  function dispose() {
    character.traverse((object) => {
      if (object.isMesh) object.geometry.dispose();
    });
    Object.values(materials).forEach((material) => material.dispose());
  }

  return {
    group: character,
    setMovement,
    update,
    dispose
  };
}
