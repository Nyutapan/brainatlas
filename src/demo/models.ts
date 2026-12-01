export type ModelAsset = { kind: "placeholder" } | { kind: "glb"; url: string; node: string };

export const demoModels: Record<string, ModelAsset> = {
  brain: { kind: "placeholder" },
};
