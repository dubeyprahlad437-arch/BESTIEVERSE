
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
    scene.fog = new THREE.FogExp2('#b6cbd0', 0.0035);

    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 350);
    camera.position.set(0, 7, 24);
    camera.lookAt(0, 4, -9);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    el.appendChild(renderer.domElement);

    // LIGHTING
    scene.add(new THREE.HemisphereLight(0xdaf2ff, 0x344d35, 2.1));

    const sun = new THREE.DirectionalLight(0xffe2b0, 3.2);
    sun.position.set(-35, 55, 25);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -65;
    sun.shadow.camera.right = 65;
    sun.shadow.camera.top = 65;
    sun.shadow.camera.bottom = -65;
    sun.shadow.bias = -0.0002;
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0xa7dcff, 1.25);
    fill.position.set(35, 20, -40);
    scene.add(fill);

    const castleGlow = new THREE.PointLight(0xffc879, 2, 75);
    castleGlow.position.set(0, 15, -27);
    scene.add(castleGlow);

    // MATERIALS
    const material = (color, roughness = 0.85, metalness = 0) =>
      new THREE.MeshStandardMaterial({ color, roughness, metalness });

    const stone = material('#c8c0ac');
    const lightStone = material('#e1d7c1');
    const darkStone = material('#69747b');
    const roofMat = material('#344d68', 0.72);
    const gold = material('#d8b46d', 0.35, 0.55);
    const wood = material('#68432c');
    const grass = material('#638c50', 1);
    const roadMat = material('#b9a78b');

    const glass = new THREE.MeshStandardMaterial({
      color: '#83d9f5',
      emissive: '#287da0',
      emissiveIntensity: 0.65,
      roughness: 0.18,
      metalness: 0.15
    });

    const waterMat = new THREE.MeshPhysicalMaterial({
      color: '#39aeca',
      roughness: 0.12,
      metalness: 0.2,
      clearcoat: 1,
      clearcoatRoughness: 0.08
    });

    // HELPERS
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

    function cylinder(parent, top, bottom, h, mat, x, y, z, sides = 16) {
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(top, bottom, h, sides),
        mat
      );
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    }

    function sphere(parent, radius, mat, x, y, z, sx = 1, sy = 1, sz = 1) {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 24, 18),
        mat
      );
      mesh.position.set(x, y, z);
      mesh.scale.set(sx, sy, sz);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    }

    function cone(parent, radius, height, mat, x, y, z, sides = 12) {
      const mesh = new THREE.Mesh(
        new THREE.ConeGeometry(radius, height, sides),
        mat
      );
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      parent.add(mesh);
      return mesh;
    }

    // KINGDOM GROUND
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(240, 240),
      grass
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.25;
    ground.receiveShadow = true;
    scene.add(ground);

    // DISTANT MOUNTAINS
    const mountainMaterials = [
      material('#657f91'),
      material('#819aa5'),
      material('#536e7d')
    ];

    function mountain(x, z, width, height, index) {
      const group = new THREE.Group();

      const body = new THREE.Mesh(
        new THREE.ConeGeometry(width, height, 7),
        mountainMaterials[index % 3]
      );
      body.position.y = height / 2 - 2;
      body.rotation.y = 0.3;
      body.castShadow = true;
      group.add(body);

      const snow = new THREE.Mesh(
        new THREE.ConeGeometry(width * 0.39, height * 0.25, 7),
        material('#e9f1ef')
      );
      snow.position.y = height * 0.82;
      group.add(snow);

      group.position.set(x, -2, z);
      scene.add(group);
    }

    mountain(-100, -95, 32, 75, 0);
    mountain(-65, -110, 37, 92, 1);
    mountain(-20, -120, 43, 105, 2);
    mountain(32, -115, 39, 94, 0);
    mountain(78, -105, 35, 85, 1);
    mountain(110, -90, 29, 68, 2);

    // GREEN HILLS
    function hill(x, z, sx, sy, sz, color) {
      sphere(scene, 1, material(color), x, sy * 0.4 - 1, z, sx, sy, sz);
    }

    hill(-65, -42, 39, 20, 30, '#456e4b');
    hill(65, -48, 42, 23, 32, '#527b4e');
    hill(-90, 5, 35, 18, 42, '#668a55');
    hill(91, 8, 38, 20, 42, '#466d46');

    // ROYAL CASTLE
    const castle = new THREE.Group();
    castle.position.set(0, 0, -35);
    scene.add(castle);

    // Main castle walls
    box(castle, 29, 17, 16, stone, 0, 8.5, 0);
    box(castle, 22, 8, 14, lightStone, 0, 20.5, -1);

    // Upper royal hall
    box(castle, 15, 8, 12, stone, 0, 27, -2);

    // Royal roof
    const mainRoof = cone(castle, 13, 10, roofMat, 0, 36, -2, 4);
    mainRoof.rotation.y = Math.PI / 4;

    // Gold roof ornament
    cylinder(castle, 0.12, 0.12, 4, gold, 0, 42, -2, 8);
    sphere(castle, 0.5, gold, 0, 44.2, -2);

    // Front entrance
    box(castle, 5.2, 7, 0.7, wood, 0, 3.5, 8.2);

    const entranceArch = new THREE.Mesh(
      new THREE.TorusGeometry(2.6, 0.35, 12, 32, Math.PI),
      gold
    );
    entranceArch.position.set(0, 7, 8.5);
    castle.add(entranceArch);

    // Entrance pillars
    for (const x of [-3.3, 3.3]) {
      cylinder(castle, 0.45, 0.55, 8, lightStone, x, 4, 8.4);
      cylinder(castle, 0.65, 0.65, 0.5, gold, x, 8.2, 8.4);
    }

    // Royal windows
    for (const x of [-10, -6, 6, 10]) {
      for (const y of [6, 12]) {
        box(castle, 1.7, 2.6, 0.3, glass, x, y, 8.1);
        box(castle, 1.9, 0.16, 0.35, gold, x, y + 1.35, 8.25);
        box(castle, 0.14, 2.7, 0.35, gold, x, y, 8.25);
      }
    }

    // Four castle towers
    for (const [x, z] of [
      [-16, -10], [16, -10], [-16, 10], [16, 10]
    ]) {
      cylinder(castle, 3, 3.4, 21, lightStone, x, 10.5, z, 24);

      // Tower balcony
      cylinder(castle, 3.8, 3.8, 0.8, gold, x, 19.8, z, 24);

      cone(castle, 4.5, 10, roofMat, x, 26, z, 12);

      cylinder(castle, 0.1, 0.1, 4, gold, x, 33, z, 8);
      sphere(castle, 0.32, gold, x, 35.2, z);

      // Battlements
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        box(
          castle, 0.8, 1.4, 0.8,
          lightStone,
          x + Math.cos(angle) * 3,
          21.2,
          z + Math.sin(angle) * 3
        );
      }

      // Royal flags
      const flagMat = new THREE.MeshStandardMaterial({
        color: '#8d3455',
        side: THREE.DoubleSide,
        roughness: 0.75
      });

      const flag = new THREE.Mesh(
        new THREE.PlaneGeometry(2.7, 1.9),
        flagMat
      );
      flag.position.set(x + 1.5, 31, z);
      castle.add(flag);
    }

    // Castle courtyard
    const courtyard = new THREE.Mesh(
      new THREE.BoxGeometry(45, 0.35, 26),
      lightStone
    );
    courtyard.position.set(0, 0.05, 18);
    courtyard.receiveShadow = true;
    castle.add(courtyard);

    // CENTRAL GOLDEN CREST
    const crest = new THREE.Mesh(
      new THREE.TorusGeometry(2.2, 0.18, 10, 40),
      gold
    );
    crest.position.set(0, 12, 8.45);
    castle.add(crest);

    // GRAND ROAD
    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(13, 95),
      roadMat
    );
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0.015, 24);
    scene.add(road);

    for (const side of [-1, 1]) {
      const edge = new THREE.Mesh(
        new THREE.PlaneGeometry(0.6, 95),
        gold
      );
      edge.rotation.x = -Math.PI / 2;
      edge.position.set(side * 6.8, 0.03, 24);
      scene.add(edge);
    }

    // VILLAGE HOUSES
    function house(x, z, scale, roofColor) {
      const group = new THREE.Group();

      const walls = material('#d8c6a7');
      const roof = material(roofColor);

      box(group, 7, 5.5, 6, walls, 0, 2.75, 0);
      box(group, 1.5, 2.8, 0.2, wood, 0, 1.4, 3.1);

      for (const wx of [-2, 2]) {
        box(group, 1.2, 1.5, 0.2, glass, wx, 3.1, 3.1);
      }

      const top = cone(group, 5.8, 4.6, roof, 0, 7.3, 0, 4);
      top.rotation.y = Math.PI / 4;

      cylinder(group, 0.55, 0.7, 2.4, darkStone, 2.5, 7.3, -1);

      group.position.set(x, 0, z);
      group.scale.setScalar(scale);
      scene.add(group);
    }

    house(-26, 23, 1.15, '#835347');
    house(-40, 39, 0.95, '#4d657d');
    house(-26, 57, 0.95, '#557b69');
    house(27, 25, 1.1, '#976343');
    house(41, 40, 0.95, '#5b5861');
    house(26, 58, 1.0, '#7b5148');

    // RIVER
    const riverCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-73, 0.15, 48),
      new THREE.Vector3(-60, 0.15, 28),
      new THREE.Vector3(-48, 0.15, 7),
      new THREE.Vector3(-49, 0.15, -20),
      new THREE.Vector3(-34, 0.15, -48),
      new THREE.Vector3(-22, 0.15, -85),
      new THREE.Vector3(-20, 0.15, -110)
    ]);

    const river = new THREE.Mesh(
      new THREE.TubeGeometry(riverCurve, 180, 4.4, 18, false),
      waterMat
    );
    scene.add(river);

    // WATERFALLS
    const waterfallMaterial = new THREE.MeshStandardMaterial({
      color: '#c4f1ff',
      emissive: '#367eaa',
      emissiveIntensity: 0.25,
      transparent: true,
      opacity: 0.8,
      side: THREE.DoubleSide,
      roughness: 0.1
    });

    const waterfalls = [];

    for (const [x, y, z, w, h] of [
      [-41, 8, -48, 13, 18],
      [-23, 6, -88, 10, 14]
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
    bridge.position.set(-48, 0.7, -8);
    bridge.rotation.y = -0.25;
    scene.add(bridge);

    box(bridge, 17, 0.8, 5, lightStone, 0, 0, 0);

    for (const side of [-1, 1]) {
      box(bridge, 17, 0.3, 0.3, gold, 0, 1.3, side * 2.2);

      for (let x = -7.5; x <= 7.5; x += 2.5) {
        box(bridge, 0.3, 1.3, 0.3, stone, x, 0.7, side * 2.2);
      }
    }

    // FOREST
    const trees = [];
    const trunkMat = material('#513a2a');
    const leafMats = [
      material('#315d37'),
      material('#477c43'),
      material('#69964e')
    ];

    function tree(x, z, scale = 1) {
      const group = new THREE.Group();

      cylinder(group, 0.28, 0.5, 3.7, trunkMat, 0, 1.85, 0, 10);

      for (let i = 0; i < 3; i++) {
        cone(
          group,
          2.6 - i * 0.35,
          3.8,
          leafMats[i],
          0,
          3.5 + i * 1.45,
          0,
          12
        );
      }

      group.position.set(x, 0, z);
      group.scale.setScalar(scale);
      scene.add(group);
      trees.push(group);
    }

    for (let i = 0; i < 100; i++) {
      const x = (Math.random() - 0.5) * 165;
      const z = (Math.random() - 0.5) * 145;

      if (Math.abs(x) < 24 && z > -58 && z < 62) continue;
      if (x < -30 && x > -65 && z < 10 && z > -48) continue;

      tree(x, z, 0.65 + Math.random() * 0.7);
    }

    // ROCKS
    const rockMat = material('#78827f');

    for (let i = 0; i < 45; i++) {
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.8 + Math.random(), 1),
        rockMat
      );
      rock.position.set(
        (Math.random() - 0.5) * 150,
        0.25,
        (Math.random() - 0.5) * 135
      );
      rock.scale.y = 0.6;
      rock.rotation.set(Math.random(), Math.random(), Math.random());
      rock.castShadow = true;
      scene.add(rock);
    }

    // ROYAL LANTERNS
    const lanternMat = new THREE.MeshStandardMaterial({
      color: '#ffe0a1',
      emissive: '#ffb43f',
      emissiveIntensity: 1.8
    });

    const lanterns = [];

    for (const z of [-18, -4, 10, 24, 38, 52]) {
      for (const x of [-8, 8]) {
        const lamp = new THREE.Group();

        cylinder(lamp, 0.12, 0.2, 3, darkStone, 0, 1.5, 0);
        sphere(lamp, 0.38, lanternMat, 0, 3.1, 0);

        lamp.position.set(x, 0, z);
        scene.add(lamp);
        lanterns.push(lamp.children[1]);
      }
    }

    // CLOUDS
    const clouds = [];
    const cloudMaterial = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 1,
      transparent: true,
      opacity: 0.85
    });

    for (let i = 0; i < 14; i++) {
      const cloud = new THREE.Group();

      for (let j = 0; j < 5; j++) {
        const puff = new THREE.Mesh(
          new THREE.SphereGeometry(1.7 + Math.random() * 0.7, 16, 12),
          cloudMaterial
        );
        puff.position.set(j * 1.7, Math.random() * 0.6, 0);
        cloud.add(puff);
      }

      cloud.position.set(
        (Math.random() - 0.5) * 180,
        25 + Math.random() * 25,
        -35 - Math.random() * 100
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
    const particleCount = 220;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 1] = Math.random() * 20 + 1;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 100 - 20;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3)
    );

    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: '#ffe6ac',
        size: 0.16,
        transparent: true,
        opacity: 0.85,
        sizeAttenuation: true
      })
    );
    scene.add(particles);

    // CHARACTER SHOWCASE
    const character = createCharacter3D();
    character.group.position.set(0, 0, 7);
    character.group.scale.setScalar(2.05);
    character.group.rotation.y = Math.PI;
    scene.add(character.group);
    character.setMovement('idle');

    // RESPONSIVE CAMERA
    function resize() {
      const width = el.clientWidth || window.innerWidth;
      const height = el.clientHeight || window.innerHeight;

      camera.aspect = width / height;

      if (width < 620) {
        camera.position.set(0, 7.5, 26);
        camera.fov = 48;
      } else {
        camera.position.set(0, 7, 24);
        camera.fov = 46;
      }

      camera.updateProjectionMatrix();
      camera.lookAt(0, 3.5, -7);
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

      character.update(time, delta);

      // Clouds drifting
      clouds.forEach((cloud, index) => {
        cloud.position.x += 0.38 * delta;
        if (cloud.position.x > 100) cloud.position.x = -100;
        cloud.position.y += Math.sin(time * 0.25 + index) * 0.001;
      });

      // Forest movement
      trees.forEach((item, index) => {
        item.rotation.z = Math.sin(time * 0.5 + index) * 0.009;
      });

      // Waterfall shimmer
      waterfalls.forEach((fall, index) => {
        fall.material.opacity = 0.72 + Math.sin(time * 2.5 + index) * 0.07;
      });

      // Floating magic
      const p = particleGeometry.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        p[i * 3 + 1] += Math.sin(time * 1.2 + i) * 0.002;
      }
      particleGeometry.attributes.position.needsUpdate = true;

      // Lantern glow
      lanterns.forEach((lamp, index) => {
        const glow = 1 + Math.sin(time * 2 + index) * 0.08;
        lamp.scale.setScalar(glow);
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
