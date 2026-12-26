import { useAnimations, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import birdScene from "../assets/3d/bird.glb";

const Bird = () => {
  const { scene, animations } = useGLTF(birdScene);
  const birdRef = useRef();
  const { actions } = useAnimations(animations, birdRef);

  useEffect(() => {
    actions['Take 001'].play(); // Replace 'Take 001' with the actual name of your <animation></animation>
  }, []);

  useFrame(({ clock, camera }) => {
  const bird = birdRef.current;

  bird.position.y = Math.sin(clock.elapsedTime) * 0.2 + 2;

  if (bird.position.x > camera.position.x + 10) {
    bird.rotation.y = Math.PI;
  } else if (bird.position.x < camera.position.x - 10) {
    bird.rotation.y = 0;
  }

  if (bird.rotation.y === 0) {
    bird.position.x += 0.01;
    bird.position.z -= 0.01;
  } else {
    bird.position.x -= 0.01;
    bird.position.z += 0.01;
  }
});

  return (
    <mesh position={[-5, 2, 1]} scale={[0.003, 0.003, 0.003]} ref={birdRef}>
      <primitive object={scene} />
    </mesh>
  );
};

export default Bird;
