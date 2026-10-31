import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";

export type SceneVariant = "bathroom" | "kitchen";

const GOLD = "#c9a05c";
const GOLD_SOFT = "#e5cfa4";
const CREAM = "#f5f1e8";
const INK = "#1b1917";

function easeBackOut(x: number) {
  const c = 1.70158 + 1;
  return 1 + c * Math.pow(x - 1, 3) + 1.70158 * Math.pow(x - 1, 2);
}

/** Animates a group from an offset into its target position with a settle motion and per-cycle reset. */
function Piece({
  position,
  from,
  delay = 0,
  duration = 0.9,
  children,
}: {
  position: [number, number, number];
  from: [number, number, number];
  delay?: number;
  duration?: number;
  children: ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);
  const startRef = useRef<number | null>(null);

  useFrame(({ clock }) => {
    const g = ref.current;
    if (!g) return;
    if (startRef.current === null) {
      startRef.current = clock.getElapsedTime();
    }
    const t = clock.getElapsedTime() - startRef.current;

    // Formation phase (0s to 6.2s) vs graceful exit phase (6.2s to 7.8s)
    let p = 0;
    if (t < 6.2) {
      const raw = (t - delay) / duration;
      p = raw <= 0 ? 0 : raw >= 1 ? 1 : easeBackOut(raw);
    } else {
      const exitRaw = (t - 6.2 - delay * 0.12) / 0.9;
      const exitP = exitRaw <= 0 ? 0 : exitRaw >= 1 ? 1 : exitRaw * exitRaw;
      p = Math.max(0, 1 - exitP);
    }

    g.position.set(
      position[0] + (from[0] - position[0]) * (1 - p),
      position[1] + (from[1] - position[1]) * (1 - p),
      position[2] + (from[2] - position[2]) * (1 - p),
    );
    const s = p <= 0.001 ? 0.001 : Math.min(1, 0.6 + 0.4 * p);
    g.scale.setScalar(s);
  });

  return <group ref={ref}>{children}</group>;
}

const KITCHEN_WALL_SHADES = [
  "#faf8f5", // Pure Alabaster Porcelain
  "#f4eee4", // Light Italian Calacatta White
  "#eee7dc", // Pale Warm Ivory
  "#f7f3ec", // Soft Luminous Bone
];

const KITCHEN_FLOOR_SHADES = [
  "#f0eae0", // Honed Travertine Light
  "#e7dfd2", // Natural Oat Limestone
  "#ece4d8", // Sandstone Buff
  "#f3ece1", // Warm Biscuit Porcelain
];

// Bathroom: Muted, earthy honed emerald stone with soft warm cream Moroccan pattern (easy on the eyes)
const BATH_WALL_SHADES = [
  "#364d41", // Muted Honed Sage-Emerald
  "#3f564a", // Soft Eucalyptus Verde
  "#31463a", // Muted Antique Forest Stone
  "#486053", // Smoked Slate Emerald
];

const BATH_FLOOR_SHADES = [
  "#2a3d33", // Deep Muted Verde Alpi
  "#33473c", // Honed Olive-Slate Marble
  "#25362d", // Deep Earthy Moss Basalt
  "#3a4f43", // Smoked Sage Floor Slab
];

