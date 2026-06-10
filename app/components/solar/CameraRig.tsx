"use client";

import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useSelector, useDispatch } from "react-redux";
import * as THREE from "three";
import { RootState } from "../../store";
import { setTransitioning } from "../../store";

const ORBIT_POS = new THREE.Vector3(-0.8, 1.2, 9.5);
const ORBIT_LOOK = new THREE.Vector3(2.5, 0, 0);
const PLANET_POS = new THREE.Vector3(0, 0.3, 4.2);
const PLANET_LOOK = new THREE.Vector3(0, 0, 0);

export function CameraRig() {
  const { viewMode } = useSelector((s: RootState) => s.portfolio);
  const dispatch = useDispatch();
  const { camera } = useThree();
  const targetPos = useRef(ORBIT_POS.clone());
  const targetLook = useRef(ORBIT_LOOK.clone());
  const lookCurrent = useRef(ORBIT_LOOK.clone());
  const transitioning = useRef(false);

  useEffect(() => {
    if (viewMode === "planet") {
      targetPos.current.copy(PLANET_POS);
      targetLook.current.copy(PLANET_LOOK);
    } else {
      targetPos.current.copy(ORBIT_POS);
      targetLook.current.copy(ORBIT_LOOK);
    }
    transitioning.current = true;
    dispatch(setTransitioning(true));
  }, [viewMode, dispatch]);

  useFrame((_, delta) => {
    const speed = 1 - Math.exp(-delta * 2.5);
    camera.position.lerp(targetPos.current, speed);
    lookCurrent.current.lerp(targetLook.current, speed);
    camera.lookAt(lookCurrent.current);

    if (transitioning.current && camera.position.distanceTo(targetPos.current) < 0.05) {
      transitioning.current = false;
      dispatch(setTransitioning(false));
    }
  });

  return null;
}
