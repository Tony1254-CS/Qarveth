'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Code2, Layers, Infinity as InfinityIcon, ArrowRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useRouter } from '../router';

// Silky FBM Domain-Warped Obsidian & Platinum-Iris Silk GLSL Shader
const silkVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const silkFragmentShader = `
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uScroll;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.03 + vec2(4.2, 1.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uResolution.xy;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * 1.45;
    p.y -= uScroll * 0.52;

    vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0);
    float t = uTime * 0.085;

    vec2 q = vec2(fbm(p + t), fbm(p + vec2(5.2, 1.3) - t * 0.7));
    vec2 w = vec2(fbm(p + 2.4 * q + vec2(1.7, 9.2) + t * 0.8), fbm(p + 2.4 * q + vec2(8.3, 2.8) - t * 0.6));
    float f = fbm(p + 2.2 * w);

    float ridge = pow(1.0 - abs(2.0 * f - 1.0), 3.3);
    float dist = length(p - m * 0.68);
    float glow = exp(-dist * dist * 1.75);

    vec3 obsidian = vec3(0.031, 0.035, 0.051);
    vec3 graphite = vec3(0.09, 0.10, 0.145);
    vec3 iris = vec3(0.545, 0.478, 0.910);
    vec3 champagne = vec3(0.867, 0.831, 0.776);

    vec3 col = mix(obsidian, graphite, smoothstep(0.15, 0.85, f));
    col += iris * ridge * (0.15 + glow * 0.26);
    col += champagne * pow(ridge, 2.0) * 0.13;

    float vignette = smoothstep(1.38, 0.24, length(uv - 0.5) * 1.45);
    col *= mix(0.64, 1.0, vignette);

    gl_FragColor = vec4(col, 1.0);
  }
`;

// Deterministic depth shards at multiple Z planes for parallax exploded-view separation
const DEPTH_SHARDS: { pos: [number, number, number]; scale: number; phase: number; iris: boolean }[] = [
  { pos: [-2.1, 1.3, 1.4], scale: 0.14, phase: 0.4, iris: true },
  { pos: [2.25, -1.2, 1.2], scale: 0.12, phase: 1.5, iris: false },
  { pos: [-1.75, -1.65, -1.2], scale: 0.18, phase: 2.3, iris: false },
  { pos: [2.45, 1.45, -1.4], scale: 0.16, phase: 3.1, iris: true },
  { pos: [0.35, 2.35, 0.6], scale: 0.11, phase: 4.2, iris: false },
  { pos: [-0.4, -2.25, 0.9], scale: 0.13, phase: 5.1, iris: true },
];

function CameraParallaxRig({ mouseRef }: { mouseRef: React.MutableRefObject<{ x: number; y: number }> }) {
  const { camera } = useThree();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetX = mouseRef.current.x * 0.44;
    const targetY = mouseRef.current.y * 0.28;
    camera.position.x += (targetX - camera.position.x) * Math.min(1, dt * 4.2);
    camera.position.y += (targetY - camera.position.y) * Math.min(1, dt * 4.2);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function SilkShaderBackdrop({
  mouseRef,
  scrollProgRef,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgRef: React.MutableRefObject<number>;
}) {
  const { size } = useThree();
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uMouse: { value: new THREE.Vector2(0.65, 0.5) },
      uScroll: { value: 0 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    if (matRef.current) {
      matRef.current.uniforms.uResolution.value.set(
        size.width * Math.min(window.devicePixelRatio, 1.5),
        size.height * Math.min(window.devicePixelRatio, 1.5)
      );
    }
  }, [size.width, size.height]);

  useFrame((_, delta) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value += Math.min(delta, 0.05);
    matRef.current.uniforms.uScroll.value = scrollProgRef.current;
    matRef.current.uniforms.uMouse.value.lerp(
      new THREE.Vector2(mouseRef.current.x * 0.5 + 0.5, mouseRef.current.y * 0.5 + 0.5),
      0.06
    );
  });

  return (
    <mesh renderOrder={-10} frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={silkVertexShader}
        fragmentShader={silkFragmentShader}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}

/**
 * Multi-plane Architectural Gyroscope + Exploded-View Depth Shards.
 * Responds to both pointer stereo parallax and sticky runway scroll scrub.
 */
