
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import createCharacter3D from './Character3D';

export default function WorldCanvas() {
  const host = useRef(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#9b8fe0');
    scene.fog = new THREE.Fog('#b8a9e8', 22, 85);

    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
    camera.position.set(0, 7, 17);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    el.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xdde7ff, 0x49345f, 2));

    const sun = new THREE.DirectionalLight(0xffe3c4, 3.2);
    sun.position.set(-8, 18, 10);
    sun.castShadow = true;
    scene.add(sun);

    // Floating Island
    const island = new THREE.Mesh(
      new THREE.CylinderGeometry(10, 7, 2.5, 9),
      new THREE.MeshStandardMaterial({
        color: '#6c9d83',
        roughness: 0.95
      })
    );
    island.position.y = -1.3;
    island.receiveShadow = true;
    scene.add(island);

    // Island Rock
    const rock = new THREE.Mesh(
      new THREE.ConeGeometry(7.2, 8, 9),
      new THREE.MeshStandardMaterial({ color: '#665477' })
    );
    rock.position.y = -6;
    scene.add(rock);

    // Castle
    const castle = new THREE.Group();

    const stone = new THREE.MeshStandardMaterial({
      color: '#f0dff8',
      roughness: 0.75
    });

    const towerMat = new THREE.MeshStandardMaterial({
      color: '#d8c2ef',
      roughness: 0.8
    });

    const main = new THREE.Mesh(
      new THREE.BoxGeometry(5, 3.2, 4),
      stone
    );
    main.position.y = 1.1;
    main.castShadow = true;
    castle.add(main);

    for (const [x, z] of [
      [-2.3, -1.7],
      [2.3, -1.7],
      [-2.3, 1.7],
      [2.3, 1.7]
    ]) {
      const tower = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.7, 4.4, 8),
        towerMat
      );
      tower.position.set(x, 1.7, z);
      castle.add(tower);

      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(0.8, 1.5, 8),
        new THREE.MeshStandardMaterial({ color: '#9d78c9' })
      );
      roof.position.set(x, 4.65, z);
      castle.add(roof);
    }

    scene.add(castle);

    // Character
    const character = createCharacter3D();
    character.group.position.set(0, 0, 6.5);
    character.group.scale.setScalar(0.85);
    scene.add(character.group);

    // Clouds
    const cloudMat = new THREE.MeshStandardMaterial({
      color: '#fff8ff',
      transparent: true,
      opacity: 0.82
    });

    const clouds = [];

    for (let i = 0; i < 12; i++) {
      const group = new THREE.Group();

      for (let j = 0; j < 4; j++) {
        const puff = new THREE.Mesh(
          new THREE.SphereGeometry(1.2, 12, 10),
          cloudMat
        );
        puff.position.set(j * 1.25, Math.random() * 0.4, 0);
        group.add(puff);
      }

      group.position.set(
        (Math.random() - 0.5) * 55,
        2 + Math.random() * 10,
        -15 - Math.random() * 35
      );

      group.scale.setScalar(0.7 + Math.random() * 0.7);
      scene.add(group);
      clouds.push(group);
    }

    // Stars
    const starGeo = new THREE.BufferGeometry();
    const starPositions = [];

    for (let i = 0; i < 450; i++) {
      starPositions.push(
        (Math.random() - 0.5) * 120,
        Math.random() * 45 + 5,
        -35 - Math.random() * 60
      );
    }

    starGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(starPositions, 3)
    );

    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({
        color: '#fff4d8',
        size: 0.18
      })
    );
    scene.add(stars);

    // Moon
    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(1.7, 24, 24),
      new THREE.MeshBasicMaterial({ color: '#fff1cc' })
    );
    moon.position.set(15, 18, -35);
    scene.add(moon);

    // Keyboard controls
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

    // Resize
    const resize = () => {
      const w = el.clientWidth || 800;
      const h = el.clientHeight || 420;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(el);

    // Game loop
    const clock = new THREE.Clock();
    let raf;
    let frame = 0;

    const animate = () => {
      raf = requestAnimationFrame(animate);

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      frame += 0.003;

      // Read controls
      movement.set(0, 0, 0);

      if (keys['w'] || keys['arrowup']) movement.z -= 1;
      if (keys['s'] || keys['arrowdown']) movement.z += 1;
      if (keys['a'] || keys['arrowleft']) movement.x -= 1;
      if (keys['d'] || keys['arrowright']) movement.x += 1;

      const isMoving = movement.lengthSq() > 0;
      const isRunning = keys['shift'];

      if (isMoving) {
        movement.normalize();

        const speed = isRunning ? 8 : 4;
        character.group.position.x += movement.x * speed * delta;
        character.group.position.z += movement.z * speed * delta;

        character.group.rotation.y = Math.atan2(
          movement.x,
          movement.z
        );

        character.setMovement(isRunning ? 'run' : 'walk');
      } else if (!isJumping) {
        character.setMovement('idle');
      }

      // Keep character on the island
      const distance = Math.sqrt(
        character.group.position.x ** 2 +
        character.group.position.z ** 2
      );

      if (distance > 7.8) {
        character.group.position.x *= 7.8 / distance;
        character.group.position.z *= 7.8 / distance;
      }

      // Jump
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

      // Camera follows character
      cameraTarget.set(
        character.group.position.x,
        1.2,
        character.group.position.z
      );

      cameraDesired.set(
        character.group.position.x,
        7,
        character.group.position.z + 12
      );

      camera.position.lerp(cameraDesired, Math.min(delta * 4, 1));
      camera.lookAt(cameraTarget);

      // Clouds
      clouds.forEach((cloud) => {
        cloud.position.x += 0.5 * delta;
        if (cloud.position.x > 38) cloud.position.x = -38;
      });

      castle.rotation.y = Math.sin(frame * 0.25) * 0.025;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();

      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);

      character.dispose();

      scene.traverse((object) => {
        if (object.isMesh || object.isPoints) {
          object.geometry?.dispose();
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
      aria-label="BESTIEVERSE 3D Friendship Kingdom Explore Mode"
    />
  );
}
