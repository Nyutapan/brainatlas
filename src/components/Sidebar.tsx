"use client";

import { catalog, categories } from "../demo/catalog";
import { useAtlas } from "../store";
import { Icon } from "./Icon";
import { Search } from "./Search";

export function Sidebar() {
  const { query, category, setCategory, selectedId, selectStructure, togglePanel, mode, setMode } = useAtlas();
  const normalized = query.trim().toLocaleLowerCase("ru");
  const entries = catalog.filter((entry) => (category === "all" || entry.category === category) &&
    Object.values(entry.names).some((name) => name.toLocaleLowerCase("ru").includes(normalized)));

  return (
    <aside className="sidebar" id="catalog" aria-label="Каталог структур">
      <div className="panel-heading"><h2><Icon name="layers" /> Структуры</h2><button className="icon-button" title="Свернуть каталог" aria-label="Свернуть каталог" onClick={() => togglePanel("sidebarOpen")}><Icon name="left" /></button></div>
      <Search onFirstResult={() => { if (entries[0]) selectStructure(entries[0].id, "search"); }} />
      <div className="sub-label">Категория</div>
      <select aria-label="Категория" value={category} onChange={(event) => {
        const next = categories.find((item) => item.id === event.target.value);
        setCategory(next?.id ?? "all");
      }}>
        <option value="all">Все структуры</option>
        {categories.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
      </select>
      <div className="catalog">
        {entries.length === 0 && <p className="muted empty" role="status">Структуры не найдены.</p>}
        {categories.map((group) => {
          const items = entries.filter((entry) => entry.category === group.id);
          if (!items.length) return null;
          return <div className="catalog-group" key={group.id}>
            <h3 className="sub-label">{group.label}</h3>
            {items.map((entry) => <button className="structure-row" key={entry.id} aria-pressed={selectedId === entry.id} onClick={() => selectStructure(entry.id, "list")}>
              <span className="structure-dot" style={{ background: group.color }} />
              <span>{entry.names.ru}<small>{entry.names.en}</small></span>
              <Icon name="chevron" size={14} />
            </button>)}
          </div>;
        })}
      </div>
      <div className="mode-block">
        <div className="sub-label">Отображение</div>
        <div className="segmented" role="group" aria-label="Режим отображения">
          <button aria-pressed={mode === "surface"} onClick={() => setMode("surface")}><Icon name="surface" size={16} /> Объём</button>
          <button aria-pressed={mode === "wireframe"} onClick={() => setMode("wireframe")}><Icon name="wire" size={16} /> Сетка</button>
        </div>
      </div>
    </aside>
  );
}
