```jsx
export default function WorldCanvas() {
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import createCharacter3D from './Character3D';

export default function WorldCanvas() {
  const host = useRef(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#9fc9e9');
    scene.fog = new THREE.Fog('#b9d5df', 55, 155);

    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 300);
    camera.position.set(0, 8, 20);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    el.appendChild(renderer.domElement);

    // LIGHTING
    scene.add(new THREE.HemisphereLight(0xdff2ff, 0x65734d, 2.1));

    const sun = new THREE.DirectionalLight(0xffedcf, 3);
    sun.position.set(-35, 55, 25);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -55;
    sun.shadow.camera.right = 55;
    sun.shadow.camera.top = 55;
    sun.shadow.camera.bottom = -55;
    scene.add(sun);

    // MATERIALS
    const grassMat = new THREE.MeshStandardMaterial({
      color: '#628d4b',
      roughness: 1
    });

    const darkGrassMat = new THREE.MeshStandardMaterial({
      color: '#426c3d',
      roughness: 1
    });

    const stoneMat = new THREE.MeshStandardMaterial({
      color: '#c7c0ad',
      roughness: 0.9
    });

    const roofMat = new THREE.MeshStandardMaterial({
      color: '#536d80',
      roughness: 0.8
    });

    const woodMat = new THREE.MeshStandardMaterial({
      color: '#765039',
      roughness: 0.9
    });

    const waterMat = new THREE.MeshStandardMaterial({
      color: '#58b9d5',
      roughness: 0.2,
      metalness: 0.15,
      transparent: true,
      opacity: 0.82
    });

    // MAIN LAND
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(240, 240),
      grassMat
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.15;
    ground.receiveShadow = true;
    scene.add(ground);

    // DISTANT HILLS
    function addHill(x, y, z, sx, sy, sz, material = darkGrassMat) {
      const hill = new THREE.Mesh(
        new THREE.SphereGeometry(1, 20, 16),
        material
      );

      hill.position.set(x, y, z);
      hill.scale.set(sx, sy, sz);
      hill.receiveShadow = true;
      hill.castShadow = true;
      scene.add(hill);
      return hill;
    }

    addHill(-48, 2, -48, 35, 15, 25);
    addHill(45, 1, -55, 38, 17, 28);
    addHill(-75, 0, 5, 30, 14, 35);
    addHill(75, 1, 12, 32, 16, 30);

    // MOUNTAINS
    const mountainMat = new THREE.MeshStandardMaterial({
      color: '#788b91',
      roughness: 1
    });

    const snowMat = new THREE.MeshStandardMaterial({
      color: '#e9eeee',
      roughness: 0.9
    });

    function addMountain(x, z, height, width) {
      const mountain = new THREE.Mesh(
        new THREE.ConeGeometry(width, height, 7),
        mountainMat
      );

      mountain.position.set(x, height / 2 - 2, z);
      mountain.castShadow = true;
      mountain.receiveShadow = true;
      scene.add(mountain);

      const snow = new THREE.Mesh(
        new THREE.ConeGeometry(width * 0.35, height * 0.27, 7),
        snowMat
      );

      snow.position.set(
        x,
        height * 0.83 - 2,
        z
      );

      scene.add(snow);
    }

    addMountain(-55, -85, 48, 23);
    addMountain(-20, -100, 62, 27);
    addMountain(18, -95, 53, 25);
    addMountain(55, -82, 45, 23);
    addMountain(85, -60, 38, 20);

    // CASTLE
    const castle = new THREE.Group();
    castle.position.set(0, 0, -28);
    scene.add(castle);

    function addBox(parent, w, h, d, material, x, y, z) {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        material
      );

      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    }

    // Castle main building
    addBox(castle, 16, 9, 10, stoneMat, 0, 4.5, 0);

    // Central upper building
    addBox(castle, 9, 6, 8, stoneMat, 0, 11, -0.5);

    // Front entrance
    const entrance = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 4, 0.4),
      new THREE.MeshStandardMaterial({ color: '#493b35' })
    );

    entrance.position.set(0, 2, 5.15);
    castle.add(entrance);

    // Castle windows
    const windowMat = new THREE.MeshStandardMaterial({
      color: '#91d9ef',
      emissive: '#315b70',
      emissiveIntensity: 0.35
    });

    for (const x of [-5.5, -2.8, 2.8, 5.5]) {
      const windowMesh = new THREE.Mesh(
        new THREE.BoxGeometry(1, 2, 0.2),
        windowMat
      );

      windowMesh.position.set(x, 5, 5.12);
      castle.add(windowMesh);
    }

    // Towers
    for (const [x, z] of [
      [-9, -6],
      [9, -6],
      [-9, 6],
      [9, 6]
    ]) {
      const tower = new THREE.Mesh(
        new THREE.CylinderGeometry(1.7, 2, 12, 12),
        stoneMat
      );

      tower.position.set(x, 6, z);
      tower.castShadow = true;
      tower.receiveShadow = true;
      castle.add(tower);

      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(2.4, 4.5, 12),
        roofMat
      );

      roof.position.set(x, 14.1, z);
      roof.castShadow = true;
      castle.add(roof);

      const flagPole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.07, 0.07, 3, 6),
        woodMat
      );

      flagPole.position.set(x, 18, z);
      castle.add(flagPole);

      const flag = new THREE.Mesh(
        new THREE.PlaneGeometry(1.5, 0.8),
        new THREE.MeshStandardMaterial({
          color: '#9b3441',
          side: THREE.DoubleSide
        })
      );

      flag.position.set(x + 0.7, 18.4, z);
      castle.add(flag);
    }

    // Castle courtyard
    const courtyard = new THREE.Mesh(
      new THREE.BoxGeometry(25, 0.3, 15),
      stoneMat
    );

    courtyard.position.set(0, 0.05, 12);
    courtyard.receiveShadow = true;
    castle.add(courtyard);

    // ROAD TO CASTLE
    const roadMat = new THREE.MeshStandardMaterial({
      color: '#b7a88b',
      roughness: 1
    });

    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(7, 35),
      roadMat
    );

    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0.02, -1);
    road.receiveShadow = true;
    scene.add(road);

    // RIVER
    function createRiver() {
      const points = [
        new THREE.Vector3(-42, 0.08, 30),
        new THREE.Vector3(-30, 0.08, 15),
        new THREE.Vector3(-25, 0.08, -5),
        new THREE.Vector3(-31, 0.08, -28),
        new THREE.Vector3(-25, 0.08, -48),
        new THREE.Vector3(-15, 0.08, -68)
      ];

      const curve = new THREE.CatmullRomCurve3(points);
      const vertices = [];
      const indices = [];
      const segments = 100;
      const halfWidth = 3.5;

      for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const p = curve.getPoint(t);
        const tangent = curve.getTangent(t);
        const side = new THREE.Vector3(
          -tangent.z,
          0,
          tangent.x
        ).normalize();

        const left = p.clone().addScaledVector(side, halfWidth);
        const right = p.clone().addScaledVector(side, -halfWidth);

        vertices.push(left.x, left.y, left.z);
        vertices.push(right.x, right.y, right.z);

        if (i < segments) {
          const a = i * 2;
          indices.push(a, a + 1, a + 2);
          indices.push(a + 1, a + 3, a + 2);
        }
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(vertices, 3)
      );
      geometry.setIndex(indices);
      geometry.computeVertexNormals();

      const river = new THREE.Mesh(geometry, waterMat);
      river.material.side = THREE.DoubleSide;
      scene.add(river);
    }

    createRiver();

    // WATERFALL
    const waterfall = new THREE.Mesh(
      new THREE.PlaneGeometry(9, 13),
      new THREE.MeshStandardMaterial({
        color: '#8de7f3',
        transparent: true,
        opacity: 0.72,
        roughness: 0.15,
        side: THREE.DoubleSide
      })
    );

    waterfall.position.set(-25, 6.5, -48);
    waterfall.rotation.y = -0.35;
    scene.add(waterfall);

    // BRIDGE
    const bridge = new THREE.Group();
    bridge.position.set(-27, 0.45, -9);
    bridge.rotation.y = -0.2;
    scene.add(bridge);

    addBox(bridge, 11, 0.45, 3, woodMat, 0, 0, 0);

    for (const side of [-1, 1]) {
      addBox(bridge, 11, 0.2, 0.25, stoneMat, 0, 0.8, side * 1.5);

      for (let i = -4; i <= 4; i += 2) {
        addBox(
          bridge,
          0.25,
          1.1,
          0.25,
          woodMat,
          i,
          0.65,
          side * 1.5
        );
      }
    }

    // TREES
    const trunkMat = new THREE.MeshStandardMaterial({
      color: '#64442d',
      roughness: 1
    });

    const leafMats = [
      new THREE.MeshStandardMaterial({ color: '#315d37' }),
      new THREE.MeshStandardMaterial({ color: '#477c42' }),
      new THREE.MeshStandardMaterial({ color: '#6b914d' })
    ];

    const trees = [];

    function addTree(x, z, scale = 1) {
      const tree = new THREE.Group();

      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.25, 0.4, 3, 7),
        trunkMat
      );

      trunk.position.y = 1.5;
      trunk.castShadow = true;
      tree.add(trunk);

      for (let i = 0; i < 3; i++) {
        const leaves = new THREE.Mesh(
          new THREE.ConeGeometry(1.7 - i * 0.2, 2.8, 8),
          leafMats[i]
        );

        leaves.position.y = 3.1 + i * 1.3;
        leaves.castShadow = true;
        tree.add(leaves);
      }

      tree.position.set(x, 0, z);
      tree.scale.setScalar(scale);
      scene.add(tree);
      trees.push(tree);
    }

    // Forest areas, leaving central road open
    for (let i = 0; i < 100; i++) {
      let x = (Math.random() - 0.5) * 110;
      let z = (Math.random() - 0.5) * 115;

      if (Math.abs(x) < 9 && z > -42 && z < 20) {
        x += x < 0 ? -13 : 13;
      }

      if (x > -35 && x < -18 && z > -20 && z < 0) {
        continue;
      }

      addTree(
        x,
        z,
        0.7 + Math.random() * 0.7
      );
    }

    // SMALL STONE LAMPS
    const lampMat = new THREE.MeshStandardMaterial({
      color: '#d9c7a3',
      roughness: 0.8
    });

    const lampLightMat = new THREE.MeshStandardMaterial({
      color: '#ffe8a6',
      emissive: '#ffb94d',
      emissiveIntensity: 1.5
    });

    for (const z of [-15, -8, 0, 8, 16]) {
      for (const x of [-5, 5]) {
        const lamp = new THREE.Group();

        const base = new THREE.Mesh(
          new THREE.CylinderGeometry(0.35, 0.5, 1.5, 8),
          lampMat
        );

        base.position.y = 0.75;
        lamp.add(base);

        const light = new THREE.Mesh(
          new THREE.SphereGeometry(0.28, 12, 12),
          lampLightMat
        );

        light.position.y = 1.7;
        lamp.add(light);

        lamp.position.set(x, 0, z);
        scene.add(lamp);
      }
    }

    // CHARACTER
    const character = createCharacter3D();
    character.group.position.set(0, 0, 8);
    character.group.scale.setScalar(0.85);
    scene.add(character.group);

    // CLOUDS
    const cloudMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.85
    });

    const clouds = [];

    for (let i = 0; i < 12; i++) {
      const cloud = new THREE.Group();

      for (let j = 0; j < 4; j++) {
        const puff = new THREE.Mesh(
          new THREE.SphereGeometry(1.5, 12, 10),
          cloudMat
        );

        puff.position.set(j * 1.4, Math.random() * 0.4, 0);
        cloud.add(puff);
      }

      cloud.position.set(
        (Math.random() - 0.5) * 120,
        18 + Math.random() * 18,
        -25 - Math.random() * 75
      );

      cloud.scale.setScalar(0.7 + Math.random() * 0.8);
      scene.add(cloud);
      clouds.push(cloud);
    }

    // DISTANT BIRDS
    const birds = [];

    for (let i = 0; i < 7; i++) {
      const bird = new THREE.Group();

      const body = new THREE.Mesh(
        new THREE.SphereGeometry(0.12, 8, 8),
        new THREE.MeshStandardMaterial({ color: '#35434a' })
      );

      bird.add(body);
      bird.position.set(
        Math.random() * 60 - 30,
        17 + Math.random() * 12,
        -30 - Math.random() * 50
      );

      scene.add(bird);
      birds.push(bird);
    }

    // KEYBOARD CONTROLS
    const keys = {};

    const onKeyDown = (event) => {
      const key = event.key.toLowerCase();

      if (
        ['w', 'a', 's', 'd', 'arrowup', 'arrowdown',
          'arrowleft', 'arrowright', ' '].includes(key)
      ) {
        event.preventDefault();
      }

      keys[key] = true;
    };

    const onKeyUp = (event) => {
      keys[event.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    const movement = new THREE.Vector3();
    const cameraTarget = new THREE.Vector3();
    const cameraDesired = new THREE.Vector3();

    let jumpHeight = 0;
    let jumpVelocity = 0;
    let isJumping = false;

    // RESIZE
    const resize = () => {
      const width = el.clientWidth || window.innerWidth;
      const height = el.clientHeight || window.innerHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(el);

    // GAME LOOP
    const clock = new THREE.Clock();
    let raf;

    const animate = () => {
      raf = requestAnimationFrame(animate);

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      movement.set(0, 0, 0);

      if (keys['w'] || keys['arrowup']) movement.z -= 1;
      if (keys['s'] || keys['arrowdown']) movement.z += 1;
      if (keys['a'] || keys['arrowleft']) movement.x -= 1;
      if (keys['d'] || keys['arrowright']) movement.x += 1;

      const isMoving = movement.lengthSq() > 0;
      const isRunning = keys['shift'];

      if (isMoving) {
        movement.normalize();

        const speed = isRunning ? 9 : 4.5;

        character.group.position.x += movement.x * speed * delta;
        character.group.position.z += movement.z * speed * delta;

        character.group.rotation.y = Math.atan2(
          movement.x,
          movement.z
        );

        if (!isJumping) {
          character.setMovement(isRunning ? 'run' : 'walk');
        }
      } else if (!isJumping) {
        character.setMovement('idle');
      }

      // WORLD BOUNDARIES
      character.group.position.x = THREE.MathUtils.clamp(
        character.group.position.x,
        -48,
        48
      );

      character.group.position.z = THREE.MathUtils.clamp(
        character.group.position.z,
        -75,
        35
      );

      // JUMP
      if (keys[' '] && !isJumping) {
        isJumping = true;
        jumpVelocity = 6;
        character.setMovement('jump');
      }

      if (isJumping) {
        jumpHeight += jumpVelocity * delta;
        jumpVelocity -= 16 * delta;

        if (jumpHeight <= 0) {
          jumpHeight = 0;
          isJumping = false;
        }
      }

      character.group.position.y = jumpHeight;
      character.update(elapsed, delta);

      // CAMERA FOLLOW
      cameraTarget.set(
        character.group.position.x,
        1.5,
        character.group.position.z - 3
      );

      cameraDesired.set(
        character.group.position.x,
        8,
        character.group.position.z + 14
      );

      camera.position.lerp(
        cameraDesired,
        Math.min(delta * 3.5, 1)
      );

      camera.lookAt(cameraTarget);

      // ENVIRONMENT ANIMATIONS
      clouds.forEach((cloud) => {
        cloud.position.x += 0.45 * delta;

        if (cloud.position.x > 70) {
          cloud.position.x = -70;
        }
      });

      trees.forEach((tree, i) => {
        tree.rotation.z = Math.sin(elapsed * 0.8 + i) * 0.018;
      });

      birds.forEach((bird, i) => {
        bird.position.x += (1 + i * 0.08) * delta;

        bird.position.y += Math.sin(elapsed * 2 + i) * 0.006;

        if (bird.position.x > 45) {
          bird.position.x = -45;
        }
      });

      waterfall.position.y = 6.5 + Math.sin(elapsed * 2) * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    // CLEANUP
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();

      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);

      character.dispose();

      scene.traverse((object) => {
        if (object.isMesh || object.isPoints) {
          object.geometry?.dispose();
          if (Array.isArray(object.material)) {
            object.material.forEach((material) => material.dispose());
          } else {
            object.material?.dispose();
          }
        }
      });

      renderer.dispose();
      el.innerHTML = '';
    };
  }, []);

  return (
    <div
      className="world-canvas"
      ref={host}
      aria-label="BESTIEVERSE Realistic Fantasy Kingdom"
    />
  );
}
}
```
