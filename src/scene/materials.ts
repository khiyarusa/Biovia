import * as THREE from 'three';

export function glossyOrganMaterial(
  color: number,
  emissive = 0x000000,
): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.32,
    metalness: 0.02,
    clearcoat: 0.8,
    clearcoatRoughness: 0.25,
    sheen: 0.35,
    sheenColor: new THREE.Color(0xffd6cc),
    emissive,
    emissiveIntensity: 0.15,
  });
}

/** Tissue material uses slight transmission as a stylised subsurface look; disabled on weak tiers. */
export function tissueMaterial(color: number, qualityLevel: number): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.5,
    transmission: qualityLevel >= 3 ? 0 : 0.18,
    thickness: 0.6,
    transparent: qualityLevel >= 3,
    opacity: qualityLevel >= 3 ? 0.86 : 1,
    clearcoat: 0.3,
  });
}

export function fresnelShellMaterial(color: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { rimColor: { value: new THREE.Color(color) } },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform vec3 rimColor;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        float rim = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.4);
        gl_FragColor = vec4(rimColor * rim, rim * 0.8);
      }
    `,
  });
}

export function disposeMaterial(mat: THREE.Material): void {
  mat.dispose();
}
