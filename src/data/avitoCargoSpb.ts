export type TopListing = {
  rank: number;
  title: string;
  performer: string;
  district: string;
  serviceType: string;
  priceHour: number;
  priceOrder: number;
  rating: number;
  reviews: number;
  views: number;
  contactConversion: number;
  hasVehiclePhoto: boolean;
  hasUtp: boolean;
  highPositionReason: string;
  whyTop: string;
  strengths: string[];
  weaknesses: string[];
  copyStrategy: string;
};

export type Performer = {
  name: string;
  rating: number;
  reviews: number;
  avgPrice: number;
  specialization: string;
  utp: string;
  sampleText: string;
  successReason: string;
};

export const topListings: TopListing[] = [
  {
    rank: 1,
    title: "Грузоперевозки Газель 24/7, грузчики, переезды СПб",
    performer: "Переезд-Сервис 812",
    district: "Московский",
    serviceType: "Квартирный переезд",
    priceHour: 1450,
    priceOrder: 6200,
    rating: 4.9,
    reviews: 386,
    views: 12400,
    contactConversion: 8.7,
    hasVehiclePhoto: true,
    hasUtp: true,
    highPositionReason: "Высокий рейтинг, много отзывов, понятная цена и круглосуточная подача.",
    whyTop: "Объявление закрывает частый запрос: машина, грузчики и переезд под ключ в одном предложении.",
    strengths: ["Фото машины и бригады", "Цена указана в заголовке", "Работа без выходных", "Много социальных доказательств"],
    weaknesses: ["Описание перегружено услугами", "Нет отдельного тарифа для области"],
    copyStrategy: "Использовать связку: Газель + грузчики + 24/7 + прозрачная цена.",
  },
  {
    rank: 2,
    title: "Газель с грузчиками, доставка мебели и техники сегодня",
    performer: "ГрузТакси Север",
    district: "Приморский",
    serviceType: "Доставка мебели",
    priceHour: 1300,
    priceOrder: 5400,
    rating: 4.8,
    reviews: 274,
    views: 10850,
    contactConversion: 7.9,
    hasVehiclePhoto: true,
    hasUtp: true,
    highPositionReason: "Сильная формулировка срочности и высокий спрос в Приморском районе.",
    whyTop: "Чётко обещает подачу сегодня и решает боль доставки крупногабаритной мебели.",
    strengths: ["Срочная подача", "Фокус на мебели и технике", "Понятные фото кузова", "Высокая конверсия"],
    weaknesses: ["Мало деталей про упаковку", "Нет блока про безнал"],
    copyStrategy: "Вынести срочность в первые слова заголовка и показать вместимость кузова.",
  },
  {
    rank: 3,
    title: "Квартирный переезд под ключ: упаковка, грузчики, Газель",
    performer: "Деликатный Переезд",
    district: "Центральный",
    serviceType: "Переезд под ключ",
    priceHour: 1800,
    priceOrder: 9800,
    rating: 5.0,
    reviews: 148,
    views: 9320,
    contactConversion: 8.3,
    hasVehiclePhoto: true,
    hasUtp: true,
    highPositionReason: "Премиальный сегмент, сильное УТП аккуратной перевозки и высокий рейтинг.",
    whyTop: "Попадает в запросы с высокой готовностью купить: переезд под ключ и упаковка.",
    strengths: ["Премиальная подача", "Упаковка включена", "Акцент на аккуратность", "Рейтинг 5.0"],
    weaknesses: ["Цена выше рынка", "Меньше отзывов, чем у лидера"],
    copyStrategy: "Для дорогих услуг продавать не часы, а снижение риска повреждений.",
  },
  {
    rank: 4,
    title: "Грузчики и Газель недорого, перевозки по СПб и ЛО",
    performer: "Газель Эконом",
    district: "Невский",
    serviceType: "Газель",
    priceHour: 1050,
    priceOrder: 3900,
    rating: 4.7,
    reviews: 219,
    views: 8750,
    contactConversion: 6.4,
    hasVehiclePhoto: true,
    hasUtp: true,
    highPositionReason: "Низкая цена, частый районный спрос и широкий охват СПб + ЛО.",
    whyTop: "Работает на эконом-сегмент и собирает много просмотров за счёт цены.",
    strengths: ["Цена ниже среднего", "Упоминание области", "Быстро читаемый заголовок"],
    weaknesses: ["Меньше доверия из-за слова недорого", "Слабое описание гарантий"],
    copyStrategy: "Можно использовать эконом-тариф, но добавить гарантии и аккуратность.",
  },
  {
    rank: 5,
    title: "Перевозка холодильника, дивана, шкафа. Оплата картой",
    performer: "Мебельный Маршрут",
    district: "Калининский",
    serviceType: "Доставка мебели",
    priceHour: 1250,
    priceOrder: 4700,
    rating: 4.8,
    reviews: 196,
    views: 8040,
    contactConversion: 7.1,
    hasVehiclePhoto: true,
    hasUtp: true,
    highPositionReason: "Узкая специализация под популярные предметы и безналичная оплата.",
    whyTop: "Заголовок совпадает с конкретными бытовыми запросами пользователей.",
    strengths: ["Предметная конкретика", "Оплата картой", "Понятная специализация"],
    weaknesses: ["Не раскрыта срочная подача", "Нет тарифа за подъём"],
    copyStrategy: "Добавить в заголовок популярные предметы: диван, холодильник, шкаф.",
  },
  {
    rank: 6,
    title: "Грузоперевозки по СПб, газель 4 метра, грузчики",
    performer: "Линия Переезда",
    district: "Выборгский",
    serviceType: "Грузоперевозки",
    priceHour: 1350,
    priceOrder: 5600,
    rating: 4.8,
    reviews: 241,
    views: 7720,
    contactConversion: 6.9,
    hasVehiclePhoto: true,
    hasUtp: false,
    highPositionReason: "Хорошая техническая конкретика по машине и стабильные отзывы.",
    whyTop: "Пользователь сразу понимает размер кузова и наличие грузчиков.",
    strengths: ["Указана длина кузова", "Много отзывов", "Релевантность базовым запросам"],
    weaknesses: ["УТП не выделено", "Описание похоже на конкурентов"],
    copyStrategy: "Сохранять техническую конкретику, но добавить уникальное обещание.",
  },
];

