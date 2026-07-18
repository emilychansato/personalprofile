import type { ThreeElement } from "@react-three/fiber";
import type { MeshLineGeometry, MeshLineMaterial } from "meshline";

// @react-three/fiber v9 augments its own `ThreeElements` interface (rather
// than the global JSX.IntrinsicElements namespace used by older versions)
// to register custom Object3D classes registered via `extend()`.
declare module "@react-three/fiber" {
  interface ThreeElements {
    meshLineGeometry: ThreeElement<typeof MeshLineGeometry>;
    meshLineMaterial: ThreeElement<typeof MeshLineMaterial>;
  }
}
