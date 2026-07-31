'use client'

import { Suspense, useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Icosahedron, Torus, MeshDistortMaterial } from '@react-three/drei'
import type { Mesh } from 'three'
import '@/lib/three-clock-shim'

function GeometryScene() {
  const groupRef = useRef<Mesh>(null!)

  const geometries = useMemo(() => {
    const items: { type: 'ico' | 'torus'; position: [number, number, number]; rotationSpeed: number }[] = []
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2
      const radius = 1.8 + Math.random() * 1.2
      items.push({
        type: i % 2 === 0 ? 'ico' : 'torus',
        position: [Math.cos(angle) * radius, Math.sin(angle) * radius * 0.6, (Math.random() - 0.5) * 1.5],
        rotationSpeed: 0.3 + Math.random() * 0.4,
      })
    }
    return items
  }, [])

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.1
    }
  })

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={0.8} />
      <pointLight position={[-5, -3, 2]} intensity={0.4} color="#059669" />
      {geometries.map((g, i) => (
        <Float key={i} speed={1.2 + Math.random() * 0.5} rotationIntensity={0.3} floatIntensity={0.6}>
          {g.type === 'ico' ? (
            <Icosahedron args={[0.25 + Math.random() * 0.15, 0]} position={g.position}>
              <MeshDistortMaterial
                color="#059669"
                transparent
                opacity={0.25}
                roughness={0.3}
                metalness={0.2}
                distort={0.15}
                speed={2}
              />
            </Icosahedron>
          ) : (
            <Torus args={[0.25 + Math.random() * 0.1, 0.04, 8, 24]} position={g.position}>
              <meshStandardMaterial color="#10b981" transparent opacity={0.2} wireframe />
            </Torus>
          )}
        </Float>
      ))}
    </group>
  )
}

export default function FloatingGeo({ className }: { className?: string }) {
  return (
    <div className={className}>
      <Suspense fallback={null}>
        <Canvas camera={{ position: [0, 0, 4], fov: 50 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
          <GeometryScene />
        </Canvas>
      </Suspense>
    </div>
  )
}
