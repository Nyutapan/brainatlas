"use client";

import { useAtlas } from "../store";
import { Icon } from "./Icon";

export function Search({ onFirstResult }: { onFirstResult: () => void }) {
  const query = useAtlas((state) => state.query);
  const setQuery = useAtlas((state) => state.setQuery);
  return (
    <form className="search" role="search" onSubmit={(event) => { event.preventDefault(); onFirstResult(); }}>
      <Icon name="search" />
      <input type="search" aria-label="Поиск структур" placeholder="Найти структуру…" value={query} onChange={(event) => setQuery(event.target.value)} />
      {query && <button type="button" className="icon-button" aria-label="Очистить поиск" onClick={() => setQuery("")}><Icon name="close" size={15} /></button>}
    </form>
  );
}
