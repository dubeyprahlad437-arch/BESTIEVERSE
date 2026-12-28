
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import createCharacter3D from './Character3D';

function WorldCanvas() {
  const host = useRef(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#9cc8df');
    scene.fog = new THREE.FogExp2('#b9d1d7', 0.0026);

    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 420);
    camera.position.set(0, 11, 34);
    camera.lookAt(0, 10, -28);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    el.appendChild(renderer.domElement);

    // LIGHTING
    scene.add(new THREE.HemisphereLight(0xdff4ff, 0x42583c, 2));

    const sun = new THREE.DirectionalLight(0xffe5bd, 3);
    sun.position.set(-32, 58, 28);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -75;
    sun.shadow.camera.right = 75;
    sun.shadow.camera.top = 75;
    sun.shadow.camera.bottom = -75;
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0xa9dfff, 1.25);
    fill.position.set(35, 24, -55);
    scene.add(fill);

    const castleLight = new THREE.PointLight(0xffc979, 2.1, 95);
    castleLight.position.set(0, 17, -35);
    scene.add(castleLight);

    // MATERIALS
    const mat = (color, roughness = 0.82, metalness = 0) =>
      new THREE.MeshStandardMaterial({ color, roughness, metalness });

    const grass = mat('#668d55', 1);
    const stone = mat('#c9c1af');
    const paleStone = mat('#e6dcc8');
    const roof = mat('#344e69', 0.7);
    const gold = mat('#d9b56f', 0.34, 0.5);
    const wood = mat('#69442f');
    const trunk = mat('#51392a');

    const water = new THREE.MeshPhysicalMaterial({
      color: '#35aeca',
      roughness: 0.13,
      metalness: 0.12,
      clearcoat: 1,
      clearcoatRoughness: 0.08
    });

    const glass = new THREE.MeshStandardMaterial({
      color: '#91e0fa',
      emissive: '#267eaa',
      emissiveIntensity: 0.55,
      roughness: 0.18
    });

    // HELPERS
    function box(parent, w, h, d, material, x, y, z) {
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

    function cylinder(parent, top, bottom, height, material, x, y, z, sides = 20) {
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(top, bottom, height, sides),
        material
      );
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    }

    function cone(parent, radius, height, material, x, y, z, sides = 12) {
      const mesh = new THREE.Mesh(
        new THREE.ConeGeometry(radius, height, sides),
        material
      );
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      parent.add(mesh);
      return mesh;
    }

    function sphere(parent, radius, material, x, y, z, sx = 1, sy = 1, sz = 1) {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 24, 18),
        material
      );
      mesh.position.set(x, y, z);
      mesh.scale.set(sx, sy, sz);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    }

    // KINGDOM GROUND
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(280, 280),
      grass
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.3;
    ground.receiveShadow = true;
    scene.add(ground);

    // DISTANT SNOW MOUNTAINS
    const mountainMats = [
      mat('#718d9b'),
      mat('#8fa7ad'),
      mat('#5f7d8d')
    ];

    function mountain(x, z, width, height, index) {
      const group = new THREE.Group();

      const body = new THREE.Mesh(
        new THREE.ConeGeometry(width, height, 7),
        mountainMats[index % 3]
      );
      body.position.y = height * 0.48 - 1;
      body.rotation.y = 0.22;
      body.castShadow = true;
      group.add(body);

      const snow = new THREE.Mesh(
        new THREE.ConeGeometry(width * 0.38, height * 0.25, 7),
        mat('#eaf2ed')
      );
      snow.position.y = height * 0.84;
      group.add(snow);

      group.position.set(x, -2, z);
      scene.add(group);
    }

    mountain(-92, -76, 37, 76, 0);
    mountain(-62, -91, 39, 92, 1);
    mountain(-23, -98, 43, 104, 2);
    mountain(23, -100, 42, 100, 0);
    mountain(64, -91, 39, 88, 1);
    mountain(96, -75, 35, 72, 2);

    // GREEN HILLS
    function hill(x, z, sx, sy, sz, color) {
      sphere(scene, 1, mat(color), x, sy * 0.38 - 1, z, sx, sy, sz);
    }

    hill(-76, -42, 42, 20, 32, '#4b754c');
    hill(76, -43, 43, 22, 34, '#527b4d');
    hill(-105, 4, 34, 17, 44, '#668a56');
    hill(105, 5, 36, 18, 44, '#4b7149');

    // ROYAL CASTLE
    const castle = new THREE.Group();
    castle.position.set(0, 0, -42);
    scene.add(castle);

    box(castle, 31, 17, 17, stone, 0, 8.5, 0);
    box(castle, 24, 8, 14, paleStone, 0, 20.5, -1);
    box(castle, 16, 8, 12, stone, 0, 27, -2);

    const mainRoof = cone(castle, 13, 10, roof, 0, 36, -2, 4);
    mainRoof.rotation.y = Math.PI / 4;

    cylinder(castle, 0.13, 0.13, 4, gold, 0, 42, -2, 8);
    sphere(castle, 0.48, gold, 0, 44.2, -2);

    box(castle, 5.4, 7.2, 0.65, wood, 0, 3.6, 8.7);

    const arch = new THREE.Mesh(
      new THREE.TorusGeometry(2.7, 0.34, 12, 36, Math.PI),
      gold
    );
    arch.position.set(0, 7.2, 9);
    castle.add(arch);

    for (const x of [-3.5, 3.5]) {
      cylinder(castle, 0.48, 0.58, 8.2, paleStone, x, 4.1, 8.8);
      cylinder(castle, 0.68, 0.68, 0.45, gold, x, 8.35, 8.8);
    }

    // CASTLE WINDOWS
    for (const x of [-10, -6, 6, 10]) {
      for (const y of [6, 12]) {
        box(castle, 1.8, 2.7, 0.28, glass, x, y, 8.55);
        box(castle, 2, 0.13, 0.34, gold, x, y + 1.42, 8.72);
        box(castle, 0.13, 2.8, 0.34, gold, x, y, 8.72);
      }
    }

    // CASTLE TOWERS AND FLAGS
    const flagMat = new THREE.MeshStandardMaterial({
      color: '#883b5b',
      side: THREE.DoubleSide
    });

    for (const [x, z] of [
      [-17, -10], [17, -10], [-17, 10], [17, 10]
    ]) {
      cylinder(castle, 3.05, 3.45, 22, paleStone, x, 11, z, 24);
      cylinder(castle, 3.8, 3.8, 0.75, gold, x, 20.5, z, 24);
      cone(castle, 4.6, 10, roof, x, 27, z, 12);
      cylinder(castle, 0.1, 0.1, 3.6, gold, x, 33.8, z, 8);
      sphere(castle, 0.3, gold, x, 35.8, z);

      for (let i = 0; i < 8; i++) {
        const a = i / 8 * Math.PI * 2;
        box(
          castle, 0.8, 1.35, 0.8, paleStone,
          x + Math.cos(a) * 3, 21.5, z + Math.sin(a) * 3
        );
      }

      const flag = new THREE.Mesh(
        new THREE.PlaneGeometry(2.6, 1.8),
        flagMat
      );
      flag.position.set(x + 1.45, 31, z);
      castle.add(flag);
    }

    const court = new THREE.Mesh(
      new THREE.BoxGeometry(48, 0.35, 28),
      paleStone
    );
    court.position.set(0, 0.04, 17);
    castle.add(court);

    // GRAND ROAD
    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(15, 105),
      mat('#b9a98e')
    );
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0.015, 25);
    scene.add(road);

    for (const side of [-1, 1]) {
      const trim = new THREE.Mesh(
        new THREE.PlaneGeometry(0.55, 105),
        gold
      );
      trim.rotation.x = -Math.PI / 2;
      trim.position.set(side * 7.8, 0.025, 25);
      scene.add(trim);
    }

    // VILLAGE HOUSES
    function house(x, z, scale, roofColor) {
      const group = new THREE.Group();

      box(group, 7, 5.4, 6, mat('#d9c8aa'), 0, 2.7, 0);
      box(group, 1.45, 2.7, 0.2, wood, 0, 1.35, 3.1);

      for (const wx of [-2, 2]) {
        box(group, 1.2, 1.45, 0.2, glass, wx, 3.1, 3.1);
      }

      const top = cone(group, 5.7, 4.5, mat(roofColor), 0, 7.2, 0, 4);
      top.rotation.y = Math.PI / 4;

      group.position.set(x, 0, z);
      group.scale.setScalar(scale);
      scene.add(group);
    }

    house(-29, 22, 1.05, '#805247');
    house(-43, 39, 0.9, '#4e667d');
    house(-29, 57, 0.9, '#557c69');
    house(29, 22, 1.05, '#956444');
    house(43, 39, 0.9, '#5c5965');
    house(29, 57, 0.95, '#7b5149');

    // RIVER
    const riverCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-78, 0.18, 48),
      new THREE.Vector3(-66, 0.18, 26),
      new THREE.Vector3(-55, 0.18, 2),
      new THREE.Vector3(-49, 0.18, -20),
      new THREE.Vector3(-43, 0.18, -48),
      new THREE.Vector3(-28, 0.18, -75),
      new THREE.Vector3(-20, 0.18, -105)
    ]);

    const river = new THREE.Mesh(
      new THREE.TubeGeometry(riverCurve, 190, 4.8, 20, false),
      water
    );
    scene.add(river);

    // WATERFALLS
    const waterfallMaterial = new THREE.MeshStandardMaterial({
      color: '#c8f1ff',
      emissive: '#397da3',
      emissiveIntensity: 0.28,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide
    });

    const waterfalls = [];

    for (const [x, y, z, w, h] of [
      [-35, 8, -47, 12, 18],
      [30, 7, -66, 10, 16]
    ]) {
      const fall = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h, 12, 16),
        waterfallMaterial.clone()
      );
      fall.position.set(x, y, z);
      scene.add(fall);
      waterfalls.push(fall);
    }

    // STONE BRIDGE
    const bridge = new THREE.Group();
    bridge.position.set(-50, 0.75, -9);
    bridge.rotation.y = -0.22;
    scene.add(bridge);

    box(bridge, 18, 0.8, 5.2, paleStone, 0, 0, 0);

    for (const side of [-1, 1]) {
      box(bridge, 18, 0.28, 0.28, gold, 0, 1.25, side * 2.3);

      for (let x = -8; x <= 8; x += 2.6) {
        box(bridge, 0.28, 1.25, 0.28, stone, x, 0.7, side * 2.3);
      }
    }

    // FOREST
    const trees = [];
    const leaves = [
      mat('#315d38'),
      mat('#477d45'),
      mat('#699650')
    ];

    function tree(x, z, scale = 1) {
      const group = new THREE.Group();

      cylinder(group, 0.28, 0.48, 3.6, trunk, 0, 1.8, 0, 10);

      for (let i = 0; i < 3; i++) {
        cone(
          group, 2.65 - i * 0.38, 3.9,
          leaves[i], 0, 3.4 + i * 1.4, 0, 12
        );
      }

      group.position.set(x, 0, z);
      group.scale.setScalar(scale);
      scene.add(group);
      trees.push(group);
    }

    for (let i = 0; i < 95; i++) {
      const x = (Math.random() - 0.5) * 178;
      const z = (Math.random() - 0.5) * 150;

      if (Math.abs(x) < 25 && z > -62 && z < 62) continue;
      if (x < -32 && x > -70 && z < 12 && z > -52) continue;

      tree(x, z, 0.65 + Math.random() * 0.7);
    }

    // ROCKS
    const rockMat = mat('#7c8580');

    for (let i = 0; i < 38; i++) {
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.8 + Math.random(), 1),
        rockMat
      );

      rock.position.set(
        (Math.random() - 0.5) * 160,
        0.2,
        (Math.random() - 0.5) * 140
      );
      rock.scale.y = 0.58;
      rock.rotation.set(Math.random(), Math.random(), Math.random());
      rock.castShadow = true;
      scene.add(rock);
    }

    // ROYAL LANTERNS
    const lanternMaterial = new THREE.MeshStandardMaterial({
      color: '#ffe1a5',
      emissive: '#ffb63f',
      emissiveIntensity: 1.65
    });

    const lanterns = [];

    for (const z of [-20, -5, 10, 25, 40, 55]) {
      for (const x of [-9, 9]) {
        const lamp = new THREE.Group();

        cylinder(lamp, 0.12, 0.2, 3, mat('#77838a'), 0, 1.5, 0);
        const bulb = sphere(lamp, 0.38, lanternMaterial, 0, 3.1, 0);

        lamp.position.set(x, 0, z);
        scene.add(lamp);
        lanterns.push(bulb);
      }
    }

    // CLOUDS
    const clouds = [];
    const cloudMaterial = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 1,
      transparent: true,
      opacity: 0.82
    });

    for (let i = 0; i < 12; i++) {
      const cloud = new THREE.Group();

      for (let j = 0; j < 5; j++) {
        const puff = new THREE.Mesh(
          new THREE.SphereGeometry(1.7 + Math.random() * 0.65, 16, 12),
          cloudMaterial
        );
        puff.position.set(j * 1.65, Math.random() * 0.55, 0);
        cloud.add(puff);
      }

      cloud.position.set(
        (Math.random() - 0.5) * 190,
        27 + Math.random() * 24,
        -35 - Math.random() * 110
      );

      scene.add(cloud);
      clouds.push(cloud);
    }

    // SUN
    const sunBall = new THREE.Mesh(
      new THREE.SphereGeometry(5.5, 32, 32),
      new THREE.MeshBasicMaterial({ color: '#fff0ca' })
    );
    sunBall.position.set(-72, 62, -115);
    scene.add(sunBall);

    // MAGIC PARTICLES
    const particleCount = 180;
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 95;
      particlePositions[i * 3 + 1] = Math.random() * 19 + 1;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 105 - 15;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );

    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: '#ffe6ad',
        size: 0.15,
        transparent: true,
        opacity: 0.82
      })
    );
    scene.add(particles);

    // PLAYER CHARACTER
    const character = createCharacter3D();
    character.group.position.set(0, 0, 8);
    character.group.scale.setScalar(2.05);
    character.group.rotation.y = Math.PI;
    scene.add(character.group);
    character.setMovement('idle');

    // CAMERA
    function resize() {
      const width = Math.max(el.clientWidth, 1);
      const height = Math.max(el.clientHeight, 1);

      camera.aspect = width / height;

      if (width < 620) {
        camera.fov = 58;
        camera.position.set(0, 12, 38);
        camera.lookAt(0, 11, -26);
      } else if (width < 1050) {
        camera.fov = 55;
        camera.position.set(0, 11, 36);
        camera.lookAt(0, 10, -27);
      } else {
        camera.fov = 52;
        camera.position.set(0, 11, 34);
        camera.lookAt(0, 10, -28);
      }

      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    }

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(el);

    // ANIMATION
    const clock = new THREE.Clock();
    let raf = 0;

    function animate() {
      raf = requestAnimationFrame(animate);

      const delta = Math.min(clock.getDelta(), 0.05);
      const time = clock.elapsedTime;

      character.update(time, delta);

      clouds.forEach((cloud, index) => {
        cloud.position.x += 0.32 * delta;

        if (cloud.position.x > 105) {
          cloud.position.x = -105;
        }

        cloud.position.y += Math.sin(time * 0.25 + index) * 0.001;
      });

      trees.forEach((item, index) => {
        item.rotation.z = Math.sin(time * 0.45 + index) * 0.008;
      });

      waterfalls.forEach((fall, index) => {
        fall.material.opacity =
          0.72 + Math.sin(time * 2.4 + index) * 0.06;
      });

      const positions = particleGeometry.attributes.position.array;

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] +=
          Math.sin(time * 1.15 + i) * 0.0018;
      }

      particleGeometry.attributes.position.needsUpdate = true;

      lanterns.forEach((lamp, index) => {
        lamp.scale.setScalar(1 + Math.sin(time * 2 + index) * 0.075);
      });

      renderer.render(scene, camera);
    }

    animate();

    // CLEANUP
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      character.dispose();

      scene.traverse((object) => {
        if (object.isMesh || object.isPoints) {
          object.geometry?.dispose();

          if (Array.isArray(object.material)) {
            object.material.forEach(m => m.dispose());
          } else {
            object.material?.dispose();
          }
        }
      });

      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={host}
      className="world-canvas"
      style={{
        width: '100%',
        height: '100%',
        minHeight: '100%',
        overflow: 'hidden'
      }}
      aria-label="BESTIEVERSE Royal Kingdom Lobby"
    />
  );
}

export { WorldCanvas };
export default WorldCanvas;