/** Tile with room-specific pattern, lighter varied shades, and authentic stone finishes */
function Tile({
  size,
  accent,
  shadeIndex = 0,
  wall = false,
  variant = "bathroom",
}: {
  size: number;
  accent: boolean;
  shadeIndex?: number;
  wall?: boolean;
  variant?: SceneVariant;
}) {
  const isBath = variant === "bathroom";

  // Reverse color scheming:
  // Kitchen: Light alabaster/travertine tiles with bronze/graphite Moroccan diamond motif in between
  // Bathroom: Muted earthy emerald/sage tiles with soft warm cream Moroccan diamond motif in between
  let baseColor: string;
  let patternColor: string;
  let patternOpacity: number;

  if (isBath) {
    const bathPalette = wall ? BATH_WALL_SHADES : BATH_FLOOR_SHADES;
    baseColor = accent
      ? (wall ? "#445c50" : "#374b40")
      : bathPalette[shadeIndex % bathPalette.length];
    // Soft, muted warm alabaster/cream Moroccan pattern (no blinding white glare)
    patternColor = accent ? "#ede8df" : "#ded8ce";
    patternOpacity = accent ? 0.82 : 0.74;
  } else {
    const palette = wall ? KITCHEN_WALL_SHADES : KITCHEN_FLOOR_SHADES;
    baseColor = accent
      ? (wall ? "#e3dcce" : "#ded4c5")
      : palette[shadeIndex % palette.length];
    // Bronze & deep graphite Moroccan pattern on light tiles
    patternColor = accent ? "#22201d" : "#a89470";
    patternOpacity = accent ? 0.55 : 0.65;
  }

  return (
    <group>
      {/* Main tile slab — honed matte finish for bathroom to prevent shiny specular glare */}
      <mesh rotation={wall ? [0, 0, 0] : [-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[size * 0.94, size * 0.94]} />
        <meshStandardMaterial
          color={baseColor}
          roughness={isBath ? 0.62 : 0.2}
          metalness={isBath ? 0.02 : 0.08}
          transparent
          opacity={0.97}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Moroccan diamond motif: In kitchen, bronze/graphite on white. In bathroom, reverse: soft cream on muted green */}
      <mesh
        rotation={wall ? [0, 0, Math.PI / 4] : [-Math.PI / 2, 0, Math.PI / 4]}
        position={wall ? [0, 0, 0.005] : [0, 0.005, 0]}
      >
        <planeGeometry args={[size * 0.38, size * 0.38]} />
        <meshStandardMaterial
          color={patternColor}
          roughness={isBath ? 0.58 : 0.28}
          metalness={isBath ? 0.0 : (accent ? 0.2 : 0.65)}
          transparent
          opacity={patternOpacity}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function TileFloor({
  cols = 6,
  rows = 6,
  size = 0.62,
  variant = "bathroom",
}: {
  cols?: number;
  rows?: number;
  size?: number;
  variant?: SceneVariant;
}) {
  const tiles = useMemo(() => {
    const out: {
      key: string;
      pos: [number, number, number];
      delay: number;
      accent: boolean;
      shadeIndex: number;
    }[] = [];
    for (let x = 0; x < cols; x++) {
      for (let z = 0; z < rows; z++) {
        out.push({
          key: `${x}-${z}`,
          pos: [(x - (cols - 1) / 2) * size, 0, (z - (rows - 1) / 2) * size],
          delay: 0.25 + (x + z) * 0.055,
          accent: (x + z) % 3 === 0,
          shadeIndex: (x * 3 + z * 2) % 4,
        });
      }
    }
    return out;
  }, [cols, rows, size]);

  return (
    <group>
      {tiles.map((t) => (
        <Piece
          key={t.key}
          position={t.pos}
          from={[t.pos[0], t.pos[1] + 2.2, t.pos[2]]}
          delay={t.delay}
          duration={0.7}
        >
          <Tile
            size={size}
            accent={t.accent}
            shadeIndex={t.shadeIndex}
            variant={variant}
          />
        </Piece>
      ))}
    </group>
  );
}

function TileWall({
  cols = 6,
  rows = 4,
  size = 0.62,
  z = -1.86,
  variant = "bathroom",
}: {
  cols?: number;
  rows?: number;
  size?: number;
  z?: number;
  variant?: SceneVariant;
}) {
  const tiles = useMemo(() => {
    const out: {
      key: string;
      pos: [number, number, number];
      delay: number;
      accent: boolean;
      shadeIndex: number;
    }[] = [];
    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        out.push({
          key: `w${x}-${y}`,
          pos: [(x - (cols - 1) / 2) * size, y * size + size / 2, z],
          delay: 0.9 + (x + y) * 0.05,
          accent: (x + y) % 2 === 0,
          shadeIndex: (x * 2 + y * 3) % 4,
        });
      }
    }
    return out;
  }, [cols, rows, size, z]);

  return (
    <group>
      {tiles.map((t) => (
        <Piece
          key={t.key}
          position={t.pos}
          from={[t.pos[0], t.pos[1], t.pos[2] - 2.4]}
          delay={t.delay}
          duration={0.7}
        >
          <Tile
            size={size}
            accent={t.accent}
            shadeIndex={t.shadeIndex}
            wall
            variant={variant}
          />
        </Piece>
      ))}
    </group>
  );
}

function Porcelain({ opacity = 0.98 }: { opacity?: number }) {
  return (
    <meshStandardMaterial
      color="#ffffff"
      roughness={0.06}
      metalness={0.04}
      transparent
      opacity={opacity}
    />
  );
}

function Metal() {
  return <meshStandardMaterial color={GOLD} roughness={0.18} metalness={0.9} />;
}

