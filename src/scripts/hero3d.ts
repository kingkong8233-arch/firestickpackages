/**
 * Three.js hero: TV + Fire Stick + remote.
 * Loaded lazily as its own chunk by the Hero3D island — never in the
 * critical path, so static HTML paints (and indexes) first.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export function initHero3D(stage: HTMLElement): void {
  const canvas = stage.querySelector<HTMLCanvasElement>('#scene');
  if (!canvas) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let motionOn = !reduced;
  let targetRotY = -0.42;
  let targetRotX = 0.06;

  const motionBtn = stage.querySelector<HTMLButtonElement>('#motionToggle')!;
  const frontBtn = stage.querySelector<HTMLButtonElement>('#viewFront')!;
  const angleBtn = stage.querySelector<HTMLButtonElement>('#viewAngle')!;

  function setMotion(on: boolean) {
    motionOn = on;
    motionBtn.textContent = on ? 'Pause motion' : 'Play motion';
    motionBtn.setAttribute('aria-pressed', String(on));
  }
  setMotion(motionOn);
  motionBtn.addEventListener('click', () => setMotion(!motionOn));

  function setView(front: boolean) {
    targetRotY = front ? 0 : -0.42;
    targetRotX = front ? 0 : 0.06;
    frontBtn.setAttribute('aria-pressed', String(front));
    angleBtn.setAttribute('aria-pressed', String(!front));
  }
  frontBtn.addEventListener('click', () => setView(true));
  angleBtn.addEventListener('click', () => setView(false));

  try {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.4, 11.5);

    scene.add(new THREE.AmbientLight(0x8899bb, 0.9));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(5, 7, 8);
    scene.add(key);
    const rim = new THREE.PointLight(0x0088ff, 60, 30);
    rim.position.set(-7, 3, -4);
    scene.add(rim);
    const fill = new THREE.PointLight(0x00c2ff, 18, 25);
    fill.position.set(6, -3, 6);
    scene.add(fill);

    const group = new THREE.Group();
    scene.add(group);
    const darkMetal = new THREE.MeshStandardMaterial({
      color: 0x14171d,
      roughness: 0.35,
      metalness: 0.75,
    });
    const blackPlastic = new THREE.MeshStandardMaterial({
      color: 0x0b0c0f,
      roughness: 0.55,
      metalness: 0.25,
    });

    const roundedBox = (
      w: number,
      h: number,
      d: number,
      r: number,
      mat: THREE.Material
    ) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), mat);

    /* TV */
    const tv = new THREE.Group();
    tv.add(roundedBox(6.4, 3.8, 0.28, 0.09, darkMetal));

    const sc = document.createElement('canvas');
    sc.width = 1024;
    sc.height = 600;
    const g = sc.getContext('2d')!;
    const grad = g.createLinearGradient(0, 0, 1024, 600);
    grad.addColorStop(0, '#06182e');
    grad.addColorStop(1, '#02060d');
    g.fillStyle = grad;
    g.fillRect(0, 0, 1024, 600);
    g.fillStyle = '#00a8ff';
    g.font = '900 54px Archivo, Arial, sans-serif';
    g.fillText('IPTV STREAM', 48, 84);
    g.fillStyle = '#cfe6ff';
    g.font = '600 30px Inter, Arial, sans-serif';
    g.fillText('28,000+ channels · 4K Ultra HD', 50, 130);
    const tileColors = ['#123a5e', '#0077e6', '#1c2733', '#1c2733', '#0e4d8f', '#1c2733'];
    const labels = ['SPORTS', 'MOVIES', 'LIVE TV', 'KIDS', '4K', 'WORLD'];
    for (let i = 0; i < 6; i++) {
      const x = 48 + (i % 3) * 312;
      const y = 170 + Math.floor(i / 3) * 196;
      g.fillStyle = tileColors[i];
      g.beginPath();
      g.roundRect(x, y, 284, 168, 18);
      g.fill();
      g.fillStyle = 'rgba(255,255,255,.92)';
      g.font = '800 34px Archivo, Arial, sans-serif';
      g.fillText(labels[i], x + 26, y + 98);
    }
    const screenTex = new THREE.CanvasTexture(sc);
    screenTex.colorSpace = THREE.SRGBColorSpace;
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(6.05, 3.45),
      new THREE.MeshStandardMaterial({
        map: screenTex,
        emissive: 0xffffff,
        emissiveMap: screenTex,
        emissiveIntensity: 0.85,
        roughness: 0.4,
      })
    );
    screen.position.z = 0.16;
    tv.add(screen);
    const neck = roundedBox(1.1, 0.42, 0.22, 0.06, darkMetal);
    neck.position.y = -2.05;
    tv.add(neck);
    const base = roundedBox(2.6, 0.16, 0.9, 0.06, darkMetal);
    base.position.y = -2.32;
    tv.add(base);
    tv.position.set(-0.55, 0.45, 0);
    group.add(tv);

    /* Fire Stick dongle */
    const stick = new THREE.Group();
    stick.add(roundedBox(0.62, 1.9, 0.34, 0.14, blackPlastic));
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.64, 0.1, 0.36),
      new THREE.MeshStandardMaterial({
        color: 0x00a8ff,
        emissive: 0x0077e6,
        emissiveIntensity: 1.4,
        roughness: 0.4,
      })
    );
    stripe.position.y = 0.55;
    stick.add(stripe);
    const hdmi = roundedBox(
      0.4,
      0.42,
      0.2,
      0.04,
      new THREE.MeshStandardMaterial({ color: 0xc9d2dd, roughness: 0.25, metalness: 1 })
    );
    hdmi.position.y = 1.14;
    stick.add(hdmi);
    stick.position.set(3.15, 0.75, 0.7);
    stick.rotation.z = -0.28;
    group.add(stick);

    /* Remote */
    const remote = new THREE.Group();
    remote.add(roundedBox(0.78, 2.5, 0.3, 0.16, blackPlastic));
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.27, 0.055, 16, 40),
      new THREE.MeshStandardMaterial({ color: 0x2a3038, roughness: 0.4, metalness: 0.5 })
    );
    ring.position.set(0, 0.62, 0.17);
    remote.add(ring);
    const okBtn = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.06, 28),
      new THREE.MeshStandardMaterial({
        color: 0x0077e6,
        emissive: 0x005bb5,
        emissiveIntensity: 0.7,
        roughness: 0.4,
      })
    );
    okBtn.rotation.x = Math.PI / 2;
    okBtn.position.set(0, 0.62, 0.18);
    remote.add(okBtn);
    for (let r = 0; r < 6; r++) {
      const b = new THREE.Mesh(
        new THREE.CylinderGeometry(0.085, 0.085, 0.05, 20),
        new THREE.MeshStandardMaterial({ color: 0x232830, roughness: 0.5, metalness: 0.3 })
      );
      b.rotation.x = Math.PI / 2;
      b.position.set(r % 2 === 0 ? -0.19 : 0.19, -0.05 - Math.floor(r / 2) * 0.34, 0.17);
      remote.add(b);
    }
    remote.position.set(3.35, -1.35, 1.15);
    remote.rotation.z = 0.22;
    remote.rotation.y = -0.35;
    group.add(remote);

    /* Soft particles */
    const pGeo = new THREE.BufferGeometry();
    const pts: number[] = [];
    for (let p = 0; p < 220; p++) {
      pts.push((Math.random() - 0.5) * 15, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 6 - 2);
    }
    pGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const pc = document.createElement('canvas');
    pc.width = pc.height = 64;
    const pg = pc.getContext('2d')!;
    const pgrad = pg.createRadialGradient(32, 32, 0, 32, 32, 32);
    pgrad.addColorStop(0, 'rgba(120,200,255,1)');
    pgrad.addColorStop(1, 'rgba(120,200,255,0)');
    pg.fillStyle = pgrad;
    pg.fillRect(0, 0, 64, 64);
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        size: 0.14,
        map: new THREE.CanvasTexture(pc),
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
      })
    );
    scene.add(particles);

    /* Pointer drag / parallax */
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let dragRotY = 0;
    let dragRotX = 0;
    let pointerNX = 0;
    let pointerNY = 0;
    canvas.addEventListener('pointerdown', (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      pointerNX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerNY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (!dragging) return;
      dragRotY = Math.max(-0.9, Math.min(0.9, dragRotY + (e.clientX - lastX) * 0.005));
      dragRotX = Math.max(-0.4, Math.min(0.4, dragRotX + (e.clientY - lastY) * 0.003));
      lastX = e.clientX;
      lastY = e.clientY;
    });
    ['pointerup', 'pointercancel'].forEach((ev) =>
      canvas.addEventListener(ev, () => (dragging = false))
    );

    function resize() {
      const w = stage.clientWidth;
      const h = canvas!.clientHeight || 460;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = camera.aspect < 0.9 ? 15.5 : 11.5;
      camera.updateProjectionMatrix();
    }
    window.addEventListener('resize', resize);
    resize();

    const clock = new THREE.Clock();
    let elapsed = 0;
    function animate() {
      requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      if (motionOn) elapsed += dt;
      const t = elapsed;
      const wantY =
        targetRotY + dragRotY + (motionOn ? Math.sin(t * 0.45) * 0.08 + pointerNX * 0.1 : 0);
      const wantX = targetRotX + dragRotX + (motionOn ? pointerNY * 0.05 : 0);
      group.rotation.y += (wantY - group.rotation.y) * 0.06;
      group.rotation.x += (wantX - group.rotation.x) * 0.06;
      group.position.y = motionOn ? Math.sin(t * 1.1) * 0.12 : 0;
      stick.rotation.y = motionOn ? Math.sin(t * 0.8) * 0.35 : 0.2;
      stick.position.y = 0.75 + (motionOn ? Math.sin(t * 1.4) * 0.14 : 0);
      remote.rotation.y = -0.35 + (motionOn ? Math.cos(t * 0.7) * 0.18 : 0);
      particles.rotation.y = motionOn ? t * 0.02 : 0;
      renderer.render(scene, camera);
    }
    group.rotation.y = targetRotY;
    group.rotation.x = targetRotX;
    animate();
  } catch {
    stage.classList.add('no-webgl');
  }
}
