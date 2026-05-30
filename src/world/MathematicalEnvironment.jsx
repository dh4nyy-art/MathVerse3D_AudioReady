import { Html, RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function NeonLabel({ position, children, accent = '#22d3ee' }) {
  return (
    <Html position={position} center distanceFactor={12} transform>
      <div style={{ borderColor: `${accent}66` }} className="rounded-xl border bg-slate-950/90 px-3 py-2 text-center shadow-2xl backdrop-blur-sm">
        <div style={{ color: accent }} className="whitespace-nowrap font-mono text-sm font-bold">{children}</div>
      </div>
    </Html>
  );
}

function GroundLine({ start, end, color = '#164e63', opacity = 0.65 }) {
  const points = useMemo(() => [new THREE.Vector3(...start), new THREE.Vector3(...end)], [start, end]);
  const geometry = useMemo(() => new THREE.BufferGeometry().setFromPoints(points), [points]);
  return (
    <line geometry={geometry}>
      <lineBasicMaterial color={color} transparent opacity={opacity} />
    </line>
  );
}

function CoordinatePlaza() {
  const ticks = Array.from({ length: 13 }, (_, index) => index - 6);
  return (
    <group position={[0, 0.035, 7]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[7.1, 48]} />
        <meshStandardMaterial color="#071d2d" roughness={0.82} />
      </mesh>
      {ticks.map((tick) => (
        <group key={tick}>
          <GroundLine start={[tick, 0.02, -6]} end={[tick, 0.02, 6]} color={tick === 0 ? '#22d3ee' : '#12384b'} opacity={tick === 0 ? 1 : 0.72} />
          <GroundLine start={[-6, 0.02, tick]} end={[6, 0.02, tick]} color={tick === 0 ? '#22d3ee' : '#12384b'} opacity={tick === 0 ? 1 : 0.72} />
        </group>
      ))}
      <mesh position={[6.1, 0.08, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.16, 0.42, 10]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.2} />
      </mesh>
      <mesh position={[0, 0.08, -6.1]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.16, 0.42, 10]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.2} />
      </mesh>
      <NeonLabel position={[0, 0.4, 0]} accent="#22d3ee">O (0,0)</NeonLabel>
      <NeonLabel position={[5.4, 0.45, 0.1]} accent="#22d3ee">x</NeonLabel>
      <NeonLabel position={[0.15, 0.45, -5.4]} accent="#22d3ee">y</NeonLabel>
    </group>
  );
}

function ArrowSculpture({ start, end, color, label }) {
  const a = useMemo(() => new THREE.Vector3(...start), [start]);
  const b = useMemo(() => new THREE.Vector3(...end), [end]);
  const delta = useMemo(() => b.clone().sub(a), [a, b]);
  const length = delta.length();
  const mid = useMemo(() => a.clone().add(b).multiplyScalar(0.5), [a, b]);
  const quaternion = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.clone().normalize()), [delta]);
  return (
    <group>
      <mesh position={mid} quaternion={quaternion}>
        <cylinderGeometry args={[0.07, 0.07, Math.max(length - 0.32, 0.1), 10]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} />
      </mesh>
      <mesh position={b} quaternion={quaternion}>
        <coneGeometry args={[0.18, 0.38, 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.1} />
      </mesh>
      <NeonLabel position={[mid.x, mid.y + 0.36, mid.z]} accent={color}>{label}</NeonLabel>
    </group>
  );
}

function VectorSculpture() {
  return (
    <group position={[-14, 0, 5]}>
      <RoundedBox args={[7, 0.18, 5.6]} radius={0.08} position={[0, 0.1, 0]} receiveShadow>
        <meshStandardMaterial color="#082f49" />
      </RoundedBox>
      <ArrowSculpture start={[-2.4, 0.3, 1.4]} end={[-0.2, 1.0, 0.2]} color="#22d3ee" label="A" />
      <ArrowSculpture start={[-0.2, 1.0, 0.2]} end={[1.9, 1.45, -1.25]} color="#fde047" label="B" />
      <ArrowSculpture start={[-2.4, 0.27, 1.4]} end={[1.9, 1.4, -1.25]} color="#4ade80" label="R = A + B" />
      <NeonLabel position={[0, 2.2, 2]} accent="#4ade80">Galeri Resultan Vektor</NeonLabel>
    </group>
  );
}

