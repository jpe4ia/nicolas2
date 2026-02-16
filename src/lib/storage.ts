import { Equipment, Case } from '@/types';

const EQUIPMENT_KEY = 'metrologie_equipment';
const CASES_KEY = 'metrologie_cases';

export function getEquipment(): Equipment[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(EQUIPMENT_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveEquipment(equipment: Equipment[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(EQUIPMENT_KEY, JSON.stringify(equipment));
}

export function addEquipment(equipment: Equipment): Equipment[] {
  const current = getEquipment();
  const updated = [...current, equipment];
  saveEquipment(updated);
  return updated;
}

export function updateEquipment(id: string, updates: Partial<Equipment>): Equipment[] {
  const current = getEquipment();
  const updated = current.map(eq => 
    eq.id === id ? { ...eq, ...updates, updatedAt: new Date().toISOString() } : eq
  );
  saveEquipment(updated);
  return updated;
}

export function deleteEquipment(id: string): Equipment[] {
  const current = getEquipment();
  const updated = current.filter(eq => eq.id !== id);
  saveEquipment(updated);
  return updated;
}

export function getCases(): Case[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(CASES_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveCases(cases: Case[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(CASES_KEY, JSON.stringify(cases));
}

export function addCase(caseItem: Case): Case[] {
  const current = getCases();
  const updated = [...current, caseItem];
  saveCases(updated);
  return updated;
}

export function updateCase(id: string, updates: Partial<Case>): Case[] {
  const current = getCases();
  const updated = current.map(c => 
    c.id === id ? { ...c, ...updates, updatedAt: new Date().toISOString() } : c
  );
  saveCases(updated);
  return updated;
}

export function deleteCase(id: string): Case[] {
  const current = getCases();
  const updated = current.filter(c => c.id !== id);
  saveCases(updated);
  // Aussi dissocier le matériel de cette valise
  const equipment = getEquipment();
  const updatedEquipment = equipment.map(eq => 
    eq.caseId === id ? { ...eq, caseId: null } : eq
  );
  saveEquipment(updatedEquipment);
  return updated;
}

export function getEquipmentByCase(caseId: string): Equipment[] {
  const equipment = getEquipment();
  return equipment.filter(eq => eq.caseId === caseId);
}

export function getUnassignedEquipment(): Equipment[] {
  const equipment = getEquipment();
  return equipment.filter(eq => !eq.caseId);
}

export function assignEquipmentToCase(equipmentId: string, caseId: string | null): Equipment[] {
  return updateEquipment(equipmentId, { caseId });
}
