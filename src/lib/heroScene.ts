import {
  AdditiveBlending,
  Clock,
  Color,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  WebGLRenderer,
} from 'three';

const SIMPLEX_3D_GLSL = `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise3(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`;

const SIMPLEX_2D_GLSL = `
vec3 mod289_2(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289_2v(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute_2(vec3 x) { return mod289_2(((x * 34.0) + 1.0) * x); }

float snoise2(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289_2v(i);
  vec3 p = permute_2(permute_2(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float waveHeight(vec2 p, float t) {
  float w1 = snoise2(vec2(p.x * 0.34 + t * 0.14, p.y * 0.42 - t * 0.18)) * 0.16;
  float w2 = snoise2(vec2(p.x * 0.85 - t * 0.24, p.y * 1.15 + t * 0.12)) * 0.06;
  float w3 = sin(p.x * 0.75 + p.y * 1.5 - t * 0.85) * 0.025;
  return w1 + w2 + w3;
}
`;

export interface HeroSceneController {
  setTheme: (isLight: boolean) => void;
  destroy: () => void;
}

export function mountHeroScene(
  container: HTMLElement,
  initialIsLight: boolean
): HeroSceneController {
  const width = Math.max(container.clientWidth, 320);
  const height = Math.max(container.clientHeight, 480);

  const scene = new Scene();
  const camera = new PerspectiveCamera(42, width / height, 0.1, 60);
  const baseCamPos = { x: 0, y: 0.42, z: 5.4 };
  camera.position.set(baseCamPos.x, baseCamPos.y, baseCamPos.z);

  const renderer = new WebGLRenderer({
    antialias: false,
    alpha: true,
    powerPreference: 'default',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
  renderer.setSize(width, height);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.domElement.className = 'hero__webgl-canvas';
  renderer.domElement.style.position = 'absolute';
  renderer.domElement.style.inset = '0';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.opacity = '0';
  renderer.domElement.style.transition = 'opacity 600ms cubic-bezier(0.22, 1, 0.38, 1)';
  renderer.domElement.style.pointerEvents = 'none';

  container.insertBefore(renderer.domElement, container.querySelector('.hero__scrim'));

  // Theme-reactive palette uniforms
  const bgDark = new Color('#0A0F14');
  const bgLight = new Color('#E6DFCF');
  const seaDeepDark = new Color('#070C11');
  const seaDeepLight = new Color('#1D3B48');
  const seaTeal = new Color('#2C5364');
  const goldCore = new Color('#C9A84C');
  const emberEdge = new Color('#7D3616');

  scene.background = (initialIsLight ? bgLight : bgDark).clone();

  // 1. Sun Sphere — noise-displaced warm gold -> ember + living plasma & Fresnel rim
  const sunGeo = new SphereGeometry(1.48, 32, 24);
  const sunMat = new ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uGold: { value: goldCore.clone() },
      uCore: { value: new Color('#FFE7A3') },
      uEmber: { value: emberEdge.clone() },
    },
    vertexShader: `
      ${SIMPLEX_3D_GLSL}
      uniform float uTime;
      varying vec3 vNormalWorld;
      varying vec3 vPosWorld;
      varying float vNoise;

      void main() {
        float n1 = snoise3(normal * 3.4 + vec3(uTime * 0.34, uTime * 0.26, -uTime * 0.28));
        float n2 = snoise3(normal * 6.8 - vec3(uTime * 0.22, -uTime * 0.31, uTime * 0.19)) * 0.45;
        float n = n1 + n2;
        vNoise = n;
        vec3 displaced = position + normal * (n * 0.032);
        vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
        vPosWorld = worldPos.xyz;
        vNormalWorld = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uGold;
      uniform vec3 uCore;
      uniform vec3 uEmber;
      varying vec3 vNormalWorld;
      varying vec3 vPosWorld;
      varying float vNoise;

      void main() {
        vec3 viewDir = normalize(cameraPosition - vPosWorld);
        float ndotv = clamp(dot(normalize(vNormalWorld), viewDir), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.2);
        float pulse = 0.85 + 0.25 * sin(uTime * 0.95);

        float swirl = vNoise * 0.22 + 0.06 * sin(uTime * 1.1 + vPosWorld.y * 2.4);
        vec3 base = mix(uEmber, uGold, smoothstep(0.04, 0.72, ndotv + swirl));
        base = mix(base, uCore, smoothstep(0.56, 0.96, ndotv + swirl * 0.9));
        vec3 rimGlow = vec3(1.0, 0.86, 0.52) * fresnel * pulse;
        vec3 color = base + rimGlow;

        gl_FragColor = vec4(color, 1.0);
      }
    `,
  });
  const sunMesh = new Mesh(sunGeo, sunMat);

  // 2. Solar Corona Aura (breathing radial glow + subtle solar ray shimmer)
  const coronaGeo = new PlaneGeometry(5.2, 5.2);
  const coronaMat = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uColorInner: { value: new Color('#C9A84C') },
      uColorOuter: { value: new Color('#2C5364') },
      uAlphaScale: { value: initialIsLight ? 0.5 : 0.8 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColorInner;
      uniform vec3 uColorOuter;
      uniform float uAlphaScale;
      varying vec2 vUv;

      void main() {
        vec2 centered = vUv - vec2(0.5);
        float dist = length(centered) * 2.0;
        float angle = atan(centered.y, centered.x);
        float breath = 2.95 - 0.38 * sin(uTime * 0.65);
        float rays = 1.0 + 0.1 * sin(angle * 7.0 - uTime * 0.55) * smoothstep(0.2, 0.85, dist);
        float glow = exp(-dist * breath) * smoothstep(1.0, 0.1, dist) * rays;
        vec3 col = mix(uColorOuter, uColorInner, smoothstep(0.75, 0.0, dist));
        gl_FragColor = vec4(col, glow * uAlphaScale);
      }
    `,
  });
  const coronaMesh = new Mesh(coronaGeo, coronaMat);

  const updateSunPlacement = (vpWidth: number) => {
    const sunX = vpWidth >= 900 ? 1.68 : 0.42;
    const sunY = -0.18;
    const sunZ = -5.4;
    sunMesh.position.set(sunX, sunY, sunZ);
    coronaMesh.position.set(sunX, sunY + 0.06, sunZ - 0.35);
    return { x: sunX, y: sunY, z: sunZ };
  };

  let sunPos = updateSunPlacement(width);
  scene.add(coronaMesh);
  scene.add(sunMesh);

  // 3. Dark Undulating Sea (simplex-noise plane, #2C5364 undertow, golden sun path)
  const seaGeo = new PlaneGeometry(26, 16, 36, 24);
  seaGeo.rotateX(-Math.PI / 2);

  const seaMat = new ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSunPos: { value: sunMesh.position.clone() },
      uSeaDeep: { value: (initialIsLight ? seaDeepLight : seaDeepDark).clone() },
      uSeaTeal: { value: seaTeal.clone() },
      uGold: { value: goldCore.clone() },
      uSkyHorizon: { value: (initialIsLight ? bgLight : bgDark).clone() },
    },
    vertexShader: `
      ${SIMPLEX_2D_GLSL}
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec3 vNormalWorld;
      varying float vWave;

      void main() {
        vec3 pos = position;
        float eps = 0.14;
        float h = waveHeight(pos.xz, uTime);
        float hX = waveHeight(pos.xz + vec2(eps, 0.0), uTime);
        float hZ = waveHeight(pos.xz + vec2(0.0, eps), uTime);
        pos.y += h;
        vWave = h;
        vec3 localNormal = normalize(vec3(h - hX, eps * 1.4, h - hZ));
        vNormalWorld = normalize(mat3(modelMatrix) * localNormal);
        vec4 world = modelMatrix * vec4(pos, 1.0);
        vWorldPos = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: `
      uniform vec3 uSunPos;
      uniform vec3 uSeaDeep;
      uniform vec3 uSeaTeal;
      uniform vec3 uGold;
      uniform vec3 uSkyHorizon;
      varying vec3 vWorldPos;
      varying vec3 vNormalWorld;
      varying float vWave;

      void main() {
        vec3 normal = normalize(vNormalWorld);

        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        vec3 sunDir = normalize(uSunPos - vWorldPos);
        vec3 halfVec = normalize(sunDir + viewDir);

        float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.4);
        float crest = smoothstep(-0.12, 0.16, vWave);

        vec3 waterBase = mix(uSeaDeep, uSeaTeal, crest * 0.72 + fresnel * 0.42);

        // Specular sun reflection column across undulating waves
        float specSharp = pow(max(dot(normal, halfVec), 0.0), 72.0);
        float specBroad = pow(max(dot(normal, halfVec), 0.0), 14.0);
        float sunColumn = exp(-abs(vWorldPos.x - uSunPos.x) * 0.42);
        vec3 sunGlint = uGold * (specSharp * 1.5 + specBroad * 0.34) * (0.45 + sunColumn);

        // Distance horizon mist blend
        float dist = length(vWorldPos.xz - cameraPosition.xz);
        float fog = smoothstep(5.5, 16.5, dist);
        vec3 color = mix(waterBase + sunGlint, mix(uSkyHorizon, uSeaTeal, 0.32), fog);

        gl_FragColor = vec4(color, 1.0);
      }
    `,
  });

  const seaMesh = new Mesh(seaGeo, seaMat);
  seaMesh.position.set(0, -0.58, -3.2);
  scene.add(seaMesh);

  // Passive drift camera state (pointer + scroll parallax capped to +-2 degrees)
  const targetParallax = { x: 0, y: 0 };
  const currentParallax = { x: 0, y: 0 };
  const maxRad = (2 * Math.PI) / 180; // +-2 deg

  const onPointerMove = (event: PointerEvent) => {
    const nx = (event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
    const ny = (event.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
    targetParallax.x = nx * maxRad;
    targetParallax.y = -ny * maxRad;
  };

  let scrollFactor = 0;
  const onScroll = () => {
    const h = Math.max(container.clientHeight, 1);
    scrollFactor = Math.min(Math.max(window.scrollY / h, 0), 1);
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });

  const onResize = () => {
    const nextW = Math.max(container.clientWidth, 320);
    const nextH = Math.max(container.clientHeight, 480);
    camera.aspect = nextW / nextH;
    camera.updateProjectionMatrix();
    renderer.setSize(nextW, nextH);
    sunPos = updateSunPlacement(nextW);
    seaMat.uniforms.uSunPos.value.copy(sunMesh.position);
  };
  window.addEventListener('resize', onResize, { passive: true });

  // Pause rendering when hero leaves viewport or tab becomes hidden
  let isInViewport = true;
  let isTabVisible = !document.hidden;
  let rafId = 0;
  let isDisposed = false;
  let lastRenderMs = 0;
  const clock = new Clock();

  const animate = (nowMs: number = 0) => {
    if (isDisposed || !isInViewport || !isTabVisible) {
      rafId = 0;
      return;
    }

    if (nowMs - lastRenderMs < 32) {
      rafId = window.requestAnimationFrame(animate);
      return;
    }
    lastRenderMs = nowMs;

    const elapsed = clock.getElapsedTime();
    sunMat.uniforms.uTime.value = elapsed;
    coronaMat.uniforms.uTime.value = elapsed;
    seaMat.uniforms.uTime.value = elapsed;

    // Gentle tidal drowning/rising motion of the hidden sun beneath the sea horizon
    const sunDip = Math.sin(elapsed * 0.42) * 0.16;
    const sunSwayX = Math.cos(elapsed * 0.21) * 0.06;
    sunMesh.rotation.y = elapsed * 0.12;
    sunMesh.rotation.z = Math.sin(elapsed * 0.18) * 0.05;
    sunMesh.position.y = sunPos.y + sunDip;
    sunMesh.position.x = sunPos.x + sunSwayX;

    coronaMesh.position.y = sunMesh.position.y + 0.06;
    coronaMesh.position.x = sunMesh.position.x;
    const coronaScale = 1 + Math.sin(elapsed * 0.42) * 0.08;
    coronaMesh.scale.set(coronaScale, coronaScale, 1);

    // Keep water reflections locked to the rising/dipping sun
    seaMat.uniforms.uSunPos.value.copy(sunMesh.position);

    // Smooth-damped +-2 degree camera drift
    const scrollPitch = -scrollFactor * maxRad;
    currentParallax.x += (targetParallax.x - currentParallax.x) * 0.05;
    currentParallax.y += (targetParallax.y + scrollPitch - currentParallax.y) * 0.05;

    camera.position.x = baseCamPos.x + Math.sin(currentParallax.x) * 1.4;
    camera.position.y = baseCamPos.y + Math.sin(currentParallax.y) * 0.65;
    camera.lookAt(sunMesh.position.x * 0.28, -0.22 + currentParallax.y * 0.4, -5.2);

    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(animate);
  };

  const syncPlayback = () => {
    if (isDisposed) return;
    if (isInViewport && isTabVisible && rafId === 0) {
      clock.start();
      rafId = window.requestAnimationFrame(animate);
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      isInViewport = entries.some((entry) => entry.isIntersecting);
      syncPlayback();
    },
    { threshold: 0.02 }
  );
  io.observe(container);

  const onVisibilityChange = () => {
    isTabVisible = !document.hidden;
    syncPlayback();
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  // First frame render + smooth fade-in over static poster
  renderer.render(scene, camera);
  requestAnimationFrame(() => {
    if (!isDisposed) renderer.domElement.style.opacity = '1';
  });
  syncPlayback();

  return {
    setTheme: (isLight: boolean) => {
      scene.background = (isLight ? bgLight : bgDark).clone();
      seaMat.uniforms.uSeaDeep.value.copy(isLight ? seaDeepLight : seaDeepDark);
      seaMat.uniforms.uSkyHorizon.value.copy(isLight ? bgLight : bgDark);
      coronaMat.uniforms.uAlphaScale.value = isLight ? 0.48 : 0.75;
    },
    destroy: () => {
      if (isDisposed) return;
      isDisposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      sunGeo.dispose();
      sunMat.dispose();
      coronaGeo.dispose();
      coronaMat.dispose();
      seaGeo.dispose();
      seaMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
