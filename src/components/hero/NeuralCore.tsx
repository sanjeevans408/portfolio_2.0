import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";
import type { CoreInput } from "./CoreStage";

type Props = {
  input: RefObject<CoreInput>;
  active: boolean;
  spin: number;
  role: number;
  onReady: (ready: boolean) => void;
};

// Each winding is a continuous filament on a distorted sphere. The two meshes
// share one clock and orientation, with light calculated in camera space.
const vertex = `
uniform float time, pulse, hue, density;
varying vec3 vTint;
varying float vAlpha;
void main() {
  vec3 p = position;
  float t = time * .45;
  float a = sin(p.y * 4. + t + 2. * sin(p.z * 3. - t));
  float b = cos(p.z * 5. + p.x * 3. - t + a);
  float c = sin(p.x * 7. + p.y * 4. + t + b * 2.);
  float ripple = .082 * a + .06 * b + .038 * c + .012 * sin(24. * p.z + t + a * 3.);
  p *= 1. + ripple + pulse * .08;
  vec4 view = modelViewMatrix * vec4(p, 1.);
  vec3 n = normalize(normalMatrix * p);
  float edge = 1. - abs(n.z);
  float f = smoothstep(-.82, .84, n.x - n.y * .39 + b * .18 + hue);
  vTint = mix(vec3(.03,.98,.88), vec3(.12,.38,1.), smoothstep(.0,.62,f));
  vTint = mix(vTint, vec3(.62,.25,1.), smoothstep(.52,1.,f));
  vTint += vec3(.15,.14,.18) * pow(edge, 3.);
  vAlpha = (.18 + edge * .68 + pow(max(0.,c), 6.) * .37) * (.63 + .37 * n.z) + pulse * .1;
  gl_Position = projectionMatrix * view;
  gl_PointSize = density * (1.45 + mod(float(gl_VertexID) * 17., 11.) * .135);
}`;
const fragment = `
varying vec3 vTint;
varying float vAlpha;
void main() {
  float alpha = vAlpha * .46;
  #ifdef DUST
    alpha = (vAlpha + .19) * (1. - smoothstep(.22, .5, distance(gl_PointCoord, vec2(.5))));
  #endif
  gl_FragColor = vec4(vTint, alpha);
}`;

function Filaments({ input, active, role, spin, onReady }: Props) {
  const group = useRef<THREE.Group>(null);
  const { invalidate, gl } = useThree();
  const uniforms = useMemo(
    () => ({
      time: { value: 0 },
      pulse: { value: 0 },
      hue: { value: 0 },
      density: { value: 1 },
    }),
    [],
  );
  const [threads, stars] = useMemo(() => {
    const points: number[] = [],
      dust: number[] = [];
    const sample = new THREE.Vector3();
    const turns = innerWidth < 700 ? 145 : 212;
    for (let j = 0; j < turns * 256; j++) {
      const theta = (j / 256) * 2 * Math.PI;
      const phi = (Math.PI * j) / (turns * 256);
      sample.setFromSphericalCoords(1, phi, theta);
      points.push(sample.x, sample.y, sample.z);
      if (j % 4 === 0) {
        sample.multiplyScalar(0.87 + Math.random() ** 3 * 0.32);
        dust.push(sample.x, sample.y, sample.z);
      }
    }
    for (let j = 0; j < 2300; j++) {
      sample.randomDirection().multiplyScalar(0.22 + Math.random() ** 2 * 1.45);
      dust.push(sample.x, sample.y, sample.z);
    }
    return [new Float32Array(points), new Float32Array(dust)];
  }, []);
  useEffect(() => {
    onReady(true);
    const lost = () => onReady(false);
    const restored = () => {
      onReady(true);
      invalidate();
    };
    gl.domElement.addEventListener("webglcontextlost", lost);
    gl.domElement.addEventListener("webglcontextrestored", restored);
    return () => {
      gl.domElement.removeEventListener("webglcontextlost", lost);
      gl.domElement.removeEventListener("webglcontextrestored", restored);
      onReady(false);
    };
  }, [gl, invalidate, onReady]);
  useEffect(() => {
    invalidate();
  }, [active, spin, invalidate]);
  useEffect(() => {
    if (!active) return;
    const pointer = (e: PointerEvent) => {
      input.current.x = e.clientX / innerWidth - 0.5;
      input.current.y = e.clientY / innerHeight - 0.5;
    };
    const scroll = () => {
      input.current.scroll = scrollY / innerHeight;
    };
    const pulse = () => {
      input.current.pulse = 1;
    };
    scroll();
    window.addEventListener("pointermove", pointer);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("click", pulse);
    return () => {
      window.removeEventListener("pointermove", pointer);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("click", pulse);
    };
  }, [active, input]);

  useFrame(({ camera }, delta) => {
    if (!group.current) return;
    const dt = Math.min(delta, 0.05);
    const u = input.current;
    const damp = (v: number, to: number) => (active ? THREE.MathUtils.damp(v, to, 5, dt) : to);
    const t = (uniforms.time.value += active ? dt : 0);
    uniforms.density.value = gl.getPixelRatio();
    uniforms.hue.value = damp(uniforms.hue.value, Math.sin(role * 1.8) * 0.19);
    uniforms.pulse.value = damp(uniforms.pulse.value, active ? u.pulse : 0);
    u.pulse *= Math.exp(-dt * 3);
    const rot = group.current.rotation;
    rot.y = damp(rot.y, t * 0.095 + u.angle + u.scroll);
    rot.z = -0.47 + Math.sin(t * 0.29) * 0.16;
    rot.x = 0.55 + t * 0.058;
    camera.position.x = damp(camera.position.x, u.x * 1.6);
    camera.position.y = damp(camera.position.y, u.y * -0.95 + u.scroll);
    camera.lookAt(0, 0, 0);
  });

  const material = {
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  };
  return (
    <group ref={group}>
      <lineLoop>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[threads, 3]} />
        </bufferGeometry>
        <shaderMaterial {...material} />
      </lineLoop>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[stars, 3]} />
        </bufferGeometry>
        <shaderMaterial {...material} defines={{ DUST: 1 }} />
      </points>
    </group>
  );
}

export default function NeuralCore(props: Props) {
  const [high, setHigh] = useState(() => innerWidth >= 840 && navigator.hardwareConcurrency >= 6);
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 40 }}
      frameloop={props.active ? "always" : "demand"}
      dpr={high ? [1, 1.65] : 1}
      gl={{ alpha: true, antialias: true }}
      style={{ pointerEvents: "none" }}
    >
      <Filaments {...props} />
      {high && <PerformanceMonitor onDecline={() => setHigh(false)} />}
      {high && (
        <EffectComposer multisampling={0}>
          <Bloom luminanceThreshold={0.48} intensity={0.72} mipmapBlur />
        </EffectComposer>
      )}
    </Canvas>
  );
}
