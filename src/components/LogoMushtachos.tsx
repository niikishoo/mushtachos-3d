import { useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { scrollState, interpolateKeyframes } from '../scroll'

const MAX_TILT = THREE.MathUtils.degToRad(20)
const LERP_FACTOR = 0.03

const SCROLL_STOPS = [0, 1 / 3, 2 / 3, 1]
const SCROLL_ROTATION_Y = [0, 0, Math.PI, Math.PI]

export default function LogoMushtachos() {
  const meshRef = useRef<THREE.Mesh>(null)
  const texture = useTexture('/mushtachos.png')
  const [hovered, setHovered] = useState(false)

  useFrame(({ clock, pointer }) => {
    const mesh = meshRef.current
    if (!mesh) return

    const scrollRotationY = interpolateKeyframes(scrollState.progress, SCROLL_STOPS, SCROLL_ROTATION_Y)

    mesh.position.y = Math.sin(clock.getElapsedTime() * 0.6) * 0.5

    const targetRotationY = pointer.x * MAX_TILT + scrollRotationY
    const targetRotationX = -pointer.y * MAX_TILT
    mesh.rotation.y = THREE.MathUtils.lerp(mesh.rotation.y, targetRotationY, LERP_FACTOR)
    mesh.rotation.x = THREE.MathUtils.lerp(mesh.rotation.x, targetRotationX, LERP_FACTOR)

    const targetScale = hovered ? 1.08 : 1.0
    const newScale = THREE.MathUtils.lerp(mesh.scale.x, targetScale, LERP_FACTOR)
    mesh.scale.setScalar(newScale)
  })

  return (
    <mesh
      ref={meshRef}
      onPointerOver={(event: ThreeEvent<PointerEvent>) => {
        event.stopPropagation()
        setHovered(true)
      }}
      onPointerOut={(event: ThreeEvent<PointerEvent>) => {
        event.stopPropagation()
        setHovered(false)
      }}
    >
      <planeGeometry args={[7, 7]} />
      <meshBasicMaterial map={texture} transparent={true} side={THREE.DoubleSide} />
    </mesh>
  )
}
