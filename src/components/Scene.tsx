import { EffectComposer, Bloom } from '@react-three/postprocessing'
import CameraRig from './CameraRig'
import LogoMushtachos from './LogoMushtachos'
import Particles from './Particles'
import ClickPulses from './ClickPulses'

export default function Scene() {
  return (
    <>
      <color attach="background" args={['#000000']} />
      <CameraRig />
      <LogoMushtachos />
      <Particles />
      <ClickPulses />
      <EffectComposer>
        <Bloom intensity={1.2} luminanceThreshold={0.6} luminanceSmoothing={0.3} radius={0.6} />
      </EffectComposer>
    </>
  )
}
