import React from 'react';
import { Html, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

const COLORS = {
  skin: '#f2b36b',
  skinShadow: '#dc9450',
  hair: '#3c2518',
  hairLight: '#583523',
  glasses: '#171717',
  cardigan: '#162a46',
  cardiganLight: '#223c61',
  shirt: '#f8fafc',
  tie: '#244873',
  badge: '#d69a36',
  badgeDark: '#754b16',
  trousers: '#aa7942',
  trousersLight: '#bd8a4c',
  shoes: '#4b2a18',
  sole: '#24160e',
  book: '#204838',
  bookPaper: '#f2e8d1',
  tablet: '#252b33',
};

function Box({ args, position, color, roughness = 0.68, ...props }) {
  return (
    <RoundedBox args={args} radius={0.045} smoothness={3} position={position} castShadow {...props}>
      <meshStandardMaterial color={color} roughness={roughness} />
    </RoundedBox>
  );
}

function TeacherHair() {
  return (
    <group>
      <Box args={[0.7, 0.14, 0.7]} position={[0, 2.73, -0.01]} color={COLORS.hair} />
      <Box args={[0.22, 0.18, 0.34]} position={[-0.25, 2.84, 0.08]} rotation={[0.2, 0, -0.25]} color={COLORS.hairLight} />
      <Box args={[0.24, 0.22, 0.38]} position={[-0.05, 2.87, 0.12]} rotation={[0.16, 0, -0.08]} color={COLORS.hair} />
      <Box args={[0.27, 0.2, 0.36]} position={[0.17, 2.83, 0.12]} rotation={[0.2, 0, 0.22]} color={COLORS.hairLight} />
      <Box args={[0.13, 0.38, 0.5]} position={[-0.36, 2.55, -0.02]} color={COLORS.hair} />
      <Box args={[0.13, 0.38, 0.5]} position={[0.36, 2.55, -0.02]} color={COLORS.hair} />
    </group>
  );
}

function TeacherFace() {
  return (
    <group>
      <Box args={[0.68, 0.62, 0.62]} position={[0, 2.48, 0]} color={COLORS.skin} roughness={0.48} />
      <TeacherHair />

      {/* Glasses frame */}
      <RoundedBox args={[0.25, 0.18, 0.035]} radius={0.035} smoothness={4} position={[-0.17, 2.54, 0.322]}>
        <meshStandardMaterial color={COLORS.glasses} roughness={0.3} />
      </RoundedBox>
      <RoundedBox args={[0.25, 0.18, 0.035]} radius={0.035} smoothness={4} position={[0.17, 2.54, 0.322]}>
        <meshStandardMaterial color={COLORS.glasses} roughness={0.3} />
      </RoundedBox>
      <Box args={[0.08, 0.035, 0.04]} position={[0, 2.54, 0.323]} color={COLORS.glasses} roughness={0.3} />
      <Box args={[0.05, 0.03, 0.17]} position={[-0.35, 2.54, 0.23]} color={COLORS.glasses} roughness={0.3} />
      <Box args={[0.05, 0.03, 0.17]} position={[0.35, 2.54, 0.23]} color={COLORS.glasses} roughness={0.3} />

      {/* Eyes behind glasses */}
      <mesh position={[-0.17, 2.55, 0.347]}>
        <sphereGeometry args={[0.035, 10, 10]} />
        <meshBasicMaterial color="#111827" />
      </mesh>
      <mesh position={[0.17, 2.55, 0.347]}>
        <sphereGeometry args={[0.035, 10, 10]} />
        <meshBasicMaterial color="#111827" />
      </mesh>

      {/* Friendly smile */}
      <RoundedBox args={[0.2, 0.09, 0.026]} radius={0.035} smoothness={4} position={[0, 2.33, 0.327]}>
        <meshBasicMaterial color="#321411" />
      </RoundedBox>
      <Box args={[0.13, 0.025, 0.01]} position={[0, 2.352, 0.343]} color="#fff7ed" roughness={0.2} />
    </group>
  );
}

function CardiganTorso() {
  return (
    <group>
      {/* Cardigan body */}
      <Box args={[0.98, 1.08, 0.48]} position={[0, 1.69, 0]} color={COLORS.cardigan} />
      <Box args={[0.96, 0.09, 0.5]} position={[0, 1.17, 0]} color={COLORS.cardiganLight} />

      {/* Shirt opening */}
      <mesh position={[0, 1.94, 0.252]}>
        <shapeGeometry args={[(() => {
          const shape = new THREE.Shape();
          shape.moveTo(-0.22, 0.2);
          shape.lineTo(0.22, 0.2);
          shape.lineTo(0.12, -0.25);
          shape.lineTo(-0.12, -0.25);
          shape.closePath();
          return shape;
        })()]} />
        <meshStandardMaterial color={COLORS.shirt} />
      </mesh>

      {/* Tie */}
      <mesh position={[0, 1.82, 0.265]}>
        <shapeGeometry args={[(() => {
          const shape = new THREE.Shape();
          shape.moveTo(-0.07, 0.21);
          shape.lineTo(0.07, 0.21);
          shape.lineTo(0.095, 0.1);
          shape.lineTo(0.045, -0.25);
          shape.lineTo(0, -0.34);
          shape.lineTo(-0.045, -0.25);
          shape.lineTo(-0.095, 0.1);
          shape.closePath();
          return shape;
        })()]} />
        <meshStandardMaterial color={COLORS.tie} />
      </mesh>
      <Html position={[0, 1.79, 0.285]} transform distanceFactor={7} style={{ pointerEvents: 'none' }}>
        <div style={{ color: '#eef6ff', fontSize: '8px', fontWeight: 700, lineHeight: 1.1, textAlign: 'center' }}>△<br />π</div>
      </Html>

      {/* Buttons */}
      {[1.72, 1.48, 1.27].map((y) => (
        <mesh key={y} position={[0, y, 0.262]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.035, 0.035, 0.018, 12]} />
          <meshStandardMaterial color="#b77933" roughness={0.6} />
        </mesh>
      ))}

      {/* Pen pocket */}
      <Box args={[0.18, 0.18, 0.025]} position={[0.3, 1.68, 0.265]} color={COLORS.cardiganLight} />
      <Box args={[0.025, 0.16, 0.02]} position={[0.265, 1.81, 0.278]} color="#fbbf24" />
      <Box args={[0.025, 0.16, 0.02]} position={[0.31, 1.81, 0.278]} color="#f97316" />

      {/* Pi badge */}
      <mesh position={[-0.31, 1.78, 0.274]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.025, 6]} />
        <meshStandardMaterial color={COLORS.badge} emissive="#6b3d10" emissiveIntensity={0.12} />
      </mesh>
      <Html position={[-0.31, 1.78, 0.292]} transform distanceFactor={7} style={{ pointerEvents: 'none' }}>
        <div style={{ color: COLORS.badgeDark, fontSize: '11px', fontWeight: 900 }}>π</div>
      </Html>
    </group>
  );
}

