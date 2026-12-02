import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import * as THREE from 'three';
import { useSite } from '../lib/site-context';

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uAmp;
  uniform vec2 uPointer;
  uniform float uPixelRatio;
  varying float vGlow;

  void main() {
    vec3 p = position;
    float wave = sin(p.x * 2.6 + uTime * 0.55)
               * cos(p.y * 2.1 - uTime * 0.37)
               * sin(p.z * 2.9 + uTime * 0.29);
    p += normal * wave * (0.035 + uAmp * 0.09);
    p.xy += uPointer * 0.14 * (0.35 + wave * 0.5);

    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = uPixelRatio * (1.0 + max(wave, 0.0) * 1.5) * (9.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
    vGlow = smoothstep(-0.2, 0.9, wave);
  }
`;

const fragmentShader = /* glsl */ `
  varying float vGlow;

  void main() {
    vec2 coord = gl_PointCoord - 0.5;
    float distanceToCenter = length(coord);
    if (distanceToCenter > 0.5) discard;
    float alpha = smoothstep(0.5, 0.05, distanceToCenter);
    vec3 silver = vec3(0.62, 0.62, 0.58);
    vec3 lime = vec3(0.776, 1.0, 0.196);
    vec3 color = mix(silver, lime, smoothstep(0.55, 1.0, vGlow));
    gl_FragColor = vec4(color, alpha * (0.22 + vGlow * 0.68));
    #include <colorspace_fragment>
  }
`;

function CameraRig() {
  const { camera, size } = useThree();

  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1);
    const z = aspect < 1.08 ? 5.9 : 4.4;
    camera.position.set(0, 0, z);
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height]);

  return null;
}

function Knot({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAmp: { value: 0.75 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPixelRatio: { value: 1 },
    }),
    [],
  );
  const { size } = useThree();

  const geometry = useMemo(() => {
    const detail = size.width < 680 ? 18 : 30;
    const segments = size.width < 680 ? 160 : 260;
    return new THREE.TorusKnotGeometry(1.12, 0.31, segments, detail, 2, 3);
  }, [size.width]);

  const ring = useMemo(() => {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i <= 220; i += 1) {
      const angle = (i / 220) * Math.PI * 2;
      points.push(new THREE.Vector3(Math.cos(angle) * 2.02, Math.sin(angle) * 2.02, 0));
    }
    const ringGeometry = new THREE.BufferGeometry().setFromPoints(points);
    return new THREE.Line(
      ringGeometry,
      new THREE.LineBasicMaterial({ color: '#C6FF32', transparent: true, opacity: 0.16 }),
    );
  }, []);

  const dust = useMemo(() => {
    const count = size.width < 680 ? 80 : 160;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 2.4 + Math.random() * 1.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return dustGeometry;
  }, [size.width]);

  useEffect(() => {
    uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
  }, [uniforms]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      dust.dispose();
      ring.geometry.dispose();
      (ring.material as THREE.Material).dispose();
    };
  }, [geometry, dust, ring]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const time = state.clock.elapsedTime;
    uniforms.uTime.value = time;

    const pointer = state.pointer;
    uniforms.uPointer.value.x = THREE.MathUtils.lerp(
      uniforms.uPointer.value.x,
      pointer.x * 0.5,
      0.035,
    );
    uniforms.uPointer.value.y = THREE.MathUtils.lerp(
      uniforms.uPointer.value.y,
      pointer.y * 0.5,
      0.035,
    );

    if (group.current) {
      const scroll = window.scrollY / Math.max(window.innerHeight, 1);
      group.current.rotation.y += delta * 0.075;
      group.current.rotation.x = Math.sin(time * 0.12) * 0.12 + scroll * 0.28;
      group.current.rotation.z = Math.sin(time * 0.07) * 0.06 - scroll * 0.12;
      group.current.position.y = -scroll * 0.7;
      group.current.position.x = pointer.x * 0.12;
    }
  });

  const scale = size.width < 640 ? 0.82 : 1;

  return (
    <group ref={group} scale={scale}>
      <mesh geometry={geometry}>
        <meshBasicMaterial color="#2b2b26" wireframe transparent opacity={0.38} />
      </mesh>
      <points geometry={geometry}>
        <shaderMaterial
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <primitive object={ring} rotation={[Math.PI / 2.45, -0.18, 0.2]} />
      <points geometry={dust}>
        <pointsMaterial
          color="#B7B7B0"
          size={0.018}
          transparent
          opacity={0.55}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

function Fallback() {
  return (
    <div className="signal-fallback" aria-hidden="true">
      <svg viewBox="0 0 600 600" fill="none">
        <circle cx="300" cy="300" r="196" stroke="#343B25" strokeWidth="1" />
        <circle cx="300" cy="300" r="152" stroke="#C6FF32" strokeOpacity=".25" strokeWidth="1" />
        {Array.from({ length: 7 }).map((_, index) => (
          <ellipse
            key={index}
            cx="300"
            cy="300"
            rx={210 - index * 18}
            ry={70 + index * 12}
            stroke="#888780"
            strokeOpacity={0.2}
            transform={`rotate(${index * 24} 300 300)`}
          />
        ))}
        <circle cx="300" cy="300" r="4" fill="#C6FF32" />
      </svg>
    </div>
  );
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return <Fallback />;
    return this.props.children;
  }
}

export default function SignalScene() {
  const { reducedMotion } = useSite();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const element = wrapperRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: '240px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="signal-scene" ref={wrapperRef}>
      <SceneBoundary>
        <Suspense fallback={<Fallback />}>
          <Canvas
            camera={{ position: [0, 0, 4.4], fov: 38 }}
            dpr={[1, 1.7]}
            frameloop={reducedMotion ? 'demand' : visible ? 'always' : 'never'}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
          >
            <CameraRig />
            <Knot reducedMotion={reducedMotion} />
          </Canvas>
        </Suspense>
      </SceneBoundary>
    </div>
  );
}
