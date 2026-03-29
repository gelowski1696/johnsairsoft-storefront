"use client";

import {
  Component,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
  type ReactNode,
  Suspense,
  useMemo,
  useRef,
  useState
} from "react";

import { Html, PerspectiveCamera, useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Box3,
  Group,
  MathUtils,
  PerspectiveCamera as ThreePerspectiveCamera,
  Vector3
} from "three";

type ProductViewerExperienceProps = {
  modelUrl: string;
  posterAlt: string;
};

const heroAzimuth = -Math.PI / 7;
const heroTilt = -0.12;
const minTilt = -0.55;
const maxTilt = 0.4;
const dragYawSpeed = 0.012;
const dragTiltSpeed = 0.008;
const defaultCameraDistance = 4.4;
const minCameraDistance = 2.9;
const maxCameraDistance = 6.2;
const zoomStep = 0.0035;
const inertiaDecay = 3.8;
const resetDamp = 7.2;

type ViewerInteractionState = {
  isDragging: boolean;
  pointerId: number | null;
  lastX: number;
  lastY: number;
  targetRotationY: number;
  targetRotationX: number;
  velocityY: number;
  velocityX: number;
  targetDistance: number;
};

export function ProductViewerExperience({
  modelUrl,
  posterAlt
}: ProductViewerExperienceProps) {
  const [isDragging, setIsDragging] = useState(false);
  const interactionRef = useRef<ViewerInteractionState>({
    isDragging: false,
    pointerId: null,
    lastX: 0,
    lastY: 0,
    targetRotationY: heroAzimuth,
    targetRotationX: heroTilt,
    velocityY: 0,
    velocityX: 0,
    targetDistance: defaultCameraDistance
  });

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    interactionRef.current.isDragging = true;
    interactionRef.current.pointerId = event.pointerId;
    interactionRef.current.lastX = event.clientX;
    interactionRef.current.lastY = event.clientY;
    interactionRef.current.velocityY = 0;
    interactionRef.current.velocityX = 0;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const interaction = interactionRef.current;

    if (!interaction.isDragging || interaction.pointerId !== event.pointerId) {
      return;
    }

    const deltaX = event.clientX - interaction.lastX;
    const deltaY = event.clientY - interaction.lastY;

    interaction.targetRotationY += deltaX * dragYawSpeed;
    interaction.targetRotationX = MathUtils.clamp(
      interaction.targetRotationX + deltaY * dragTiltSpeed,
      minTilt,
      maxTilt
    );
    interaction.velocityY = deltaX * dragYawSpeed * 0.18;
    interaction.velocityX = deltaY * dragTiltSpeed * 0.12;
    interaction.lastX = event.clientX;
    interaction.lastY = event.clientY;
  }

  function handleWheel(event: ReactWheelEvent<HTMLDivElement>) {
    event.preventDefault();
    const interaction = interactionRef.current;

    interaction.targetDistance = MathUtils.clamp(
      interaction.targetDistance + event.deltaY * zoomStep,
      minCameraDistance,
      maxCameraDistance
    );
  }

  function endPointerDrag(event?: ReactPointerEvent<HTMLDivElement>) {
    const interaction = interactionRef.current;

    interaction.isDragging = false;
    interaction.pointerId = null;
    setIsDragging(false);

    if (event && event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-line)] bg-[linear-gradient(160deg,var(--color-viewerSurfaceFrom),var(--color-viewerSurfaceTo))] shadow-[var(--shadow-elevated)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(184,153,85,0.22),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(194,40,47,0.14),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent)]" />
        <div className="absolute inset-x-[12%] top-[12%] h-[32%] rounded-full bg-[radial-gradient(circle,rgba(199,166,95,0.12),transparent_72%)] blur-3xl" />
        <div className="absolute inset-x-[10%] bottom-[8%] h-[18%] rounded-full bg-[radial-gradient(circle,rgba(0,0,0,0.55),transparent_70%)] blur-2xl" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,transparent,var(--color-viewerSurfaceTo))]" />

        <div
          className={`relative z-10 aspect-[1/1.02] min-h-[17.5rem] touch-none select-none sm:aspect-[4/3] sm:min-h-[21rem] md:min-h-[24rem] lg:aspect-[2.2/1] lg:min-h-[26rem] ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endPointerDrag}
          onPointerCancel={endPointerDrag}
          onPointerLeave={endPointerDrag}
          onWheel={handleWheel}
        >
          <ViewerErrorBoundary fallback={<CanvasErrorFallback />}>
            <Canvas
              dpr={[1, 1.5]}
              gl={{ antialias: true }}
              camera={{ position: [0, 0.1, defaultCameraDistance], fov: 17.5 }}
            >
              <Suspense fallback={<CanvasFallback />}>
                <PerspectiveCamera
                  makeDefault
                  position={[0, 0.1, defaultCameraDistance]}
                  fov={17.5}
                />
                <color attach="background" args={["#0f141c"]} />
                <fog attach="fog" args={["#0f141c", 7.6, 12.2]} />
                <ambientLight intensity={1.8} />
                <directionalLight position={[3.8, 2.9, 4.6]} intensity={3.1} color="#fff4da" />
                <directionalLight position={[-3.6, 1.5, -1.6]} intensity={1.15} color="#8296bc" />
                <pointLight position={[0.8, -0.45, 2.8]} intensity={0.72} color="#d93b46" />

                <HeroStage />
                <Model interactionRef={interactionRef} modelUrl={modelUrl} />
              </Suspense>
            </Canvas>
          </ViewerErrorBoundary>

          <div className="badge-surface pointer-events-none absolute right-3 top-3 rounded-full border border-[var(--color-accentAlt)]/55 px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.2em] text-[var(--color-accentAlt)] sm:right-5 sm:top-5 sm:px-3 sm:text-[0.65rem] sm:tracking-[0.24em]">
            Live GLB sample
          </div>
          <div className="sr-only" aria-label={posterAlt} />
        </div>
      </div>

      <div className="panel-overlay-soft flex flex-col items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-line)] px-4 py-3 text-sm text-[var(--color-textMuted)] sm:flex-row sm:flex-wrap sm:items-center">
        <span className="rounded-full border border-[var(--color-accentAlt)]/50 px-3 py-1 text-[0.65rem] uppercase tracking-[0.22em] text-[var(--color-accentAlt)]">
          360 drag view
        </span>
        <span className="sm:hidden">Drag to inspect the model in 360 degrees.</span>
        <span className="hidden sm:inline">
          Hold click and drag to rotate, then use the mouse wheel to zoom in or out.
        </span>
      </div>
    </div>
  );
}

type ModelProps = {
  modelUrl: string;
  interactionRef: React.RefObject<ViewerInteractionState>;
};

function Model({ interactionRef, modelUrl }: ModelProps) {
  const gltf = useGLTF(modelUrl);
  const { camera, size } = useThree();
  const rootRef = useRef<Group>(null);
  const { scene, scale, yOffset } = useMemo(() => {
    const clonedScene = gltf.scene.clone(true);
    const bounds = new Box3().setFromObject(clonedScene);
    const modelSize = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());
    const safeWidth = Math.max(size.width, 1);
    const safeHeight = Math.max(size.height, 1);
    const aspect = safeWidth / safeHeight;
    const perspectiveCamera =
      camera instanceof ThreePerspectiveCamera ? camera : new ThreePerspectiveCamera(17.5, aspect, 0.1, 1000);
    const distance = perspectiveCamera.position.z;
    const visibleHeight = 2 * Math.tan(MathUtils.degToRad(perspectiveCamera.fov / 2)) * distance;
    const visibleWidth = visibleHeight * aspect;
    const widthFill = safeWidth < 768 ? 1.04 : 0.97;
    const heightFill = safeWidth < 768 ? 0.82 : 0.84;
    const scaleByWidth = (visibleWidth * widthFill) / Math.max(modelSize.x, 1);
    const scaleByHeight = (visibleHeight * heightFill) / Math.max(modelSize.y, 1);
    const normalizedScale = Math.min(scaleByWidth, scaleByHeight);

    clonedScene.position.sub(center);

    return {
      scene: clonedScene,
      scale: normalizedScale,
      yOffset: modelSize.y * normalizedScale * (safeWidth < 768 ? 0.01 : 0.02)
    };
  }, [camera, gltf.scene, size.height, size.width]);

  useFrame((state, delta) => {
    const root = rootRef.current;

    if (!root) {
      return;
    }

    const interaction = interactionRef.current;
    const floatOffset = Math.sin(state.clock.elapsedTime * 0.72) * 0.06;

    if (!interaction.isDragging) {
      interaction.targetRotationY += interaction.velocityY;
      interaction.targetRotationX = MathUtils.clamp(
        interaction.targetRotationX + interaction.velocityX,
        minTilt,
        maxTilt
      );
      interaction.velocityY = MathUtils.damp(interaction.velocityY, 0, inertiaDecay, delta);
      interaction.velocityX = MathUtils.damp(interaction.velocityX, 0, inertiaDecay, delta);
    }

    root.rotation.y = MathUtils.damp(root.rotation.y, interaction.targetRotationY, resetDamp, delta);
    root.rotation.x = MathUtils.damp(root.rotation.x, interaction.targetRotationX, resetDamp, delta);
    root.position.y = MathUtils.damp(root.position.y, yOffset + floatOffset, 4.2, delta);
    state.camera.position.z = MathUtils.damp(
      state.camera.position.z,
      interaction.targetDistance,
      resetDamp,
      delta
    );
  });

  return (
    <group ref={rootRef} position={[0, yOffset, 0]} rotation={[heroTilt, heroAzimuth, 0]}>
      <primitive object={scene} scale={scale} />
    </group>
  );
}

function CanvasFallback() {
  return (
    <Html center>
      <div className="badge-surface rounded-full border border-[var(--color-line)] px-4 py-2 text-xs uppercase tracking-[0.22em] text-[var(--color-textMuted)]">
        Loading 3D model...
      </div>
    </Html>
  );
}

function HeroStage() {
  return (
    <>
      <mesh position={[0, 0.05, -2.8]}>
        <planeGeometry args={[14, 8]} />
        <meshBasicMaterial color="#0f141c" />
      </mesh>
      <mesh position={[-0.1, -1.05, -0.9]} rotation={[-Math.PI / 2, 0, 0]} scale={[2.8, 0.5, 1]}>
        <circleGeometry args={[1.42, 64]} />
        <meshBasicMaterial color="#020304" transparent opacity={0.32} />
      </mesh>
      <mesh position={[0.5, 0.12, -1.4]} scale={[3.6, 1.2, 1]}>
        <circleGeometry args={[1.05, 64]} />
        <meshBasicMaterial color="#b89955" transparent opacity={0.055} />
      </mesh>
    </>
  );
}

type ViewerErrorBoundaryProps = {
  children: ReactNode;
  fallback: ReactNode;
};

type ViewerErrorBoundaryState = {
  hasError: boolean;
};

class ViewerErrorBoundary extends Component<
  ViewerErrorBoundaryProps,
  ViewerErrorBoundaryState
> {
  override state: ViewerErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ViewerErrorBoundaryState {
    return { hasError: true };
  }

  override render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}

function CanvasErrorFallback() {
  return (
    <div className="surface-gradient-deep flex h-full min-h-[22rem] items-center justify-center rounded-[var(--radius-lg)] border border-[var(--color-line)] px-6 text-center">
      <div className="space-y-2">
        <p className="text-[0.65rem] uppercase tracking-[0.22em] text-[var(--color-accentAlt)]">
          3D unavailable
        </p>
        <p className="max-w-md text-sm leading-7 text-[var(--color-textMuted)]">
          The interactive model could not be loaded from the local asset path. The page stays usable while the asset mapping is corrected.
        </p>
      </div>
    </div>
  );
}
