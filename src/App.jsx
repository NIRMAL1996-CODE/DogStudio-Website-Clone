import { Canvas } from '@react-three/fiber';
import Dog from './Dog'
import { OrbitControls } from '@react-three/drei';
const App = () => {
  return (
    <div>
      <Canvas>
        <OrbitControls/>
        <Dog/>
      </Canvas>
      
    </div>
  )
}

export default App;