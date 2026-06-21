import './App.css'
// 画布
import { Canvas } from '@react-three/fiber'
// 主组件
import Experience from './Experience.jsx'

function App() {

  return (
    <Canvas
      camera={ {
          position: [ 0, 0, 5 ]
      } }
  >
    <Experience />
  </Canvas>
  )
}

export default App
