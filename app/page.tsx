"use client";

import { BrainViewer } from "../src/components/BrainViewer";
import { Header } from "../src/components/Header";
import { Icon } from "../src/components/Icon";
import { MRIViewer } from "../src/components/MRIViewer";
import { Sidebar } from "../src/components/Sidebar";
import { StructurePanel } from "../src/components/StructurePanel";
import { useAtlas } from "../src/store";

export default function AtlasPage() {
  const { sidebarOpen, detailsOpen, togglePanel } = useAtlas();
  return (
    <>
      <Header />
      <main id="atlas">
        <div className="page-heading">
          <div><p className="eyebrow">Интерактивный атлас</p><h1>Атлас мозга</h1></div>
          <div className="page-actions">
            {!sidebarOpen && <button className="outline-button" aria-controls="catalog" onClick={() => togglePanel("sidebarOpen")}><Icon name="left" /> Структуры</button>}
            {!detailsOpen && <button className="outline-button" aria-controls="details" onClick={() => togglePanel("detailsOpen")}><Icon name="right" /> О структуре</button>}
            <span className="tag"><span className="status-dot" /> Прототип</span>
          </div>
        </div>
        <div className="workspace" data-sidebar={sidebarOpen} data-details={detailsOpen}>
          {sidebarOpen && <Sidebar />}
          <div className="center"><BrainViewer /><MRIViewer /></div>
          {detailsOpen && <StructurePanel />}
        </div>
      </main>
    </>
  );
}
