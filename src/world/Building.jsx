import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, RoundedBox } from '@react-three/drei';

const FACADES = {
  vector: { formula: 'R = A + B', color: '#5eead4' },
  circle: { formula: '(x−a)²+(y−b)²=r²', color: '#c4b5fd' },
  stats: { formula: 'x̄  •  Me  •  r', color: '#fde68a' },
};
function Sign({ lab, completed, y = 4.55 }) { return <Html position={[0,y,0]} center distanceFactor={10}><div className="label-3d flex items-center gap-2 rounded-full px-3 py-1.5 shadow-lg"><span>{lab.icon}</span>{lab.shortLabel}{completed && <span className="text-emerald-400">✔</span>}</div></Html>; }
function InteractionRing({ color, completed }) { return <mesh rotation={[-Math.PI/2,0,0]} position={[0,.025,3.65]}><ringGeometry args={[1.2,1.55,32]}/><meshStandardMaterial color={completed?'#10b981':color} emissive={completed?'#10b981':color} emissiveIntensity={.9}/></mesh>; }
function RotatingShape({ completed }) { const ref=useRef(); useFrame((_,d)=>{if(ref.current) ref.current.rotation.y+=d*.45;}); return <mesh ref={ref} position={[0,5.2,0]}><boxGeometry args={[1.25,1.25,1.25]}/><meshStandardMaterial color={completed?'#34d399':'#7dd3fc'} wireframe emissive={completed?'#10b981':'#38bdf8'} emissiveIntensity={1}/></mesh>; }
function StandardBuilding({ lab, completed }) { const facade=FACADES[lab.id] || {formula:lab.shortLabel,color:'#67e8f9'}; return <>
  <RoundedBox args={[6,3.8,4.7]} radius={.22} smoothness={4} position={[0,2,0]} castShadow receiveShadow><meshStandardMaterial color={lab.color} roughness={.52}/></RoundedBox>
  <Html position={[0,3.38,2.52]} center distanceFactor={9} transform><div className="whitespace-nowrap rounded-md border border-white/10 bg-slate-950/70 px-3 py-1 font-mono text-sm font-black" style={{color:facade.color}}>{facade.formula}</div></Html>
  <RoundedBox args={[1.25,2.2,.14]} radius={.08} position={[0,1.25,2.42]}><meshStandardMaterial color="#071827" emissive={completed?'#059669':'#020617'} emissiveIntensity={.6}/></RoundedBox>
  {[-1.8,1.8].map((x)=><mesh key={x} position={[x,2.18,2.43]}><boxGeometry args={[1.25,.92,.12]}/><meshStandardMaterial color="#e0f2fe" emissive={completed?'#34d399':facade.color} emissiveIntensity={.7}/></mesh>)}
  <InteractionRing color={facade.color} completed={completed}/><Sign lab={lab} completed={completed}/>
</>; }
function FunctionDome({ lab, completed }) { return <>
  <mesh position={[0,.25,0]} receiveShadow castShadow><cylinderGeometry args={[4.2,4.2,.5,32]}/><meshStandardMaterial color="#1e293b" roughness={.8}/></mesh>
  <mesh position={[0,.5,0]} receiveShadow castShadow><sphereGeometry args={[4,32,16,0,Math.PI*2,0,Math.PI/2]}/><meshPhysicalMaterial color={completed?'#10b981':lab.color} transmission={.7} opacity={.8} transparent roughness={.2}/></mesh>
  {[0,1,2,3].map((i)=><mesh key={i} position={[0,.5,0]} rotation={[0,(i*Math.PI)/4,0]}><torusGeometry args={[4.05,.08,16,64,Math.PI]}/><meshStandardMaterial color={completed?'#10b981':lab.color} emissive={completed?'#10b981':lab.color} emissiveIntensity={.8}/></mesh>)}
  <group position={[0,1.3,3.3]}><mesh><boxGeometry args={[2,2.6,1.2]}/><meshStandardMaterial color="#0f172a"/></mesh></group>
  <Html position={[0,3.5,3.7]} center distanceFactor={9} transform><div className="rounded-md border border-white/10 bg-slate-950/70 px-3 py-1 font-mono text-sm font-black text-fuchsia-300">y = a(x−h)²+k</div></Html>
  <InteractionRing color={lab.color} completed={completed}/><Sign lab={lab} completed={completed} y={5.5}/>
</>; }
function SolidStudio({ lab, completed }) { const c=completed?'#10b981':lab.color; return <>
  <mesh position={[0,.22,0]}><cylinderGeometry args={[4.25,4.25,.44,6]}/><meshStandardMaterial color="#0f2940" roughness={.7}/></mesh>
  <mesh position={[0,2.25,0]} castShadow receiveShadow><boxGeometry args={[6.2,4.2,4.8]}/><meshPhysicalMaterial color="#082f49" transparent opacity={.74} transmission={.18} roughness={.3}/></mesh>
  <mesh position={[0,4.9,0]} castShadow><coneGeometry args={[4.2,1.5,4]}/><meshStandardMaterial color={c} transparent opacity={.8} emissive={c} emissiveIntensity={.35}/></mesh>
  <mesh position={[0,1.35,2.45]}><boxGeometry args={[1.5,2.4,.12]}/><meshStandardMaterial color="#020617" emissive={completed?'#059669':'#0ea5e9'} emissiveIntensity={.7}/></mesh>
  {[-1.8,1.8].map((x)=><mesh key={x} position={[x,2.3,2.46]}><boxGeometry args={[1.3,1.25,.1]}/><meshStandardMaterial color="#bae6fd" emissive={c} emissiveIntensity={.7}/></mesh>)}
  <RotatingShape completed={completed}/>
  <Html position={[0,3.6,2.55]} center distanceFactor={9} transform><div className="rounded-md border border-cyan-400/30 bg-slate-950/80 px-3 py-1 font-mono text-sm font-black text-cyan-300">V = p × l × t</div></Html>
  <InteractionRing color={c} completed={completed}/><Sign lab={lab} completed={completed} y={6.3}/>
</>; }
export default function Building({ lab, statusProgress }) { const completed=statusProgress==='Eksplorasi Selesai'; return <group position={lab.position}>{lab.buildingStyle==='glass-dome'?<FunctionDome lab={lab} completed={completed}/>:lab.buildingStyle==='polyhedron-lab'?<SolidStudio lab={lab} completed={completed}/>:<StandardBuilding lab={lab} completed={completed}/>}</group>; }