/** Clear, unmistakable luxury bathroom with pedestal sink basin, gooseneck tap, mirror, commode, and rain shower */
function BathroomFixtures() {
  return (
    <group>
      {/* 1. Vanity Station: Pedestal Sink with Basin, Water Pool, Pop-up Drain, and Gooseneck Mixer */}
      <Piece position={[-1.15, 0, -1.45]} from={[-5.5, 0, -1.45]} delay={1.85}>
        {/* Fluted Ceramic Pedestal Base grounded on the floor */}
        <mesh position={[0, 0.44, 0]}>
          <cylinderGeometry args={[0.13, 0.19, 0.88, 24]} />
          <Porcelain />
        </mesh>
        {/* Sculpted Ceramic Basin Bowl */}
        <mesh position={[0, 0.96, 0]}>
          <cylinderGeometry args={[0.42, 0.28, 0.22, 32]} />
          <Porcelain />
        </mesh>
        {/* Inner Water Pool */}
        <mesh position={[0, 1.0, 0]}>
          <cylinderGeometry args={[0.34, 0.34, 0.02, 32]} />
          <meshStandardMaterial
            color="#8ecbe0"
            roughness={0.1}
            metalness={0.5}
            transparent
            opacity={0.65}
          />
        </mesh>
        {/* Center Pop-Up Drain Stopper */}
        <mesh position={[0, 1.01, 0]}>
          <cylinderGeometry args={[0.045, 0.045, 0.02, 16]} />
          <Metal />
        </mesh>

        {/* Faucet — mounted directly on the basin back rim */}
        <group position={[0, 1.07, -0.2]}>
          {/* Faucet Base Stem */}
          <mesh position={[0, 0.08, 0]}>
            <cylinderGeometry args={[0.028, 0.034, 0.18, 16]} />
            <Metal />
          </mesh>
          {/* High-Arch Spout curving forward over the sink */}
          <mesh position={[0, 0.22, 0.08]} rotation={[Math.PI / 3, 0, 0]}>
            <cylinderGeometry args={[0.022, 0.022, 0.22, 16]} />
            <Metal />
          </mesh>
          {/* Spout Aerator Tip */}
          <mesh position={[0, 0.16, 0.18]}>
            <cylinderGeometry args={[0.024, 0.02, 0.06, 16]} />
            <Metal />
          </mesh>
          {/* Mixer Lever Handle */}
          <mesh position={[0.06, 0.14, 0]} rotation={[0, 0, Math.PI / 4]}>
            <cylinderGeometry args={[0.01, 0.01, 0.1, 12]} />
            <Metal />
          </mesh>
        </group>
      </Piece>

      {/* 2. Round Vanity Mirror mounted directly above the sink on the wall */}
      <Piece position={[-1.15, 2.18, -1.82]} from={[-1.15, 4.8, -1.82]} delay={1.6}>
        {/* Polished Gold Circular Bezel Frame */}
        <mesh>
          <torusGeometry args={[0.48, 0.02, 16, 36]} />
          <Metal />
        </mesh>
        {/* Silver Reflective Mirror Face */}
        <mesh position={[0, 0, 0.005]}>
          <cylinderGeometry args={[0.47, 0.47, 0.01, 36]} />
          <meshStandardMaterial color="#ffffff" roughness={0.05} metalness={0.95} />
        </mesh>
      </Piece>

      {/* 3. Luxury Ceramic Commode (Toilet) */}
      <Piece position={[0.45, 0, -1.35]} from={[0.45, -3.0, -1.35]} delay={2.2}>
        {/* Sculpted Floor-Mounted Bowl Body */}
        <mesh position={[0, 0.22, 0.06]}>
          <cylinderGeometry args={[0.26, 0.21, 0.44, 32]} />
          <Porcelain />
        </mesh>
        {/* Elongated Toilet Seat & Lid */}
        <mesh position={[0, 0.44, 0.08]}>
          <cylinderGeometry args={[0.27, 0.27, 0.04, 32]} />
          <Porcelain />
        </mesh>
        {/* Ceramic Cistern Water Tank */}
        <mesh position={[0, 0.58, -0.22]}>
          <boxGeometry args={[0.48, 0.58, 0.22]} />
          <Porcelain />
        </mesh>
        {/* Tank Lid */}
        <mesh position={[0, 0.88, -0.22]}>
          <boxGeometry args={[0.5, 0.04, 0.24]} />
          <Porcelain />
        </mesh>
        {/* Dual-Flush Actuator Buttons in polished gold */}
        <mesh position={[-0.035, 0.91, -0.22]}>
          <cylinderGeometry args={[0.022, 0.022, 0.02, 16]} />
          <Metal />
        </mesh>
        <mesh position={[0.035, 0.91, -0.22]}>
          <cylinderGeometry args={[0.03, 0.03, 0.02, 16]} />
          <Metal />
        </mesh>
      </Piece>

      {/* 4. Frameless Glass Shower Partition Screen */}
      <Piece position={[0.95, 1.1, -1.3]} from={[5.0, 1.1, -1.3]} delay={2.5}>
        {/* Translucent Glass Partition Screen */}
        <mesh>
          <boxGeometry args={[0.02, 2.2, 0.85]} />
          <meshStandardMaterial
            color="#cde3eb"
            roughness={0.1}
            metalness={0.1}
            transparent
            opacity={0.35}
          />
        </mesh>
        {/* Brushed Brass Floor & Wall Mounting Clips */}
        <mesh position={[0, -1.08, 0.2]}>
          <boxGeometry args={[0.035, 0.04, 0.08]} />
          <Metal />
        </mesh>
        <mesh position={[0, 0.6, -0.41]}>
          <boxGeometry args={[0.035, 0.08, 0.04]} />
          <Metal />
        </mesh>
      </Piece>

      {/* 5. Luxury Overhead Rain Shower System */}
      <Piece position={[1.45, 2.35, -1.7]} from={[1.45, 5.0, -1.7]} delay={2.8} duration={0.7}>
        {/* Wall Escutcheon Flange */}
        <mesh position={[0, 0, -0.1]}>
          <cylinderGeometry args={[0.05, 0.05, 0.02, 20]} />
          <Metal />
        </mesh>
        {/* Horizontal Shower Arm extending forward */}
        <mesh position={[0, 0, 0.16]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.022, 0.022, 0.44, 16]} />
          <Metal />
        </mesh>
        {/* Luxury Rain Shower Head Plate */}
        <mesh position={[0, -0.06, 0.36]}>
          <cylinderGeometry args={[0.2, 0.2, 0.025, 32]} />
          <Metal />
        </mesh>
        {/* Wall Thermostatic Mixer Valve & Knob below */}
        <mesh position={[0, -1.15, -0.1]}>
          <cylinderGeometry args={[0.06, 0.06, 0.02, 20]} />
          <Metal />
        </mesh>
        <mesh position={[0, -1.15, -0.06]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.06, 16]} />
          <Metal />
        </mesh>
      </Piece>
    </group>
  );
}

