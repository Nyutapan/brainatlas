export const anatomySource = "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system";

export const categories = [
  { id: "overview", label: "Обзор", color: "#8ce4c4" },
  { id: "cortex", label: "Кора", color: "#b899f0" },
  { id: "deep", label: "Глубинные структуры", color: "#eab480" },
  { id: "hindbrain", label: "Мозжечок и ствол", color: "#89b6ea" },
] as const;

export type Category = (typeof categories)[number]["id"];

type Entry = {
  id: string;
  names: { ru: string; en: string; la: string };
  category: Category;
  description: string;
  location: string;
  functions: string[];
  related: string[];
};

export const catalog: Entry[] = [
  {
    id: "brain", names: { ru: "Головной мозг", en: "Brain", la: "Encephalon" }, category: "overview",
    description: "Отдел центральной нервной системы, включающий большие полушария, промежуточный мозг, ствол и мозжечок.",
    location: "В полости черепа. На уровне большого затылочного отверстия переходит в спинной мозг.",
    functions: ["Обработка сенсорной информации", "Управление движениями", "Регуляция жизненно важных процессов"],
    related: ["cortex", "cerebellum", "brainstem"],
  },
  {
    id: "cortex", names: { ru: "Кора больших полушарий", en: "Cerebral cortex", la: "Cortex cerebri" }, category: "cortex",
    description: "Наружный слой серого вещества больших полушарий.",
    location: "На поверхности полушарий, включая поверхности извилин и борозд.",
    functions: ["Сенсорное восприятие", "Произвольные движения", "Высшие когнитивные функции"],
    related: ["brain", "thalamus", "corpus-callosum"],
  },
  {
    id: "thalamus", names: { ru: "Таламус", en: "Thalamus", la: "Thalamus" }, category: "deep",
    description: "Парная группа ядер промежуточного мозга.",
    location: "По обе стороны третьего желудочка, выше гипоталамуса.",
    functions: ["Передача и обработка сигналов, поступающих в кору", "Участие в сенсорных и двигательных контурах"],
    related: ["cortex", "hypothalamus"],
  },
  {
    id: "hypothalamus", names: { ru: "Гипоталамус", en: "Hypothalamus", la: "Hypothalamus" }, category: "deep",
    description: "Отдел промежуточного мозга, участвующий в поддержании гомеостаза.",
    location: "Под таламусом, в нижней части стенок и дна третьего желудочка.",
    functions: ["Регуляция вегетативных функций", "Управление эндокринными функциями через гипофиз"],
    related: ["thalamus", "brain"],
  },
  {
    id: "corpus-callosum", names: { ru: "Мозолистое тело", en: "Corpus callosum", la: "Corpus callosum" }, category: "deep",
    description: "Крупная комиссура из волокон белого вещества, соединяющая полушария.",
    location: "Вдоль средней линии между большими полушариями.",
    functions: ["Обмен сигналами между полушариями"],
    related: ["cortex", "brain"],
  },
  {
    id: "cerebellum", names: { ru: "Мозжечок", en: "Cerebellum", la: "Cerebellum" }, category: "hindbrain",
    description: "Отдел головного мозга, участвующий в настройке движений.",
    location: "В задней черепной ямке, позади ствола мозга.",
    functions: ["Координация движений", "Поддержание равновесия", "Двигательное обучение"],
    related: ["brainstem", "cortex"],
  },
  {
    id: "brainstem", names: { ru: "Ствол мозга", en: "Brainstem", la: "Truncus encephali" }, category: "hindbrain",
    description: "Совокупность среднего мозга, моста и продолговатого мозга.",
    location: "Между промежуточным и спинным мозгом, впереди мозжечка.",
    functions: ["Проведение сигналов между головным и спинным мозгом", "Участие в регуляции дыхания и кровообращения"],
    related: ["cerebellum", "brain"],
  },
];
