'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

// Chess King built from primitives
function ChessKing({ mousePos }) {
  const groupRef = useRef()
  const glowRef = useRef()

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime

    // Slow rotation
    groupRef.current.rotation.y = t * 0.25

    // Mouse tilt
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      mousePos.current.y * 0.3,
      0.05
    )
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      -mousePos.current.x * 0.2,
      0.05
    )

    // Float
    groupRef.current.position.y = Math.sin(t * 0.7) * 0.12

    // Glow pulse
    if (glowRef.current) {
      glowRef.current.intensity = 1.5 + Math.sin(t * 1.5) * 0.5
    }
  })

  const goldMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#D4AF37'),
    metalness: 0.9,
    roughness: 0.1,
    emissive: new THREE.Color('#6B5700'),
    emissiveIntensity: 0.3,
  }), [])

  const darkMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#1a1a1a'),
    metalness: 0.8,
    roughness: 0.2,
  }), [])

  return (
    <group ref={groupRef} scale={1.1}>
      {/* Dynamic light that follows */}
      <pointLight ref={glowRef} color="#D4AF37" intensity={1.5} distance={8} position={[0, 2, 2]} />

      {/* BASE - wide flat cylinder */}
      <mesh material={goldMat} position={[0, -1.6, 0]} castShadow>
        <cylinderGeometry args={[0.75, 0.85, 0.18, 32]} />
      </mesh>

      {/* BASE step 2 */}
      <mesh material={goldMat} position={[0, -1.44, 0]} castShadow>
        <cylinderGeometry args={[0.62, 0.75, 0.14, 32]} />
      </mesh>

      {/* STEM lower */}
      <mesh material={goldMat} position={[0, -1.0, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.55, 0.7, 32]} />
      </mesh>

      {/* WAIST - narrow */}
      <mesh material={goldMat} position={[0, -0.5, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.28, 0.35, 32]} />
      </mesh>

      {/* BODY upper */}
      <mesh material={goldMat} position={[0, 0.1, 0]} castShadow>
        <cylinderGeometry args={[0.38, 0.22, 0.65, 32]} />
      </mesh>

      {/* NECK */}
      <mesh material={goldMat} position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.26, 0.38, 0.25, 32]} />
      </mesh>

      {/* HEAD sphere */}
      <mesh material={goldMat} position={[0, 0.82, 0]} castShadow>
        <sphereGeometry args={[0.3, 32, 32]} />
      </mesh>

      {/* CROSS vertical */}
      <mesh material={goldMat} position={[0, 1.22, 0]} castShadow>
        <boxGeometry args={[0.1, 0.55, 0.1]} />
      </mesh>

      {/* CROSS horizontal */}
      <mesh material={goldMat} position={[0, 1.38, 0]} castShadow>
        <boxGeometry args={[0.42, 0.1, 0.1]} />
      </mesh>

      {/* Decorative ring */}
      <mesh material={goldMat} position={[0, 0.56, 0]} castShadow>
        <torusGeometry args={[0.29, 0.045, 16, 32]} />
      </mesh>

      {/* Inner dark accent */}
      <mesh material={darkMat} position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.3, 0.18, 0.5, 32]} />
      </mesh>
    </group>
  )
}

// Decorative chessboard floor
function ChessBoard() {
  const tiles = useMemo(() => {
    const result = []
    for (let x = -3; x <= 3; x++) {
      for (let z = -3; z <= 3; z++) {
        result.push({ x, z, isLight: (x + z) % 2 === 0 })
      }
    }
    return result
  }, [])

  return (
    <group position={[0, -2.1, 0]}>
      {tiles.map(({ x, z, isLight }, i) => (
        <mesh key={i} position={[x * 0.6, 0, z * 0.6]} receiveShadow>
          <boxGeometry args={[0.58, 0.04, 0.58]} />
          <meshStandardMaterial
            color={isLight ? '#2a2200' : '#0a0a0a'}
            metalness={0.4}
            roughness={0.6}
            emissive={isLight ? '#D4AF37' : '#000000'}
            emissiveIntensity={isLight ? 0.05 : 0}
          />
        </mesh>
      ))}
      {/* Board border */}
      <mesh position={[0, -0.04, 0]}>
        <boxGeometry args={[4.5, 0.06, 4.5]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} emissive="#3a2900" emissiveIntensity={0.3} />
      </mesh>
    </group>
  )
}

// Floating particles
function Particles() {
  const count = 60
  const ref = useRef()

  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const spd = []
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 14
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8
      spd.push(Math.random() * 0.3 + 0.1)
    }
    return [pos, spd]
  }, [])

  useFrame((state) => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position
    for (let i = 0; i < count; i++) {
      pos.array[i * 3 + 1] += 0.003 * speeds[i]
      if (pos.array[i * 3 + 1] > 5) pos.array[i * 3 + 1] = -5
    }
    pos.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#D4AF37" size={0.04} transparent opacity={0.5} sizeAttenuation />
    </points>
  )
}

export default function ChessScene({ mousePos }) {
  return (
    <>
      {/* Ambient */}
      <ambientLight intensity={0.3} color="#ffffff" />

      {/* Key light - warm gold */}
      <directionalLight
        position={[5, 8, 5]}
        intensity={2.5}
        color="#FFE08A"
        castShadow
        shadow-mapSize={[2048, 2048]}
      />

      {/* Fill light - cool blue rim */}
      <directionalLight position={[-5, 2, -3]} intensity={0.6} color="#4466ff" />

      {/* Under light - subtle bounce */}
      <pointLight position={[0, -3, 2]} intensity={0.4} color="#D4AF37" />

      {/* Background env sphere */}
      <mesh>
        <sphereGeometry args={[30, 32, 32]} />
        <meshBasicMaterial color="#080808" side={THREE.BackSide} />
      </mesh>

      <ChessBoard />
      <ChessKing mousePos={mousePos} />
      <Particles />
    </>
  )
}
