import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollState, interpolateKeyframes } from '../scroll'

// 4 sections of 100vh each → 3 equal transitions across the scrollable range.
const STOPS = [0, 1 / 3, 2 / 3, 1]
const CAMERA_X = [0, 6, -6, 0]
const CAMERA_Y = [0, 0, 0, 0]
const CAMERA_Z = [10, 9, 9, 6]
const LERP_FACTOR = 0.05

export default function CameraRig() {
  useFrame(({ camera }) => {
    const progress = scrollState.progress
    const targetX = interpolateKeyframes(progress, STOPS, CAMERA_X)
    const targetY = interpolateKeyframes(progress, STOPS, CAMERA_Y)
    const targetZ = interpolateKeyframes(progress, STOPS, CAMERA_Z)

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, LERP_FACTOR)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, LERP_FACTOR)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, LERP_FACTOR)
    camera.lookAt(0, 0, 0)
  })

  return null
}