export const performers: Performer[] = [
  {
    name: "Переезд-Сервис 812",
    rating: 4.9,
    reviews: 386,
    avgPrice: 6200,
    specialization: "Квартирные переезды и грузчики",
    utp: "Подача от 30 минут, фиксируем цену до начала работ.",
    sampleText: "Аккуратно перевезём квартиру, офис или мебель. Газель, 2-4 грузчика, упаковка, работа 24/7.",
    successReason: "Сочетает массовый спрос, прозрачную цену, отзывы и доверительные фото.",
  },
  {
    name: "Деликатный Переезд",
    rating: 5.0,
    reviews: 148,
    avgPrice: 9800,
    specialization: "Переезд под ключ",
    utp: "Упаковка, разборка мебели и материальная ответственность.",
    sampleText: "Берём на себя упаковку, разборку, перевозку и расстановку вещей в новой квартире.",
    successReason: "Продаёт спокойствие и снижение риска, поэтому удерживает премиальную цену.",
  },
  {
    name: "ГрузТакси Север",
    rating: 4.8,
    reviews: 274,
    avgPrice: 5400,
    specialization: "Срочная доставка мебели и техники",
    utp: "Свободные машины по северу города каждый день.",
    sampleText: "Заберём диван, шкаф, холодильник или технику сегодня. Работаем с магазинами и частными заказами.",
    successReason: "Сильная районная релевантность и акцент на срочность.",
  },
  {
    name: "Мебельный Маршрут",
    rating: 4.8,
    reviews: 196,
    avgPrice: 4700,
    specialization: "Доставка мебели",
    utp: "Безналичная оплата, аккуратная погрузка, защита углов.",
    sampleText: "Перевозим мебель без повреждений: плёнка, ремни, чистый кузов, оплата картой.",
    successReason: "Попадает в конкретные запросы и снимает страх повреждений.",
  },
];

export const pricingByHour = [
  { range: "900-1100", listings: 34 },
  { range: "1100-1300", listings: 58 },
  { range: "1300-1500", listings: 74 },
  { range: "1500-1800", listings: 46 },
  { range: "1800+", listings: 22 },
];

