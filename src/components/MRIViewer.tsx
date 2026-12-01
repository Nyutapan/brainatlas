"use client";

import { useEffect, useRef } from "react";
import { useAtlas, type Plane } from "../store";
import { Icon } from "./Icon";

const planes = [
  { id: "axial", label: "Аксиальная" },
  { id: "coronal", label: "Корональная" },
  { id: "sagittal", label: "Сагиттальная" },
] as const;

function SliceSketch({ plane }: { plane: Plane }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, 200, 120);

    const sagittal = plane === "sagittal";
    const rx = plane === "axial" ? 43 : 60;
    const ry = plane === "coronal" ? 42 : 49;
    const centerY = plane === "coronal" ? 54 : 58;

    for (let layer = 0; layer < 5; layer++) {
      const scale = 1 - layer * 0.145;
      ctx.beginPath();
      for (let i = 0; i <= 160; i++) {
        const angle = i / 160 * Math.PI * 2;
        const perturbation = 1 + 0.045 * Math.sin(11 * angle + layer) + 0.025 * Math.cos(23 * angle);
        const shape = sagittal ? 1 + 0.16 * Math.cos(angle + 0.6) : 1;
        const x = 100 + rx * Math.cos(angle) * scale * perturbation;
        const y = centerY + ry * Math.sin(angle) * scale * perturbation * shape;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = ["#171a23", "#454857", "#252832", "#3b3e4b", "#21242d"][layer];
      ctx.fill();
      ctx.strokeStyle = "#676b79";
      ctx.lineWidth = layer === 0 ? 1.4 : 0.5;
      ctx.stroke();
    }

    ctx.strokeStyle = "#76d3b096";
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(22, centerY);
    ctx.lineTo(178, centerY);
    ctx.moveTo(100, 6);
    ctx.lineTo(100, 110);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#a2e6cd";
    ctx.fillRect(98, centerY - 2, 4, 4);
  }, [plane]);

  return <canvas ref={ref} width={200} height={120} role="img" aria-label={`Условная схема: ${planes.find((item) => item.id === plane)?.label} плоскость`} />;
}

export function MRIViewer() {
  const { plane, setPlane } = useAtlas();
  return (
    <section className="mri" aria-labelledby="mri-title">
      <div className="mri-info">
        <h2 id="mri-title"><Icon name="layers" size={18} /> МРТ-срезы</h2>
        <p>Схема · заглушка</p>
        <div className="plane-buttons" role="group" aria-label="Плоскость МРТ">
          {planes.map((item) => <button key={item.id} aria-pressed={plane === item.id} onClick={() => setPlane(item.id)}>{item.label}</button>)}
        </div>
      </div>
      <div className="mri-image">
        <span className="plane-code">{plane.toUpperCase()}</span>
        <SliceSketch plane={plane} />
      </div>
    </section>
  );
}
