import { useTexture, Center, Text, Text3D, OrbitControls } from '@react-three/drei'
import { Perf } from 'r3f-perf'
import * as THREE from 'three'
import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'

const boxGeometry = new THREE.BoxGeometry(0.7, 0.7, 0.7)

export default function Experience()
{
    const sceneRef = useRef()
    const matcapTexture = useTexture('./matcaps/silver.png')

    useFrame((state, delta) =>
    {
        const timer = state.clock.elapsedTime

        // 基础自动旋转
        // 上下点头，左右转头，风车旋转
        const baseX = Math.sin(timer) * 0.3 - 0.1
        const baseY = Math.cos(timer) * 0.3 + 0.1
        const baseZ = Math.cos(timer) * 0.01

        // 鼠标偏移
        const mouseX = - state.pointer.y * 0.3
        const mouseY = state.pointer.x * 0.5

        const targetX = baseX + mouseX
        const targetY = baseY + mouseY
        const targetZ = baseZ

        // 平滑过渡
        sceneRef.current.rotation.x += (targetX - sceneRef.current.rotation.x) * 0.3
        sceneRef.current.rotation.y += (targetY - sceneRef.current.rotation.y) * 0.3
        sceneRef.current.rotation.z += (targetZ - sceneRef.current.rotation.z) * 0.3

    })

    useEffect(() =>
    {
        matcapTexture.colorSpace = THREE.SRGBColorSpace
        matcapTexture.needsUpdate = true
    }, [])

    return <>

        {/* <Perf position="top-left" /> */}
        <OrbitControls
            makeDefault
            enableRotate={false}
            enablePan={false}
            maxDistance={16}
        />
        <group 
            ref={sceneRef}
        >
            <Center>
            {/* <Center ref={textRef}> */}
                <Text3D
                    font={"./fonts/Avara Black_Bold.json"}
                    size={0.7}
                    height={0.35}
                    bevelEnabled
                    bevelThickness={0.03}
                    bevelSize={0.02}
                    letterSpacing={0.02}
                >
                    3D TEXT
                    <meshMatcapMaterial matcap={ matcapTexture } />
                </Text3D>
            </Center>

            { [...Array(100)].map((value, index) =>
                <mesh
                    // ref={ (element) => donuts.current[index] = element }
                    key={ index }
                    geometry={ boxGeometry }
                    position={ [
                        (Math.random() - 0.5) * 20,
                        (Math.random() - 0.5) * 20,
                        // (Math.random() - 1) * 5 - 1
                        (Math.random() - 0.5) * 20
                    ] }
                    scale={ 0.3 + Math.random() * 0.2 }
                    rotation={ [
                        Math.random() * Math.PI,
                        Math.random() * Math.PI,
                        0
                    ] }
                >
                <meshMatcapMaterial matcap={matcapTexture} />
            </mesh>
            )}
        </group>

    </>
}