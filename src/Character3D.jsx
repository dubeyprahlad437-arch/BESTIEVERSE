
import * as THREE from "three";

export default function createCharacter3D() {
  const character = new THREE.Group();

  const materials = {
    skin: new THREE.MeshStandardMaterial({ color: "#ffd5b5" }),
    shirt: new THREE.MeshStandardMaterial({ color: "#8b5cf6" }),
    hair: new THREE.MeshStandardMaterial({ color: "#29213d" }),
    pants: new THREE.MeshStandardMaterial({ color: "#302b48" }),
    eyes: new THREE.MeshStandardMaterial({ color: "#171326" }),
    shoes: new THREE.MeshStandardMaterial({ color: "#ffffff" })
  };

  function makeSphere(radius, material, position) {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 32, 24),
      material
    );

    mesh.position.set(...position);
    mesh.castShadow = true;
    character.add(mesh);

    return mesh;
  }

  function makeCapsule(radius, length, material, position) {
    const mesh = new THREE.Mesh(
      new THREE.CapsuleGeometry(radius, length, 6, 12),
      material
    );

    mesh.position.set(...position);
    mesh.castShadow = true;
    character.add(mesh);

    return mesh;
  }

  // Head
  makeSphere(0.38, materials.skin, [0, 2, 0]);

  // Hair
  makeSphere(0.39, materials.hair, [0, 2.22, -0.04]);

  // Eyes
  makeSphere(0.045, materials.eyes, [-0.13, 2.02, 0.34]);
  makeSphere(0.045, materials.eyes, [0.13, 2.02, 0.34]);

  // Smile
  const smile = new THREE.Mesh(
    new THREE.TorusGeometry(0.075, 0.012, 8, 20, Math.PI),
    materials.eyes
  );
  smile.position.set(0, 1.88, 0.355);
  smile.rotation.z = Math.PI;
  character.add(smile);

  // Body
  makeCapsule(0.35, 0.65, materials.shirt, [0, 1.15, 0]);

  // Neck
  makeCapsule(0.12, 0.12, materials.skin, [0, 1.62, 0]);

  // Arms
  const leftArm = makeCapsule(0.11, 0.55, materials.skin, [-0.48, 1.2, 0]);
  const rightArm = makeCapsule(0.11, 0.55, materials.skin, [0.48, 1.2, 0]);

  // Legs
  const leftLeg = makeCapsule(0.13, 0.55, materials.pants, [-0.17, 0.42, 0]);
  const rightLeg = makeCapsule(0.13, 0.55, materials.pants, [0.17, 0.42, 0]);

  // Shoes
  makeSphere(0.16, materials.shoes, [-0.17, 0.08, 0.08]);
  makeSphere(0.16, materials.shoes, [0.17, 0.08, 0.08]);

  let movement = "idle";

  function setMovement(action) {
    movement = action;
  }

  function update(time, delta = 0.016) {
    const speed = movement === "run" ? 12 : 7;
    const moving = movement === "walk" || movement === "run";

    if (moving) {
      leftArm.rotation.z = Math.sin(time * speed) * 0.5;
      rightArm.rotation.z = -Math.sin(time * speed) * 0.5;

      leftLeg.rotation.z = -Math.sin(time * speed) * 0.45;
      rightLeg.rotation.z = Math.sin(time * speed) * 0.45;
    } else {
      leftArm.rotation.z = 0;
      rightArm.rotation.z = 0;
      leftLeg.rotation.z = 0;
      rightLeg.rotation.z = 0;
    }

    if (movement === "jump") {
      character.position.y = Math.abs(Math.sin(time * 5)) * 1.5;
    } else {
      character.position.y = Math.sin(time * 2) * 0.035;
    }
  }

  function dispose() {
    character.traverse((object) => {
      if (object.isMesh) {
        object.geometry.dispose();
      }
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
