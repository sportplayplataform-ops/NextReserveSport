'use client'

import { Suspense, useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Torus, Float } from '@react-three/drei'
import type { Mesh } from 'three'
import '@/lib/three-clock-shim'

function RingsScene() {
  const groupRef = useRef<Mesh>(null!)
  const ringRefs = useRef<Mesh[]>([])

  const rings = useMemo(() =>
    Array.from({ length: 5 }, (_, i) => ({
      radius: 0.8 + i * 0.55,
      tube: 0.015 + Math.random() * 0.015,
      color: i % 2 === 0 ? '#059669' : '#10b981',
      speed: 0.2 + i * 0.15,
      opacity: 0.4 - i * 0.06,
      rotX: Math.random() * Math.PI,
      rotZ: Math.random() * Math.PI,
    })), [])

  const particles = useMemo(() =>
    Array.from({ length: 40 }, () => {
      const theta = Math.random() * Math.PI * 2
      const r = 1.5 + Math.random() * 2
      return {
        position: [Math.cos(theta) * r, (Math.random() - 0.5) * 3, Math.sin(theta) * r] as [number, number, number],
        size: 0.03 + Math.random() * 0.06,
        color: ['#059669', '#10b981', '#34d399', '#f59e0b', '#ec4899'][Math.floor(Math.random() * 5)],
      }
    }), [])

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.x += delta * 0.1
      groupRef.current.rotation.y += delta * 0.2
    }
    ringRefs.current.forEach((mesh, i) => {
      if (mesh) {
        mesh.rotation.x += delta * (0.1 + i * 0.05)
        mesh.rotation.z += delta * (0.15 + i * 0.05)
      }
    })
  })

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 3, 3]} intensity={0.6} color="#059669" />
      <pointLight position={[-3, -2, 2]} intensity={0.4} color="#10b981" />
      {rings.map((ring, i) => (
        <Torus
          key={i}
          ref={(ref) => { if (ref) ringRefs.current[i] = ref }}
          args={[ring.radius, ring.tube, 16, 48]}
          rotation={[ring.rotX, 0, ring.rotZ]}
        >
          <meshStandardMaterial color={ring.color} transparent opacity={ring.opacity} />
        </Torus>
      ))}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
        {particles.map((p, i) => (
          <mesh key={i} position={p.position}>
            <sphereGeometry args={[p.size, 6, 6]} />
            <meshStandardMaterial color={p.color} emissive={p.color} emissiveIntensity={0.3} transparent opacity={0.6} />
          </mesh>
        ))}
      </Float>
    </group>
  )
}

export default function EnergyRings({ className }: { className?: string }) {
  return (
    <div className={className}>
      <Suspense fallback={null}>
        <Canvas camera={{ position: [0, 0, 4], fov: 50 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
          <RingsScene />
        </Canvas>
      </Suspense>
    </div>
  )
}
