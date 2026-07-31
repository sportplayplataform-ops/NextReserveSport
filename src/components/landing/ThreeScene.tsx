'use client'

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Float, Sphere, MeshDistortMaterial } from '@react-three/drei'
import '@/lib/three-clock-shim'

function Scene() {
  const particles = Array.from({ length: 80 }, (_, i) => {
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    const r = 3 + Math.random() * 2
    const x = r * Math.sin(phi) * Math.cos(theta)
    const y = r * Math.sin(phi) * Math.sin(theta)
    const z = r * Math.cos(phi)
    const color = `hsl(${Math.random() * 360}, 60%, 60%)`
    const size = 0.03 + Math.random() * 0.05
    return { position: [x, y, z] as [number, number, number], color, size }
  })

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <Sphere args={[1.2, 64, 64]}>
          <MeshDistortMaterial
            color="#059669"
            emissive="#059669"
            emissiveIntensity={0.15}
            roughness={0.3}
            metalness={0.1}
            distort={0.25}
            speed={1.5}
          />
        </Sphere>
      </Float>
      {particles.map((p, i) => (
        <mesh key={i} position={p.position}>
          <sphereGeometry args={[p.size, 8, 8]} />
          <meshStandardMaterial color={p.color} emissive={p.color} emissiveIntensity={0.2} />
        </mesh>
      ))}
      <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} autoRotate autoRotateSpeed={0.5} />
    </>
  )
}

export default function ThreeScene({ className }: { className?: string }) {
  return (
    <div className={className}>
      <Suspense fallback={<div className="w-full h-full bg-zinc-950" />}>
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
          <Scene />
        </Canvas>
      </Suspense>
    </div>
  )
}
