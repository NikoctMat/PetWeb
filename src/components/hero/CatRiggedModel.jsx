import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useAnimations, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { clinicConfig } from '../../config/clinicConfig';

function findBone(root, candidates, fallbackSubstring) {
  let exactMatch = null;
  let partialMatch = null;

  root.traverse((obj) => {
    const name = (obj.name || '').toLowerCase();
    if (!name) return;

    if (!exactMatch && candidates.some((c) => name === c.toLowerCase())) {
      exactMatch = obj;
    }
    if (!partialMatch && (obj.isBone || obj.type === 'Bone') && name.includes(fallbackSubstring)) {
      partialMatch = obj;
    }
  });

  if (exactMatch) return exactMatch;
  if (partialMatch) return partialMatch;

  // Secondary fallback: any named node containing the substring
  root.traverse((obj) => {
    if (!partialMatch && (obj.name || '').toLowerCase().includes(fallbackSubstring)) {
      partialMatch = obj;
    }
  });

  return partialMatch;
}

export function CatRiggedModel({
  modelUrl = clinicConfig.model3d.glbPath,
  pointerRef,
  reducedMotion = false,
  disablePointerTracking = false,
  onInspect,
}) {
  const groupRef = useRef(null);
  const reactionRef = useRef(0);
  const { scene, animations } = useGLTF(modelUrl);

  const clonedScene = useMemo(() => {
    const copy = scene.clone(true);
    copy.traverse((obj) => {
      if (obj.isMesh) {
        if (!obj.geometry.attributes.normal) {
          obj.geometry.computeVertexNormals();
        }
        const mat = obj.material;
        const hasTexture = !!mat?.map;
        const hasVertexColors = !!obj.geometry?.attributes?.color;
        if (!hasTexture && !hasVertexColors) {
          obj.material = new THREE.MeshStandardMaterial({
            color: new THREE.Color('#F07816'),
            roughness: 0.62,
            metalness: 0.04,
          });
        }
      }
    });
    return copy;
  }, [scene]);

  // Normalize scale and center model on stage
  const { scale, offset } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(clonedScene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const targetScale = 2.1 / maxDim;

    return {
      scale: targetScale,
      offset: new THREE.Vector3(
        -center.x * targetScale,
        -box.min.y * targetScale - 1.0,
        -center.z * targetScale
      ),
    };
  }, [clonedScene]);

  const { headBone, neckBone, boneNames } = useMemo(() => {
    const names = [];
    clonedScene.traverse((obj) => {
      if (obj.isBone || obj.type === 'Bone') {
        names.push(obj.name);
      }
    });

    const head = findBone(clonedScene, clinicConfig.model3d.headBoneNames, 'head');
    const neck = findBone(clonedScene, clinicConfig.model3d.neckBoneNames, 'neck');

    return { headBone: head, neckBone: neck, boneNames: names };
  }, [clonedScene]);

  // Store rest rotations so pointer offsets add cleanly to base pose
  const restRotations = useMemo(() => {
    return {
      head: headBone ? headBone.rotation.clone() : new THREE.Euler(),
      neck: neckBone ? neckBone.rotation.clone() : new THREE.Euler(),
    };
  }, [headBone, neckBone]);

  const { actions, names: animNames } = useAnimations(animations, clonedScene);

  useEffect(() => {
    if (onInspect) {
      onInspect({
        boneCount: boneNames.length,
        boneNames,
        headBoneName: headBone?.name || null,
        neckBoneName: neckBone?.name || null,
        animations: animNames,
      });
    }
  }, [boneNames, headBone, neckBone, animNames, onInspect]);

  useEffect(() => {
    if (!actions || animNames.length === 0 || reducedMotion) return;

    const idleName =
      animNames.find((n) => /idle|breath|stand|sit/i.test(n)) || animNames[0];
    const action = actions[idleName];
    if (action) {
      action.reset().fadeIn(0.4).play();
    }
    return () => {
      action?.fadeOut(0.3);
    };
  }, [actions, animNames, reducedMotion]);

  useFrame((state, delta) => {
    if (reducedMotion || !groupRef.current) return;

    const clampedDelta = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    // Gentle idle breathing
    const breathY = Math.sin(t * 1.8) * 0.015;
    groupRef.current.position.y = offset.y + breathY;

    // Decay playful click reaction
    if (reactionRef.current > 0.001) {
      reactionRef.current = THREE.MathUtils.lerp(reactionRef.current, 0, clampedDelta * 5);
    } else {
      reactionRef.current = 0;
    }

    const active = !disablePointerTracking && pointerRef?.current?.active;
    const targetX = active ? THREE.MathUtils.clamp(pointerRef.current.x, -1, 1) : 0;
    const targetY = active ? THREE.MathUtils.clamp(pointerRef.current.y, -1, 1) : 0;

    const smooth = 1 - Math.exp(-6.5 * clampedDelta);

    if (headBone) {
      const targetYaw = restRotations.head.y + targetX * 0.42;
      const targetPitch = restRotations.head.x - targetY * 0.22;
      const targetRoll = restRotations.head.z + reactionRef.current * 0.22;

      headBone.rotation.y = THREE.MathUtils.lerp(headBone.rotation.y, targetYaw, smooth);
      headBone.rotation.x = THREE.MathUtils.lerp(headBone.rotation.x, targetPitch, smooth);
      headBone.rotation.z = THREE.MathUtils.lerp(headBone.rotation.z, targetRoll, smooth);
    }

    if (neckBone) {
      const targetNeckYaw = restRotations.neck.y + targetX * 0.18;
      const targetNeckPitch = restRotations.neck.x - targetY * 0.1;

      neckBone.rotation.y = THREE.MathUtils.lerp(neckBone.rotation.y, targetNeckYaw, smooth);
      neckBone.rotation.x = THREE.MathUtils.lerp(neckBone.rotation.x, targetNeckPitch, smooth);
    }

    // Subtle whole-body follow if no head/neck bones exist yet
    if (!headBone && !neckBone) {
      const fallbackYaw = targetX * 0.22;
      const fallbackPitch = -targetY * 0.1;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, fallbackYaw, smooth);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, fallbackPitch, smooth);
    }
  });

  return (
    <group
      ref={groupRef}
      position={[offset.x, offset.y, offset.z]}
      scale={scale}
      onClick={(e) => {
        e.stopPropagation();
        if (!reducedMotion) {
          reactionRef.current = 1;
        }
      }}
    >
      <primitive object={clonedScene} />
    </group>
  );
}
