import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'



export default function Models() {
    const laptop = useGLTF('./laptop.glb')
  return (
    <primitive
        object={ laptop.scene }
        position-y={ -1 }
        scale={ 0.7 }>
    
    
    </primitive>

  )
}
