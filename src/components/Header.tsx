"use client";

import { useRef, useState } from "react";
import { anatomySource, categories } from "../demo/catalog";
import { useAtlas } from "../store";
import { Icon } from "./Icon";

const sections = ["Системы", "Методы исследования", "Библиотека", "О проекте"] as const;
type Section = (typeof sections)[number];

export function Header() {
  const [section, setSection] = useState<Section>("О проекте");
  const dialog = useRef<HTMLDialogElement>(null);
  const setCategory = useAtlas((state) => state.setCategory);
  const sidebarOpen = useAtlas((state) => state.sidebarOpen);
  const togglePanel = useAtlas((state) => state.togglePanel);

  function openSection(next: Section) {
    setSection(next);
    dialog.current?.showModal();
  }

  return (
    <header className="topbar">
      <a className="brand" href="#atlas"><span className="brand-icon"><Icon name="logo" size={24} /></span>Brain<span>Atlas</span></a>
      <nav aria-label="Разделы">
        <a className="nav-active" href="#atlas" aria-current="page">Атлас</a>
        {sections.slice(0, 3).map((item) => <button key={item} onClick={() => openSection(item)}>{item}</button>)}
      </nav>
      <button className="about-button" onClick={() => openSection("О проекте")}><Icon name="info" size={17} /> <span>О проекте</span></button>
      <dialog ref={dialog} aria-labelledby="section-title">
        <div className="dialog-heading"><h2 id="section-title">{section}</h2><button className="icon-button" aria-label="Закрыть" onClick={() => dialog.current?.close()}><Icon name="close" /></button></div>
        {section === "Системы" && <>
          <p>Откройте анатомическую группу в каталоге.</p>
          <div className="dialog-options">{categories.filter((item) => item.id !== "overview").map((item) => (
            <button key={item.id} onClick={() => {
              setCategory(item.id);
              if (!sidebarOpen) togglePanel("sidebarOpen");
              dialog.current?.close();
            }}>{item.label}</button>
          ))}</div>
        </>}
        {section === "Методы исследования" && <p>Магнитно-резонансная томография (МРТ) позволяет изучать строение мозга в разных плоскостях. В нижней панели можно сравнить условные изображения аксиальной, корональной и сагиттальной плоскостей.</p>}
        {section === "Библиотека" && <p><a href={anatomySource} target="_blank" rel="noreferrer">OpenStax · Anatomy and Physiology 2e, § 13.2 <Icon name="link" size={16} /></a></p>}
        {section === "О проекте" && <p>BrainAtlas — учебный прототип для знакомства с анатомией головного мозга. В этой версии показаны условная 3D-форма и схемы плоскостей МРТ. Карточки подготовлены по OpenStax и требуют научной редакторской проверки.</p>}
      </dialog>
    </header>
  );
}
