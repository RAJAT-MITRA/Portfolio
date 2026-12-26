import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, OrbitControls, Html } from '@react-three/drei'; 

const AnimatedModel = ({ url }) => {
  const { scene } = useGLTF(url);
  const modelRef = useRef();

  useFrame((state) => {
    if (!modelRef.current) return;
    const t = state.clock.getElapsedTime();

    modelRef.current.rotation.y = t * 0.8; 
    modelRef.current.rotation.x = 0.5 + Math.sin(t * 0.5) * 0.2; 
    modelRef.current.rotation.z = Math.sin(t * 0.3) * 0.1;

    const zoomFactor = 0.1 + Math.sin(t * 0.6) * 0.05; 
    modelRef.current.scale.set(zoomFactor, zoomFactor, zoomFactor);
  });

  return <primitive object={scene} ref={modelRef} position={[0, 0, 0]} />;
};

const HeroModelViewer = () => {
  return (
    // Forced height to 100vh just in case the parent container collapsed!
    <div style={{ width: '100%', height: '100vh', backgroundColor: '#000' }}>
      <Canvas camera={{ position: [0, 0, 30], fov: 45 }}>
        
        <ambientLight intensity={1.5} />
        <spotLight position={[10, 10, 10]} intensity={2} penumbra={1} />
        <directionalLight position={[-10, -10, -5]} intensity={1} />
        
        {/* THE FIX: Added a bright white Loading text so you know it's trying to work! */}
        <Suspense fallback={<Html center><h2 style={{color: 'white'}}>Loading 3D Model...</h2></Html>}>
          {/* MAKE SURE THIS NAME MATCHES YOUR FILE EXACTLY */}
          <AnimatedModel url="\public\Raspberry_Pi\Raspberry_Pi.glb" />
          <Environment preset="city" /> 
        </Suspense>

        <OrbitControls />
      </Canvas>
    </div>
  );
};

export default HeroModelViewer;

// Preload the model
useGLTF.preload('/robot-board.glb');