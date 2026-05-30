import React from 'react';

export default function CityGround() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[56, 56]} />
        <meshStandardMaterial color="#022c22" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, .013, -7]} receiveShadow>
        <planeGeometry args={[7, 46]} />
        <meshStandardMaterial color="#1e293b" roughness={.92} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, .014, -3]} receiveShadow>
        <planeGeometry args={[43, 6]} />
        <meshStandardMaterial color="#1e293b" roughness={.92} />
      </mesh>
    </>
  );
}