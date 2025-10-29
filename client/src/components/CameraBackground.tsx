import React, { useEffect, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface CameraBackgroundProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
}

let globalVideoStream: MediaStream | null = null;

const CameraBackground: React.FC<CameraBackgroundProps> = ({ 
  position = [0, 3, -4.9], 
  rotation = [0, 0, 0],
  scale = [12, 6, 1]
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshBasicMaterial>(null);
  const [hasCamera, setHasCamera] = useState(false);

  useEffect(() => {
    const setupCamera = async () => {
      try {
        // Use global stream if already available
        if (globalVideoStream) {
          if (videoRef.current) {
            videoRef.current.srcObject = globalVideoStream;
            videoRef.current.play();
            setHasCamera(true);
          }
          return;
        }

        // Request camera permission
        console.log('Requesting camera access...');
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { 
            width: { ideal: 1280 },
            height: { ideal: 720 },
            facingMode: 'user'
          } 
        });
        
        console.log('Camera access granted!');
        globalVideoStream = stream;
        
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.addEventListener('canplay', () => {
            console.log('Video ready to play');
            setHasCamera(true);
          });
          videoRef.current.play();
        }
      } catch (error) {
        console.error('Camera access denied:', error);
        setHasCamera(false);
      }
    };

    setupCamera();
  }, []);

  useFrame(() => {
    if (hasCamera && videoRef.current && materialRef.current) {
      // Create or update video texture
      if (!materialRef.current.map) {
        const texture = new THREE.VideoTexture(videoRef.current);
        texture.needsUpdate = true;
        texture.flipY = false;
        materialRef.current.map = texture;
        materialRef.current.needsUpdate = true;
        console.log('Video texture applied to material');
      } else {
        // Update existing texture
        (materialRef.current.map as THREE.VideoTexture).needsUpdate = true;
      }
    }
  });

  if (!hasCamera) {
    return null; // Don't render anything if no camera
  }

  return (
    <>
      {/* Hidden video element */}
      <video
        ref={videoRef}
        style={{ display: 'none' }}
        autoPlay
        playsInline
        muted
      />
      
      {/* Camera background mesh */}
      <mesh ref={meshRef} position={position} rotation={rotation} receiveShadow>
        <planeGeometry args={scale} />
        <meshBasicMaterial ref={materialRef} transparent opacity={0.95} />
      </mesh>
    </>
  );
};

export default CameraBackground;