function MathBook() {
  return (
    <group position={[0, -0.56, 0.2]} rotation={[0.02, 0, -0.08]}>
      <Box args={[0.27, 0.46, 0.09]} position={[0, 0, 0]} color={COLORS.book} />
      <Box args={[0.23, 0.42, 0.012]} position={[0.02, 0, 0.052]} color="#285944" />
      <Box args={[0.23, 0.04, 0.065]} position={[0.02, -0.18, -0.005]} color={COLORS.bookPaper} />
      <Html position={[0, 0.06, 0.062]} transform distanceFactor={7} style={{ pointerEvents: 'none' }}>
        <div style={{ color: '#f6f1e4', fontSize: '7px', fontWeight: 700, textAlign: 'center' }}>Math<br />△ π</div>
      </Html>
    </group>
  );
}

function WhiteboardMarker() {
  return (
    <group position={[0, -0.55, 0.2]} rotation={[0, 0, -0.22]}>
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.38, 12]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.36} />
      </mesh>
      <mesh position={[0, 0.31, 0]}>
        <cylinderGeometry args={[0.049, 0.049, 0.07, 12]} />
        <meshStandardMaterial color="#111827" />
      </mesh>
      <mesh position={[0, -0.11, 0]}>
        <cylinderGeometry args={[0.049, 0.049, 0.07, 12]} />
        <meshStandardMaterial color="#111827" />
      </mesh>
    </group>
  );
}

function TeacherArms({ leftArmRef, rightArmRef }) {
  return (
    <>
      <group ref={leftArmRef} position={[-0.66, 2.05, 0]} rotation={[0.12, 0, -0.04]}>
        <Box args={[0.32, 0.82, 0.36]} position={[0, -0.37, 0]} color={COLORS.cardigan} />
        <Box args={[0.33, 0.07, 0.37]} position={[0, -0.68, 0]} color={COLORS.cardiganLight} />
        <Box args={[0.32, 0.22, 0.34]} position={[0, -0.84, 0]} color={COLORS.skin} roughness={0.48} />
        <MathBook />
      </group>
      <group ref={rightArmRef} position={[0.66, 2.05, 0]} rotation={[0.12, 0, 0.04]}>
        <Box args={[0.32, 0.82, 0.36]} position={[0, -0.37, 0]} color={COLORS.cardigan} />
        <Box args={[0.33, 0.07, 0.37]} position={[0, -0.68, 0]} color={COLORS.cardiganLight} />
        <Box args={[0.32, 0.22, 0.34]} position={[0, -0.84, 0]} color={COLORS.skin} roughness={0.48} />
        <WhiteboardMarker />
      </group>
    </>
  );
}

function TeacherLegs({ leftLegRef, rightLegRef }) {
  return (
    <>
      <group ref={leftLegRef} position={[-0.255, 1.13, 0]}>
        <Box args={[0.44, 0.92, 0.44]} position={[0, -0.43, 0]} color={COLORS.trousers} />
        <Box args={[0.47, 0.22, 0.63]} position={[0, -0.92, 0.1]} color={COLORS.shoes} />
        <Box args={[0.48, 0.06, 0.66]} position={[0, -1.05, 0.1]} color={COLORS.sole} />
      </group>
      <group ref={rightLegRef} position={[0.255, 1.13, 0]}>
        <Box args={[0.44, 0.92, 0.44]} position={[0, -0.43, 0]} color={COLORS.trousersLight} />
        <Box args={[0.47, 0.22, 0.63]} position={[0, -0.92, 0.1]} color={COLORS.shoes} />
        <Box args={[0.48, 0.06, 0.66]} position={[0, -1.05, 0.1]} color={COLORS.sole} />
      </group>
    </>
  );
}

/**
 * Blocky 3D math-teacher avatar designed for the MathVerse free room.
 * It is deliberately constructed from lightweight primitives so no GLB/texture assets are required.
 */
export default function TeacherAvatar({ bodyRef, leftArmRef, rightArmRef, leftLegRef, rightLegRef }) {
  return (
    <group ref={bodyRef} scale={0.92}>
      <CardiganTorso />
      <TeacherFace />
      <TeacherArms leftArmRef={leftArmRef} rightArmRef={rightArmRef} />
      <TeacherLegs leftLegRef={leftLegRef} rightLegRef={rightLegRef} />
    </group>
  );
}
