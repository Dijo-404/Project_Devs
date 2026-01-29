import { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Box, Text } from "@react-three/drei";
import { Button } from "@/components/ui/button";

function Building({ scanType }: { scanType: "current" | "previous" }) {
  const baseColor = scanType === "current" ? "#4a7fa8" : "#6b7c8a";
  const accentColor = scanType === "current" ? "#f59e0b" : "#9ca3af";

  return (
    <group>
      {/* Main building body */}
      <Box args={[2, 1.5, 1.5]} position={[0, 0.75, 0]}>
        <meshStandardMaterial color={baseColor} />
      </Box>

      {/* Upper floor */}
      <Box args={[1.6, 0.8, 1.2]} position={[0, 1.9, 0]}>
        <meshStandardMaterial color={baseColor} />
      </Box>

      {/* Roof */}
      <Box args={[1.8, 0.15, 1.4]} position={[0, 2.37, 0]}>
        <meshStandardMaterial color={accentColor} />
      </Box>

      {/* Windows - front */}
      {[-0.5, 0.5].map((x, i) => (
        <Box key={`front-${i}`} args={[0.3, 0.4, 0.05]} position={[x, 0.8, 0.78]}>
          <meshStandardMaterial color="#87ceeb" opacity={0.8} transparent />
        </Box>
      ))}

      {/* Door */}
      <Box args={[0.35, 0.5, 0.05]} position={[0, 0.25, 0.78]}>
        <meshStandardMaterial color="#5d4e37" />
      </Box>

      {/* Construction crane (current scan) */}
      {scanType === "current" && (
        <group position={[1.5, 0, 0.5]}>
          <Box args={[0.1, 2.5, 0.1]} position={[0, 1.25, 0]}>
            <meshStandardMaterial color="#ffa500" />
          </Box>
          <Box args={[1.2, 0.08, 0.08]} position={[0.6, 2.5, 0]}>
            <meshStandardMaterial color="#ffa500" />
          </Box>
        </group>
      )}

      {/* Ground */}
      <Box args={[4, 0.1, 3]} position={[0, -0.05, 0]}>
        <meshStandardMaterial color="#8b7355" />
      </Box>
    </group>
  );
}

function LoadingFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-secondary/50 rounded-lg">
      <div className="text-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        <p className="text-sm text-muted-foreground">Loading 3D Model...</p>
      </div>
    </div>
  );
}

export function ModelViewer() {
  const [scanType, setScanType] = useState<"current" | "previous">("current");

  return (
    <div className="dashboard-card animate-fade-up" style={{ animationDelay: "350ms" }}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <h3 className="section-title">3D Site Model</h3>
        <div className="flex gap-2">
          <Button
            variant={scanType === "previous" ? "default" : "outline"}
            size="sm"
            onClick={() => setScanType("previous")}
            className="text-xs"
          >
            Previous Scan
          </Button>
          <Button
            variant={scanType === "current" ? "default" : "outline"}
            size="sm"
            onClick={() => setScanType("current")}
            className="text-xs"
          >
            Current Scan
          </Button>
        </div>
      </div>

      <div className="h-64 md:h-72 rounded-lg overflow-hidden bg-gradient-to-b from-secondary to-secondary/50">
        <Suspense fallback={<LoadingFallback />}>
          <Canvas
            camera={{ position: [4, 3, 4], fov: 50 }}
            style={{ background: "transparent" }}
          >
            <ambientLight intensity={0.6} />
            <directionalLight position={[5, 5, 5]} intensity={0.8} />
            <pointLight position={[-5, 5, -5]} intensity={0.3} />
            <Building scanType={scanType} />
            <OrbitControls
              enableZoom={true}
              enablePan={false}
              minDistance={3}
              maxDistance={10}
              autoRotate
              autoRotateSpeed={1}
            />
          </Canvas>
        </Suspense>
      </div>

      <p className="text-xs text-muted-foreground mt-3 text-center">
        3D Site Model – Generated from Drone Photogrammetry | 
        <span className="text-primary font-medium ml-1">
          {scanType === "current" ? "Current Scan (20 Jan 2026)" : "Previous Scan (13 Jan 2026)"}
        </span>
      </p>
    </div>
  );
}