/** Clear, unmistakable designer kitchen with base cabinets, brass handles, undermount sink, gooseneck tap, and cooktop */
function KitchenFixtures() {
  return (
    <group>
      {/* 1. Base Cabinets with Panel Doors and Brass Bar Handles */}
      <Piece position={[0, 0.44, -1.2]} from={[0, -3.5, -1.2]} delay={1.85}>
        {/* Cabinet Body */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[3.2, 0.88, 0.88]} />
          <meshStandardMaterial color={INK} roughness={0.45} transparent opacity={0.65} />
        </mesh>
        {/* Recessed Plinth Kickplate */}
        <mesh position={[0, -0.42, 0.04]}>
          <boxGeometry args={[3.1, 0.08, 0.8]} />
          <Metal />
        </mesh>
        {/* Brushed Brass Cabinet Bar Handles */}
        <mesh position={[-0.8, 0.15, 0.45]}>
          <boxGeometry args={[0.28, 0.02, 0.02]} />
          <Metal />
        </mesh>
        <mesh position={[0, 0.15, 0.45]}>
          <boxGeometry args={[0.28, 0.02, 0.02]} />
          <Metal />
        </mesh>
        <mesh position={[0.8, 0.15, 0.45]}>
          <boxGeometry args={[0.28, 0.02, 0.02]} />
          <Metal />
        </mesh>
      </Piece>

      {/* 2. Calacatta White Quartz Waterfall Countertop Slab */}
      <Piece position={[0, 0.92, -1.2]} from={[0, 4.5, -1.2]} delay={2.2}>
        <mesh>
          <boxGeometry args={[3.36, 0.09, 0.98]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.08} metalness={0.06} />
        </mesh>
      </Piece>

      {/* 3. Undermount Chef Sink with metallic well */}
      <Piece position={[-0.85, 0.88, -1.2]} from={[-5.0, 0.88, -1.2]} delay={2.5}>
        <mesh>
          <boxGeometry args={[0.88, 0.22, 0.56]} />
          <meshStandardMaterial color="#2d2b28" roughness={0.2} metalness={0.8} />
        </mesh>
        {/* Sink Drain Strainer */}
        <mesh position={[0, -0.09, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.01, 16]} />
          <Metal />
        </mesh>
      </Piece>

      {/* 4. Professional Commercial Gooseneck Mixer Faucet */}
      <Piece position={[-0.85, 1.34, -1.45]} from={[-0.85, 4.5, -1.45]} delay={2.9} duration={0.65}>
        {/* Faucet Base */}
        <mesh position={[0, -0.1, 0]}>
          <cylinderGeometry args={[0.028, 0.034, 0.35, 16]} />
          <Metal />
        </mesh>
        {/* High-Arch Spout curving forward */}
        <mesh position={[0, 0.18, 0.1]} rotation={[Math.PI / 2.6, 0, 0]}>
          <cylinderGeometry args={[0.024, 0.024, 0.28, 16]} />
          <Metal />
        </mesh>
        {/* Pull-down Spray Head */}
        <mesh position={[0, 0.12, 0.22]} rotation={[Math.PI, 0, 0]}>
          <cylinderGeometry args={[0.032, 0.024, 0.09, 16]} />
          <Metal />
        </mesh>
        {/* Single Lever Handle */}
        <mesh position={[0.08, 0.02, 0]} rotation={[0, 0, Math.PI / 4]}>
          <cylinderGeometry args={[0.012, 0.012, 0.1, 12]} />
          <Metal />
        </mesh>
      </Piece>

      {/* 5. Sleek Induction Glass Cooktop with Glowing Burner Rings */}
      <Piece position={[0.75, 0.98, -1.2]} from={[5.0, 0.98, -1.2]} delay={2.4}>
        {/* Black Ceramic Glass Surface */}
        <mesh>
          <boxGeometry args={[0.82, 0.015, 0.52]} />
          <meshStandardMaterial color="#111111" roughness={0.06} metalness={0.9} />
        </mesh>
        {/* Glowing Burner Rings */}
        <mesh position={[-0.18, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.11, 0.13, 24]} />
          <meshStandardMaterial color="#fcd34d" emissive="#f59e0b" emissiveIntensity={0.6} />
        </mesh>
        <mesh position={[0.18, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.13, 0.15, 24]} />
          <meshStandardMaterial color="#fcd34d" emissive="#f59e0b" emissiveIntensity={0.6} />
        </mesh>
      </Piece>

      {/* 6. Floating Wall Shelving / Upper Storage */}
      <Piece position={[0.6, 2.25, -1.75]} from={[0.6, 4.5, -1.75]} delay={2.7}>
        <mesh>
          <boxGeometry args={[1.6, 0.035, 0.28]} />
          <Metal />
        </mesh>
        {/* Minimalist styling ceramic cups/vases */}
        <mesh position={[-0.45, 0.1, 0]}>
          <cylinderGeometry args={[0.06, 0.08, 0.18, 16]} />
          <Porcelain />
        </mesh>
        <mesh position={[-0.25, 0.08, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.12, 16]} />
          <meshStandardMaterial color={INK} roughness={0.4} />
        </mesh>
      </Piece>
    </group>
  );
}

