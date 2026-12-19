
import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function Character3D() {
  const character = useRef();
  const body = useRef();

  useFrame((state) => {
    if (character.current) {
      character.current.position.y =
        Math.sin(state.clock.elapsedTime * 2) * 0.05;
    }

    if (body.current) {
      body.current.rotation.y =
        Math.sin(state.clock.elapsedTime) * 0.08;
    }
  });

  return (
    <group ref={character}>
      <group ref={body} position={[0, 0, 0]}>
        {/* Body */}
        <mesh position={[0, 1.15, 0]}>
          <capsuleGeometry args={[0.35, 0.65, 8, 16]} />
          <meshStandardMaterial color="#8b5cf6" />
        </mesh>

        {/* Head */}
        <mesh position={[0, 2, 0]}>
          <sphereGeometry args={[0.38, 32, 32]} />
          <meshStandardMaterial color="#ffd5b5" />
        </mesh>

        {/* Hair */}
        <mesh position={[0, 2.23, -0.04]}>
          <sphereGeometry args={[0.39, 32, 16]} />
          <meshStandardMaterial color="#29213d" />
        </mesh>

        {/* Eyes */}
        {[-0.13, 0.13].map((x) => (
          <mesh key={x} position={[x, 2.02, 0.34]}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshStandardMaterial color="#171326" />
          </mesh>
        ))}

        {/* Arms */}
        {[-0.48, 0.48].map((x) => (
          <mesh
            key={x}
            position={[x, 1.22, 0]}
            rotation={[0, 0, x > 0 ? -0.25 : 0.25]}
          >
            <capsuleGeometry args={[0.11, 0.55, 6, 12]} />
            <meshStandardMaterial color="#ffd5b5" />
          </mesh>
        ))}

        {/* Legs */}
        {[-0.17, 0.17].map((x) => (
          <mesh key={x} position={[x, 0.42, 0]}>
            <capsuleGeometry args={[0.13, 0.55, 6, 12]} />
            <meshStandardMaterial color="#29213d" />
          </mesh>
        ))}
      </group>
    </group>
  );
}
