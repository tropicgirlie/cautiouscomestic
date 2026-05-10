"use client";

import { Bloom, EffectComposer, Noise, Vignette } from "@react-three/postprocessing";
import { KernelSize } from "postprocessing";

type Props = {
  enabled: boolean;
  reducedMotion: boolean;
};

export function PostEffects({ enabled, reducedMotion }: Props) {
  if (!enabled) return null;

  const bloomIntensity = reducedMotion ? 0.55 : 1.05;
  const noiseOpacity = reducedMotion ? 0.015 : 0.035;

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        luminanceThreshold={0.18}
        luminanceSmoothing={0.15}
        intensity={bloomIntensity}
        mipmapBlur
        kernelSize={KernelSize.SMALL}
      />
      <Noise opacity={noiseOpacity} />
      <Vignette eskil={false} offset={0.12} darkness={0.55} />
    </EffectComposer>
  );
}
