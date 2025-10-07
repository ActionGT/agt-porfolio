import { Html, ContactShadows, PresentationControls, Environment, useGLTF, Text } from '@react-three/drei'
import { useControls } from 'leva';
import Portfolio from './Portfolio'; // We import the new portfolio component

export default function Models() {
    const laptop = useGLTF('./laptop.glb')
     const { position } = useControls({
        position:
        {
            value: { x: - 0.19, y: -1, z: 6.13 },
            step: 0.01
        }
    })
    
             const { rotation } = useControls({
        rotation:
        {
            value: { x: - 2.67, y: 0.09, z: 3.16 },
            step: 0.01
        }
    
    
    
        //helper to change the intensity of the light
        // intensity:
        // { value: 6, step: 0.1    
    })

    //          const { size } = useControls({
    //     size:
    //     {
    //         value: { x: - 0.19, y: -1.62, z: 6.13 },
    //         step: 0.01
    //     }
    // })
    


    return <>
        {/* Set a background color for the entire scene */}
        <color args={['#241a1a']} attach="background" />

        {/* This adds realistic ambient lighting and reflections to the model */}
        <Environment preset="park" environmentIntensity={0.5} />
        
        {/* These controls allow the user to click and drag to rotate the model */}
        <PresentationControls
            global
            rotation={[0.13, 0.1, 0]}
            polar={[-0.4, 0.2]}
            azimuth={[-1, 0.75]}
            config={{ mass: 2, tension: 400 }}
            snap={{ mass: 4, tension: 400 }}
        >
            <primitive
                object={laptop.scene}
                // position={ [ position.x, position.y, position.z ] }
                // rotation={ [ rotation.x, rotation.y, rotation.z ] }
                position ={[-0.88, -0.09, -0.01]} // Original position
                rotation={[-3.00, 0.14, 3.13]} // Original rotation
                scale={4}
            >
                {/* This is the key part: displaying your HTML portfolio on the screen */}
                <Html
                    transform
                    wrapperClass="htmlScreen"
                    distanceFactor={0.9}
                    position={[-0.19, -1.62, 6.13]} // Adjusted to fit your model
                    rotation-x={-0.2}
                    // position={ [ position.x, position.y, position.z ] }
                    // rotation={ [ rotation.x, rotation.y, rotation.z ] }
                >
                    {/* <Portfolio /> */}
                </Html>
            </primitive>

            {/* This is the 3D text in the scene */}
            <Text
                font="./bangers-v20-latin-regular.woff" // Make sure you have this font file
                fontSize={0.7}
                position={[1.5, 0.5, 0.5]}
                rotation-y={-1.25}
                maxWidth={2}
            >
                GARY TRACEY
            </Text>
        </PresentationControls>

        {/* This creates a soft, realistic shadow underneath the laptop */}
        <ContactShadows
            position-y={-1.4}
            opacity={0.4}
            scale={5}
            blur={2.4}
        />
    </>
}

