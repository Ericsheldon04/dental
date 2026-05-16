/* eslint-disable react/no-unknown-property */
import React, { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import './Beams.css';

const noiseShader = `
float random (in vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898,78.233)))* 43758.5453123);
}
float noise (in vec2 st) {
    vec2 i = floor(st);
    vec2 f = fract(st);
    float a = random(i);
    float b = random(i + vec2(1.0, 0.0));
    float c = random(i + vec2(0.0, 1.0));
    float d = random(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}
`;

const Beams = ({
  beamWidth = 2,
  beamHeight = 15,
  beamNumber = 12,
  lightColor = '#b8926a',
  speed = 1.5,
  rotation = 25
}) => {
  return (
    <div className="beams-container">
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 20], fov: 30 }}>
        <color attach="background" args={['#041210']} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[0, 10, 5]} intensity={1} color={lightColor} />
        
        <group rotation={[0, 0, THREE.MathUtils.degToRad(rotation)]}>
          <BeamGroup 
            count={beamNumber} 
            width={beamWidth} 
            height={beamHeight} 
            speed={speed} 
            color={lightColor}
          />
        </group>
      </Canvas>
    </div>
  );
};

const BeamGroup = ({ count, width, height, speed, color }) => {
  const meshRef = useRef();
  
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(width, height, 1, 40);
    const instGeo = new THREE.InstancedBufferGeometry().copy(geo);
    
    const offsets = new Float32Array(count * 3);
    const randoms = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      offsets[i * 3] = (Math.random() - 0.5) * 20;
      offsets[i * 3 + 1] = (Math.random() - 0.5) * 10;
      offsets[i * 3 + 2] = (Math.random() - 0.5) * 5;
      randoms[i] = Math.random();
    }
    
    instGeo.setAttribute('offset', new THREE.InstancedBufferAttribute(offsets, 3));
    instGeo.setAttribute('random', new THREE.InstancedBufferAttribute(randoms, 1));
    return instGeo;
  }, [count, width, height]);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(color) },
        uSpeed: { value: speed }
      },
      vertexShader: `
        attribute vec3 offset;
        attribute float random;
        varying vec2 vUv;
        varying float vAlpha;
        uniform float uTime;
        uniform float uSpeed;
        
        void main() {
          vUv = uv;
          vec3 pos = position;
          
          float t = uTime * uSpeed + random * 10.0;
          pos.y += sin(t * 0.5) * 2.0;
          pos.x += cos(t * 0.3) * 1.0;
          
          vAlpha = smoothstep(0.0, 0.2, uv.y) * smoothstep(1.0, 0.8, uv.y);
          
          vec4 mvPosition = modelViewMatrix * vec4(pos + offset, 1.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying float vAlpha;
        uniform vec3 uColor;
        
        void main() {
          float strength = pow(1.0 - vUv.x, 3.0) * vAlpha;
          gl_FragColor = vec4(uColor, strength * 0.4);
        }
      `
    });
  }, [color, speed]);

  useFrame((state) => {
    if (material) {
      material.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return <instancedMesh ref={meshRef} args={[null, null, count]} geometry={geometry} material={material} />;
};

export default Beams;
