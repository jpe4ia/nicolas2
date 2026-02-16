'use client';

import { Equipment, Case, CATEGORY_LABELS, CATEGORY_ICONS, STATUS_LABELS, STATUS_COLORS, CASE_COLORS } from '@/types';
import { Calendar, Tag, Edit2, Trash2, ArrowRight } from 'lucide-react';

interface EquipmentCardProps {
  equipment: Equipment;
  caseData?: Case | null;
  onEdit: (equipment: Equipment) => void;
  onDelete: (id: string) => void;
  onAssignCase?: (equipment: Equipment) => void;
}

export default function EquipmentCard({ equipment, caseData, onEdit, onDelete, onAssignCase }: EquipmentCardProps) {
  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return 'Non définie';
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const isCalibrationDue = equipment.nextCalibrationDate && 
    new Date(equipment.nextCalibrationDate) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  return (
    <div className="group bg-metro-card border border-metro-border rounded-xl p-5 card-hover relative overflow-hidden">
      {/* Gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-500 opacity-0 group-hover:opacity-100 transition-opacity" />
      
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 border border-primary-500/30 flex items-center justify-center text-2xl">
            {CATEGORY_ICONS[equipment.category]}
          </div>
          <div>
            <h3 className="font-semibold text-white group-hover:text-primary-400 transition-colors">
              {equipment.name}
            </h3>
            <p className="text-sm text-gray-400">{equipment.brand} {equipment.model}</p>
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(equipment)}
            className="p-2 rounded-lg text-gray-400 hover:text-primary-400 hover:bg-primary-500/10 transition-all"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(equipment.id)}
            className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="space-y-3">
        {/* Serial & Category */}
        <div className="flex items-center gap-2 text-sm">
          <Tag className="w-4 h-4 text-gray-500" />
          <span className="text-gray-400">N° Série:</span>
          <span className="font-mono text-gray-300">{equipment.serialNumber}</span>
        </div>

        {/* Category badge */}
        <div className="flex flex-wrap gap-2">
          <span className="px-2.5 py-1 rounded-lg bg-primary-500/10 text-primary-400 text-xs font-medium border border-primary-500/20">
            {CATEGORY_LABELS[equipment.category]}
          </span>
          <span className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${STATUS_COLORS[equipment.status]}`}>
            {STATUS_LABELS[equipment.status]}
          </span>
        </div>

        {/* Calibration dates */}
        <div className="flex items-center gap-2 text-sm">
          <Calendar className={`w-4 h-4 ${isCalibrationDue ? 'text-amber-400' : 'text-gray-500'}`} />
          <span className="text-gray-400">Prochaine calibration:</span>
          <span className={`font-medium ${isCalibrationDue ? 'text-amber-400' : 'text-gray-300'}`}>
            {formatDate(equipment.nextCalibrationDate)}
          </span>
        </div>

        {/* Case assignment */}
        {caseData ? (
          <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${CASE_COLORS[caseData.color].bg} border ${CASE_COLORS[caseData.color].border}`}>
            <span className={`text-sm font-medium ${CASE_COLORS[caseData.color].text}`}>
              📦 {caseData.name}
            </span>
            <span className="text-xs text-gray-400">({caseData.code})</span>
          </div>
        ) : onAssignCase && (
          <button
            onClick={() => onAssignCase(equipment)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-500/10 border border-dashed border-gray-500/30 text-gray-400 hover:text-primary-400 hover:border-primary-500/30 hover:bg-primary-500/10 transition-all w-full text-sm"
          >
            <span>Assigner à une valise</span>
            <ArrowRight className="w-4 h-4 ml-auto" />
          </button>
        )}
      </div>
    </div>
  );
}
