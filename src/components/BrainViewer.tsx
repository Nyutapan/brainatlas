"use client";

import { Component, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { demoModels } from "../demo/models";
import { useAtlas } from "../store";
import { Controls, type CameraAction } from "./Controls";
import { Icon } from "./Icon";

const loadingText = "Загрузка 3D-сцены…";

const BrainScene = dynamic(() => import("./BrainScene"), {
  ssr: false,
  loading: () => <div className="scene-message" role="status">{loadingText}</div>,
});

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed
      ? <div className="scene-message" role="alert">Не удалось открыть 3D-сцену. Проверьте поддержку WebGL 2 и обновите страницу.</div>
      : this.props.children;
  }
}

export function BrainViewer() {
  const [command, setCommand] = useState<{ action: CameraAction } | null>(null);
  const selectedId = useAtlas((state) => state.selectedId);
  const hasGeometry = !!selectedId && Boolean(demoModels[selectedId]);
  const isolated = useAtlas((state) => state.isolated);

  return (
    <section className="viewer" aria-labelledby="viewer-heading">
      <div className="viewport">
        <div className="viewport-heading"><h2 id="viewer-heading"><Icon name="surface" /> 3D-модель</h2><span className="model-tag"><span className="status-dot" /> Демонстрационная модель</span></div>
        <div className="scene">
          <SceneBoundary><BrainScene command={command} /></SceneBoundary>
        </div>
        <div className="view-hint"><Icon name="mouse" size={15} /> Перетаскивание — вращение <span>·</span> Колесо — масштаб</div>
        {selectedId && !hasGeometry && <p className="geometry-notice" role="status">Для выбранной структуры 3D-геометрия недоступна.</p>}
        {isolated && hasGeometry && <p className="geometry-notice" role="status">Изоляция включена. В сцене один объект.</p>}
        <Controls onCamera={(action) => setCommand({ action })} />
      </div>
    </section>
  );
}
