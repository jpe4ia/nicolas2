'use client';

import { useState, useEffect } from 'react';
import { Case, CaseColor, CASE_COLORS } from '@/types';
import { v4 as uuidv4 } from 'uuid';

interface CaseFormProps {
  caseData?: Case | null;
  onSubmit: (caseData: Case) => void;
  onCancel: () => void;
}

export default function CaseForm({ caseData, onSubmit, onCancel }: CaseFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    color: 'blue' as CaseColor,
    location: '',
  });

  useEffect(() => {
    if (caseData) {
      setFormData({
        name: caseData.name,
        code: caseData.code,
        description: caseData.description,
        color: caseData.color,
        location: caseData.location,
      });
    }
  }, [caseData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date().toISOString();
    const newCase: Case = {
      id: caseData?.id || uuidv4(),
      name: formData.name,
      code: formData.code,
      description: formData.description,
      color: formData.color,
      location: formData.location,
      createdAt: caseData?.createdAt || now,
      updatedAt: now,
    };
    onSubmit(newCase);
  };

  const inputClass = "w-full px-4 py-2.5 bg-metro-darker border border-metro-border rounded-lg text-white placeholder-gray-500 focus:border-primary-500 transition-colors";
  const labelClass = "block text-sm font-medium text-gray-300 mb-1.5";

  const colorOptions: CaseColor[] = ['blue', 'green', 'red', 'yellow', 'purple', 'orange', 'gray'];

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Nom & Code */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Nom de la valise *</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={inputClass}
            placeholder="Ex: Valise Dimensionnel"
            required
          />
        </div>
        <div>
          <label className={labelClass}>Code *</label>
          <input
            type="text"
            value={formData.code}
            onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
            className={inputClass}
            placeholder="Ex: VAL-001"
            required
          />
        </div>
      </div>

      {/* Couleur */}
      <div>
        <label className={labelClass}>Couleur d'identification</label>
        <div className="flex items-center gap-3 mt-2">
          {colorOptions.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => setFormData({ ...formData, color })}
              className={`w-10 h-10 rounded-xl ${CASE_COLORS[color].bg} border-2 ${
                formData.color === color 
                  ? `${CASE_COLORS[color].border.replace('border-', 'border-')} ring-2 ring-offset-2 ring-offset-metro-card ring-primary-500` 
                  : 'border-transparent'
              } transition-all hover:scale-110`}
            />
          ))}
        </div>
      </div>

      {/* Emplacement */}
      <div>
        <label className={labelClass}>Emplacement / Localisation</label>
        <input
          type="text"
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          className={inputClass}
          placeholder="Ex: Armoire A2, Laboratoire"
        />
      </div>

      {/* Description */}
      <div>
        <label className={labelClass}>Description</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className={`${inputClass} resize-none`}
          rows={3}
          placeholder="Description du contenu ou usage de la valise..."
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
          {caseData ? 'Mettre à jour' : 'Créer la valise'}
        </button>
      </div>
    </form>
  );
}
