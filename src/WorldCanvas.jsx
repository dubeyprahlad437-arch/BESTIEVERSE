import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function WorldCanvas() {
  const host = useRef(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#9b8fe0');
    scene.fog = new THREE.Fog('#b8a9e8', 22, 85);

    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
    camera.position.set(0, 9, 22);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    el.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xdde7ff, 0x49345f, 2.0));
    const sun = new THREE.DirectionalLight(0xffe3c4, 3.2);
    sun.position.set(-8, 18, 10);
    sun.castShadow = true;
    scene.add(sun);

    const islandMat = new THREE.MeshStandardMaterial({ color: '#6c9d83', roughness: 0.95 });
    const island = new THREE.Mesh(new THREE.CylinderGeometry(10, 7, 2.5, 9, 1), islandMat);
    island.position.y = -1.3;
    island.castShadow = true;
    island.receiveShadow = true;
    scene.add(island);

    const rock = new THREE.Mesh(
      new THREE.ConeGeometry(7.2, 8, 9),
      new THREE.MeshStandardMaterial({ color: '#665477', roughness: 1 })
    );
    rock.position.y = -6;
    scene.add(rock);

    const castle = new THREE.Group();
    const stone = new THREE.MeshStandardMaterial({ color: '#f0dff8', roughness: 0.75 });
    const towerMat = new THREE.MeshStandardMaterial({ color: '#d8c2ef', roughness: 0.8 });
    const main = new THREE.Mesh(new THREE.BoxGeometry(5, 3.2, 4), stone);
    main.position.y = 1.1;
    main.castShadow = true;
    castle.add(main);
    for (const [x,z] of [[-2.3,-1.7],[2.3,-1.7],[-2.3,1.7],[2.3,1.7]]) {
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(.55,.7,4.4,8), towerMat);
      tower.position.set(x, 1.7, z);
      tower.castShadow = true;
      castle.add(tower);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(.8,1.5,8), new THREE.MeshStandardMaterial({color:'#9d78c9'}));
      roof.position.set(x,4.65,z);
      castle.add(roof);
    }
    castle.position.set(0,0,0);
    scene.add(castle);

    const cloudMat = new THREE.MeshStandardMaterial({ color: '#fff8ff', transparent: true, opacity: .82 });
    const clouds = [];
    for (let i=0;i<12;i++) {
      const g = new THREE.Group();
      for (let j=0;j<4;j++) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(1.2 + Math.random()*.5, 12, 10), cloudMat);
        puff.position.set(j*1.25, Math.random()*.4, Math.random()*.6);
        g.add(puff);
      }
      g.position.set((Math.random()-.5)*55, 2+Math.random()*10, -15-Math.random()*35);
      g.scale.setScalar(.7+Math.random()*.7);
      scene.add(g); clouds.push(g);
    }

    const starGeo = new THREE.BufferGeometry();
    const starPositions = [];
    for(let i=0;i<450;i++) starPositions.push((Math.random()-.5)*120, Math.random()*45+5, -35-Math.random()*60);
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPositions,3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({color:'#fff4d8',size:.18}));
    scene.add(stars);

    const moon = new THREE.Mesh(new THREE.SphereGeometry(1.7,24,24), new THREE.MeshBasicMaterial({color:'#fff1cc'}));
    moon.position.set(15,18,-35); scene.add(moon);

    const resize = () => {
      const w = el.clientWidth || 800, h = el.clientHeight || 420;
      camera.aspect = w/h; camera.updateProjectionMatrix(); renderer.setSize(w,h,false);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(el);

    let frame = 0;
    let raf;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      frame += .003;
      clouds.forEach((c,i) => { c.position.x += .006 + (i%3)*.002; if(c.position.x>38)c.position.x=-38; });
      castle.rotation.y = Math.sin(frame*.25)*.025;
      renderer.render(scene,camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      renderer.dispose();
      el.innerHTML = '';
    };
  }, []);

  return <div className="world-canvas" ref={host} aria-label="Animated 3D floating island and castle" />;
}