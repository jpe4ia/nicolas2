'use client';

import { useState, useEffect } from 'react';
import { Equipment, Case, EquipmentCategory, EquipmentStatus, CATEGORY_LABELS, STATUS_LABELS } from '@/types';
import { v4 as uuidv4 } from 'uuid';

interface EquipmentFormProps {
  equipment?: Equipment | null;
  cases: Case[];
  onSubmit: (equipment: Equipment) => void;
  onCancel: () => void;
}

export default function EquipmentForm({ equipment, cases, onSubmit, onCancel }: EquipmentFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    model: '',
    serialNumber: '',
    category: 'autre' as EquipmentCategory,
    calibrationDate: '',
    nextCalibrationDate: '',
    status: 'operationnel' as EquipmentStatus,
    caseId: '',
    notes: '',
  });

  useEffect(() => {
    if (equipment) {
      setFormData({
        name: equipment.name,
        brand: equipment.brand,
        model: equipment.model,
        serialNumber: equipment.serialNumber,
        category: equipment.category,
        calibrationDate: equipment.calibrationDate?.split('T')[0] || '',
        nextCalibrationDate: equipment.nextCalibrationDate?.split('T')[0] || '',
        status: equipment.status,
        caseId: equipment.caseId || '',
        notes: equipment.notes,
      });
    }
  }, [equipment]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date().toISOString();
    const newEquipment: Equipment = {
      id: equipment?.id || uuidv4(),
      name: formData.name,
      brand: formData.brand,
      model: formData.model,
      serialNumber: formData.serialNumber,
      category: formData.category,
      calibrationDate: formData.calibrationDate || null,
      nextCalibrationDate: formData.nextCalibrationDate || null,
      status: formData.status,
      caseId: formData.caseId || null,
      notes: formData.notes,
      createdAt: equipment?.createdAt || now,
      updatedAt: now,
    };
    onSubmit(newEquipment);
  };

  const inputClass = "w-full px-4 py-2.5 bg-metro-darker border border-metro-border rounded-lg text-white placeholder-gray-500 focus:border-primary-500 transition-colors";
  const labelClass = "block text-sm font-medium text-gray-300 mb-1.5";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Nom & Marque */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Nom de l'équipement *</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={inputClass}
            placeholder="Ex: Pied à coulisse numérique"
            required
          />
        </div>
        <div>
          <label className={labelClass}>Marque</label>
          <input
            type="text"
            value={formData.brand}
            onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
            className={inputClass}
            placeholder="Ex: Mitutoyo"
          />
        </div>
      </div>

      {/* Modèle & N° Série */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Modèle</label>
          <input
            type="text"
            value={formData.model}
            onChange={(e) => setFormData({ ...formData, model: e.target.value })}
            className={inputClass}
            placeholder="Ex: CD-6 CSX"
          />
        </div>
        <div>
          <label className={labelClass}>Numéro de série *</label>
          <input
            type="text"
            value={formData.serialNumber}
            onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
            className={inputClass}
            placeholder="Ex: SN-123456"
            required
          />
        </div>
      </div>

      {/* Catégorie & Statut */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Catégorie *</label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value as EquipmentCategory })}
            className={inputClass}
            required
          >
            {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Statut *</label>
          <select
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value as EquipmentStatus })}
            className={inputClass}
            required
          >
            {Object.entries(STATUS_LABELS).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Dates de calibration */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Date de dernière calibration</label>
          <input
            type="date"
            value={formData.calibrationDate}
            onChange={(e) => setFormData({ ...formData, calibrationDate: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Prochaine calibration</label>
          <input
            type="date"
            value={formData.nextCalibrationDate}
            onChange={(e) => setFormData({ ...formData, nextCalibrationDate: e.target.value })}
            className={inputClass}
          />
        </div>
      </div>

      {/* Valise */}
      <div>
        <label className={labelClass}>Valise assignée</label>
        <select
          value={formData.caseId}
          onChange={(e) => setFormData({ ...formData, caseId: e.target.value })}
          className={inputClass}
        >
          <option value="">-- Aucune valise --</option>
          {cases.map((c) => (
            <option key={c.id} value={c.id}>{c.name} ({c.code})</option>
          ))}
        </select>
      </div>

      {/* Notes */}
      <div>
        <label className={labelClass}>Notes</label>
        <textarea
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          className={`${inputClass} resize-none`}
          rows={3}
          placeholder="Informations supplémentaires..."
        />
      </div>

      {/* Buttons */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-metro-border">
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all"
        >
          Annuler
        </button>
        <button
          type="submit"
          className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 transition-all"
        >
          {equipment ? 'Mettre à jour' : 'Ajouter l\'équipement'}
        </button>
      </div>
    </form>
  );
}
