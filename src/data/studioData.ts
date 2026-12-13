export interface StudioMetric {
  value: string;
  label: string;
  detail: string;
}

export interface CapabilityItem {
  index: string;
  title: string;
  spec: string;
  description: string;
  outcome: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface InspectionPreset {
  id: 'before' | 'corrected' | 'protected';
  tabLabel: string;
  label: string;
  glossUnits: string;
  thicknessMicrons: string;
  waterAngle: string;
  defectsRemoved: string;
  summary: string;
  splitPercent: number;
}

export interface PanelMicronReading {
  panel: string;
  beforeMicrons: number;
  afterMicrons: number;
  filmMicrons: number;
}

export interface CaseStudy {
  id: string;
  car: string;
  year: string;
  packageLabel: string;
  hours: string;
  glossGain: string;
  protectionLayer: string;
  image: string;
  imageAlt: string;
  challenge: string;
  solution: string;
  outcome: string;
  projectContext: string;
  panelReadings: PanelMicronReading[];
  materials: string[];
}

export const HERO_IMAGE = `${import.meta.env.BASE_URL}src/assets/images/hero_detailing_bay_1797011402265.jpg`;
export const PAINT_UNPOLISHED_IMAGE = `${import.meta.env.BASE_URL}src/assets/images/studio_paint_unpolished_1797055620691.jpg`;
export const PAINT_CORRECTION_IMAGE = `${import.meta.env.BASE_URL}src/assets/images/studio_paint_correction_1797011404102.jpg`;

export const STUDIO_METRICS: StudioMetric[] = [
  {
    value: '142–185 мкм',
    label: 'Замер ЛКП до и после',
    detail: 'Ультразвуковой контроль по 64 точкам кузова',
  },
  {
    value: '10 лет',
    label: 'Гарантия на полиуретан',
    detail: 'Защита от пожелтения, трещин и отслоений',
  },
  {
    value: '22 °C / 45%',
    label: 'Климат-камера отверждения',
    detail: 'ИК-сушка составов без пыли и перепадов влажности',
  },
  {
    value: '480+ авто',
    label: 'Выполнено с 2021 года',
    detail: 'Спортивные, коллекционные и представительские кузова',
  },
];

export const INSPECTION_PRESETS: InspectionPreset[] = [
  {
    id: 'before',
    tabLabel: 'До коррекции',
    label: 'Исходный лак с паутиной',
    glossUnits: '74.2 GU',
    thicknessMicrons: '148 мкм',
    waterAngle: '62°',
    defectsRemoved: '0%',
    summary: 'Следы моек, голограммы и мелкая риска рассеивают свет и гасят глубину черного цвета.',
    splitPercent: 100,
  },
  {
    id: 'corrected',
    tabLabel: '3-ступ. полировка',
    label: '3-ступенчатая полировка',
    glossUnits: '94.8 GU',
    thicknessMicrons: '145 мкм',
    waterAngle: '84°',
    defectsRemoved: '98.7%',
    summary: 'Снято 3 мкм лака. Удалены паутина и окисление без перегрева граней.',
    splitPercent: 50,
  },
  {
    id: 'protected',
    tabLabel: 'Керамика + PPF',
    label: 'Керамика SiC + PPF 210 мкм',
    glossUnits: '98.6 GU',
    thicknessMicrons: '355 мкм',
    waterAngle: '116°',
    defectsRemoved: '99.4%',
    summary: 'Полиуретан с глянцевым топ-коутом и двуслойная керамика выравнивают отражение как зеркало.',
    splitPercent: 0,
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01',
    title: 'Бесстыковая оклейка полиуретаном PPF',
    spec: 'XPEL & SunTek · 200–215 мкм · Подворот кромок',
    description:
      'Раскрой материала с припуском под разбор ручек, молдингов и оптики. Без резов по лаку и видимых границ на гранях — с самовосстановлением мелких царапин при нагреве.',
    outcome: 'Защита от сколов на трассе и трек-днях',
    image: `${import.meta.env.BASE_URL}src/assets/images/ppf_application_craft_1797011403974.jpg`,
    imageAlt: 'Мастер наносит антигравийную полиуретановую пленку на переднее крыло спорткара',
    featured: true,
  },
  {
    index: '02',
    title: 'Реставрационная коррекция ЛКП',
    spec: '3 ступени · Съем 2–4 мкм · Свет 98 CRI',
    description:
      'Убираем паутину, голограммы и матовость лака с пошаговым замером толщины каждой детали до старта и после финишного прохода.',
    outcome: 'Глянец до 98.6 GU с сохранением ресурса лака',
  },
  {
    index: '03',
    title: 'Керамическое остекление SiC и SiO2',
    spec: 'Твердость 9H · Угол 116° · ИК-полимеризация',
    description:
      'Керамическая матрица закрывает поры лака или пленки, защищает от дорожных реагентов и упрощает последующие мойки.',
    outcome: 'Ресурс покрытия до 36 месяцев',
  },
  {
    index: '04',
    title: 'Консервация кожи, алькантары и карбона',
    spec: 'Нейтральный pH · Матовый финиш · УФ-барьер',
    description:
      'Деликатная чистка кожи Nappa и нанесение защитного барьера против окрашивания одеждой, заломов и выгорания.',
    outcome: 'Заводская матовая фактура салона без жирного блеска',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'porsche-911-gt3',
    car: 'Porsche 911 GT3 (992)',
    year: '2025',
    packageLabel: 'Полный Stealth PPF 215 мкм + керамика дисков',
    hours: '46 часов',
    glossGain: 'Сатин 18 GU',
    protectionLayer: '358 мкм итого',
    image: `${import.meta.env.BASE_URL}src/assets/images/same_wall_porsche_gt3_1797056729925.jpg`,
    imageAlt: 'Porsche 911 GT3 в основном боксе KRONWERK у фирменной стены с логотипом после оклейки Stealth PPF',
    challenge:
      'Автомобиль прибыл с тремя слоями заводского глянца British Racing Green и мелкими сколами на передней губе после перегона с автовоза.',
    solution:
      'Локальная тампонная реставрация сколов с микрошлифовкой, полная оклейка матовым полиуретаном XPEL Stealth с демонтажем оптики и спойлера, плюс термокерамика на кованые диски.',
    outcome:
      'Кузов получил ровный сатиновый оттенок без стыков даже вокруг воздухозаборников капота и выдержал 4 трек-сессии без пробоев.',
    projectContext: 'Пробег на приемке: 420 км · Подготовка к трек-сезону',
    materials: [
      'XPEL Stealth Satin PPF (215 мкм)',
      'Gtechniq Halo Flexible Film Coating',
      'Gyeon Q2 Rim Evo (диски и суппорты)',
      'ClearPlex Pro (лобовое стекло)',
    ],
    panelReadings: [
      { panel: 'Капот (алюминий)', beforeMicrons: 138, afterMicrons: 136, filmMicrons: 215 },
      { panel: 'Переднее левое крыло', beforeMicrons: 142, afterMicrons: 140, filmMicrons: 215 },
      { panel: 'Переднее правое крыло', beforeMicrons: 141, afterMicrons: 139, filmMicrons: 215 },
      { panel: 'Дверь водителя', beforeMicrons: 146, afterMicrons: 144, filmMicrons: 215 },
      { panel: 'Крыша (карбон)', beforeMicrons: 124, afterMicrons: 123, filmMicrons: 215 },
      { panel: 'Заднее крыло', beforeMicrons: 149, afterMicrons: 147, filmMicrons: 215 },
    ],
  },
  {
    id: 'mercedes-amg-gt63',
    car: 'Mercedes-AMG GT 63 Coupe',
    year: '2025',
    packageLabel: '3-ступенчатая полировка + Глянцевый PPF 210 мкм',
    hours: '38 часов',
    glossGain: '73.5 → 98.8 GU',
    protectionLayer: '364 мкм итого',
    image: `${import.meta.env.BASE_URL}src/assets/images/same_wall_mercedes_amg_1797056732483.jpg`,
    imageAlt: 'Черный Mercedes-AMG GT 63 в том же рабочем боксе KRONWERK у фирменной стены после полировки и керамики',
    challenge:
      'Классический черный солид Obsidian Black имел заметную сетку голограмм после предпродажной подготовки у дилера и риску по всей длине капота.',
    solution:
      'Глубокая очистка кузова, 3 прохода полировальными пастами Koch-Chemie и Rupes под лампами 98 CRI, оклейка глянцевым полиуретаном и ИК-запекание 2 слоев SiC.',
    outcome:
      'Глубина глянца выросла с 73.5 до 98.8 GU по спектрофотометру, а черный цвет стал чистым и глубоким без дилерских голограмм.',
    projectContext: 'Пробег на приемке: 2 800 км · Восстановление после дилерской мойки',
    materials: [
      'XPEL Ultimate Plus (210 мкм)',
      'Gtechniq Crystal Serum Ultra + EXO v5',
      'Koch-Chemie H9.02 / M3.02',
      'Colourlock Leather Shield (салон Nappa)',
    ],
    panelReadings: [
      { panel: 'Длинный капот', beforeMicrons: 156, afterMicrons: 152, filmMicrons: 210 },
      { panel: 'Переднее левое крыло', beforeMicrons: 151, afterMicrons: 148, filmMicrons: 210 },
      { panel: 'Переднее правое крыло', beforeMicrons: 153, afterMicrons: 150, filmMicrons: 210 },
      { panel: 'Двери (обе стороны)', beforeMicrons: 149, afterMicrons: 146, filmMicrons: 210 },
      { panel: 'Крыша панорамная', beforeMicrons: 144, afterMicrons: 142, filmMicrons: 210 },
      { panel: 'Крышка багажника', beforeMicrons: 154, afterMicrons: 151, filmMicrons: 210 },
    ],
  },
  {
    id: 'range-rover-sv',
    car: 'Range Rover Autobiography SV',
    year: '2026',
    packageLabel: 'Полный PPF 200 мкм + Консервация салона и стекол',
    hours: '52 часа',
    glossGain: '78.1 → 97.4 GU',
    protectionLayer: '348 мкм итого',
    image: `${import.meta.env.BASE_URL}src/assets/images/bay_range_rover_1797056247526.jpg`,
    imageAlt: 'Range Rover Autobiography SV в сборочном боксе KRONWERK рядом со стойкой пленок XPEL и SunTek',
    challenge:
      'Крупногабаритный флагманский внедорожник готовили к круглогодичной загородной эксплуатации и зимним трассам с активными реагентами.',
    solution:
      'Полная оклейка кузова пленкой SunTek Reaction 200 мкм с гидрофобным топ-коутом, бронирование лобового ClearPlex, керамика дисков и матовая защита светлой кожи Semi-Aniline.',
    outcome:
      'После 18 000 км зимнего пробега кузов сохранил ровный блеск без помутнений, а кремовый салон — исходный цвет без следов от джинсов.',
    projectContext: 'Пробег на приемке: 180 км · Консервация нового автомобиля',
    materials: [
      'SunTek Reaction PPF (200 мкм)',
      'ClearPlex Windshield Protection',
      'LeTech Leather Protection Cream',
      'Aquapel Professional Glass Sealant',
    ],
    panelReadings: [
      { panel: 'Капот (алюминий)', beforeMicrons: 149, afterMicrons: 146, filmMicrons: 200 },
      { panel: 'Передние крылья', beforeMicrons: 146, afterMicrons: 144, filmMicrons: 200 },
      { panel: 'Передние двери', beforeMicrons: 152, afterMicrons: 149, filmMicrons: 200 },
      { panel: 'Задние двери', beforeMicrons: 150, afterMicrons: 147, filmMicrons: 200 },
      { panel: 'Крыша и стойки', beforeMicrons: 141, afterMicrons: 139, filmMicrons: 200 },
      { panel: 'Нижняя створка багажника', beforeMicrons: 147, afterMicrons: 145, filmMicrons: 200 },
    ],
  },
];
