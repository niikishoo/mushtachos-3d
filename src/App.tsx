import { useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import * as THREE from 'three'
import Scene from './components/Scene'
import Hero from './sections/Hero'
import Geneticas from './sections/Geneticas'
import Como from './sections/Como'
import Cta from './sections/Cta'
import { scrollState } from './scroll'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: wrapperRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        scrollState.progress = self.progress
      },
    })

    return () => trigger.kill()
  }, [])

  return (
    <div className="app">
      <div className="canvas-fixed">
        <Canvas
          camera={{ position: [0, 0, 10], fov: 55 }}
          gl={{ toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 0.8 }}
        >
          <Scene />
        </Canvas>
      </div>

      <div ref={wrapperRef} className="scroll-wrapper">
        <Hero />
        <Geneticas />
        <Como />
        <Cta />
      </div>
    </div>
  )
}

export default App
