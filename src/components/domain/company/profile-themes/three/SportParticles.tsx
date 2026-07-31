'use client'

import { Suspense, useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei'
import type { Mesh } from 'three'
import '@/lib/three-clock-shim'

function ParticleField() {
  const groupRef = useRef<Mesh>(null!)

  const particles = useMemo(() =>
    Array.from({ length: 60 }, () => {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 2.5 + Math.random() * 2
      return {
        position: [
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi),
        ] as [number, number, number],
        size: 0.02 + Math.random() * 0.04,
        speed: 0.2 + Math.random() * 0.3,
        color: `hsl(${140 + Math.random() * 30}, 40%, ${50 + Math.random() * 30}%)`,
      }
    }), [])

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08
    }
  })

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={0.5} />
      {particles.map((p, i) => (
        <mesh key={i} position={p.position}>
          <sphereGeometry args={[p.size, 6, 6]} />
          <meshStandardMaterial color={p.color} transparent opacity={0.5} />
        </mesh>
      ))}
    </group>
  )
}

export default function SportParticles({ className }: { className?: string }) {
  return (
    <div className={className}>
      <Suspense fallback={null}>
        <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
          <ParticleField />
        </Canvas>
      </Suspense>
    </div>
  )
}
