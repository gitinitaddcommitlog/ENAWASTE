import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment } from '@react-three/drei';

// 3D Model component with auto-rotation
function ENAModel({ modelPath }) {
  const meshRef = useRef();
  const { scene } = useGLTF(modelPath);

  // Slow rotation animation
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.1;
    }
  });

  return <primitive ref={meshRef} object={scene} scale={1.5} />;
}

// Fallback component while model loads
function ModelFallback() {
  return (
    <mesh>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#1a3b5c" />
    </mesh>
  );
}

// Main 3D Logo Component
function Logo3D() {
  return (
    <div style={{ 
      width: '140px', 
      height: '140px', 
      position: 'relative',
      cursor: 'grab',
      filter: 'drop-shadow(0 8px 24px rgba(0, 0, 0, 0.2))'
    }}>
      <Canvas
        camera={{ position: [5, 5, 5], fov: 45 }}
        style={{ 
          width: '100%', 
          height: '100%',
          borderRadius: '16px',
          background: 'linear-gradient(135deg, #0a2f44 0%, #1a4d2e 100%)'
        }}
        legacy={true}
        gl={{ 
          powerPreference: "low-power",
          antialias: false,
          depth: true,
          stencil: false,
          alpha: true,
          preserveDrawingBuffer: false,
          failIfMajorPerformanceCaveat: false,
          premultipliedAlpha: false
        }}
        dpr={[1, 1]}
        frameloop="always"
        performance={{ min: 0.5 }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <Suspense fallback={<ModelFallback />}>
          <ENAModel modelPath="/ena-logo.glb" />
        </Suspense>
        
        <Environment preset="city" />
        
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 6}
          autoRotate={false}
          rotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}

export default Logo3D;
