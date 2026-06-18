import { useEffect, useRef } from 'react'
import { useThree } from '@react-three/fiber'
import gsap from 'gsap'
import * as THREE from 'three'

const POOL_SIZE = 3
const START_RADIUS = 0.1
const END_RADIUS = 4
const BAND_WIDTH = 0.15
const DURATION = 0.8

function setRingRadius(mesh: THREE.Mesh, radius: number) {
  const previous = mesh.geometry
  mesh.geometry = new THREE.RingGeometry(radius, radius + BAND_WIDTH, 64)
  previous.dispose()
}

export default function ClickPulses() {
  const { gl } = useThree()
  const ringRefs = useRef<(THREE.Mesh | null)[]>([])
  const materialRefs = useRef<(THREE.MeshBasicMaterial | null)[]>([])
  const radiusState = useRef(Array.from({ length: POOL_SIZE }, () => ({ radius: START_RADIUS })))
  const nextIndex = useRef(0)

  useEffect(() => {
    const canvas = gl.domElement

    const handleClick = () => {
      const i = nextIndex.current
      nextIndex.current = (i + 1) % POOL_SIZE

      const ring = ringRefs.current[i]
      const material = materialRefs.current[i]
      const state = radiusState.current[i]
      if (!ring || !material) return

      gsap.killTweensOf(state)
      gsap.killTweensOf(material)

      state.radius = START_RADIUS
      setRingRadius(ring, state.radius)
      material.opacity = 0.8

      gsap.to(state, {
        radius: END_RADIUS,
        duration: DURATION,
        ease: 'power2.out',
        onUpdate: () => setRingRadius(ring, state.radius),
      })
      gsap.to(material, { opacity: 0, duration: DURATION, ease: 'power2.out' })
    }

    canvas.addEventListener('click', handleClick)
    return () => canvas.removeEventListener('click', handleClick)
  }, [gl])

  return (
    <>
      {Array.from({ length: POOL_SIZE }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            ringRefs.current[i] = el
            if (el && el.geometry.type !== 'RingGeometry') {
              el.geometry.dispose()
              el.geometry = new THREE.RingGeometry(START_RADIUS, START_RADIUS + BAND_WIDTH, 64)
            }
          }}
          position={[0, 0, 0.01]}
          raycast={() => null}
        >
          <meshBasicMaterial
            ref={(el) => {
              materialRefs.current[i] = el
            }}
            color="#39FF14"
            transparent={true}
            opacity={0}
            toneMapped={true}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </>
  )
}
