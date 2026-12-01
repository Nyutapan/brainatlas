"use client";

import { demoModels } from "../demo/models";
import { useAtlas } from "../store";
import { Icon } from "./Icon";

export type CameraAction = "in" | "out" | "reset";

export function Controls({ onCamera }: { onCamera: (action: CameraAction) => void }) {
  const { opacity, setOpacity, selectedId, isolated, toggleIsolation, clearSelection } = useAtlas();
  const canIsolate = selectedId !== null && Boolean(demoModels[selectedId]);

  return <>
    <div className="camera-controls" role="group" aria-label="Камера">
      <button className="icon-button" title="Приблизить" aria-label="Приблизить" onClick={() => onCamera("in")}><Icon name="plus" /></button>
      <button className="icon-button" title="Отдалить" aria-label="Отдалить" onClick={() => onCamera("out")}><Icon name="minus" /></button>
      <button className="icon-button" title="Сбросить камеру" aria-label="Сбросить камеру" onClick={() => onCamera("reset")}><Icon name="reset" /></button>
    </div>
    <div className="viewer-toolbar">
      <label className="opacity"><span>Прозрачность</span><input type="range" min="10" max="100" value={opacity} onChange={(event) => setOpacity(event.target.valueAsNumber)} /><output>{opacity}%</output></label>
      <div className="toolbar-actions">
        <button className="outline-button" aria-pressed={isolated && canIsolate} disabled={!canIsolate} title={canIsolate ? undefined : "У выбранной структуры нет 3D-модели"} onClick={toggleIsolation}><Icon name="isolate" size={17} /> <span>Изоляция</span></button>
        <button className="icon-button outline-button" aria-label="Сбросить выбор" title="Сбросить выбор" disabled={!selectedId} onClick={clearSelection}><Icon name="close" size={17} /></button>
      </div>
    </div>
  </>;
}
