export type VehicleClassId = 'coupe' | 'sedan' | 'suv' | 'hypercar';

export type ProtectionPackageId =
  | 'risk_zone'
  | 'full_gloss'
  | 'full_stealth'
  | 'ceramic_only';

export type AddonModuleId =
  | 'wheels_ceramic'
  | 'glass_hydro'
  | 'windshield_armor'
  | 'interior_leather';

export type BodyZoneId =
  | 'frontBumper'
  | 'hood'
  | 'headlights'
  | 'fenders'
  | 'mirrors'
  | 'pillars'
  | 'doors'
  | 'roof'
  | 'rear';

export interface VehicleClassOption {
  id: VehicleClassId;
  label: string;
  examples: string;
  multiplier: number;
  surfaceAreaSqm: number;
}

export interface ProtectionPackageOption {
  id: ProtectionPackageId;
  label: string;
  shortDesc: string;
  basePrice: number;
  minDays: number;
  maxDays: number;
  warrantyYears: number;
  thicknessMicrons: number;
  filmSpec: string;
  coveredZones: BodyZoneId[];
}

export interface AddonModuleOption {
  id: AddonModuleId;
  label: string;
  detail: string;
  price: number;
  extraDays: number;
}

export const VEHICLE_CLASSES: VehicleClassOption[] = [
  {
    id: 'coupe',
    label: 'Спорткар / Купе',
    examples: 'Porsche 911, AMG GT, M4',
    multiplier: 1.0,
    surfaceAreaSqm: 14.5,
  },
  {
    id: 'sedan',
    label: 'Бизнес-седан',
    examples: 'Mercedes S-Class, BMW 7, Taycan',
    multiplier: 1.12,
    surfaceAreaSqm: 17.2,
  },
  {
    id: 'suv',
    label: 'Внедорожник / SUV',
    examples: 'Range Rover, Cayenne, G-Class',
    multiplier: 1.24,
    surfaceAreaSqm: 20.8,
  },
  {
    id: 'hypercar',
    label: 'Эксклюзив / Гиперкар',
    examples: 'Ferrari, Lamborghini, McLaren',
    multiplier: 1.42,
    surfaceAreaSqm: 15.6,
  },
];

export const PROTECTION_PACKAGES: ProtectionPackageOption[] = [
  {
    id: 'risk_zone',
    label: 'Ударная зона риска PPF',
    shortDesc: 'Бампер, капот, крылья, фары, зеркала и передние стойки под полиуретан',
    basePrice: 115000,
    minDays: 2,
    maxDays: 3,
    warrantyYears: 7,
    thicknessMicrons: 200,
    filmSpec: 'SunTek Reaction 200 мкм',
    coveredZones: ['frontBumper', 'hood', 'headlights', 'fenders', 'mirrors', 'pillars'],
  },
  {
    id: 'full_gloss',
    label: 'Полный кузов глянцевый PPF',
    shortDesc: 'Тотальная защита всех окрашенных элементов с подворотом и коррекцией лака',
    basePrice: 285000,
    minDays: 4,
    maxDays: 5,
    warrantyYears: 10,
    thicknessMicrons: 210,
    filmSpec: 'XPEL Ultimate Plus 210 мкм',
    coveredZones: [
      'frontBumper',
      'hood',
      'headlights',
      'fenders',
      'mirrors',
      'pillars',
      'doors',
      'roof',
      'rear',
    ],
  },
  {
    id: 'full_stealth',
    label: 'Полный кузов матовый Stealth PPF',
    shortDesc: 'Трансформация заводского глянца в благородный сатин с защитой от сколов',
    basePrice: 315000,
    minDays: 5,
    maxDays: 6,
    warrantyYears: 10,
    thicknessMicrons: 215,
    filmSpec: 'XPEL Stealth Satin 215 мкм',
    coveredZones: [
      'frontBumper',
      'hood',
      'headlights',
      'fenders',
      'mirrors',
      'pillars',
      'doors',
      'roof',
      'rear',
    ],
  },
  {
    id: 'ceramic_only',
    label: 'Коррекция + 3 слоя керамики SiC',
    shortDesc: 'Трехступенчатая полировка, запекание в ИК-камере и гидрофобный состав',
    basePrice: 82000,
    minDays: 2,
    maxDays: 3,
    warrantyYears: 3,
    thicknessMicrons: 12,
    filmSpec: 'Gtechniq Crystal Serum Ultra',
    coveredZones: ['hood', 'doors', 'roof', 'rear'],
  },
];