/** Architectural glassmorphic cove-lit niche backdrop panel */
function RoomBackdrop({ variant }: { variant: SceneVariant }) {
  const isBath = variant === "bathroom";
  const ref = useRef<THREE.Group>(null);
  const startRef = useRef<number | null>(null);

  useFrame(({ clock }) => {
    if (startRef.current === null) startRef.current = clock.getElapsedTime();
    const t = clock.getElapsedTime() - startRef.current;
    if (!ref.current) return;
    const p = t < 6.2 ? Math.min(1, t * 0.9) : Math.max(0, 1 - (t - 6.2) * 0.85);
    ref.current.scale.setScalar(p <= 0.001 ? 0.001 : 0.9 + 0.1 * p);
  });

  return (
    <group ref={ref} position={[0, 1.25, -1.94]}>
      {/* Frosted architectural glass panel */}
      <mesh>
        <planeGeometry args={[4.4, 3.2]} />
        <meshStandardMaterial
          color={isBath ? "#16201b" : "#181a19"}
          roughness={0.52}
          metalness={0.08}
          transparent
          opacity={isBath ? 0.20 : 0.22}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Subtle architectural border frame */}
      <mesh position={[0, 0, 0.005]}>
        <planeGeometry args={[4.44, 3.24]} />
        <meshStandardMaterial
          color={isBath ? "#3a4d42" : "#3d3b38"}
          roughness={0.4}
          metalness={0.35}
          transparent
          opacity={0.18}
          wireframe
        />
      </mesh>
      {/* Top cove light (soft warm architectural glow, gentle on the eyes) */}
      <pointLight
        position={[0, 1.45, 0.2]}
        color={isBath ? "#faf6ee" : "#f1f5f9"}
        intensity={isBath ? 0.72 : 0.85}
        distance={3.8}
      />
      {/* Floor cove bounce light */}
      <pointLight
        position={[0, -1.05, 0.2]}
        color={isBath ? "#ede8df" : "#cbd5e1"}
        intensity={isBath ? 0.28 : 0.45}
        distance={2.8}
      />
    </group>
  );
}

