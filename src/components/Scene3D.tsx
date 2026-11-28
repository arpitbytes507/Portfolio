import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars } from '@react-three/drei'
import { useRef } from 'react'
import type { Group } from 'three'

function OrbitalSystem() {
  const group = useRef<Group>(null)

  useFrame((state) => {
    if (!group.current) return
    const targetY = state.pointer.x * 0.12 + state.clock.elapsedTime * 0.055
    const targetX = state.pointer.y * 0.08 + Math.sin(state.clock.elapsedTime * 0.22) * 0.025
    group.current.rotation.y += (targetY - group.current.rotation.y) * 0.025
    group.current.rotation.x += (targetX - group.current.rotation.x) * 0.025
  })

  return (
    <group ref={group}>
      {[2.4, 3.25, 4.05].map((radius, index) => (
        <mesh key={radius} rotation={[Math.PI / 2.8 + index * 0.35, index * 0.45, 0]}>
          <torusGeometry args={[radius, 0.008, 8, 160]} />
          <meshBasicMaterial color={index === 1 ? '#00D4FF' : '#6C63FF'} transparent opacity={0.42} />
        </mesh>
      ))}
      <Float speed={1.4} rotationIntensity={0.7} floatIntensity={1}>
        <mesh position={[3.1, 1.2, 0]}>
          <icosahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial color="#00D4FF" emissive="#00D4FF" emissiveIntensity={1.2} />
        </mesh>
      </Float>
      <Float speed={1.1} rotationIntensity={0.8} floatIntensity={0.8}>
        <mesh position={[-3.2, -1.1, 0]}>
          <octahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial color="#8B84FF" emissive="#6C63FF" emissiveIntensity={0.8} />
        </mesh>
      </Float>
    </group>
  )
}

export default function Scene3D() {
  return (
    <Canvas
      dpr={[1, 1.25]}
      camera={{ position: [0, 0, 8], fov: 42 }}
      gl={{ alpha: true, antialias: true }}
      aria-label="Animated orbital system"
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 4, 6]} intensity={12} color="#6C63FF" />
      <pointLight position={[-4, -2, 5]} intensity={8} color="#00D4FF" />
      <Stars radius={18} depth={12} count={320} factor={1.3} saturation={0.35} fade speed={0.22} />
      <OrbitalSystem />
    </Canvas>
  )
}
