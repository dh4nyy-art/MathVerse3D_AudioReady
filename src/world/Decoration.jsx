import React from 'react';

export default function Decoration() {
  const trees = [
    [-18, -16], [-19, -3], [19, -16], [19, -2], [-18, 11], [18, 12], [-8, 15], [8, 15],
  ];
  return (
    <>
      {trees.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 1, 0]} castShadow><cylinderGeometry args={[0.16, 0.23, 2, 8]} /><meshStandardMaterial color="#765638" /></mesh>
          <mesh position={[0, 2.55, 0]} castShadow><coneGeometry args={[1.15, 2.5, 8]} /><meshStandardMaterial color="#0f766e" /></mesh>
        </group>
      ))}
      <group position={[-18, 0, -21]}>
        <mesh position={[0, .12, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[5.8, 32]} /><meshStandardMaterial color="#0c4a6e" transparent opacity={0.78} /></mesh>
        <mesh position={[0, .18, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[4.8, 5.1, 32]} /><meshStandardMaterial color="#06b6d4" /></mesh>
      </group>
    </>
  );
}