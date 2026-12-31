"use client";

import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, extend, useFrame } from "@react-three/fiber";
import { useGLTF, useTexture, Environment, Lightformer } from "@react-three/drei";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
  type RapierRigidBody,
} from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import * as THREE from "three";
import styles from "./Lanyard.module.css";
import { useTheme } from "@/components/theme/ThemeProvider";

// Three.js materials need a real hex value, not a CSS custom property, so
// this can't just read var(--primary) — it has to mirror globals.css's own
// light/dark --primary values by hand.
const LANYARD_COLOR_LIGHT = "#6f0f28";
const LANYARD_COLOR_DARK = "#e9bbc3";

extend({ MeshLineGeometry, MeshLineMaterial });

// Next.js serves these from `public/` by URL rather than importing them as ES
// modules (which is a Vite-specific bundler feature the original component
// relied on) — swap either default in by dropping replacement files at these
// exact paths, or override via the `lanyardImage`/frontImage`/`backImage` props.
const DEFAULT_CARD_GLB = "/lanyard/card.glb";
const DEFAULT_LANYARD_PNG = "/lanyard/lanyard.png";
// The card's base texture used to live embedded inside card.glb, which forces
// GLTFLoader to decode it via an internal Blob + createObjectURL — a known,
// intermittent source of "THREE.GLTFLoader: Couldn't load texture blob:..."
// console errors industry-wide (embedded/blob-sourced GLTF textures are a
// documented flaky spot in the three.js ecosystem). Extracted byte-for-byte
// to a real static file and loaded the same proven way as lanyard.png/
// profile-front.jpg below, which never hit this failure mode, instead of
// working around a race inside a third-party loader.
const DEFAULT_CARD_BASE_PNG = "/lanyard/card-base.webp";

// 1x1 transparent pixel — lets useTexture be called unconditionally when a
// front/back image isn't supplied.
const BLANK_PIXEL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

// The card model's front face is UV-mapped to the LEFT half of the texture
// atlas and the back face to the RIGHT half (measured from card.glb). Each
// custom image is composited into its own half so the two faces render
// independently, aspect-preserving (no stretching).
const FRONT_UV_RECT = { x: 0, y: 0, w: 0.5, h: 0.755 };
const BACK_UV_RECT = { x: 0.5, y: 0, w: 0.5, h: 0.757 };

export interface LanyardProps {
  position?: [number, number, number];
  gravity?: [number, number, number];
  fov?: number;
  transparent?: boolean;
  frontImage?: string | null;
  backImage?: string | null;
  imageFit?: "cover" | "contain";
  imageZoom?: number;
  lanyardImage?: string | null;
  lanyardWidth?: number;
  cardGlbUrl?: string;
}

export default function Lanyard({
  position = [0, 0, 30],
  gravity = [0, -40, 0],
  fov = 20,
  transparent = true,
  frontImage = null,
  backImage = null,
  imageFit = "cover",
  imageZoom = 1,
  lanyardImage = null,
  lanyardWidth = 1,
  cardGlbUrl = DEFAULT_CARD_GLB,
}: LanyardProps) {
  const [isMobile, setIsMobile] = useState(() => typeof window !== "undefined" && window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className={styles.lanyardWrapper}>
      <Canvas
        camera={{ position, fov }}
        dpr={[1, isMobile ? 1.5 : 2]}
        gl={{ alpha: transparent }}
        onCreated={({ gl }) => gl.setClearColor(new THREE.Color(0x000000), transparent ? 0 : 1)}
      >
        <ambientLight intensity={Math.PI} />
        <Physics gravity={gravity} timeStep={isMobile ? 1 / 30 : 1 / 60}>
          <Band
            isMobile={isMobile}
            frontImage={frontImage}
            backImage={backImage}
            imageFit={imageFit}
            imageZoom={imageZoom}
            lanyardImage={lanyardImage}
            lanyardWidth={lanyardWidth}
            cardGlbUrl={cardGlbUrl}
          />
        </Physics>
        <Environment blur={0.75}>
          <Lightformer intensity={2} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
          <Lightformer intensity={3} color="white" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
          <Lightformer intensity={3} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
          <Lightformer intensity={10} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
        </Environment>
      </Canvas>
    </div>
  );
}

interface BandProps {
  maxSpeed?: number;
  minSpeed?: number;
  isMobile?: boolean;
  frontImage?: string | null;
  backImage?: string | null;
  imageFit?: "cover" | "contain";
  imageZoom?: number;
  lanyardImage?: string | null;
  lanyardWidth?: number;
  cardGlbUrl: string;
}

