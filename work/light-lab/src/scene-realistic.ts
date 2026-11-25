import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { gsap } from 'gsap';

export type Tuning = { light: number; duration: number; volume: number };
export const DEFAULT_TUNING: Tuning = { light: 1, duration: 900, volume: 0.45 };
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

  const object = new THREE.Group(); scene.add(object); object.rotation.y = -.16;
  const bronze = new THREE.MeshPhysicalMaterial({ color: '#ba8b42', roughness: .3, metalness: .75, clearcoat: .25 });
  function mesh(geometry: THREE.BufferGeometry, material: THREE.Material, position: [number, number, number], parent: THREE.Object3D = object) {
    const m = new THREE.Mesh(geometry, material); m.position.set(...position); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
  }
  // The screw cap belongs to the bulb; the desk stand and socket are intentionally absent.
  mesh(new THREE.CylinderGeometry(.238, .238, .50, 72), bronze, [0, .81, 0]);
  const threadPoints: THREE.Vector3[] = [];
  for (let i = 0; i <= 420; i++) {
    const t = i / 420, angle = t * Math.PI * 2 * 6;
    threadPoints.push(new THREE.Vector3(Math.cos(angle) * .245, .585 + t * .45, Math.sin(angle) * .245));
  }
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(threadPoints), 420, .022, 8, false), bronze, [0, 0, 0]);
  mesh(new THREE.TorusGeometry(.24, .018, 12, 72), bronze, [0, 1.065, 0]).rotation.x = Math.PI / 2;

  const head = new THREE.Group(); object.add(head);
  const glassMaterial = new THREE.MeshPhysicalMaterial({ color: '#fffaf0', roughness: .09, metalness: 0,
    transmission: 1, thickness: .055, ior: 1.46, clearcoat: 1, clearcoatRoughness: .06, envMapIntensity: .75 });
  const silhouette = new THREE.SplineCurve([
    new THREE.Vector2(0, 1.055), new THREE.Vector2(.225, 1.055), new THREE.Vector2(.235, 1.20),
    new THREE.Vector2(.285, 1.39), new THREE.Vector2(.43, 1.61), new THREE.Vector2(.65, 1.87),
    new THREE.Vector2(.775, 2.13), new THREE.Vector2(.78, 2.40), new THREE.Vector2(.68, 2.67),
    new THREE.Vector2(.49, 2.89), new THREE.Vector2(.25, 3.025), new THREE.Vector2(0, 3.07),
  ]).getPoints(140).map(p => new THREE.Vector2(Math.max(0, p.x), p.y));
  const envelope = mesh(new THREE.LatheGeometry(silhouette, 112), glassMaterial, [0, 0, 0], head);
  envelope.castShadow = false;
  const coreMaterial = new THREE.MeshPhysicalMaterial({ color: '#ad7836', roughness: .3, metalness: .6,
    emissive: '#ffb955', emissiveIntensity: 0 });
  const haloMaterial = new THREE.MeshStandardMaterial({ color: '#d4b27d', emissive: '#ffc975', emissiveIntensity: 0, metalness: .55, roughness: .3 });
  const support = new THREE.MeshStandardMaterial({ color: '#786950', metalness: .7, roughness: .35 });
  function wire(points: THREE.Vector3[], radius: number, material: THREE.Material) {
    const result = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 64, radius, 8, false), material, [0, 0, 0], head);
    result.castShadow = false; return result;
  }
  wire([new THREE.Vector3(-.075, 1.12, 0), new THREE.Vector3(-.10, 1.5, 0), new THREE.Vector3(-.29, 2.10, 0)], .009, support);
  wire([new THREE.Vector3(.075, 1.12, 0), new THREE.Vector3(.10, 1.5, 0), new THREE.Vector3(.29, 2.10, 0)], .009, support);
  const filament: THREE.Vector3[] = [];
  for (let i = 0; i <= 220; i++) {
    const t = i / 220;
    filament.push(new THREE.Vector3(-.29 + t * .58, 2.1 + Math.sin(t * Math.PI) * .14 + Math.sin(t * Math.PI * 24) * .025, Math.cos(t * Math.PI * 24) * .025));
  }
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(filament), 220, .009, 8, false), coreMaterial, [0, 0, 0], head).castShadow = false;
  // A slim glass stem and two connection beads remain visible through the envelope.
  const stemGlass = new THREE.MeshPhysicalMaterial({ color: '#e7e7d7', transmission: .8, thickness: .04, roughness: .12, ior: 1.45 });
  mesh(new THREE.CylinderGeometry(.055, .085, .44, 24), stemGlass, [0, 1.28, 0], head).castShadow = false;
  for (const x of [-.29, .29]) mesh(new THREE.SphereGeometry(.018, 12, 8), haloMaterial, [x, 2.1, 0], head).castShadow = false;

  const glowTexture = radialTexture();
  const groundGlowMaterial = new THREE.MeshBasicMaterial({ color: '#efb256', transparent: true, opacity: 0, map: glowTexture, depthWrite: false });
  const groundGlow = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 3.8), groundGlowMaterial);
  groundGlow.rotation.x = -Math.PI / 2; groundGlow.position.set(0, -.007, .45); scene.add(groundGlow);
  const auraMaterial = new THREE.SpriteMaterial({ color: '#ffd08a', map: glowTexture, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const aura = new THREE.Sprite(auraMaterial); aura.position.set(0, 2.18, .12); aura.scale.set(1.65, 1.65, 1); head.add(aura);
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
    coreMaterial.emissiveIntensity = amount * 28;
    coreMaterial.color.set('#ad7836').lerp(new THREE.Color('#ffdc91'), Math.min(amount, 1) * .65);
    haloMaterial.emissiveIntensity = amount * 2.2;
    innerLight.intensity = amount * 18; surfaceLight.intensity = amount * 24;
    groundGlowMaterial.opacity = amount * .28;
    groundGlow.scale.setScalar(1 + spread * 1.6);
    auraMaterial.opacity = amount * (.38 - spread * .12);
    aura.scale.setScalar(1.65 + spread * 2.5);
    scene.updateMatrixWorld(); projection.set(0, .12, 0); object.localToWorld(projection); projection.project(camera);
    onAnchor((projection.x * .5 + .5) * host.clientWidth, (-projection.y * .5 + .5) * host.clientHeight);
    renderer.render(scene, camera);
  }
  function invalidate() { if (!frame && !disposed && visible) frame = requestAnimationFrame(() => { frame = 0; draw(); }); }
  const resize = new ResizeObserver(() => {
    const { width, height } = host.getBoundingClientRect(); if (!width || !height) return;
    renderer.setSize(width, height); camera.aspect = width / height;
    const mobile = width < 700;
    camera.position.set(mobile ? 3.2 : 3.5, mobile ? 2.75 : 2.9, mobile ? 8.6 : 7.7);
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
      const duration = reducedMotion ? .12 : turningOn ? tuning.duration / 1000 : .48;
      activation = gsap.timeline({ onUpdate: invalidate, onComplete: () => {
        onPhase(turningOn ? 'lit' : 'idle'); invalidate();
      } }).to(values, { illumination: turningOn ? 1 : 0, duration, ease: turningOn ? 'power2.out' : 'power2.inOut' });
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
