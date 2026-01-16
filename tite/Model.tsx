'use client';

import React from 'react';
import { useGLTF } from '@react-three/drei';
import { Mesh } from 'three';

export function Model(props: any) {
  const { nodes, materials } = useGLTF('/models/single_drawer.glb') as any;
  
  return (
    <group {...props} dispose={null}>
     
      <mesh
        castShadow
        receiveShadow
        geometry={(nodes.Plane006 as Mesh).geometry}
        material={materials['C_Wood.003']}
        position={[0.358, 0.167, 2.255]}
        rotation={[(nodes.Plane006 as Mesh).rotation.x, (nodes.Plane006 as Mesh).rotation.y, (nodes.Plane006 as Mesh).rotation.z]} 
      />
     
      <mesh
        castShadow
        receiveShadow
        geometry={(nodes.Top_Cap as Mesh).geometry}
        material={materials['C_Wood.003']}
        position={[0.358, -0.021, 2.255]}
        rotation={[0, -1.571, 0]}
      />
      <group position={[0.358, 0.167, 2.255]} rotation={[0, -1.571, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Plane033 as Mesh).geometry}
          material={materials['C_Wood.003']}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Plane033_1 as Mesh).geometry}
          material={materials['C_Wood 2.003']}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Plane033_2 as Mesh).geometry}
          material={materials['C_Wood 2.005']}
        />
      </group>
      <group position={[0.358, 0.312, 2.521]} rotation={[0, -1.571, 0]} scale={0.031}>
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Cube013 as Mesh).geometry}
          material={materials['C_Die-cast aluminum.003']}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Cube013_1 as Mesh).geometry}
          material={materials['C_Wood.003']}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Cube013_2 as Mesh).geometry}
          material={materials['C_Wood 2.003']}
        />
      </group>
    </group>
  );
}

useGLTF.preload('/models/single_drawer.glb');