function ArchitecturalSculpture({
  mouseRef,
  scrollProgRef,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgRef: React.MutableRefObject<number>;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const shardRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const s = scrollProgRef.current;

    if (rootRef.current) {
      const targetX = 1.95 - s * 1.45;
      const targetScale = 1 + s * 0.52;
      rootRef.current.position.x += (targetX - rootRef.current.position.x) * Math.min(1, dt * 5);
      rootRef.current.scale.setScalar(
        rootRef.current.scale.x + (targetScale - rootRef.current.scale.x) * Math.min(1, dt * 5)
      );
      rootRef.current.rotation.y += (mouseRef.current.x * 0.34 + s * 1.45 - rootRef.current.rotation.y) * Math.min(1, dt * 4);
      rootRef.current.rotation.x += (mouseRef.current.y * 0.22 - s * 0.28 - rootRef.current.rotation.x) * Math.min(1, dt * 4);
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.2;
      coreRef.current.rotation.x = Math.sin(t * 0.35) * 0.25;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = 0.65 + t * 0.14 + s * 1.25;
      ring1Ref.current.rotation.y = t * 0.1;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -0.8 + t * 0.18 - s * 1.55;
      ring2Ref.current.rotation.z = 0.4 + Math.cos(t * 0.3) * 0.15;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z = -t * 0.12 + s * 0.95;
      ring3Ref.current.rotation.x = -0.45 + Math.sin(t * 0.25) * 0.2;
    }

    // Radial parallax separation of floating crystalline shards on scroll
    shardRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const cfg = DEPTH_SHARDS[idx];
      const spread = 1 + s * 0.85;
      mesh.position.set(
        cfg.pos[0] * spread + Math.sin(t * 0.5 + cfg.phase) * 0.14,
        cfg.pos[1] * spread + Math.cos(t * 0.45 + cfg.phase) * 0.14,
        cfg.pos[2] * spread
      );
      mesh.rotation.x = t * 0.4 + cfg.phase;
      mesh.rotation.y = t * 0.35 + cfg.phase;
    });
  });

  return (
    <group ref={rootRef} position={[1.95, 0.05, 0]}>
      {/* Sculpted Crystalline Torus-Knot Core */}
      <mesh ref={coreRef}>
        <torusKnotGeometry args={[0.92, 0.24, 140, 28, 2, 3]} />
        <meshStandardMaterial
          color="#D6D9E2"
          metalness={0.76}
          roughness={0.2}
          emissive="#3A355C"
          emissiveIntensity={0.24}
        />
      </mesh>

      {/* Precision Hairline Wireframe Shell */}
      <mesh scale={1.06}>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshBasicMaterial color="#A79AF0" wireframe transparent opacity={0.11} />
      </mesh>

      {/* Machined Orbital Gyroscope Rings */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.95, 0.016, 16, 120]} />
        <meshStandardMaterial color="#DDD4C6" metalness={0.85} roughness={0.2} />
      </mesh>

      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.35, 0.013, 16, 120]} />
        <meshStandardMaterial color="#8B7AE8" metalness={0.5} roughness={0.24} emissive="#7C6AE6" emissiveIntensity={0.48} />
      </mesh>

      <mesh ref={ring3Ref}>
        <torusGeometry args={[2.75, 0.01, 16, 120]} />
        <meshBasicMaterial color="#ECEBE8" transparent opacity={0.22} />
      </mesh>

      {/* Multi-plane depth octahedron nodes */}
      {DEPTH_SHARDS.map((shard, idx) => (
        <mesh
          key={shard.phase}
          ref={(el) => {
            shardRefs.current[idx] = el;
          }}
          position={shard.pos}
          scale={shard.scale}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={shard.iris ? '#A79AF0' : '#DDD4C6'}
            metalness={0.82}
            roughness={0.18}
            emissive={shard.iris ? '#6854D8' : '#2D2B27'}
            emissiveIntensity={shard.iris ? 0.35 : 0.12}
          />
        </mesh>
      ))}
    </group>
  );
}

