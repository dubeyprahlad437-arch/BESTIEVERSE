
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import createCharacter3D from './Character3D';

function WorldCanvas() {
  const host = useRef(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#91b9d2');
    scene.fog = new THREE.Fog('#b6cbd0', 65, 190);

    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 300);
    camera.position.set(0, 6.5, 22);
    camera.lookAt(0, 3, -8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;

    el.appendChild(renderer.domElement);

    // LIGHTING
    scene.add(new THREE.HemisphereLight(0xdaf1ff, 0x425c39, 2.0));

    const sun = new THREE.DirectionalLight(0xffe5bb, 3.4);
    sun.position.set(-35, 55, 25);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -65;
    sun.shadow.camera.right = 65;
    sun.shadow.camera.top = 65;
    sun.shadow.camera.bottom = -65;
    sun.shadow.bias = -0.0002;
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0xa8d9ff, 1.1);
    fill.position.set(35, 20, -40);
    scene.add(fill);

    const warmLight = new THREE.PointLight(0xffc879, 1.2, 45);
    warmLight.position.set(0, 12, -17);
    scene.add(warmLight);

    // MATERIALS
    const mat = (color, roughness = 0.85, metalness = 0) =>
      new THREE.MeshStandardMaterial({
        color,
        roughness,
        metalness
      });

    const grassMat = mat('#658e50', 1);
    const stoneMat = mat('#c6bba5');
    const darkStone = mat('#737b7c');
    const roofMat = mat('#435b73');
    const woodMat = mat('#67442c');
    const goldMat = mat('#d8b56d', 0.35, 0.55);
    const glassMat = new THREE.MeshStandardMaterial({
      color: '#80c9e7',
      emissive: '#246b91',
      emissiveIntensity: 0.7,
      roughness: 0.2,
      metalness: 0.15
    });

    // HELPERS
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

    function addCylinder(parent, radiusTop, radiusBottom, height, material, x, y, z, sides = 16) {
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(radiusTop, radiusBottom, height, sides),
        material
      );
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    }

    function addSphere(parent, radius, material, x, y, z, sx = 1, sy = 1, sz = 1) {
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

    // GROUND
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(220, 220),
      grassMat
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.2;
    ground.receiveShadow = true;
    scene.add(ground);

    // DISTANT LANDSCAPE
    const hillMats = [
      mat('#456b4c'),
      mat('#567e53'),
      mat('#6c8e59')
    ];

    function addHill(x, z, sx, sy, sz, material) {
      const hill = addSphere(
        scene, 1, material,
        x, sy * 0.42 - 1,
        z, sx, sy, sz
      );
    }

    addHill(-62, -43, 38, 19, 28, hillMats[0]);
    addHill(62, -48, 42, 22, 30, hillMats[1]);
    addHill(-82, 2, 30, 16, 38, hillMats[2]);
    addHill(83, 4, 34, 18, 38, hillMats[0]);

    // MOUNTAINS
    function addMountain(x, z, width, height) {
      const group = new THREE.Group();

      const rock = new THREE.Mesh(
        new THREE.ConeGeometry(width, height, 8),
        mat('#647c88')
      );
      rock.position.y = height / 2;
      rock.castShadow = true;
      group.add(rock);

      const snow = new THREE.Mesh(
        new THREE.ConeGeometry(width * 0.38, height * 0.3, 8),
        mat('#f0f4f2')
      );
      snow.position.y = height * 0.86;
      group.add(snow);

      group.position.set(x, -2, z);
      scene.add(group);
    }

    addMountain(-90, -95, 29, 67);
    addMountain(-53, -105, 34, 83);
    addMountain(-5, -115, 38, 94);
    addMountain(47, -105, 33, 80);
    addMountain(90, -95, 29, 65);

    // MAIN CASTLE
    const castle = new THREE.Group();
    castle.position.set(0, 0, -32);
    scene.add(castle);

    addBox(castle, 25, 15, 15, stoneMat, 0, 7.5, 0);
    addBox(castle, 18, 8, 13, stoneMat, 0, 18.5, -1);

    // Main roof
    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(12, 9, 4),
      roofMat
    );
    roof.rotation.y = Math.PI / 4;
    roof.position.set(0, 26.5, -1);
    roof.castShadow = true;
    castle.add(roof);

    // Roof golden detail
    addCylinder(castle, 0.12, 0.12, 3, goldMat, 0, 32, -1, 8);
    addSphere(castle, 0.45, goldMat, 0, 33.6, -1);

    // Entrance
    addBox(castle, 4.6, 6, 0.8, woodMat, 0, 3, 7.65);

    const arch = new THREE.Mesh(
      new THREE.TorusGeometry(2.3, 0.3, 12, 32, Math.PI),
      goldMat
    );
    arch.position.set(0, 5.9, 8.1);
    castle.add(arch);

    // Windows
    for (const x of [-9, -5, 5, 9]) {
      for (const y of [5, 11]) {
        addBox(castle, 1.6, 2.5, 0.3, glassMat, x, y, 7.66);
        addBox(castle, 1.8, 0.16, 0.35, goldMat, x, y + 1.3, 7.8);
        addBox(castle, 0.12, 2.5, 0.25, goldMat, x, y, 7.85);
      }
    }

    // Tower details
    for (const [x, z] of [
      [-14, -9], [14, -9], [-14, 9], [14, 9]
    ]) {
      addCylinder(castle, 2.7, 3.1, 20, stoneMat, x, 10, z, 20);

      const towerRoof = new THREE.Mesh(
        new THREE.ConeGeometry(3.8, 8, 16),
        roofMat
      );
      towerRoof.position.set(x, 24, z);
      towerRoof.castShadow = true;
      castle.add(towerRoof);

      addCylinder(castle, 0.09, 0.09, 4, goldMat, x, 30, z, 8);

      const flag = new THREE.Mesh(
        new THREE.PlaneGeometry(2.5, 1.5),
        new THREE.MeshStandardMaterial({
          color: '#9b3e51',
          side: THREE.DoubleSide,
          roughness: 0.7
        })
      );
      flag.position.set(x + 1.2, 30, z);
      castle.add(flag);

      // Battlements
      for (let i = 0; i < 5; i++) {
        addBox(
          castle, 0.65, 1.25, 0.8,
          stoneMat,
          x - 1.7 + i * 0.85,
          20.4, z
        );
      }
    }

    // Courtyard
    const courtyard = new THREE.Mesh(
      new THREE.BoxGeometry(43, 0.3, 24),
      stoneMat
    );
    courtyard.position.set(0, 0.02, 17);
    courtyard.receiveShadow = true;
    castle.add(courtyard);

    // GRAND PATH
    const pathMat = mat('#b7a68a');

    const path = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 75),
      pathMat
    );
    path.rotation.x = -Math.PI / 2;
    path.position.set(0, 0.01, 17);
    scene.add(path);

    // Path borders
    for (const side of [-1, 1]) {
      const border = new THREE.Mesh(
        new THREE.PlaneGeometry(1, 75),
        mat('#897c68')
      );
      border.rotation.x = -Math.PI / 2;
      border.position.set(side * 6.5, 0.025, 17);
      scene.add(border);
    }

    // RIVER
    const riverPoints = [
      new THREE.Vector3(-68, 0.2, 45),
      new THREE.Vector3(-54, 0.2, 20),
      new THREE.Vector3(-45, 0.2, -7),
      new THREE.Vector3(-50, 0.2, -34),
      new THREE.Vector3(-34, 0.2, -66),
      new THREE.Vector3(-20, 0.2, -95)
    ];

    const riverCurve = new THREE.CatmullRomCurve3(riverPoints);

    const water = new THREE.Mesh(
      new THREE.TubeGeometry(riverCurve, 160, 4.2, 16, false),
      new THREE.MeshPhysicalMaterial({
        color: '#48b8d5',
        roughness: 0.13,
        metalness: 0.18,
        clearcoat: 1,
        clearcoatRoughness: 0.1
      })
    );
    scene.add(water);

    // WATERFALLS
    const waterfalls = [];

    for (const [x, y, z, w, h] of [
      [-40, 7, -48, 12, 16],
      [-23, 5, -87, 9, 12]
    ]) {
      const waterfall = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h, 12, 16),
        new THREE.MeshStandardMaterial({
          color: '#b8efff',
          transparent: true,
          opacity: 0.78,
          roughness: 0.1,
          side: THREE.DoubleSide,
          emissive: '#327b9b',
          emissiveIntensity: 0.18
        })
      );
      waterfall.position.set(x, y, z);
      scene.add(waterfall);
      waterfalls.push(waterfall);
    }

    // BRIDGE
    const bridge = new THREE.Group();
    bridge.position.set(-48, 0.5, -8);
    bridge.rotation.y = -0.25;
    scene.add(bridge);

    addBox(bridge, 16, 0.55, 4.5, woodMat, 0, 0, 0);

    for (const side of [-1, 1]) {
      addBox(bridge, 16, 0.25, 0.25, goldMat, 0, 1.2, side * 2);

      for (let x = -7; x <= 7; x += 2) {
        addBox(bridge, 0.25, 1.25, 0.25, woodMat, x, 0.65, side * 2);
      }
    }

    // VILLAGE
    function addHouse(x, z, scale, roofColor) {
      const house = new THREE.Group();
      const walls = mat('#d6c4a5');
      const roofMaterial = mat(roofColor);

      addBox(house, 7, 5, 6, walls, 0, 2.5, 0);
      addBox(house, 1.5, 2.8, 0.2, woodMat, 0, 1.4, 3.1);

      for (const wx of [-2, 2]) {
        addBox(house, 1.2, 1.35, 0.2, glassMat, wx, 3, 3.1);
      }

      const houseRoof = new THREE.Mesh(
        new THREE.ConeGeometry(5.5, 4, 4),
        roofMaterial
      );
      houseRoof.rotation.y = Math.PI / 4;
      houseRoof.position.y = 7;
      house.add(houseRoof);

      addCylinder(house, 0.55, 0.65, 2.2, darkStone, 2.5, 7.2, -1);

      house.position.set(x, 0, z);
      house.scale.setScalar(scale);
      scene.add(house);
    }

    addHouse(-25, 23, 1.15, '#815043');
    addHouse(-39, 37, 0.95, '#526c83');
    addHouse(25, 25, 1.1, '#95623e');
    addHouse(39, 39, 0.95, '#665449');
    addHouse(25, 54, 1, '#76554d');
    addHouse(-24, 57, 0.95, '#54756b');

    // TREES
    const trees = [];
    const trunkMat = mat('#58402e');

    const leafMats = [
      mat('#315b36'),
      mat('#447c42'),
      mat('#6c984f')
    ];

    function addTree(x, z, scale = 1) {
      const tree = new THREE.Group();

      addCylinder(tree, 0.3, 0.48, 3.6, trunkMat, 0, 1.8, 0, 9);

      for (let i = 0; i < 3; i++) {
        const crown = new THREE.Mesh(
          new THREE.ConeGeometry(2.3 - i * 0.25, 3.5, 12),
          leafMats[i]
        );
        crown.position.y = 3.5 + i * 1.55;
        crown.castShadow = true;
        tree.add(crown);
      }

      tree.position.set(x, 0, z);
      tree.scale.setScalar(scale);
      scene.add(tree);
      trees.push(tree);
    }

    for (let i = 0; i < 95; i++) {
      const x = (Math.random() - 0.5) * 155;
      const z = (Math.random() - 0.5) * 135;

      if (Math.abs(x) < 23 && z > -55 && z < 60) continue;
      if (x < -32 && x > -62 && z < 8 && z > -45) continue;

      addTree(x, z, 0.65 + Math.random() * 0.7);
    }

    // ROCKS
    const rockMat = mat('#777e79');

    for (let i = 0; i < 45; i++) {
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.8 + Math.random(), 1),
        rockMat
      );
      rock.position.set(
        (Math.random() - 0.5) * 145,
        0.2,
        (Math.random() - 0.5) * 130
      );
      rock.scale.y = 0.55;
      rock.rotation.set(Math.random(), Math.random(), Math.random());
      scene.add(rock);
    }

    // LANTERNS
    const lanternMat = new THREE.MeshStandardMaterial({
      color: '#ffe1a0',
      emissive: '#ffb23d',
      emissiveIntensity: 1.6
    });

    const lanternLights = [];

    for (const z of [-18, -4, 10, 24, 38, 52]) {
      for (const x of [-8, 8]) {
        const lamp = new THREE.Group();

        addCylinder(lamp, 0.12, 0.19, 3, darkStone, 0, 1.5, 0);

        const glow = addSphere(
          lamp, 0.38, lanternMat, 0, 3.1, 0
        );

        lamp.position.set(x, 0, z);
        scene.add(lamp);
        lanternLights.push(glow);
      }
    }

    // CLOUDS
    const clouds = [];
    const cloudMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 1,
      transparent: true,
      opacity: 0.82
    });

    for (let i = 0; i < 12; i++) {
      const cloud = new THREE.Group();

      for (let j = 0; j < 5; j++) {
        const puff = new THREE.Mesh(
          new THREE.SphereGeometry(1.7 + Math.random() * 0.6, 14, 12),
          cloudMat
        );
        puff.position.set(j * 1.6, Math.random() * 0.5, 0);
        cloud.add(puff);
      }

      cloud.position.set(
        (Math.random() - 0.5) * 170,
        24 + Math.random() * 23,
        -30 - Math.random() * 100
      );

      scene.add(cloud);
      clouds.push(cloud);
    }

    // SUN
    const sunSphere = new THREE.Mesh(
      new THREE.SphereGeometry(6, 32, 32),
      new THREE.MeshBasicMaterial({ color: '#fff0ca' })
    );
    sunSphere.position.set(-70, 62, -110);
    scene.add(sunSphere);

    // MAGIC PARTICLES
    const particleCount = 180;
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 95;
      particlePositions[i * 3 + 1] = Math.random() * 15 + 1;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 95 - 15;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );

    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: '#ffe5a5',
        size: 0.13,
        transparent: true,
        opacity: 0.8,
        sizeAttenuation: true
      })
    );
    scene.add(particles);

    // CHARACTER SHOWCASE
    const character = createCharacter3D();

    character.group.position.set(0, 0, 7);
    character.group.scale.setScalar(1.65);
    character.group.rotation.y = Math.PI;

    scene.add(character.group);
    character.setMovement('idle');

    // CHARACTER NEVER MOVES IN LOBBY
    // No WASD or jump controls are registered here.

    // RESPONSIVE CAMERA
    function resize() {
      const width = el.clientWidth || window.innerWidth;
      const height = el.clientHeight || window.innerHeight;

      camera.aspect = width / height;

      if (width < 620) {
        camera.position.set(0, 7, 25);
        camera.fov = 48;
      } else {
        camera.position.set(0, 6.5, 22);
        camera.fov = 46;
      }

      camera.updateProjectionMatrix();
      camera.lookAt(0, 3.2, -7);
      renderer.setSize(width, height, false);
    }

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(el);

    // ANIMATION
    const clock = new THREE.Clock();
    let raf;

    function animate() {
      raf = requestAnimationFrame(animate);

      const delta = Math.min(clock.getDelta(), 0.05);
      const time = clock.elapsedTime;

      // Keep character stationary with idle animation
      character.setMovement('idle');
      character.update(time, delta);

      // Moving clouds
      clouds.forEach((cloud, index) => {
        cloud.position.x += 0.45 * delta;

        if (cloud.position.x > 95) {
          cloud.position.x = -95;
        }

        cloud.position.y += Math.sin(time * 0.3 + index) * 0.001;
      });

      // Gentle tree movement
      trees.forEach((tree, index) => {
        tree.rotation.z = Math.sin(time * 0.55 + index) * 0.009;
      });

      // Waterfall animation
      waterfalls.forEach((fall, index) => {
        fall.position.y += Math.sin(time * 3 + index) * 0.0015;
        fall.material.opacity = 0.7 + Math.sin(time * 2 + index) * 0.06;
      });

      // Magic particles float
      const positions = particleGeometry.attributes.position.array;

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += Math.sin(time + i) * 0.0015;
      }

      particleGeometry.attributes.position.needsUpdate = true;

      // Lantern glow
      lanternLights.forEach((light, index) => {
        light.scale.setScalar(
          1 + Math.sin(time * 2 + index) * 0.07
        );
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
      aria-label="BESTIEVERSE Lobby Showcase"
    />
  );
}

export { WorldCanvas };
export default WorldCanvas;