export const ADDON_MODULES: AddonModuleOption[] = [
  {
    id: 'wheels_ceramic',
    label: 'Керамика дисков и суппортов',
    detail: 'Термостойкий состав до 800 °C со снятием колес',
    price: 24000,
    extraDays: 0,
  },
  {
    id: 'glass_hydro',
    label: 'Антидождь на все остекление',
    detail: 'Срыв капель уже на 55 км/ч, ресурс 12 месяцев',
    price: 12000,
    extraDays: 0,
  },
  {
    id: 'windshield_armor',
    label: 'Бронирование лобового ClearPlex',
    detail: 'Защита триплекса от трещин и пескоструя',
    price: 38000,
    extraDays: 1,
  },
  {
    id: 'interior_leather',
    label: 'Консервация кожи и карбона',
    detail: 'Матовый крем с УФ-фильтром и защита накладок',
    price: 29000,
    extraDays: 1,
  },
];

export interface EstimateInput {
  vehicleClassId: VehicleClassId;
  packageId: ProtectionPackageId;
  addons: AddonModuleId[];
}

export interface EstimateResult {
  vehicleClass: VehicleClassOption;
  selectedPackage: ProtectionPackageOption;
  selectedAddons: AddonModuleOption[];
  baseAdjustedPrice: number;
  addonsTotal: number;
  totalPrice: number;
  minDays: number;
  maxDays: number;
  warrantyYears: number;
  thicknessMicrons: number;
  activeZones: BodyZoneId[];
}

export function calculateDetailingEstimate(input: EstimateInput): EstimateResult {
  const vehicleClass =
    VEHICLE_CLASSES.find((item) => item.id === input.vehicleClassId) ?? VEHICLE_CLASSES[0];
  const selectedPackage =
    PROTECTION_PACKAGES.find((item) => item.id === input.packageId) ?? PROTECTION_PACKAGES[0];

  const uniqueAddons = Array.from(new Set(input.addons));
  const selectedAddons = ADDON_MODULES.filter((addon) => uniqueAddons.includes(addon.id));

  const baseAdjustedPrice = Math.round((selectedPackage.basePrice * vehicleClass.multiplier) / 1000) * 1000;
  const addonsTotal = selectedAddons.reduce((sum, addon) => sum + addon.price, 0);
  const extraDays = selectedAddons.reduce((sum, addon) => sum + addon.extraDays, 0);

  return {
    vehicleClass,
    selectedPackage,
    selectedAddons,
    baseAdjustedPrice,
    addonsTotal,
    totalPrice: baseAdjustedPrice + addonsTotal,
    minDays: selectedPackage.minDays + (extraDays > 0 ? 1 : 0),
    maxDays: selectedPackage.maxDays + extraDays,
    warrantyYears: selectedPackage.warrantyYears,
    thicknessMicrons: selectedPackage.thicknessMicrons,
    activeZones: selectedPackage.coveredZones,
  };
}

export function formatRub(amount: number): string {
  return `${new Intl.NumberFormat('ru-RU').format(amount)} ₽`;
}

export function formatDaysRange(minDays: number, maxDays: number): string {
  if (minDays === maxDays) {
    return `${minDays} дн.`;
  }
  return `${minDays}–${maxDays} дн.`;
}

export function formatWarrantyYears(years: number): string {
  const mod10 = years % 10;
  const mod100 = years % 100;
  if (mod10 === 1 && mod100 !== 11) {
    return `${years} год`;
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${years} года`;
  }
  return `${years} лет`;
}

export interface BookingFormValues {
  name: string;
  phone: string;
  carModel: string;
  preferredDate: string;
  notes: string;
}

export interface BookingFormErrors {
  name?: string;
  phone?: string;
  carModel?: string;
  preferredDate?: string;
}

export function validateBookingForm(values: BookingFormValues): BookingFormErrors {
  const errors: BookingFormErrors = {};

  const trimmedName = values.name.trim();
  if (trimmedName.length < 2) {
    errors.name = 'Укажите ваше имя (минимум 2 символа)';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Введите корректный номер телефона для связи';
  }

  const trimmedCar = values.carModel.trim();
  if (trimmedCar.length < 2) {
    errors.carModel = 'Укажите марку и модель автомобиля';
  }

  if (values.preferredDate) {
    const selected = new Date(values.preferredDate);
    if (Number.isNaN(selected.getTime())) {
      errors.preferredDate = 'Выберите корректную дату заезда';
    }
  }

  return errors;
}

export function generateBookingReference(dateStr: string): string {
  const cleanDigits = dateStr.replace(/\D/g, '').slice(-4) || '0911';
  return `KW-2026-${cleanDigits}`;
}