function RadarInstallation() {
  const sweep = useRef();
  useFrame((_, delta) => {
    if (sweep.current) sweep.current.rotation.z -= delta * 0.75;
  });
  return (
    <group position={[13.5, 0, 7]}>
      {[1.8, 3, 4.2].map((radius) => (
        <mesh key={radius} position={[0, 0.045, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[radius - 0.045, radius + 0.045, 48]} />
          <meshStandardMaterial color="#818cf8" emissive="#6366f1" emissiveIntensity={0.9} transparent opacity={0.8} />
        </mesh>
      ))}
      <mesh position={[0, 0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.16, 20]} />
        <meshStandardMaterial color="#e879f9" emissive="#e879f9" emissiveIntensity={1.4} />
      </mesh>
      <group ref={sweep} position={[0, 0.055, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh position={[2.1, 0, 0]}>
          <planeGeometry args={[4.2, 0.1]} />
          <meshBasicMaterial color="#a5b4fc" transparent opacity={0.75} />
        </mesh>
      </group>
      <NeonLabel position={[0, 1.1, 0]} accent="#a5b4fc">(x−a)² + (y−b)² = r²</NeonLabel>
    </group>
  );
}

function FunctionWalkway() {
  const blocks = Array.from({ length: 13 }, (_, i) => {
    const x = i - 6;
    return { x, z: -((x * x) / 7) };
  });
  return (
    <group position={[0, 0.04, -2]}>
      {blocks.map(({ x, z }) => (
        <mesh key={x} position={[x * 0.68, 0.09, z * 0.55]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.16, 14]} />
          <meshStandardMaterial color="#f472b6" emissive="#ec4899" emissiveIntensity={0.75} />
        </mesh>
      ))}
      <NeonLabel position={[0, 1, -3.3]} accent="#f472b6">Lintasan y = x²</NeonLabel>
    </group>
  );
}

function DataMonument() {
  const bars = [1.1, 2.1, 1.65, 2.8, 2.35];
  return (
    <group position={[17.5, 0, -2]}>
      {bars.map((height, index) => (
        <RoundedBox key={index} args={[0.52, height, 0.52]} radius={0.06} position={[index * 0.72 - 1.44, height / 2, 0]}>
          <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.45} />
        </RoundedBox>
      ))}
      <NeonLabel position={[0, 3.35, 0]} accent="#fbbf24">x̄ = Σx / n</NeonLabel>
    </group>
  );
}

function UnitCubeGarden() {
  const cubes = [[0,0,0],[1,0,0],[0,0,1],[1,0,1],[0,1,0],[1,1,0],[0,1,1],[1,1,1]];
  return (
    <group position={[6, 0.18, 20]}>
      {cubes.map(([x,y,z], i) => (
        <mesh key={i} position={[x * .72 - .36, y * .72 + .36, z * .72 - .36]}>
          <boxGeometry args={[.66,.66,.66]} />
          <meshStandardMaterial color="#38bdf8" transparent opacity={.68} emissive="#0284c7" emissiveIntensity={.35}/>
        </mesh>
      ))}
      <NeonLabel position={[.35, 2.15, 0]} accent="#38bdf8">V = p × l × t</NeonLabel>
    </group>
  );
}

export default function MathematicalEnvironment() {
  return (
    <>
      <CoordinatePlaza />
      <VectorSculpture />
      <RadarInstallation />
      <FunctionWalkway />
      <DataMonument />
      <UnitCubeGarden />
    </>
  );
}
