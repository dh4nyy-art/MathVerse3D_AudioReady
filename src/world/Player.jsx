import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useKeyboardControls } from '@react-three/drei';
import * as THREE from 'three';
import { CITY_LIMIT, LABS, PLAYER_START } from '../data/labs';
import TeacherAvatar from './TeacherAvatar';

export default function Player({ onNearLab, controlsEnabled = true }) {
  const player = useRef();
  const body = useRef();
  const marker = useRef();
  const leftArm = useRef();
  const rightArm = useRef();
  const leftLeg = useRef();
  const rightLeg = useRef();

  const nearId = useRef(null);
  const [, getKeys] = useKeyboardControls();
  const { camera } = useThree();
  const direction = useMemo(() => new THREE.Vector3(), []);
  const desiredCamera = useMemo(() => new THREE.Vector3(), []);
  const lookAt = useMemo(() => new THREE.Vector3(), []);
  const walkTime = useRef(0);

  useFrame((_, delta) => {
    if (!player.current) return;

    const { forward, backward, left, right, sprint } = controlsEnabled
      ? getKeys()
      : { forward: false, backward: false, left: false, right: false, sprint: false };

    direction.set(
      (right ? 1 : 0) - (left ? 1 : 0),
      0,
      (backward ? 1 : 0) - (forward ? 1 : 0),
    );

    let isMoving = false;
    if (controlsEnabled && direction.lengthSq() > 0) {
      isMoving = true;
      direction.normalize();
      const speed = sprint ? 10 : 6;
      const nextX = THREE.MathUtils.clamp(
        player.current.position.x + direction.x * speed * delta,
        -CITY_LIMIT,
        CITY_LIMIT,
      );
      const nextZ = THREE.MathUtils.clamp(
        player.current.position.z + direction.z * speed * delta,
        -CITY_LIMIT,
        CITY_LIMIT,
      );

      const isBlocked = (nx, nz) => LABS.some((lab) => {
        const special = lab.buildingStyle === 'glass-dome' || lab.buildingStyle === 'polyhedron-lab';
        const halfWidth = special ? 3.9 : 3.5;
        const halfDepth = special ? 3.9 : 3.2;
        return Math.abs(nx - lab.position[0]) < halfWidth
          && Math.abs(nz - lab.position[2]) < halfDepth;
      });

      if (!isBlocked(nextX, player.current.position.z)) player.current.position.x = nextX;
      if (!isBlocked(player.current.position.x, nextZ)) player.current.position.z = nextZ;

      const targetRotation = Math.atan2(direction.x, direction.z);
      let diff = targetRotation - player.current.rotation.y;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      player.current.rotation.y += diff * 12 * delta;
      walkTime.current += delta * (sprint ? 15 : 10);
    } else {
      walkTime.current = 0;
    }

    if (leftArm.current && rightArm.current && leftLeg.current && rightLeg.current && body.current) {
      if (isMoving) {
        const swing = Math.sin(walkTime.current) * 0.72;
        leftArm.current.rotation.x = -swing;
        rightArm.current.rotation.x = swing;
        leftLeg.current.rotation.x = swing;
        rightLeg.current.rotation.x = -swing;
        body.current.position.y = (Math.sin(walkTime.current * 2) + 1) * 0.04;
      } else {
        leftArm.current.rotation.x = THREE.MathUtils.lerp(leftArm.current.rotation.x, 0.12, delta * 10);
        rightArm.current.rotation.x = THREE.MathUtils.lerp(rightArm.current.rotation.x, 0.12, delta * 10);
        leftLeg.current.rotation.x = THREE.MathUtils.lerp(leftLeg.current.rotation.x, 0, delta * 10);
        rightLeg.current.rotation.x = THREE.MathUtils.lerp(rightLeg.current.rotation.x, 0, delta * 10);
        body.current.position.y = THREE.MathUtils.lerp(body.current.position.y, 0, delta * 10);
      }
    }

    if (marker.current) marker.current.rotation.z += delta * 1.7;

    if (controlsEnabled) {
      const p = player.current.position;
      let closest = null;
      let minDistance = Infinity;
      LABS.forEach((lab) => {
        const [offsetX = 0, , offsetZ = 3.65] = lab.interactionOffset || [];
        const distance = Math.hypot(
          p.x - (lab.position[0] + offsetX),
          p.z - (lab.position[2] + offsetZ),
        );
        if (distance < minDistance) {
          closest = lab;
          minDistance = distance;
        }
      });
      const currentNear = minDistance < 2.5 ? closest : null;
      if ((currentNear?.id || null) !== nearId.current) {
        nearId.current = currentNear?.id || null;
        onNearLab(currentNear);
      }
    }

    const p = player.current.position;
    desiredCamera.set(p.x + 10, 10.5, p.z + 12);
    camera.position.lerp(desiredCamera, delta * 6);
    lookAt.set(p.x, 1.55, p.z - 1.5);
    camera.lookAt(lookAt);
  });

  return (
    <group ref={player} position={PLAYER_START}>
      <TeacherAvatar
        bodyRef={body}
        leftArmRef={leftArm}
        rightArmRef={rightArm}
        leftLegRef={leftLeg}
        rightLegRef={rightLeg}
      />

      <mesh ref={marker} position={[0, 0.055, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.82, 1.02, 24]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.72} />
      </mesh>
      <mesh position={[0, 0.058, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.74, 24]} />
        <meshBasicMaterial color="#0ea5e9" transparent opacity={0.08} />
      </mesh>
    </group>
  );
}
