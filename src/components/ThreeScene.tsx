'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useRef, useMemo, useEffect, useState } from 'react';
import * as THREE from 'three';
import { Html } from '@react-three/drei';

// Custom shaders
const vertexShader = `
  varying vec2 vUv;
  varying vec3 vPosition;
  void main() {
    vUv = uv;
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uScroll;
  
  #define PI 3.14159265359
  
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }
  
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = p * 2.02 + 7.0;
      a *= 0.5;
    }
    return v;
  }
  
  vec3 hsv2rgb(vec3 c) {
    vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
    vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
    return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
  }
  
  void main() {
    vec2 uv = gl_FragCoord.xy / uResolution;
    vec2 center = uMouse * vec2(uResolution.x / uResolution.y, 1.0);
    vec2 p = uv * 1.5 + vec2(0.0, uScroll * 0.0008);
    
    float k = uTime * 0.035;
    vec2 q = vec2(fbm(p + k), fbm(p + vec2(5.2, 1.3) - k));
    vec2 w = vec2(fbm(p + 3.0 * q + vec2(1.7, 9.2) + k * 1.5), fbm(p + 3.0 * q + vec2(8.3, 2.8) - k));
    float f = fbm(p + 3.0 * w);
    
    float ridge = pow(1.0 - abs(2.0 * f - 1.0), 3.0);
    float d = distance(uv, center * 0.5 + 0.5);
    float g = exp(-d * d * 6.0);
    
    vec3 base = mix(vec3(0.043, 0.043, 0.047), vec3(0.12, 0.10, 0.08), f * f * 1.5);
    vec3 gold = vec3(0.84, 0.66, 0.21);
    vec3 goldLight = vec3(0.91, 0.77, 0.43);
    
    vec3 color = base;
    color += gold * ridge * 0.28 * (0.4 + g * 1.2);
    color += goldLight * g * 0.08;
    
    // Subtle color shift based on scroll
    float hueShift = sin(uTime * 0.1 + uScroll * 0.001) * 0.05;
    color.r += hueShift;
    color.b -= hueShift * 0.5;
    
    // Vignette
    float vignette = smoothstep(1.5, 0.2, length(gl_FragCoord.xy / uResolution - 0.5) * 1.7);
    color *= mix(0.55, 1.0, vignette);
    
    // Fade with scroll
    color *= mix(1.0, 0.4, clamp(uScroll / 1200.0, 0.0, 1.0));
    
    gl_FragColor = vec4(color, 1.0);
  }
`;

// Shader background mesh
function ShaderBackground() {
  const { viewport } = useThree();
  const ref = useRef<THREE.Mesh>(null);
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame((_, delta) => {
    if (ref.current) {
      const mat = ref.current.material as THREE.ShaderMaterial;
      mat.uniforms.uTime.value += delta * 1000;
      mat.uniforms.uScroll.value = scroll;
    }
  });

  const material = useMemo(() => 
    new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(viewport.width, viewport.height) },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uScroll: { value: 0 },
      },
    }), 
  [viewport.width, viewport.height]);

  return (
    <mesh ref={ref} geometry={new THREE.PlaneGeometry(2, 2)} renderOrder={-1} material={material} />
  );
}

// Floating geometric shapes
function FloatingGeometry({ index }: { index: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => {
    const geometries = [
      new THREE.IcosahedronGeometry(1, 0),
      new THREE.OctahedronGeometry(1, 0),
      new THREE.TetrahedronGeometry(1, 0),
      new THREE.DodecahedronGeometry(1, 0),
    ];
    return geometries[index % geometries.length];
  }, [index]);

  useFrame((state, delta) => {
    if (ref.current) {
      const t = state.clock.getElapsedTime();
      ref.current.rotation.x += delta * 0.15 * (index % 3 + 1);
      ref.current.rotation.y += delta * 0.1 * (index % 2 + 1);
      ref.current.position.y = Math.sin(t * 0.5 + index) * 0.8;
      ref.current.position.x = Math.cos(t * 0.3 + index * 2) * 0.6;
    }
  });

  return (
    <mesh
      ref={ref}
      geometry={geometry}
      position={[(index - 1.5) * 3, 0, -5]}
      scale={0.6}
    >
      <meshPhysicalMaterial
        color={0xD4A843}
        metalness={0.3}
        roughness={0.4}
        clearcoat={0.5}
        clearcoatRoughness={0.2}
        transmission={0.1}
        thickness={0.5}
        envMapIntensity={1.5}
      />
    </mesh>
  );
}

// Particle field
function ParticleField() {
  const ref = useRef<THREE.Points>(null);
  const count = 3000;

  useMemo(() => {
    if (ref.current) {
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const sizes = new Float32Array(count);
      const alphas = new Float32Array(count);

      for (let i = 0; i < count; i++) {
        const radius = 5 + Math.random() * 15;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);

        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) - 2;
        positions[i * 3 + 2] = radius * Math.cos(phi) - 5;

        const colorChoice = Math.random();
        if (colorChoice < 0.4) {
          colors[i * 3] = 0.84; colors[i * 3 + 1] = 0.66; colors[i * 3 + 2] = 0.21;
        } else if (colorChoice < 0.7) {
          colors[i * 3] = 0.91; colors[i * 3 + 1] = 0.77; colors[i * 3 + 2] = 0.43;
        } else {
          colors[i * 3] = 0.96; colors[i * 3 + 1] = 0.94; colors[i * 3 + 2] = 0.91;
        }

        sizes[i] = 0.5 + Math.random() * 1.5;
        alphas[i] = 0.3 + Math.random() * 0.7;
      }

      ref.current.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      ref.current.geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      ref.current.geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
      ref.current.geometry.setAttribute('alpha', new THREE.BufferAttribute(alphas, 1));
    }
  }, [count]);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y += 0.0001;
      ref.current.rotation.x += 0.00005;
      
      const positions = ref.current.geometry.attributes.position.array;
      const time = state.clock.getElapsedTime();
      
      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] += Math.sin(time * 0.5 + i) * 0.001;
      }
      ref.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} itemSize={3} />
        <bufferAttribute attach="attributes-size" count={count} itemSize={1} />
        <bufferAttribute attach="attributes-alpha" count={count} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial
        size={1}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Hero 3D Scene
