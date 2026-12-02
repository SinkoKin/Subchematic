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

const curtainVertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  varying float vGlow;
  varying float vFade;

  void main() {
    vec3 p = position;
    float wave = sin(p.x * 2.15 + uTime * 0.52)
               * cos(p.y * 1.65 - uTime * 0.36)
               + 0.45 * sin(p.x * 4.8 + p.y * 2.4 - uTime * 0.7);
    p.z += wave * 0.22;
    p.x += uPointer.x * 0.07 * (0.5 + wave * 0.4);
    p.y += uPointer.y * 0.05;

    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    vGlow = smoothstep(0.05, 1.3, wave);
    float edgeX = smoothstep(0.0, 0.2, 1.0 - abs(position.x) / 1.8);
    float edgeY = smoothstep(0.0, 0.16, 1.0 - abs(position.y) / 1.2);
    vFade = edgeX * edgeY;
  }
`;

const curtainFragmentShader = /* glsl */ `
  varying float vGlow;
  varying float vFade;

  void main() {
    vec3 steel = vec3(0.6, 0.6, 0.55);
    vec3 lime = vec3(0.776, 1.0, 0.196);
    vec3 color = mix(steel, lime, vGlow * 0.9);
    gl_FragColor = vec4(color, (0.36 + vGlow * 0.58) * vFade);
    #include <colorspace_fragment>
  }
`;

function CameraRig() {
  const { camera, size } = useThree();

  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1);
    const z = aspect < 1.08 ? 5.7 : 4.9;
    camera.position.set(0, 0, z);
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height]);

  return null;
}

function Curtain({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const scanRef = useRef<THREE.Line>(null);
  const { size } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    [],
  );

  const geometry = useMemo(() => {
    const width = 3.6;
    const height = 2.4;
    const columns = size.width < 680 ? 28 : 44;
    const rows = size.width < 680 ? 18 : 28;
    const positions: number[] = [];
    const push = (x: number, y: number) => {
      positions.push(x, y, 0);
    };

    for (let column = 0; column < columns; column += 1) {
      const x = -width / 2 + (column / (columns - 1)) * width;
      for (let row = 0; row < rows; row += 1) {
        push(x, -height / 2 + (row / rows) * height);
        push(x, -height / 2 + ((row + 1) / rows) * height);
      }
    }

    for (let line = 0; line <= 4; line += 1) {
      const y = -height / 2 + (line / 4) * height;
      for (let column = 0; column < columns - 1; column += 1) {
        push(-width / 2 + (column / (columns - 1)) * width, y);
        push(-width / 2 + ((column + 1) / (columns - 1)) * width, y);
      }
    }

    const curtainGeometry = new THREE.BufferGeometry();
    curtainGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    return curtainGeometry;
  }, [size.width]);

  const dust = useMemo(() => {
    const count = size.width < 680 ? 42 : 84;
    const positions = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      positions[index * 3] = (Math.random() - 0.5) * 5.2;
      positions[index * 3 + 1] = (Math.random() - 0.5) * 3.4;
      positions[index * 3 + 2] = (Math.random() - 0.5) * 1.6;
    }
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return dustGeometry;
  }, [size.width]);

  const scanLine = useMemo(() => {
    const scanGeometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-1.8, 0, 0.34),
      new THREE.Vector3(1.8, 0, 0.34),
    ]);
    const scanMaterial = new THREE.LineBasicMaterial({
      color: '#C6FF32',
      transparent: true,
      opacity: 0.24,
    });
    return new THREE.Line(scanGeometry, scanMaterial);
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      dust.dispose();
      scanLine.geometry.dispose();
      (scanLine.material as THREE.Material).dispose();
    };
  }, [geometry, dust, scanLine]);

  useFrame((state) => {
    if (reducedMotion) return;
    const time = state.clock.elapsedTime;
    uniforms.uTime.value = time;

    uniforms.uPointer.value.x = THREE.MathUtils.lerp(
      uniforms.uPointer.value.x,
      state.pointer.x * 0.5,
      0.04,
    );
    uniforms.uPointer.value.y = THREE.MathUtils.lerp(
      uniforms.uPointer.value.y,
      state.pointer.y * 0.5,
      0.04,
    );

    const scroll = window.scrollY / Math.max(window.innerHeight, 1);

    if (group.current) {
      group.current.rotation.y =
        -0.34 + Math.sin(time * 0.16) * 0.03 + state.pointer.x * 0.05;
      group.current.rotation.x =
        0.04 + Math.sin(time * 0.12) * 0.02 + state.pointer.y * 0.03 + scroll * 0.12;
      group.current.rotation.z = 0.012;
      group.current.position.y = -scroll * 0.45;
    }

    if (scanRef.current) {
      scanRef.current.position.y = Math.sin(time * 0.42) * 1.02;
      (scanRef.current.material as THREE.LineBasicMaterial).opacity =
        0.16 + (Math.sin(time * 0.42) * 0.5 + 0.5) * 0.2;
    }
  });

  const scale = size.width < 640 ? 0.9 : 1;

  return (
    <group ref={group} scale={scale}>
      <lineSegments geometry={geometry}>
        <shaderMaterial
          vertexShader={curtainVertexShader}
          fragmentShader={curtainFragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
      <primitive object={scanLine} ref={scanRef} />
      <points geometry={dust}>
        <pointsMaterial
          color="#B7B7B0"
          size={0.016}
          transparent
          opacity={0.42}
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
      <svg viewBox="0 0 600 420" fill="none">
        {Array.from({ length: 31 }).map((_, index) => {
          const x = 42 + index * 17.2;
          const drift = Math.sin(index * 0.7) * 14;
          return (
            <path
              key={index}
              d={`M${x} 36 C ${x + drift} 130, ${x - drift} 290, ${x} 384`}
              stroke="#888780"
              strokeOpacity={0.32}
              strokeWidth="1"
            />
          );
        })}
        {[36, 123, 210, 297, 384].map((y) => (
          <path
            key={y}
            d={`M42 ${y} C 180 ${y - 18}, 420 ${y + 18}, 558 ${y}`}
            stroke="#888780"
            strokeOpacity={0.16}
            strokeWidth="1"
          />
        ))}
        <path
          d="M42 268 C 180 250, 420 286, 558 268"
          stroke="#C6FF32"
          strokeOpacity="0.5"
          strokeWidth="1"
        />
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
            camera={{ position: [0, 0, 4.9], fov: 38 }}
            dpr={[1, 1.7]}
            frameloop={reducedMotion ? 'demand' : visible ? 'always' : 'never'}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
          >
            <CameraRig />
            <Curtain reducedMotion={reducedMotion} />
          </Canvas>
        </Suspense>
      </SceneBoundary>
    </div>
  );
}