function Band({
  maxSpeed = 50,
  minSpeed = 0,
  isMobile = false,
  frontImage = null,
  backImage = null,
  imageFit = "cover",
  imageZoom = 1,
  lanyardImage = null,
  lanyardWidth = 1,
  cardGlbUrl,
}: BandProps) {
  const { theme } = useTheme();
  const lanyardColor = theme === "dark" ? LANYARD_COLOR_DARK : LANYARD_COLOR_LIGHT;

  const band = useRef<THREE.Mesh>(null);
  const fixed = useRef<RapierRigidBody>(null);
  const j1 = useRef<RapierRigidBody>(null);
  const j2 = useRef<RapierRigidBody>(null);
  const j3 = useRef<RapierRigidBody>(null);
  const card = useRef<RapierRigidBody>(null);

  const vec = new THREE.Vector3();
  const ang = new THREE.Vector3();
  const rot = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const segmentProps = {
    type: "dynamic" as const,
    canSleep: true,
    colliders: false as const,
    angularDamping: 4,
    linearDamping: 4,
  };

  // The GLB's node/material schema isn't known to the type system ahead of
  // time — this is a loosely-typed asset boundary, same as any dynamically
  // loaded 3D model.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { nodes, materials } = useGLTF(cardGlbUrl) as any;
  const texture = useTexture(lanyardImage || DEFAULT_LANYARD_PNG);
  // useTexture must be called unconditionally; use a blank pixel when an image
  // isn't supplied for a given face, then skip compositing it below.
  const frontTex = useTexture(frontImage || BLANK_PIXEL);
  const backTex = useTexture(backImage || BLANK_PIXEL);
  const baseTex = useTexture(DEFAULT_CARD_BASE_PNG);

  // Composite the front/back images into the card's texture atlas (front =
  // left half, back = right half). Each image is drawn aspect-preserving.
  const cardMap = useMemo(() => {
    const baseMap = baseTex;
    if (!frontImage && !backImage) return baseMap;
    const baseImg = baseMap.image as HTMLImageElement;
    const w = baseImg.width;
    const h = baseImg.height;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return baseMap;

    // Keep the original baked atlas for the card edges and any untouched face.
    ctx.drawImage(baseImg, 0, 0, w, h);

    const drawFitted = (img: HTMLImageElement, rect: { x: number; y: number; w: number; h: number }) => {
      const rx = rect.x * w;
      const ry = rect.y * h;
      const rw = rect.w * w;
      const rh = rect.h * h;
      const pick = imageFit === "contain" ? Math.min : Math.max;
      const scale = pick(rw / img.width, rh / img.height) * imageZoom;
      const dw = img.width * scale;
      const dh = img.height * scale;
      const dx = rx + (rw - dw) / 2;
      const dy = ry + (rh - dh) / 2;
      ctx.save();
      ctx.beginPath();
      ctx.rect(rx, ry, rw, rh);
      ctx.clip();
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.restore();
    };

    if (frontImage && frontTex.image) drawFitted(frontTex.image as HTMLImageElement, FRONT_UV_RECT);
    if (backImage && backTex.image) drawFitted(backTex.image as HTMLImageElement, BACK_UV_RECT);

    const composite = new THREE.CanvasTexture(canvas);
    composite.colorSpace = THREE.SRGBColorSpace;
    // Hardcoded false (glTF convention), not read from baseMap.flipY — this
    // useMemo can run before the effect that sets baseTex.flipY has run,
    // so copying the live property here could bake in the wrong value.
    composite.flipY = false;
    composite.anisotropy = 16;
    composite.needsUpdate = true;
    return composite;
  }, [frontImage, backImage, imageFit, imageZoom, frontTex, backTex, baseTex]);

  const [curve] = useState(
    () =>
      new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()])
  );
  const [dragged, drag] = useState<THREE.Vector3 | false>(false);
  const [hovered, hover] = useState(false);

  // useRopeJoint/useSphericalJoint want non-nullable RefObjects; the physics
  // bodies they connect are only ever attached once mounted, so the cast is safe.
  useRopeJoint(fixed as RefObject<RapierRigidBody>, j1 as RefObject<RapierRigidBody>, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j1 as RefObject<RapierRigidBody>, j2 as RefObject<RapierRigidBody>, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j2 as RefObject<RapierRigidBody>, j3 as RefObject<RapierRigidBody>, [[0, 0, 0], [0, 0, 0], 1]);
  useSphericalJoint(j3 as RefObject<RapierRigidBody>, card as RefObject<RapierRigidBody>, [
    [0, 0, 0],
    [0, 1.5, 0],
  ]);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? "grabbing" : "grab";
      return () => void (document.body.style.cursor = "auto");
    }
  }, [hovered, dragged]);

  useFrame((state, delta) => {
    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());
      card.current?.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: vec.z - dragged.z,
      });
    }
    if (fixed.current) {
      [j1, j2].forEach((ref) => {
        const body = ref.current as (RapierRigidBody & { lerped?: THREE.Vector3 }) | null;
        if (!body) return;
        if (!body.lerped) body.lerped = new THREE.Vector3().copy(body.translation() as THREE.Vector3);
        const clampedDistance = Math.max(0.1, Math.min(1, body.lerped.distanceTo(body.translation() as unknown as THREE.Vector3)));
        body.lerped.lerp(body.translation() as unknown as THREE.Vector3, delta * (minSpeed + clampedDistance * (maxSpeed - minSpeed)));
      });

      curve.points[0].copy(j3.current!.translation() as unknown as THREE.Vector3);
      curve.points[1].copy((j2.current as RapierRigidBody & { lerped: THREE.Vector3 }).lerped);
      curve.points[2].copy((j1.current as RapierRigidBody & { lerped: THREE.Vector3 }).lerped);
      curve.points[3].copy(fixed.current.translation() as unknown as THREE.Vector3);
      (band.current!.geometry as unknown as MeshLineGeometry).setPoints(curve.getPoints(isMobile ? 16 : 32));

      ang.copy(card.current!.angvel() as unknown as THREE.Vector3);
      rot.copy(card.current!.rotation() as unknown as THREE.Vector3);
      card.current!.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z }, true);
    }
  });

  // One-time setup on these persistent three.js class instances. `curve` and
  // `texture` are mutable three.js objects held in stable containers (useState/
  // useTexture) — not React state in the reactivity sense — so configuring
  // them here is standard R3F practice, not a state-immutability violation.
  // baseTex needs the same treatment: GLTFLoader would normally set flipY/
  // colorSpace on an embedded material map automatically, but useTexture
  // (plain THREE.TextureLoader) doesn't know this came from a glTF asset, so
  // they're set explicitly here to match what the GLB originally specified —
  // flipY: false is the glTF image-orientation convention, and SRGBColorSpace
  // is correct for a visible base color map.
  /* eslint-disable react-hooks/immutability */
  useEffect(() => {
    curve.curveType = "chordal";
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    baseTex.flipY = false;
    baseTex.colorSpace = THREE.SRGBColorSpace;
  }, [curve, texture, baseTex]);
  /* eslint-enable react-hooks/immutability */

  return (
    <>
      <group position={[0, 4, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0.5, 0, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1, 0, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.5, 0, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[2, 0, 0]}
          ref={card}
          {...segmentProps}
          type={dragged ? "kinematicPosition" : "dynamic"}
        >
          <CuboidCollider args={[0.8, 1.125, 0.01]} />
          <group
            scale={3.2}
            position={[0, -1.71, -0.05]}
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={(e) => {
              (e.target as Element & { releasePointerCapture: (id: number) => void }).releasePointerCapture(
                e.pointerId
              );
              drag(false);
            }}
            onPointerDown={(e) => {
              (e.target as Element & { setPointerCapture: (id: number) => void }).setPointerCapture(e.pointerId);
              drag(new THREE.Vector3().copy(e.point as THREE.Vector3).sub(vec.copy(card.current!.translation() as unknown as THREE.Vector3)));
            }}
          >
            <mesh geometry={nodes.card.geometry}>
              {/* metalness/clearcoat are tuned way down when a real photo is
                  supplied — the demo's high-metalness badge look picks up
                  environment reflections that wash out an actual photograph. */}
              <meshPhysicalMaterial
                map={cardMap}
                map-anisotropy={16}
                clearcoat={frontImage || backImage ? 0.3 : isMobile ? 0 : 1}
                clearcoatRoughness={0.25}
                roughness={frontImage || backImage ? 0.45 : 0.9}
                metalness={frontImage || backImage ? 0.05 : 0.8}
              />
            </mesh>
            <mesh geometry={nodes.clip.geometry} material={materials.metal} material-color={lanyardColor} material-roughness={0.3} />
            <mesh geometry={nodes.clamp.geometry} material={materials.metal} material-color={lanyardColor} />
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          args={[{ resolution: new THREE.Vector2(1, 1) }]}
          color={lanyardColor}
          depthTest={false}
          resolution={isMobile ? [1000, 2000] : [1000, 1000]}
          useMap={0}
          map={texture}
          repeat={[-4, 1]}
          lineWidth={lanyardWidth}
        />
      </mesh>
    </>
  );
}