/** Architectural showroom display platform bounded strictly to the bottom tiles */
function ShowroomPlatform({ variant }: { variant: SceneVariant }) {
  const isBath = variant === "bathroom";
  const mainMat = useRef<THREE.MeshStandardMaterial>(null);
  const trimMat = useRef<THREE.MeshStandardMaterial>(null);
  const shadowMat = useRef<THREE.MeshBasicMaterial>(null);
  const startRef = useRef<number | null>(null);

  useFrame(({ clock }) => {
    if (startRef.current === null) startRef.current = clock.getElapsedTime();
    const t = clock.getElapsedTime() - startRef.current;
    let p = 0;
    if (t < 6.2) {
      p = Math.min(1, t * 0.85);
    } else {
      p = Math.max(0, 1 - (t - 6.2) * 0.9);
    }

    if (mainMat.current) mainMat.current.opacity = p * 0.95;
    if (trimMat.current) trimMat.current.opacity = p * 0.8;
    if (shadowMat.current) shadowMat.current.opacity = p * 0.35;
  });

  return (
    <group position={[0, -0.024, 0]}>
      {/* Main elevated showroom plinth slab bounded precisely to the 6x6 floor tiles */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3.86, 0.045, 3.86]} />
        <meshStandardMaterial
          ref={mainMat}
          color={isBath ? "#141a16" : "#181a19"}
          roughness={0.45}
          metalness={0.12}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Architectural perimeter chamfer / rim trim */}
      <mesh position={[0, 0.016, 0]}>
        <boxGeometry args={[3.92, 0.012, 3.92]} />
        <meshStandardMaterial
          ref={trimMat}
          color={isBath ? "#bca068" : "#3e3c38"}
          roughness={0.4}
          metalness={0.6}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Soft floor ambient drop shadow beneath platform */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.026, 0]}>
        <planeGeometry args={[4.25, 4.25]} />
        <meshBasicMaterial
          ref={shadowMat}
          color="#000000"
          transparent
          opacity={0}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function SceneContent({ variant }: { variant: SceneVariant }) {
  const group = useRef<THREE.Group>(null);
  const isBath = variant === "bathroom";

  useFrame(({ clock, pointer }) => {
    const g = group.current;
    if (!g) return;
    const t = clock.getElapsedTime();
    const settle = Math.min(1, t / 4);
    g.rotation.y = -0.35 + Math.sin(t * 0.22) * 0.16 + pointer.x * 0.18 * settle;
    g.rotation.x = 0.06 + Math.sin(t * 0.17) * 0.03 - pointer.y * 0.08 * settle;
    g.position.y = -1.35 + Math.sin(t * 0.4) * 0.03;
  });

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight
        position={[4, 6, 4]}
        intensity={1.38}
        color={isBath ? "#faf8f5" : "#f8fafc"}
      />
      <directionalLight position={[-5, 3, -2]} intensity={0.55} color="#ffffff" />
      <group ref={group} scale={0.9}>
        <RoomBackdrop variant={variant} />
        <ShowroomPlatform variant={variant} />
        <TileFloor variant={variant} />
        <TileWall variant={variant} />
        {variant === "bathroom" ? <BathroomFixtures /> : <KitchenFixtures />}
      </group>
    </>
  );
}

export default function HeroScene({ variant }: { variant: SceneVariant }) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      camera={{ position: [0.4, 2.6, 10.5], fov: 34 }}
    >
      <SceneContent key={variant} variant={variant} />
    </Canvas>
  );
}