export function HeroCanvas() {
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMouse({
        x: e.clientX / window.innerWidth,
        y: 1 - e.clientY / window.innerHeight,
      });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <Canvas
      className="canvas-container"
      camera={{ position: [0, 0, 10], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      }}
    >
      <color attach="background" args={['#0A0A0B']} />
      <fog attach="fog" args={['#0A0A0B', 5, 35]} />
      
      <ambientLight intensity={0.4} color="#F5F0E8" />
      <directionalLight position={[5, 10, 7]} intensity={1.2} color="#F5F0E8" />
      <directionalLight position={[-5, -5, -5]} intensity={0.5} color="#D4A843" />
      <pointLight position={[0, 5, 5]} intensity={0.8} color="#D4A843" decay={2} />
      
      <ShaderBackground />
      <ParticleField />
      
      <group>
        <FloatingGeometry index={0} />
        <FloatingGeometry index={1} />
        <FloatingGeometry index={2} />
        <FloatingGeometry index={3} />
      </group>
      
      <Html
        center
        position={[0, 0.5, 0]}
        transform={false}
        distanceFactor={10}
      >
        <div className="wrap" style={{ pointerEvents: 'none' }}>
          <div className="h" style={{ transitionDelay: '0s' }}>
            <h1 className="serif">
              <span className="ln"><span>QARVETH</span></span>
              <span className="ln"><span><i>Quintessence</i></span></span>
            </h1>
          </div>
          <div className="hrow">
            <p className="h" style={{ transitionDelay: '0.15s' }}>
              Engineering digital quintessence. Systems that think, scale, and endure.
            </p>
            <div className="acts h" style={{ transitionDelay: '0.2s' }}>
              <a className="btn mag" href="#contact">Start a Project</a>
              <a className="btn ghost mag" href="#services">Our Craft</a>
            </div>
          </div>
          <div className="cue mono h" style={{ transitionDelay: '0.35s' }}>Explore</div>
        </div>
      </Html>
    </Canvas>
  );
}

// Services 3D accents
export function ServiceCard3D({ children, index }: { children: React.ReactNode; index: number }) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.getElapsedTime();
      ref.current.rotation.y = Math.sin(t * 0.2 + index) * 0.02;
      ref.current.rotation.x = Math.cos(t * 0.15 + index * 2) * 0.015;
    }
  });

  return (
    <group ref={ref} position={[0, 0, 0.5]}>
      <Html
        transform
        position={[0, 0, 0]}
        distanceFactor={10}
        occlude
      >
        <div style={{ pointerEvents: 'auto' }}>{children}</div>
      </Html>
      
      {/* Subtle glow ring */}
      <mesh
        geometry={new THREE.RingGeometry(1.8, 2.0, 64)}
        position={[0, 0, -0.1]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <meshBasicMaterial
          color={0xD4A843}
          transparent
          opacity={0.05}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

// Tech sphere for tech stack section
export function TechSphere() {
  const ref = useRef<THREE.Group>(null);
  const spheresRef = useRef<THREE.Mesh[]>([]);

  useMemo(() => {
    if (ref.current) {
      const geometries = [
        new THREE.SphereGeometry(0.15, 16, 16),
        new THREE.OctahedronGeometry(0.15, 0),
        new THREE.TetrahedronGeometry(0.15, 0),
        new THREE.IcosahedronGeometry(0.15, 0),
      ];

      for (let i = 0; i < 12; i++) {
        const geo = geometries[i % geometries.length];
        const mesh = new THREE.Mesh(
          geo,
          new THREE.MeshPhysicalMaterial({
            color: new THREE.Color().setHSL(0.11 + (i * 0.02), 0.7, 0.5),
            metalness: 0.4,
            roughness: 0.3,
            clearcoat: 1,
            clearcoatRoughness: 0.1,
            transmission: 0.2,
            thickness: 0.3,
          })
        );
        
        const angle = (i / 12) * Math.PI * 2;
        const radius = 1.5;
        mesh.position.set(
          Math.cos(angle) * radius,
          (Math.random() - 0.5) * 0.5,
          Math.sin(angle) * radius
        );
        
        mesh.userData = { angle, radius, speed: 0.3 + Math.random() * 0.2, offset: Math.random() * Math.PI * 2 };
        ref.current.add(mesh);
        spheresRef.current.push(mesh);
      }
    }
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    spheresRef.current.forEach((mesh) => {
      const data = mesh.userData;
      mesh.position.x = Math.cos(t * data.speed + data.offset) * data.radius;
      mesh.position.z = Math.sin(t * data.speed + data.offset) * data.radius;
      mesh.rotation.y += 0.005;
      mesh.rotation.x += 0.003;
    });
    
    if (ref.current) {
      ref.current.rotation.y += 0.0005;
    }
  });

  return (
    <group ref={ref} position={[0, 0, -2]}>
      <mesh
        geometry={new THREE.SphereGeometry(2.2, 32, 32)}
        position={[0, 0, 0]}
      >
        <meshBasicMaterial
          color={0x0A0A0B}
          transparent
          opacity={0.1}
          wireframe
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}