"use client";

import { anatomySource, catalog, categories } from "../demo/catalog";
import { useAtlas } from "../store";
import { Icon } from "./Icon";

export function StructurePanel() {
  const { selectedId, selectStructure, togglePanel } = useAtlas();
  const entry = catalog.find((item) => item.id === selectedId);
  const group = categories.find((item) => item.id === entry?.category);

  return (
    <aside className="details" id="details" aria-label="Карточка структуры">
      <div className="panel-heading"><h2>О структуре</h2><button className="icon-button" aria-label="Свернуть карточку" title="Свернуть карточку" onClick={() => togglePanel("detailsOpen")}><Icon name="right" /></button></div>
      {entry ? <div className="details-content" aria-live="polite">
        <div className="entry-category"><span className="structure-dot" style={{ background: group?.color }} /> {group?.label}</div>
        <h3>{entry.names.ru}</h3>
        <p className="entry-names">{entry.names.en} <span>·</span> <i lang="la">{entry.names.la}</i></p>
        <p className="entry-description">{entry.description}</p>
        <section><h4><Icon name="pin" size={16} /> Локализация</h4><p>{entry.location}</p></section>
        <section><h4><Icon name="activity" size={16} /> Функции</h4><ul>{entry.functions.map((item) => <li key={item}>{item}</li>)}</ul></section>
        <section><h4><Icon name="layers" size={16} /> Связанные структуры</h4>
          <div className="related">{entry.related.map((id) => <button key={id} onClick={() => selectStructure(id, "related")}>{catalog.find((item) => item.id === id)?.names.ru}</button>)}</div>
        </section>
        <div className="source">
          <div className="sub-label">Источник описания</div>
          <a href={anatomySource} target="_blank" rel="noreferrer">OpenStax · Anatomy and Physiology 2e <Icon name="link" size={13} /></a>
          <p>Текст требует научной проверки</p>
          <p>{entry.id === "brain" ? "Геометрия: демонстрационные данные" : "Геометрия: отсутствует"}</p>
        </div>
      </div> : <p className="muted empty details-content" role="status">Выберите структуру в каталоге или нажмите на модель.</p>}
    </aside>
  );
}
