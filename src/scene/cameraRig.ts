import { clamp } from '@/lib/rng';

export interface SphericalCamera {
  target: [number, number, number];
  radius: number;
  theta: number;
  phi: number;
}

export const CAMERA_LIMITS = {
  minRadius: 1.2,
  maxRadius: 9,
  minPhi: 0.35,
  maxPhi: Math.PI - 0.35,
};

export function createCameraRig(): SphericalCamera {
  return { target: [0, 0.95, 0], radius: 4.4, theta: 0.35, phi: 1.35 };
}

export function orbitCamera(rig: SphericalCamera, dTheta: number, dPhi: number): SphericalCamera {
  return {
    ...rig,
    theta: rig.theta + dTheta,
    phi: clamp(rig.phi + dPhi, CAMERA_LIMITS.minPhi, CAMERA_LIMITS.maxPhi),
  };
}

export function zoomCamera(rig: SphericalCamera, factor: number): SphericalCamera {
  return {
    ...rig,
    radius: clamp(rig.radius * factor, CAMERA_LIMITS.minRadius, CAMERA_LIMITS.maxRadius),
  };
}

export function panCamera(rig: SphericalCamera, dx: number, dy: number): SphericalCamera {
  const limit = 2.2;
  return {
    ...rig,
    target: [
      clamp(rig.target[0] + dx, -limit, limit),
      clamp(rig.target[1] + dy, 0, 1.9),
      rig.target[2],
    ],
  };
}

export function focusCamera(
  rig: SphericalCamera,
  target: [number, number, number],
  radius = 2.2,
): SphericalCamera {
  return {
    ...rig,
    target,
    radius: clamp(radius, CAMERA_LIMITS.minRadius, CAMERA_LIMITS.maxRadius),
  };
}

export function cameraPosition(rig: SphericalCamera): [number, number, number] {
  const sinPhi = Math.sin(rig.phi);
  return [
    rig.target[0] + rig.radius * sinPhi * Math.sin(rig.theta),
    rig.target[1] + rig.radius * Math.cos(rig.phi),
    rig.target[2] + rig.radius * sinPhi * Math.cos(rig.theta),
  ];
}