function HeroCanvas({
  isVisible,
  scrollProgRef,
}: {
  isVisible: boolean;
  scrollProgRef: React.MutableRefObject<number>;
}) {
  const mouseRef = useRef({ x: 0.2, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <Canvas
      className="hero-canvas"
      dpr={[1, 1.5]}
      frameloop={isVisible ? 'always' : 'never'}
      camera={{ position: [0, 0, 7.2], fov: 42 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.08;
      }}
    >
      <ambientLight intensity={0.48} color="#D8DCE6" />
      <directionalLight position={[-4, 6, 6]} intensity={2.45} color="#FFFFFF" />
      <directionalLight position={[5, -3, 4]} intensity={1.9} color="#8B7AE8" />
      <pointLight position={[2.2, 1.5, 3.5]} intensity={11} color="#DDD4C6" decay={2} distance={14} />

      <CameraParallaxRig mouseRef={mouseRef} />
      <SilkShaderBackdrop mouseRef={mouseRef} scrollProgRef={scrollProgRef} />
      <ArchitecturalSculpture mouseRef={mouseRef} scrollProgRef={scrollProgRef} />
    </Canvas>
  );
}

const PILLARS = [
  { icon: Code2, label: 'BUILD' },
  { icon: Layers, label: 'INNOVATE' },
  { icon: InfinityIcon, label: 'SCALE' },
];

export function Hero() {
  const { navigate } = useRouter();
  const runwayRef = useRef<HTMLDivElement>(null);
  const scrollProgRef = useRef(0);
  const [isVisible, setIsVisible] = useState(true);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end start'],
  });

  // Multi-speed split-plane parallax layers for unmistakable optical depth on scroll
  const logoY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -118]);
  const taglineY = useTransform(scrollYProgress, [0, 1], [0, -78]);
  const ctaY = useTransform(scrollYProgress, [0, 1], [0, -42]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.56, 0.86], [1, 0.72, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 0.86], [1, 0.965]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      scrollProgRef.current = v;
    });

    const el = runwayRef.current;
    if (!el) return () => unsubscribe();

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.02 }
    );
    observer.observe(el);

    return () => {
      unsubscribe();
      observer.disconnect();
    };
  }, [scrollYProgress]);

  return (
    <div id="top" ref={runwayRef} className="hero-runway">
      <div className="hero-sticky">
        <div className="hero-canvas-wrap">
          <HeroCanvas isVisible={isVisible} scrollProgRef={scrollProgRef} />
        </div>

        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            background: 'linear-gradient(100deg, rgba(8, 9, 13, 0.88) 0%, rgba(8, 9, 13, 0.56) 46%, rgba(8, 9, 13, 0.14) 85%)',
            pointerEvents: 'none',
          }}
        />

        <motion.div
          className="wrap"
          style={{
            position: 'relative',
            zIndex: 2,
            opacity: contentOpacity,
            scale: contentScale,
          }}
        >
          <div className="hero-layout">
            <div style={{ maxWidth: 640 }}>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ marginBottom: '26px', y: logoY }}
              >
                <BrandLogo size={34} showWordmark />
              </motion.div>

              <motion.h1
                className="display-xl"
                style={{ textTransform: 'uppercase', marginBottom: '18px', y: headlineY }}
              >
                <div style={{ overflow: 'hidden' }}>
                  <motion.span
                    style={{ display: 'block', color: '#ECEBE8' }}
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.08, duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                  >
                    THINK BEYOND.
                  </motion.span>
                </div>
                <div style={{ overflow: 'hidden' }}>
                  <motion.span
                    style={{
                      display: 'block',
                      background: 'linear-gradient(95deg, #ECEBE8 0%, #C8CCD6 45%, #A79AF0 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.18, duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                  >
                    BUILD WHAT&apos;S NEXT.
                  </motion.span>
                </div>
              </motion.h1>

              <motion.div style={{ y: taglineY }}>
                <motion.p
                  className="serif-editorial"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.28, duration: 0.65 }}
                  style={{
                    fontSize: 'clamp(22px, 2.3vw, 29px)',
                    color: '#DDD4C6',
                    marginBottom: '18px',
                  }}
                >
                  Intelligence. Without Limits.
                </motion.p>

                <motion.p
                  className="body-lg"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.34, duration: 0.65 }}
                  style={{ maxWidth: 510, marginBottom: '30px' }}
                >
                  A software, AI, and security engineering studio crafting resilient systems with architectural precision.
                </motion.p>
              </motion.div>

              <motion.div style={{ y: ctaY }}>
                <motion.div
                  className="hero-pillars"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.55 }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '20px',
                    padding: '10px 18px',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(14, 16, 23, 0.65)',
                    border: '1px solid var(--color-border-bright)',
                    backdropFilter: 'blur(12px)',
                    marginBottom: '32px',
                  }}
                >
                  {PILLARS.map((p, idx) => (
                    <div key={p.label} style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                      <motion.div
                        whileHover={{ y: -2, scale: 1.04 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                        style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'default' }}
                      >
                        <p.icon size={14} style={{ color: 'var(--color-iris-soft)' }} />
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '11px',
                            letterSpacing: '0.18em',
                            color: 'var(--color-fg-silver)',
                          }}
                        >
                          {p.label}
                        </span>
                      </motion.div>
                      {idx < PILLARS.length - 1 && (
                        <span style={{ width: 1, height: 13, background: 'var(--color-border-bright)' }} />
                      )}
                    </div>
                  ))}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.46, duration: 0.55 }}
                  style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center' }}
                >
                  <a
                    href="/contact"
                    data-cursor="SCOPE"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/contact');
                    }}
                    className="btn btn-primary btn-sheen mag"
                    style={{ padding: '7px 7px 7px 24px', gap: 14 }}
                  >
                    <span>Start a Project</span>
                    <span
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: '50%',
                        background: '#08090D',
                        color: '#ECEBE8',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <ArrowRight size={15} />
                    </span>
                  </a>
                  <a
                    href="/services"
                    data-cursor="VIEW"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/services');
                    }}
                    className="btn btn-secondary mag"
                  >
                    Explore Services
                  </a>
                </motion.div>
              </motion.div>
            </div>

            <div aria-hidden="true" style={{ minHeight: 220 }} />
          </div>
        </motion.div>

        {/* Scroll Prompt */}
        <motion.div
          className="hero-scroll-cue"
          style={{
            position: 'absolute',
            bottom: 24,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            color: 'var(--color-fg-subtle)',
            zIndex: 2,
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            pointerEvents: 'none',
            opacity: cueOpacity,
          }}
        >
          <span>Scroll to Explore</span>
          <motion.div
            style={{
              width: 1,
              height: 34,
              background: 'linear-gradient(180deg, var(--color-champagne), transparent)',
              transformOrigin: 'top',
            }}
            animate={{ scaleY: [0, 1, 1], opacity: [0.8, 0.8, 0], y: [0, 0, 10] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </div>
  );
}
