import { BufferAttribute, Color, SphereGeometry, type BufferGeometry } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Synthetic display units. Both halves form one object with one selection ID.
export function createBrainPlaceholder(): BufferGeometry {
  const halves = [-1, 1].map((side) => {
    const shell = new SphereGeometry(1, 168, 120);
    const positions = shell.attributes.position;
    const colors = new Float32Array(positions.count * 3);
    const light = new Color("#bd8c82");
    const shadow = new Color("#673a3b");
    const color = new Color();

    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const z = positions.getZ(i);
      const phase = 17 * z + 7 * y + 3.6 * Math.sin(4.8 * x + 3.6 * y + 1.5 * z) +
        2.3 * Math.sin(7 * y - 3 * z + 2 * x) + 0.8 * Math.cos(11 * x + 9 * z);
      const valley = Math.pow(0.5 + 0.5 * Math.cos(phase), 9);
      const swell = 1.035 - 0.086 * valley + 0.018 * Math.sin(10 * y + 8 * x - 7 * z);
      const across = Math.max(0.022, 0.63 + side * x * 0.68 * swell);
      positions.setXYZ(i, side * across,
        y * (0.99 + 0.11 * z) * swell + 0.12 * z,
        z * (1.63 + 0.08 * y) * swell);
      color.copy(light).lerp(shadow, valley * 0.56 + 0.08 * (1 + Math.sin(5 * z + 8 * y)));
      color.toArray(colors, i * 3);
    }

    shell.setAttribute("color", new BufferAttribute(colors, 3));
    shell.computeVertexNormals();
    return shell;
  });

  const brain = mergeGeometries(halves);
  halves.forEach((shell) => shell.dispose());
  return brain;
}
