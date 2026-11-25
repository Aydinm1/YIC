import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { gsap } from 'gsap';

export type Tuning = { light: number; duration: number; volume: number };
export const DEFAULT_TUNING: Tuning = { light: 1, duration: 1200, volume: 0.45 };
export type Phase = 'idle' | 'lighting' | 'lit' | 'dimming';
export interface LightScene {
  activate(): boolean; reset(): void;
  tune(value: Tuning): void; dispose(): void;
}

function radialTexture() {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, 'rgba(255,255,255,1)'); gradient.addColorStop(.25, 'rgba(255,255,255,.55)');
  gradient.addColorStop(.6, 'rgba(255,255,255,.12)'); gradient.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

export function createLightScene(host: HTMLElement, onAnchor: (x: number, y: number) => void,
  onPhase: (phase: Phase) => void, reducedMotion: boolean): LightScene {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.setClearColor('#090f0d');
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#090f0d');
  scene.fog = new THREE.Fog('#090f0d', 13, 24);
  const camera = new THREE.PerspectiveCamera(31, 1, .1, 40);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment(); const environment = pmrem.fromScene(room, .055);
  scene.environment = environment.texture; scene.environmentIntensity = .7;
  room.dispose(); pmrem.dispose();

  const ambient = new THREE.HemisphereLight('#fffaf0', '#a3b0a4', 1.4); scene.add(ambient);
  const key = new THREE.DirectionalLight('#fff9ef', 2.7); key.position.set(-3.5, 7, 5);
  key.castShadow = true; key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = key.shadow.camera.bottom = -4; key.shadow.camera.right = key.shadow.camera.top = 4;
  key.shadow.camera.near = .1; key.shadow.camera.far = 18; key.shadow.bias = -.00015; key.shadow.normalBias = .02;
  key.shadow.radius = 4; scene.add(key);
  const fill = new THREE.DirectionalLight('#f2f5f2', 1.2); fill.position.set(4, 3, -3); scene.add(fill);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(100, 100), new THREE.MeshStandardMaterial({ color: '#f5f3ec', roughness: .93, metalness: 0 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -.015; floor.receiveShadow = true; scene.add(floor);

  // A soft, dimensional rendering of the kit's ring, gold centre and three rays.
  const object = new THREE.Group(); scene.add(object);
  const head = new THREE.Group(); object.add(head);
  const forest = new THREE.MeshPhysicalMaterial({ color: '#12382b', roughness: .72, metalness: 0, clearcoat: .06 });
  const paper = new THREE.MeshPhysicalMaterial({ color: '#fbfaf7', roughness: .65, metalness: 0 });
  const coreMaterial = new THREE.MeshPhysicalMaterial({ color: '#e7a735', roughness: .64, metalness: 0,
    emissive: '#e7a735', emissiveIntensity: 0, clearcoat: .2 });
  function mesh(geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z = 0) {
    const result = new THREE.Mesh(geometry, material); result.position.set(x, y, z);
    result.castShadow = true; result.receiveShadow = true; head.add(result); return result;
  }
  function stroke(x: number, y: number, length: number, radius: number, angle: number, material: THREE.Material) {
    const result = mesh(new THREE.CapsuleGeometry(radius, length, 8, 24), material, x, y);
    result.rotation.z = angle; return result;
  }
  mesh(new THREE.CylinderGeometry(.66, .66, .12, 80), paper, 0, 2.04, -.025).rotation.x = Math.PI / 2;
  mesh(new THREE.TorusGeometry(.70, .108, 24, 96), forest, 0, 2.04, .05);
  const centre = mesh(new THREE.SphereGeometry(.292, 48, 32), coreMaterial, 0, 2.04, .12);
  centre.scale.z = .55;
  stroke(0, 1.20, .20, .10, 0, forest);
  stroke(0, 1.00, .60, .10, Math.PI / 2, forest);
  stroke(0, .71, .51, .10, Math.PI / 2, forest);
  stroke(0, .42, .32, .10, Math.PI / 2, forest);
  stroke(0, 3.15, .24, .09, 0, coreMaterial);
  stroke(-.79, 2.94, .23, .09, Math.PI / 4, coreMaterial);
  stroke(.79, 2.94, .23, .09, -Math.PI / 4, coreMaterial);

  const glowTexture = radialTexture();
  const groundGlowMaterial = new THREE.MeshBasicMaterial({ color: '#efb256', transparent: true, opacity: 0, map: glowTexture, depthWrite: false });
  const groundGlow = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 3.8), groundGlowMaterial);
  groundGlow.rotation.x = -Math.PI / 2; groundGlow.position.set(0, -.007, .45); scene.add(groundGlow);
  const auraMaterial = new THREE.SpriteMaterial({ color: '#ffd08a', map: glowTexture, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const aura = new THREE.Sprite(auraMaterial); aura.position.set(0, 2.04, -.14); aura.scale.set(1.65, 1.65, 1); head.add(aura);
  const innerLight = new THREE.PointLight('#ffc474', 0, 12, 2); innerLight.position.set(0, 2.18, .05); object.add(innerLight);
  const surfaceLight = new THREE.SpotLight('#ffc16d', 0, 10, Math.PI / 2.3, 1, 1.6);
  surfaceLight.position.set(0, 1.25, .45); surfaceLight.target.position.set(0, 0, .55); scene.add(surfaceLight, surfaceLight.target);

  let disposed = false, visible = true, lit = false;
  let tuning = { ...DEFAULT_TUNING }; let frame = 0;
  let activation: gsap.core.Timeline | undefined;
  const values = { illumination: 0 };
  const projection = new THREE.Vector3();
  const app = host.closest<HTMLElement>('.app');
  const night = new THREE.Color('#090f0d'), day = new THREE.Color('#f5f3ec');
  const nightInk = new THREE.Color('#e7e4d8'), dayInk = new THREE.Color('#17382d');
  const nightMuted = new THREE.Color('#a8b0a5'), dayMuted = new THREE.Color('#69776c');
  const worldColor = new THREE.Color(), inkColor = new THREE.Color(), mutedColor = new THREE.Color();
  const darkFace = new THREE.Color('#0b1712'), lightFace = new THREE.Color('#fbfaf7');
  const darkCentre = new THREE.Color('#3d321b'), lightCentre = new THREE.Color('#e7a735');
  const darkForest = new THREE.Color('#29533f'), lightForest = new THREE.Color('#12382b');
  function draw() {
    if (disposed || !visible) return;
    const amount = values.illumination * tuning.light;
    // The filament catches first; its light then opens up the entire room.
    const spread = THREE.MathUtils.smoothstep(values.illumination, .08, 1);
    worldColor.copy(night).lerp(day, spread);
    scene.background = worldColor; scene.fog!.color.copy(worldColor);
    floor.material.color.copy(worldColor);
    scene.environmentIntensity = .09 + spread * .61;
    ambient.intensity = .055 + spread * 1.345;
    key.intensity = .13 + spread * 2.57;
    fill.intensity = .07 + spread * 1.13;
    app?.style.setProperty('--world', worldColor.getStyle());
    app?.style.setProperty('--ink', inkColor.copy(nightInk).lerp(dayInk, spread).getStyle());
    app?.style.setProperty('--muted', mutedColor.copy(nightMuted).lerp(dayMuted, spread).getStyle());
    coreMaterial.emissiveIntensity = amount * .35;
    // The unlit face recedes into the room rather than reading as a white egg.
    paper.color.copy(darkFace).lerp(lightFace, spread);
    coreMaterial.color.copy(darkCentre).lerp(lightCentre, spread);
    forest.color.copy(darkForest).lerp(lightForest, spread);
    innerLight.intensity = amount * 1.8; surfaceLight.intensity = amount * 6;
    groundGlowMaterial.opacity = amount * .28;
    groundGlow.scale.setScalar(1 + spread * 1.6);
    auraMaterial.opacity = amount * .16;
    aura.scale.setScalar(1.65 + spread * 2.5);
    scene.updateMatrixWorld(); projection.set(0, -.10, 0); object.localToWorld(projection); projection.project(camera);
    onAnchor((projection.x * .5 + .5) * host.clientWidth, (-projection.y * .5 + .5) * host.clientHeight);
    renderer.render(scene, camera);
  }
  function invalidate() { if (!frame && !disposed && visible) frame = requestAnimationFrame(() => { frame = 0; draw(); }); }
  const resize = new ResizeObserver(() => {
    const { width, height } = host.getBoundingClientRect(); if (!width || !height) return;
    renderer.setSize(width, height); camera.aspect = width / height;
    const mobile = width < 700;
    camera.position.set(mobile ? 3.2 : 3.5, mobile ? 2.75 : 2.9, mobile ? 8.6 : 7.7);
    object.rotation.y = Math.atan2(camera.position.x, camera.position.z) - .10;
    camera.fov = mobile ? 35 : 31; camera.lookAt(0, mobile ? 1.5 : 1.45, 0); camera.updateProjectionMatrix();
    invalidate();
  }); resize.observe(host);
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) invalidate(); }); observer.observe(host);
  const visibility = () => { visible = !document.hidden; if (visible) invalidate(); };
  document.addEventListener('visibilitychange', visibility);
  const contextLost = (event: Event) => { event.preventDefault(); host.dispatchEvent(new CustomEvent('scene-error', { bubbles: true })); };
  renderer.domElement.addEventListener('webglcontextlost', contextLost);

  return {
    activate() {
      const turningOn = !lit;
      lit = turningOn;
      activation?.kill();
      onPhase(turningOn ? 'lighting' : 'dimming');
      gsap.killTweensOf(values);
      const duration = reducedMotion ? .12 : turningOn ? tuning.duration / 1000 : .16;
      activation = gsap.timeline({ onUpdate: invalidate, onComplete: () => {
        onPhase(turningOn ? 'lit' : 'idle'); invalidate();
      } }).to(values, { illumination: turningOn ? 1 : 0, duration, ease: turningOn ? 'power1.inOut' : 'power1.out' });
      return true;
    },
    reset() { activation?.kill(); gsap.killTweensOf(values); lit = false; onPhase('idle');
      gsap.to(values, { illumination: 0, duration: reducedMotion ? .08 : .28, ease: 'power2.out', onUpdate: invalidate }); },
    tune(next) { tuning = { ...next }; invalidate(); },
    dispose() {
      disposed = true; activation?.kill(); gsap.killTweensOf(values); cancelAnimationFrame(frame); resize.disconnect(); observer.disconnect();
      document.removeEventListener('visibilitychange', visibility); renderer.domElement.removeEventListener('webglcontextlost', contextLost);
      const geometries = new Set<THREE.BufferGeometry>(), materials = new Set<THREE.Material>();
      scene.traverse(o => { if (o instanceof THREE.Mesh) { geometries.add(o.geometry); const ms = Array.isArray(o.material) ? o.material : [o.material]; ms.forEach(m => materials.add(m)); } if (o instanceof THREE.Sprite) materials.add(o.material); });
      geometries.forEach(g => g.dispose()); materials.forEach(m => m.dispose()); glowTexture.dispose(); environment.dispose();
      key.shadow.dispose(); renderer.renderLists.dispose(); renderer.dispose(); renderer.domElement.remove();
    },
  };
}
