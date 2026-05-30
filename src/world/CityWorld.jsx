import { Sky } from '@react-three/drei';
import { LABS } from '../data/labs';
import Building from './Building';
import CityGround from './CityGround';
import Decoration from './Decoration';
import MathematicalEnvironment from './MathematicalEnvironment';
import Player from './Player';

export default function CityWorld({ progress, onNearLab, controlsEnabled }) {
  return (
    <>
      <color attach="background" args={['#b9e5f4']} />
      <fog attach="fog" args={['#dff5fb', 31, 84]} />
      <Sky distance={450000} sunPosition={[10, 30, 5]} inclination={0.1} azimuth={0.18} rayleigh={0.5} />
      <hemisphereLight args={['#ffffff', '#082f49', 1.55]} />
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[15, 24, 12]}
        intensity={2.2}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
      />
      <CityGround />
      <Decoration />
      <MathematicalEnvironment />
      {LABS.map((lab) => (
        <Building key={lab.id} lab={lab} statusProgress={progress.labProgress[lab.id]} />
      ))}
      <Player onNearLab={onNearLab} controlsEnabled={controlsEnabled} />
    </>
  );
}
