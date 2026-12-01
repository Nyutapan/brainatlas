"use client";

import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState, type ComponentRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Html, OrbitControls, useGLTF } from "@react-three/drei";
import { Mesh, type BufferGeometry, PerspectiveCamera } from "three";
import { createBrainPlaceholder } from "../demo/geometry";
import { demoModels } from "../demo/models";
import { useAtlas } from "../store";
import type { CameraAction } from "./Controls";

type Command = { action: CameraAction } | null;
type Orbit = ComponentRef<typeof OrbitControls>;

function CameraControls({ command }: { command: Command }) {
  const orbit = useRef<Orbit>(null);
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);

  useLayoutEffect(() => {
    const view = orbit.current?.object;
    if (!(view instanceof PerspectiveCamera)) return;
    view.fov = size.width / size.height < 1.2 ? 49 : 37;
    view.updateProjectionMatrix();
  }, [camera, size]);

  useEffect(() => {
    const controls = orbit.current;
    if (!controls || !command) return;
    if (command.action === "reset") {
      controls.reset();
      return;
    }
    const offset = camera.position.clone().sub(controls.target);
    const distance = offset.length() * (command.action === "in" ? 0.8 : 1.25);
    camera.position.copy(controls.target).add(offset.setLength(Math.min(13, Math.max(2.6, distance))));
    controls.update();
  }, [camera, command]);

  return <OrbitControls ref={orbit} enablePan={false} minDistance={2.6} maxDistance={13} makeDefault />;
}

function ModelMesh({ id, geometry, vertexColors = false }: {
  id: string;
  geometry: BufferGeometry;
  vertexColors?: boolean;
}) {
  const [hover, setHover] = useState(false);
  const canvas = useThree((state) => state.gl.domElement);
  const { selectedId, mode, opacity, selectStructure } = useAtlas();

  useEffect(() => {
    canvas.style.setProperty("cursor", hover ? "pointer" : "grab");
    return () => { canvas.style.removeProperty("cursor"); };
  }, [canvas, hover]);

  return (
    <mesh geometry={geometry}
      onPointerOver={(event) => { event.stopPropagation(); setHover(true); }}
      onPointerOut={() => setHover(false)}
      onClick={(event) => {
        if (event.delta > 5) return;
        event.stopPropagation();
        selectStructure(id, "viewer");
      }}>
      <meshStandardMaterial
        color={mode === "wireframe" ? "#7dbfae" : "#f7ded8"}
        vertexColors={mode === "surface" && vertexColors}
        roughness={0.72}
        emissive={hover ? "#50302d" : selectedId === id ? "#231815" : "#000000"}
        wireframe={mode === "wireframe"}
        opacity={opacity / 100 * (mode === "wireframe" ? 0.55 : 1)}
        transparent={opacity < 100 || mode === "wireframe"}
      />
    </mesh>
  );
}

function Placeholder({ id }: { id: string }) {
  const geometry = useMemo(() => createBrainPlaceholder(), []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <ModelMesh id={id} geometry={geometry} vertexColors />;
}

function GlbModel({ id, url, node }: { id: string; url: string; node: string }) {
  const { nodes } = useGLTF(url);
  const geometry = useMemo(() => {
    const source = nodes[node];
    if (!(source instanceof Mesh)) throw new Error("GLB node must be a mesh.");
    source.updateWorldMatrix(true, false);
    return source.geometry.clone().applyMatrix4(source.matrixWorld);
  }, [node, nodes]);

  useEffect(() => () => geometry.dispose(), [geometry]);
  return <ModelMesh id={id} geometry={geometry} />;
}

function Assets() {
  const { isolated, selectedId } = useAtlas();
  const visible = isolated && selectedId && demoModels[selectedId]
    ? [[selectedId, demoModels[selectedId]] as const]
    : Object.entries(demoModels);

  return visible.map(([id, asset]) => asset.kind === "placeholder"
    ? <Placeholder key={id} id={id} />
    : <GlbModel key={id} id={id} url={asset.url} node={asset.node} />);
}

export default function BrainScene({ command }: { command: Command }) {
  return (
    <Canvas camera={{ position: [4.4, 2.35, 3.5], fov: 37 }} dpr={[1, 1.75]} frameloop="demand"
      fallback={<span>Для просмотра модели требуется WebGL 2.</span>}>
      <ambientLight intensity={0.55} />
      <hemisphereLight args={["#e3dbff", "#69514b", 0.85]} />
      <directionalLight position={[1, 4, 3]} color="#ffe3d2" intensity={2.25} />
      <directionalLight position={[-3, 0, -2]} color="#9ebbf2" intensity={1.5} />
      <Suspense fallback={<Html center><div className="scene-loading" role="status">Загрузка модели…</div></Html>}>
        <Assets />
      </Suspense>
      <CameraControls command={command} />
    </Canvas>
  );
}
