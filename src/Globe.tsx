import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { Group, Vector3 } from "three";
import { useRef } from "react";

// Equal-area points on a sphere, with fixed edges to avoid flickering.
const nodes = Array.from({ length: 144 }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / 144;
  return new Vector3().setFromSphericalCoords(1.68, Math.acos(y), i * 2.399963);
});
const edges = nodes.flatMap((a, i) =>
  nodes
    .slice(i + 1)
    .filter((b) => a.distanceTo(b) < 0.57)
    .flatMap((b) => [a, b]),
);
const orbit = Array.from(
  { length: 121 },
  (_, i) =>
    new Vector3(
      2.05 * Math.cos((i * Math.PI) / 60),
      2.05 * Math.sin((i * Math.PI) / 60),
      0,
    ),
);
function Mesh({ light }: { light: boolean }) {
  const ref = useRef<Group>(null);
  const paths = useRef<(Group | null)[]>([]);
  const color = light ? "#00785c" : "#49f7ae";
  useFrame(({ pointer }, dt) => {
    const g = ref.current!;
    paths.current.forEach((path, i) => {
      if (path) path.rotation.z += Math.min(dt, 0.05) * (i ? -0.44 : 0.32);
    });
    g.rotation.y += Math.min(dt, 0.05) * 0.095;
    g.rotation.x += (pointer.y * 0.28 - g.rotation.x) * 0.05;
    g.rotation.z += (-pointer.x * 0.23 - g.rotation.z) * 0.05;
  });
  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[1.625, 48, 32]} />
        <meshStandardMaterial
          color={light ? "#cfebe7" : "#08342e"}
          roughness={0.65}
        />
      </mesh>
      <Line
        points={edges}
        segments
        color={color}
        transparent
        opacity={0.48}
        lineWidth={1.15}
      />
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[new Float32Array(nodes.flatMap((v) => v.toArray())), 3]}
          />
        </bufferGeometry>
        <pointsMaterial size={0.045} color={color} />
      </points>
      {nodes
        .filter((_, i) => i % 17 === 0)
        .map((p, i) => (
          <mesh key={i} position={p}>
            <icosahedronGeometry args={[0.064, 1]} />
            <meshBasicMaterial color={color} />
          </mesh>
        ))}
      {[1.2, -1.1].map((angle, i) => (
        <group key={i} rotation={[angle, 0, 0.45]}>
          <Line
            points={orbit}
            color={i ? color : "#0cb6d8"}
            transparent
            opacity={0.65}
          />
          <group
            ref={(el) => {
              paths.current[i] = el;
            }}
          >
            <mesh position={orbit[i ? 45 : 10]}>
              <sphereGeometry args={[0.055]} />
              <meshBasicMaterial color={color} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}
export default function Globe({
  light,
  active,
  onFail,
}: {
  light: boolean;
  active: boolean;
  onFail: () => void;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 40 }}
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", onFail, {
          once: true,
        });
      }}
    >
      <ambientLight intensity={light ? 1.9 : 0.75} />
      <directionalLight position={[3, 5, 3]} intensity={light ? 1.5 : 2.3} />
      <directionalLight
        position={[-4, 1, -2]}
        color="#40dcff"
        intensity={2.2}
      />
      <Mesh light={light} />
    </Canvas>
  );
}
