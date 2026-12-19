
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import createCharacter3D from './Character3D';

function WorldCanvas() {
  const host = useRef(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#9bc9e5');
    scene.fog = new THREE.Fog('#b7d4d9', 90, 240);

    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 400);
    camera.position.set(0, 9, 29);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    el.appendChild(renderer.domElement);

    // LIGHTING
    scene.add(new THREE.HemisphereLight(0xe4f5ff, 0x596c42, 2.1));

    const sun = new THREE.DirectionalLight(0xffedcf, 3.2);
    sun.position.set(-45, 65, 35);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -85;
    sun.shadow.camera.right = 85;
    sun.shadow.camera.top = 85;
    sun.shadow.camera.bottom = -85;
    sun.shadow.bias = -0.0002;
    scene.add(sun);

    const fillLight = new THREE.DirectionalLight(0xb9dfff, 0.8);
    fillLight.position.set(35, 25, -50);
    scene.add(fillLight);

    // PROCEDURAL GRASS TEXTURE
    const textureCanvas = document.createElement('canvas');
    textureCanvas.width = 256;
    textureCanvas.height = 256;
    const ctx = textureCanvas.getContext('2d');

    ctx.fillStyle = '#668d4d';
    ctx.fillRect(0, 0, 256, 256);

    for (let i = 0; i < 1800; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const colors = ['#789c58', '#587b42', '#87a65f', '#496e3c'];
      ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
      ctx.fillRect(x, y, 2, 3);
    }

    const grassTexture = new THREE.CanvasTexture(textureCanvas);
    grassTexture.wrapS = THREE.RepeatWrapping;
    grassTexture.wrapT = THREE.RepeatWrapping;
    grassTexture.repeat.set(18, 18);
    grassTexture.colorSpace = THREE.SRGBColorSpace;

    const grassMat = new THREE.MeshStandardMaterial({
      map: grassTexture,
      color: '#c2d5a4',
      roughness: 1
    });

    const stoneMat = new THREE.MeshStandardMaterial({
      color: '#c7bda7',
      roughness: 0.9
    });

    const darkStone = new THREE.MeshStandardMaterial({
      color: '#777d7a',
      roughness: 1
    });

    const roofMat = new THREE.MeshStandardMaterial({
      color: '#526d83',
      roughness: 0.85
    });

    const woodMat = new THREE.MeshStandardMaterial({
      color: '#65452f',
      roughness: 0.9
    });

    const glassMat = new THREE.MeshStandardMaterial({
      color: '#a4e4f7',
      emissive: '#337d9b',
      emissiveIntensity: 0.5,
      roughness: 0.2
    });

    // HELPER FUNCTIONS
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

    function addCylinder(parent, radiusTop, radiusBottom, height, material, x, y, z, sides = 12) {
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

    // TERRAIN
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(240, 240, 1, 1),
      grassMat
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.15;
    ground.receiveShadow = true;
    scene.add(ground);

    // ROLLING HILLS
    const hillMaterials = [
      new THREE.MeshStandardMaterial({ color: '#527a48', roughness: 1 }),
      new THREE.MeshStandardMaterial({ color: '#668b50', roughness: 1 }),
      new THREE.MeshStandardMaterial({ color: '#456e43', roughness: 1 })
    ];

    function addHill(x, z, sx, sy, sz, material) {
      const hill = new THREE.Mesh(
        new THREE.SphereGeometry(1, 32, 24),
        material
      );
      hill.position.set(x, sy * 0.48 - 1, z);
      hill.scale.set(sx, sy, sz);
      hill.castShadow = true;
      hill.receiveShadow = true;
      scene.add(hill);
    }

    addHill(-65, -45, 38, 18, 30, hillMaterials[0]);
    addHill(65, -55, 42, 20, 34, hillMaterials[1]);
    addHill(-80, 15, 34, 17, 40, hillMaterials[2]);
    addHill(82, 20, 38, 19, 38, hillMaterials[0]);
    addHill(-35, -105, 40, 18, 24, hillMaterials[1]);
    addHill(45, -110, 42, 20, 28, hillMaterials[2]);

    // DISTANT MOUNTAINS
    function addMountain(x, z, height, width) {
      const mountain = new THREE.Group();

      const rock = new THREE.Mesh(
        new THREE.ConeGeometry(width, height, 7),
        new THREE.MeshStandardMaterial({
          color: '#71858c',
          roughness: 1,
          flatShading: true
        })
      );
      rock.position.y = height / 2;
      rock.castShadow = true;
      mountain.add(rock);

      const snow = new THREE.Mesh(
        new THREE.ConeGeometry(width * 0.36, height * 0.28, 7),
        new THREE.MeshStandardMaterial({
          color: '#f0f5f3',
          roughness: 1,
          flatShading: true
        })
      );
      snow.position.y = height * 0.85;
      mountain.add(snow);

      mountain.position.set(x, -2, z);
      scene.add(mountain);
    }

    addMountain(-95, -110, 70, 30);
    addMountain(-55, -125, 88, 35);
    addMountain(-5, -135, 100, 39);
    addMountain(48, -120, 82, 34);
    addMountain(95, -105, 68, 30);
    addMountain(130, -65, 55, 25);

    // CASTLE
    const castle = new THREE.Group();
    castle.position.set(0, 0, -39);
    scene.add(castle);

    // Main building
    addBox(castle, 24, 15, 15, stoneMat, 0, 7.5, 0);
    addBox(castle, 17, 8, 12, stoneMat, 0, 18.5, -1);

    // Main roof
    const mainRoof = new THREE.Mesh(
      new THREE.ConeGeometry(11, 8, 4),
      roofMat
    );
    mainRoof.rotation.y = Math.PI / 4;
    mainRoof.position.set(0, 26, -1);
    mainRoof.castShadow = true;
    castle.add(mainRoof);

    // Castle entrance
    const entrance = new THREE.Mesh(
      new THREE.BoxGeometry(4, 5.5, 0.7),
      woodMat
    );
    entrance.position.set(0, 2.75, 7.7);
    castle.add(entrance);

    const entranceFrame = new THREE.Mesh(
      new THREE.TorusGeometry(2, 0.22, 8, 20, Math.PI),
      darkStone
    );
    entranceFrame.position.set(0, 5.4, 7.9);
    castle.add(entranceFrame);

    // Windows
    for (const x of [-9, -5, 5, 9]) {
      for (const y of [5, 11]) {
        const window = addBox(castle, 1.35, 2.2, 0.25, glassMat, x, y, 7.65);

        const frame = new THREE.Mesh(
          new THREE.BoxGeometry(1.65, 0.18, 0.3),
          darkStone
        );
        frame.position.set(x, y + 1.15, 7.7);
        castle.add(frame);

        const cross = addBox(castle, 0.12, 2.1, 0.15, stoneMat, x, y, 7.85);
        cross.castShadow = false;
      }
    }

    // Castle towers
    for (const [x, z] of [
      [-14, -10], [14, -10], [-14, 10], [14, 10]
    ]) {
      addCylinder(castle, 2.5, 3, 19, stoneMat, x, 9.5, z, 16);

      const towerRoof = new THREE.Mesh(
        new THREE.ConeGeometry(3.6, 7, 16),
        roofMat
      );
      towerRoof.position.set(x, 22.5, z);
      towerRoof.castShadow = true;
      castle.add(towerRoof);

      addCylinder(castle, 0.09, 0.09, 4, woodMat, x, 28, z, 6);

      const flag = new THREE.Mesh(
        new THREE.PlaneGeometry(2.2, 1.2),
        new THREE.MeshStandardMaterial({
          color: '#a9444b',
          side: THREE.DoubleSide
        })
      );
      flag.position.set(x + 1, 29, z);
      castle.add(flag);

      for (let i = 0; i < 5; i++) {
        addBox(castle, 0.8, 1.2, 0.8, stoneMat, x - 1.7 + i * 0.85, 19, z);
      }
    }

    // Castle wall details
    for (let x = -11; x <= 11; x += 2) {
      addBox(castle, 0.7, 1.3, 0.8, stoneMat, x, 15.5, 7.4);
    }

    // COURTYARD
    const courtyard = new THREE.Mesh(
      new THREE.BoxGeometry(39, 0.35, 23),
      stoneMat
    );
    courtyard.position.set(0, 0.05, 17);
    courtyard.receiveShadow = true;
    castle.add(courtyard);

    // ROAD TO CASTLE
    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(9, 52),
      new THREE.MeshStandardMaterial({ color: '#b6a88c', roughness: 1 })
    );
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0.01, -4);
    scene.add(road);

    // STONE PATH
    for (let z = 22; z < 65; z += 3) {
      const stone = new THREE.Mesh(
        new THREE.BoxGeometry(2.7, 0.12, 2.1),
        darkStone
      );
      stone.position.set(
        (Math.random() - 0.5) * 1.5,
        0.07,
        z
      );
      scene.add(stone);
    }

    // RIVER
    const riverPoints = [
      new THREE.Vector3(-75, 0.15, 45),
      new THREE.Vector3(-54, 0.15, 25),
      new THREE.Vector3(-44, 0.15, -5),
      new THREE.Vector3(-49, 0.15, -34),
      new THREE.Vector3(-37, 0.15, -65),
      new THREE.Vector3(-22, 0.15, -90)
    ];

    const riverCurve = new THREE.CatmullRomCurve3(riverPoints);

    const waterMat = new THREE.MeshStandardMaterial({
      color: '#4db8d5',
      roughness: 0.14,
      metalness: 0.12,
      transparent: true,
      opacity: 0.92
    });

    const river = new THREE.Mesh(
      new THREE.TubeGeometry(riverCurve, 140, 4, 12, false),
      waterMat
    );
    scene.add(river);

    // RIVER BANKS
    const bankMat = new THREE.MeshStandardMaterial({ color: '#847e66' });

    riverPoints.forEach((point, i) => {
      if (i === riverPoints.length - 1) return;
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(1.4, 0),
        bankMat
      );
      rock.position.set(point.x + 4, 0.3, point.z);
      rock.scale.set(1.6, 0.7, 1);
      scene.add(rock);
    });

    // WATERFALLS
    const waterfalls = [];

    for (const [x, y, z, width, height] of [
      [-39, 7, -48, 12, 15],
      [-22, 5, -87, 8, 11]
    ]) {
      const fall = new THREE.Mesh(
        new THREE.PlaneGeometry(width, height, 8, 8),
        new THREE.MeshStandardMaterial({
          color: '#a6edfa',
          transparent: true,
          opacity: 0.76,
          side: THREE.DoubleSide,
          roughness: 0.1
        })
      );
      fall.position.set(x, y, z);
      scene.add(fall);
      waterfalls.push(fall);
    }

    // BRIDGE
    const bridge = new THREE.Group();
    bridge.position.set(-48, 0.5, -7);
    bridge.rotation.y = -0.25;
    scene.add(bridge);

    addBox(bridge, 15, 0.55, 4.5, woodMat, 0, 0, 0);

    for (const side of [-1, 1]) {
      addBox(bridge, 15, 0.25, 0.25, stoneMat, 0, 1.1, side * 2);

      for (let x = -6; x <= 6; x += 2) {
        addBox(bridge, 0.25, 1.2, 0.25, woodMat, x, 0.65, side * 2);
      }
    }

    // VILLAGE HOUSES
    function addHouse(x, z, scale = 1, roofColor = '#754b3e') {
      const house = new THREE.Group();

      const wallMat = new THREE.MeshStandardMaterial({
        color: '#d7c5a5',
        roughness: 1
      });

      const houseRoofMat = new THREE.MeshStandardMaterial({
        color: roofColor,
        roughness: 0.9
      });

      addBox(house, 7, 5, 6, wallMat, 0, 2.5, 0);
      addBox(house, 1.4, 2.8, 0.2, woodMat, 0, 1.4, 3.08);

      for (const wx of [-2, 2]) {
        addBox(house, 1.1, 1.2, 0.2, glassMat, wx, 3, 3.08);
      }

      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(5.4, 4, 4),
        houseRoofMat
      );
      roof.rotation.y = Math.PI / 4;
      roof.position.y = 7;
      house.add(roof);

      addCylinder(house, 0.55, 0.65, 2, darkStone, 2.5, 7, -1);

      house.position.set(x, 0, z);
      house.scale.setScalar(scale);
      scene.add(house);
    }

    addHouse(-24, 22, 1.15, '#875148');
    addHouse(-37, 35, 0.95, '#586e80');
    addHouse(25, 25, 1.1, '#9a6742');
    addHouse(38, 37, 0.9, '#6c594b');
    addHouse(24, 52, 1, '#76544e');
    addHouse(-22, 55, 0.9, '#607b72');

    // TREES
    const trees = [];

    const trunkMat = new THREE.MeshStandardMaterial({ color: '#60432e' });

    const leafMaterials = [
      new THREE.MeshStandardMaterial({ color: '#315d37', roughness: 1 }),
      new THREE.MeshStandardMaterial({ color: '#477b43', roughness: 1 }),
      new THREE.MeshStandardMaterial({ color: '#6b914e', roughness: 1 })
    ];

    function addTree(x, z, scale = 1) {
      const tree = new THREE.Group();

      addCylinder(tree, 0.3, 0.48, 3.6, trunkMat, 0, 1.8, 0, 8);

      for (let i = 0; i < 3; i++) {
        const crown = new THREE.Mesh(
          new THREE.ConeGeometry(2.1 - i * 0.22, 3.2, 9),
          leafMaterials[i]
        );
        crown.position.y = 3.4 + i * 1.7;
        crown.castShadow = true;
        tree.add(crown);
      }

      tree.position.set(x, 0, z);
      tree.scale.setScalar(scale);
      scene.add(tree);
      trees.push(tree);
    }

    for (let i = 0; i < 115; i++) {
      const x = (Math.random() - 0.5) * 155;
      const z = (Math.random() - 0.5) * 145;

      if (
        Math.abs(x) < 20 &&
        z > -58 && z < 68
      ) continue;

      if (x < -32 && x > -60 && z < 8 && z > -45) continue;

      addTree(x, z, 0.65 + Math.random() * 0.65);
    }

    // SMALL ROCKS
    for (let i = 0; i < 65; i++) {
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.7 + Math.random() * 0.8, 0),
        darkStone
      );
      rock.position.set(
        (Math.random() - 0.5) * 150,
        0.3,
        (Math.random() - 0.5) * 150
      );
      rock.scale.y = 0.55;
      rock.rotation.set(Math.random(), Math.random(), Math.random());
      scene.add(rock);
    }

    // STREET LAMPS
    const lampMat = new THREE.MeshStandardMaterial({
      color: '#ffe5a0',
      emissive: '#ffb33c',
      emissiveIntensity: 1.5
    });

    for (const z of [-16, -5, 7, 19, 31, 43]) {
      for (const x of [-7, 7]) {
        const lamp = new THREE.Group();
        addCylinder(lamp, 0.12, 0.2, 2.7, darkStone, 0, 1.35, 0);

        const light = new THREE.Mesh(
          new THREE.SphereGeometry(0.34, 12, 12),
          lampMat
        );
        light.position.y = 2.85;
        lamp.add(light);

        lamp.position.set(x, 0, z);
        scene.add(lamp);
      }
    }

    // CLOUDS
    const clouds = [];
    const cloudMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 1,
      transparent: true,
      opacity: 0.84
    });

    for (let i = 0; i < 14; i++) {
      const cloud = new THREE.Group();

      for (let j = 0; j < 5; j++) {
        const puff = new THREE.Mesh(
          new THREE.SphereGeometry(1.6 + Math.random() * 0.7, 12, 10),
          cloudMat
        );
        puff.position.set(j * 1.6, Math.random() * 0.6, 0);
        cloud.add(puff);
      }

      cloud.position.set(
        (Math.random() - 0.5) * 180,
        23 + Math.random() * 24,
        -35 - Math.random() * 100
      );

      scene.add(cloud);
      clouds.push(cloud);
    }

    // SUN
    const sunSphere = new THREE.Mesh(
      new THREE.SphereGeometry(7, 24, 24),
      new THREE.MeshBasicMaterial({ color: '#fff0c4' })
    );
    sunSphere.position.set(-75, 65, -125);
    scene.add(sunSphere);

    // CHARACTER
    const character = createCharacter3D();
    character.group.position.set(0, 0, 12);
    character.group.scale.setScalar(0.95);
    scene.add(character.group);

    // KEYBOARD CONTROLS
    const keys = {};

    const onKeyDown = (event) => {
      if (
        event.target instanceof HTMLElement &&
        ['INPUT', 'TEXTAREA'].includes(event.target.tagName)
      ) return;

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

        const speed = running ? 10 : 5;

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
        character.group.position.x, -65, 65
      );

      character.group.position.z = THREE.MathUtils.clamp(
        character.group.position.z, -90, 65
      );

      if (keys[' '] && !isJumping) {
        isJumping = true;
        jumpVelocity = 7;
        character.setMovement('jump');
      }

      if (isJumping) {
        jumpHeight += jumpVelocity * delta;
        jumpVelocity -= 17 * delta;

        if (jumpHeight <= 0) {
          jumpHeight = 0;
          isJumping = false;
        }
      }

      character.group.position.y = jumpHeight;
      character.update(elapsed, delta);

      // THIRD-PERSON CAMERA
      cameraTarget.set(
        character.group.position.x,
        2.2,
        character.group.position.z - 4
      );

      cameraDesired.set(
        character.group.position.x,
        8.5,
        character.group.position.z + 17
      );

      camera.position.lerp(cameraDesired, Math.min(delta * 3, 1));
      camera.lookAt(cameraTarget);

      // ANIMATED ENVIRONMENT
      clouds.forEach((cloud) => {
        cloud.position.x += 0.65 * delta;
        if (cloud.position.x > 100) cloud.position.x = -100;
      });

      trees.forEach((tree, index) => {
        tree.rotation.z = Math.sin(elapsed * 0.7 + index) * 0.012;
      });

      waterfalls.forEach((fall, index) => {
        fall.position.y += Math.sin(elapsed * 3 + index) * 0.001;
      });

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

      scene.traverse((object) => {
        if (object.isMesh) {
          object.geometry?.dispose();

          if (Array.isArray(object.material)) {
            object.material.forEach(material => material.dispose());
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
      aria-label="BESTIEVERSE Fantasy Kingdom"
    />
  );
}

export { WorldCanvas };
export default WorldCanvas;
