import { OrbitControls, useGLTF } from "@react-three/drei";
import { useConfigurator } from "../context/Configurator";
import { useEffect, useRef } from "react";
import { Color } from "three";
import { useThree } from "@react-three/fiber"; // Import useThree to update camera

export const Experience = () => {
  const table = useGLTF("./models/Table.gltf");
  const { tableWidth, legs, legsColor } = useConfigurator();
  const materialsCachedRef = useRef({});
  
  // 1. Access the camera to match CubeScene's fov: 100
  const { camera } = useThree();

  useEffect(() => {
    // Update camera to match the "distorted" wide angle style of CubeScene
    camera.fov = 100;
    camera.updateProjectionMatrix();
  }, [camera]);

  useEffect(() => {
    if (!table.scene) return;

    // Enable shadows on all meshes
    table.scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [table.scene]);

  useEffect(() => {
    if (!table.scene) return;

    // Scale entire table (both plate and legs)
    const scale = tableWidth / 100;
    table.scene.scale.set(scale, 1, scale);
  }, [tableWidth, table.scene]);

  useEffect(() => {
    if (!table.scene) return;

    // Control legs visibility based on selection
    table.scene.traverse((child) => {
      if (child.name.startsWith("Legs")) {
        const legsNumber = parseInt(child.name.slice(4, 6)) - 1;
        child.visible = legsNumber === legs;
      }
    });
  }, [legs, table.scene]);

  useEffect(() => {
    if (!table.scene) return;

    // Apply color to legs with realistic material properties
    const colorConfigs = {
      "#777777": { name: "Black", metallic: 0.4, roughness: 0.5 },
      "#ECECEC": { name: "Chrome", metallic: 0.95, roughness: 0.05 },
      "#C9BD71": { name: "Gold", metallic: 0.85, roughness: 0.15 },
      "#C9A3B9": { name: "Pink Gold", metallic: 0.8, roughness: 0.2 }
    };

    const config = colorConfigs[legsColor] || colorConfigs["#ECECEC"];
    const hexColor = parseInt(legsColor.replace("#", "0x"));

    table.scene.traverse((child) => {
      if (child.name.startsWith("Legs") && child.isMesh && child.material) {
        // Clone material once per mesh if not already done
        const meshName = child.uuid;
        if (!materialsCachedRef.current[meshName]) {
          if (Array.isArray(child.material)) {
            child.material = child.material.map(mat => mat.clone());
          } else {
            child.material = child.material.clone();
          }
          materialsCachedRef.current[meshName] = true;
        }

        // Apply color and material properties
        const updateMaterial = (mat) => {
          mat.color.setHex(hexColor);
          mat.metallic = config.metallic;
          mat.roughness = config.roughness;
          mat.side = 2; // DoubleSide
          mat.needsUpdate = true;
        };

        if (Array.isArray(child.material)) {
          child.material.forEach(updateMaterial);
        } else {
          updateMaterial(child.material);
        }
      }
      
      // Improve table top appearance
      if (child.name === "Plate" && child.isMesh && child.material) {
        const plateName = "Plate_" + child.uuid;
        if (!materialsCachedRef.current[plateName]) {
          if (Array.isArray(child.material)) {
            child.material = child.material.map(mat => mat.clone());
          } else {
            child.material = child.material.clone();
          }
          materialsCachedRef.current[plateName] = true;
        }
        
        const updatePlate = (mat) => {
          mat.metallic = 0.1;
          mat.roughness = 0.6;
          mat.side = 2; // DoubleSide
          mat.needsUpdate = true;
        };

        if (Array.isArray(child.material)) {
          child.material.forEach(updatePlate);
        } else {
          updatePlate(child.material);
        }
      }
    });
  }, [legsColor, table.scene]);

  return (
    <>
      <OrbitControls />
      
      {/* 2. Matched Lighting Settings: Low Ambient, High Directional */}
      <ambientLight intensity={0.1} /> 
      
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={10} 
      />

      {/* 3. Removed the floor mesh/shadow plane to match the floating void look */}
      
      <primitive object={table.scene} />
    </>
  );
};