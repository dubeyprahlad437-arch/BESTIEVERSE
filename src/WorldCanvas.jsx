import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import createCharacter3D from './Character3D';

function WorldCanvas() {
  const host = useRef(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#9bc8e5');
    scene.fog = new THREE.Fog('#b7d3d9', 65, 180);

    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 300);
    camera.position.set(0, 9, 22);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    el.appendChild(renderer.domElement);

    // LIGHTS
    scene.add(new THREE.HemisphereLight(0xdff3ff, 0x526344, 2));

    const sun = new THREE.DirectionalLight(0xffedcf, 3);
    sun.position.set(-30, 50, 25);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -60;
    sun.shadow.camera.right = 60;
    sun.shadow.camera.top = 60;
    sun.shadow.camera.bottom = -60;
    scene.add(sun);

    // MATERIALS
    const grass = new THREE.MeshStandardMaterial({
      color: '#668d4d',
      roughness: 1
    });

    const stone = new THREE.MeshStandardMaterial({
      color: '#c9c2ae',
      roughness: 0.9
    });

    const roofMat = new THREE.MeshStandardMaterial({
      color: '#526d82',
      roughness: 0.8
    });

    const trunkMat = new THREE.MeshStandardMaterial({
      color: '#68462e'
    });

    const leaves = [
      new THREE.MeshStandardMaterial({ color: '#315d36' }),
      new THREE.MeshStandardMaterial({ color: '#477b42' }),
      new THREE.MeshStandardMaterial({ color: '#6b914e' })
    ];

    // GROUND
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(220, 220),
      grass
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // HILLS
    function hill(x, z, sx, sy, sz, color) {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(1, 20, 16),
        new THREE.MeshStandardMaterial({ color, roughness: 1 })
      );
      mesh.position.set(x, sy * 0.55, z);
      mesh.scale.set(sx, sy, sz);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
    }

    hill(-48, -42, 30, 13, 24, '#527d49');
    hill(48, -48, 34, 15, 25, '#547d48');
    hill(-72, 10, 28, 12, 30, '#426d42');
    hill(75, 15, 30, 15, 32, '#527c47');

    // MOUNTAINS
    function mountain(x, z, h, w) {
      const mesh = new THREE.Mesh(
        new THREE.ConeGeometry(w, h, 7),
        new THREE.MeshStandardMaterial({
          color: '#778b91',
          roughness: 1
        })
      );
      mesh.position.set(x, h / 2 - 2, z);
      mesh.castShadow = true;
      scene.add(mesh);

      const snow = new THREE.Mesh(
        new THREE.ConeGeometry(w * 0.32, h * 0.24, 7),
        new THREE.MeshStandardMaterial({ color: '#e8eeee' })
      );
      snow.position.set(x, h * 0.84 - 2, z);
      scene.add(snow);
    }

    mountain(-55, -95, 48, 23);
    mountain(-20, -105, 60, 28);
    mountain(20, -100, 53, 25);
    mountain(58, -88, 45, 22);
    mountain(90, -65, 38, 20);

    // CASTLE
    const castle = new THREE.Group();
    castle.position.set(0, 0, -30);
    scene.add(castle);

    function box(parent, w, h, d, mat, x, y, z) {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        mat
      );
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    }

    box(castle, 16, 9, 11, stone, 0, 4.5, 0);
    box(castle, 9, 6, 8, stone, 0, 11, -1);

    // Entrance
    box(
      castle,
      2.6, 4.2, 0.3,
      new THREE.MeshStandardMaterial({ color: '#49392f' }),
      0, 2.1, 5.6
    );

    // Windows
    const glass = new THREE.MeshStandardMaterial({
      color: '#8ed7ed',
      emissive: '#286078',
      emissiveIntensity: 0.4
    });

    for (const x of [-5, -2.5, 2.5, 5]) {
      box(castle, 0.9, 1.8, 0.2, glass, x, 5, 5.58);
    }

    // Towers
    for (const [x, z] of [
      [-9, -6], [9, -6], [-9, 6], [9, 6]
    ]) {
      const tower = new THREE.Mesh(
        new THREE.CylinderGeometry(1.7, 2, 12, 12),
        stone
      );
      tower.position.set(x, 6, z);
      tower.castShadow = true;
      castle.add(tower);

      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(2.5, 4.5, 12),
        roofMat
      );
      roof.position.set(x, 14.2, z);
      roof.castShadow = true;
      castle.add(roof);

      const flagPole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.06, 3, 6),
        trunkMat
      );
      flagPole.position.set(x, 18, z);
      castle.add(flagPole);

      const flag = new THREE.Mesh(
        new THREE.PlaneGeometry(1.5, 0.8),
        new THREE.MeshStandardMaterial({
          color: '#a23e43',
          side: THREE.DoubleSide
        })
      );
      flag.position.set(x + 0.7, 18.5, z);
      castle.add(flag);
    }

    // COURTYARD
    const courtyard = new THREE.Mesh(
      new THREE.BoxGeometry(25, 0.3, 15),
      stone
    );
    courtyard.position.set(0, 0.05, 12);
    courtyard.receiveShadow = true;
    castle.add(courtyard);

    // ROAD
    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(7, 42),
      new THREE.MeshStandardMaterial({ color: '#b7a98c' })
    );
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0.03, -2);
    scene.add(road);

    // RIVER
    const riverPoints = [
      new THREE.Vector3(-42, 0.08, 35),
      new THREE.Vector3(-30, 0.08, 15),
      new THREE.Vector3(-25, 0.08, -8),
      new THREE.Vector3(-32, 0.08, -30),
      new THREE.Vector3(-24, 0.08, -55),
      new THREE.Vector3(-15, 0.08, -75)
    ];

    const riverCurve = new THREE.CatmullRomCurve3(riverPoints);

    const river = new THREE.Mesh(
      new THREE.TubeGeometry(riverCurve, 100, 3, 8, false),
      new THREE.MeshStandardMaterial({
        color: '#54b7d2',
        roughness: 0.18,
        metalness: 0.1
      })
    );
    scene.add(river);

    // WATERFALL
    const waterfall = new THREE.Mesh(
      new THREE.PlaneGeometry(9, 13),
      new THREE.MeshStandardMaterial({
        color: '#8de7f3',
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide
      })
    );
    waterfall.position.set(-25, 6.5, -48);
    scene.add(waterfall);

    // BRIDGE
    const bridge = new THREE.Group();
    bridge.position.set(-27, 0.4, -10);
    bridge.rotation.y = -0.2;
    scene.add(bridge);

    box(bridge, 11, 0.4, 3, trunkMat, 0, 0, 0);

    for (const side of [-1, 1]) {
      box(bridge, 11, 0.2, 0.2, stone, 0, 0.8, side * 1.5);

      for (let i = -4; i <= 4; i += 2) {
        box(bridge, 0.2, 1, 0.2, trunkMat, i, 0.6, side * 1.5);
      }
    }

    // TREES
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
        const crown = new THREE.Mesh(
          new THREE.ConeGeometry(1.7 - i * 0.2, 2.8, 8),
          leaves[i]
        );
        crown.position.y = 3.1 + i * 1.25;
        crown.castShadow = true;
        tree.add(crown);
      }

      tree.position.set(x, 0, z);
      tree.scale.setScalar(scale);
      scene.add(tree);
      trees.push(tree);
    }

    for (let i = 0; i < 85; i++) {
      let x = (Math.random() - 0.5) * 110;
      const z = (Math.random() - 0.5) * 115;

      if (Math.abs(x) < 9 && z > -45 && z < 20) {
        x += x < 0 ? -14 : 14;
      }

      addTree(x, z, 0.7 + Math.random() * 0.6);
    }

    // LAMPS
    const lampMat = new THREE.MeshStandardMaterial({
      color: '#ffe6a6',
      emissive: '#ffb94d',
      emissiveIntensity: 1.3
    });

    for (const z of [-15, -7, 1, 9, 17]) {
      for (const x of [-5, 5]) {
        const lamp = new THREE.Group();

        const base = new THREE.Mesh(
          new THREE.CylinderGeometry(0.3, 0.45, 1.4, 8),
          stone
        );
        base.position.y = 0.7;
        lamp.add(base);

        const glow = new THREE.Mesh(
          new THREE.SphereGeometry(0.25, 12, 12),
          lampMat
        );
        glow.position.y = 1.5;
        lamp.add(glow);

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
    const clouds = [];
    const cloudMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.85
    });

    for (let i = 0; i < 10; i++) {
      const cloud = new THREE.Group();

      for (let j = 0; j < 4; j++) {
        const puff = new THREE.Mesh(
          new THREE.SphereGeometry(1.4, 10, 8),
          cloudMat
        );
        puff.position.set(j * 1.3, Math.random() * 0.4, 0);
        cloud.add(puff);
      }

      cloud.position.set(
        (Math.random() - 0.5) * 110,
        18 + Math.random() * 15,
        -25 - Math.random() * 75
      );

      scene.add(cloud);
      clouds.push(cloud);
    }

    // CONTROLS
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
      const w = el.clientWidth || window.innerWidth;
      const h = el.clientHeight || window.innerHeight;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(el);

    // ANIMATION
    const clock = new THREE.Clock();
    let raf;

    function animate() {
      raf = requestAnimationFrame(animate);

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      movement.set(0, 0, 0);

      if (keys.w || keys.arrowup) movement.z -= 1;
      if (keys.s || keys.arrowdown) movement.z += 1;
      if (keys.a || keys.arrowleft) movement.x -= 1;
      if (keys.d || keys.arrowright) movement.x += 1;

      const moving = movement.lengthSq() > 0;
      const running = keys.shift;

      if (moving) {
        movement.normalize();

        const speed = running ? 9 : 4.5;

        character.group.position.x += movement.x * speed * delta;
        character.group.position.z += movement.z * speed * delta;

        character.group.rotation.y = Math.atan2(
          movement.x,
          movement.z
        );

        if (!isJumping) {
          character.setMovement(running ? 'run' : 'walk');
        }
      } else if (!isJumping) {
        character.setMovement('idle');
      }

      character.group.position.x = THREE.MathUtils.clamp(
        character.group.position.x, -48, 48
      );

      character.group.position.z = THREE.MathUtils.clamp(
        character.group.position.z, -75, 35
      );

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

      clouds.forEach((cloud) => {
        cloud.position.x += 0.4 * delta;
        if (cloud.position.x > 65) cloud.position.x = -65;
      });

      trees.forEach((tree, i) => {
        tree.rotation.z = Math.sin(elapsed + i) * 0.015;
      });

      waterfall.position.y = 6.5 + Math.sin(elapsed * 2) * 0.08;

      renderer.render(scene, camera);
    }

    animate();

    // CLEANUP
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();

      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);

      character.dispose();

      scene.traverse((obj) => {
        if (obj.isMesh) {
          obj.geometry?.dispose();

          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });

      renderer.dispose();
      renderer.domElement.remove();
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

export { WorldCanvas };
export default WorldCanvas;