export const pricesByDistrict = [
  { district: "Приморский", price: 1380, demand: 86, competition: 78 },
  { district: "Московский", price: 1450, demand: 82, competition: 81 },
  { district: "Невский", price: 1190, demand: 75, competition: 72 },
  { district: "Калининский", price: 1260, demand: 69, competition: 63 },
  { district: "Выборгский", price: 1320, demand: 71, competition: 67 },
  { district: "Центральный", price: 1720, demand: 66, competition: 54 },
  { district: "Фрунзенский", price: 1180, demand: 61, competition: 49 },
  { district: "Красносельский", price: 1220, demand: 57, competition: 41 },
];

export const priceByService = [
  { service: "Газель", price: 1250 },
  { service: "Грузчики", price: 900 },
  { service: "Доставка мебели", price: 1380 },
  { service: "Квартирный переезд", price: 1580 },
  { service: "Переезд под ключ", price: 2150 },
];

export const priceByRating = [
  { rating: 4.2, price: 1050 },
  { rating: 4.4, price: 1120 },
  { rating: 4.6, price: 1240 },
  { rating: 4.7, price: 1320 },
  { rating: 4.8, price: 1450 },
  { rating: 4.9, price: 1640 },
  { rating: 5.0, price: 1880 },
];

export const privateVsCompany = [
  { type: "Частник", avgPrice: 1180, conversion: 6.1, listings: 148 },
  { type: "Компания", avgPrice: 1560, conversion: 7.8, listings: 96 },
];

export const priceSegments = [
  { segment: "Эконом", min: 900, avg: 1100, max: 1250 },
  { segment: "Стандарт", min: 1250, avg: 1450, max: 1650 },
  { segment: "Бизнес", min: 1700, avg: 1950, max: 2300 },
  { segment: "Срочная подача", min: 1500, avg: 1850, max: 2400 },
  { segment: "Переезд под ключ", min: 2000, avg: 2600, max: 3400 },
];

export const marketInsights = {
  competitiveDistricts: ["Московский", "Приморский", "Невский"],
  highDemandDistricts: ["Приморский", "Московский", "Калининский", "Выборгский"],
  undervaluedDistricts: ["Красносельский", "Фрунзенский", "Кировский"],
  popularPhrases: ["Газель с грузчиками", "переезд под ключ", "доставка мебели сегодня", "аккуратная перевозка", "24/7"],
  commonUtps: ["Подача от 30 минут", "фиксированная цена", "безналичная оплата", "упаковка", "работа без выходных"],
  weakSpots: ["нет фото машины", "непонятная цена", "нет отзывов в первом экране", "слишком общий заголовок", "не указаны районы"],
  seasonality: [
    { month: "Янв", demand: 62 },
    { month: "Фев", demand: 59 },
    { month: "Мар", demand: 68 },
    { month: "Апр", demand: 76 },
    { month: "Май", demand: 83 },
    { month: "Июн", demand: 91 },
    { month: "Июл", demand: 88 },
    { month: "Авг", demand: 93 },
    { month: "Сен", demand: 86 },
    { month: "Окт", demand: 79 },
    { month: "Ноя", demand: 72 },
    { month: "Дек", demand: 81 },
  ],
  forecast30d: [
    { period: "1-7 дней", demand: 78 },
    { period: "8-14 дней", demand: 82 },
    { period: "15-21 день", demand: 86 },
    { period: "22-30 дней", demand: 89 },
  ],
};

export const topAdvantages = [
  { name: "Фото автомобиля", value: 92 },
  { name: "Понятная цена", value: 88 },
  { name: "Грузчики", value: 84 },
  { name: "Работа без выходных", value: 76 },
  { name: "Быстрая подача", value: 72 },
  { name: "Упаковка", value: 58 },
  { name: "Безналичная оплата", value: 54 },
  { name: "Аккуратная перевозка", value: 81 },
  { name: "Отзывы 4.8+", value: 79 },
];

export const kpi = {
  totalListings: 1240,
  avgPriceHour: 1370,
  avgPriceOrder: 5850,
  medianPrice: 1350,
  avgRating: 4.74,
  loadersShare: 68,
  vehiclePhotoShare: 61,
  avgViews: 1860,
  districtCompetition: 74,
  marketAttractiveness: 82,
};
