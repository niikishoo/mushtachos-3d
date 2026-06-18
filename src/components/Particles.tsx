import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollState, interpolateKeyframes } from '../scroll'

const COUNT = 200
const SCROLL_STOPS = [0, 1 / 3, 2 / 3, 1]
const SCROLL_SCALE = [1, 1.4, 1.4, 1.7]
const LERP_FACTOR = 0.05

export default function Particles() {
  const groupRef = useRef<THREE.Group>(null)

  const positions = useMemo(() => {
    const array = new Float32Array(COUNT * 3)
    for (let i = 0; i < array.length; i++) {
      array[i] = (Math.random() - 0.5) * 20
    }
    return array
  }, [])

  useFrame(() => {
    const group = groupRef.current
    if (!group) return
    const targetScale = interpolateKeyframes(scrollState.progress, SCROLL_STOPS, SCROLL_SCALE)
    const newScale = THREE.MathUtils.lerp(group.scale.x, targetScale, LERP_FACTOR)
    group.scale.setScalar(newScale)
  })

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#ffffff" size={0.05} />
      </points>
    </group>
  )
}
