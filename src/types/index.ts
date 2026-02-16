export interface Equipment {
  id: string;
  name: string;
  brand: string;
  model: string;
  serialNumber: string;
  category: EquipmentCategory;
  calibrationDate: string | null;
  nextCalibrationDate: string | null;
  status: EquipmentStatus;
  caseId: string | null;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface Case {
  id: string;
  name: string;
  code: string;
  description: string;
  color: CaseColor;
  location: string;
  createdAt: string;
  updatedAt: string;
}

export type EquipmentCategory = 
  | 'dimensionnel'
  | 'pression'
  | 'temperature'
  | 'electrique'
  | 'masse'
  | 'debit'
  | 'autre';

export type EquipmentStatus = 
  | 'operationnel'
  | 'en_calibration'
  | 'hors_service'
  | 'en_reparation';

export type CaseColor = 
  | 'blue'
  | 'green'
  | 'red'
  | 'yellow'
  | 'purple'
  | 'orange'
  | 'gray';

export const CATEGORY_LABELS: Record<EquipmentCategory, string> = {
  dimensionnel: 'Dimensionnel',
  pression: 'Pression',
  temperature: 'Température',
  electrique: 'Électrique',
  masse: 'Masse',
  debit: 'Débit',
  autre: 'Autre',
};

export const STATUS_LABELS: Record<EquipmentStatus, string> = {
  operationnel: 'Opérationnel',
  en_calibration: 'En calibration',
  hors_service: 'Hors service',
  en_reparation: 'En réparation',
};

export const STATUS_COLORS: Record<EquipmentStatus, string> = {
  operationnel: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  en_calibration: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  hors_service: 'bg-red-500/20 text-red-400 border-red-500/30',
  en_reparation: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
};

export const CASE_COLORS: Record<CaseColor, { bg: string; border: string; text: string }> = {
  blue: { bg: 'bg-blue-500/20', border: 'border-blue-500/50', text: 'text-blue-400' },
  green: { bg: 'bg-emerald-500/20', border: 'border-emerald-500/50', text: 'text-emerald-400' },
  red: { bg: 'bg-red-500/20', border: 'border-red-500/50', text: 'text-red-400' },
  yellow: { bg: 'bg-yellow-500/20', border: 'border-yellow-500/50', text: 'text-yellow-400' },
  purple: { bg: 'bg-purple-500/20', border: 'border-purple-500/50', text: 'text-purple-400' },
  orange: { bg: 'bg-orange-500/20', border: 'border-orange-500/50', text: 'text-orange-400' },
  gray: { bg: 'bg-gray-500/20', border: 'border-gray-500/50', text: 'text-gray-400' },
};

export const CATEGORY_ICONS: Record<EquipmentCategory, string> = {
  dimensionnel: '📏',
  pression: '⚡',
  temperature: '🌡️',
  electrique: '🔌',
  masse: '⚖️',
  debit: '💧',
  autre: '🔧',
};
