import { useGLTF } from "@react-three/drei";
import { useThree } from "@react-three/fiber";

const Dog = () => {
 const model= useGLTF("/dog.drc.glb");
 useThree(({camera})=>{
console.log(camera.position)
camera.position.z=0.7
 })
  return (
    <>
      <primitive object={model.scene} position={[0,-0.5,0]} rotation={[]}/>
      
      <directionalLight color="white" position={[0,5,5]} intensity={10}/>
      {/* <ambientLight color="white" intensity={0.8}/> */}
      </>
  )
}

export default Dog;