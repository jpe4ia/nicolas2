'use client';

import { Case, Equipment, CASE_COLORS } from '@/types';
import { MapPin, Edit2, Trash2, Package, ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface CaseCardProps {
  caseData: Case;
  equipmentCount: number;
  onEdit: (caseData: Case) => void;
  onDelete: (id: string) => void;
}

export default function CaseCard({ caseData, equipmentCount, onEdit, onDelete }: CaseCardProps) {
  const colors = CASE_COLORS[caseData.color];

  return (
    <div className={`group bg-metro-card border ${colors.border} rounded-xl p-5 card-hover relative overflow-hidden`}>
      {/* Color indicator */}
      <div className={`absolute top-0 left-0 right-0 h-1 ${colors.bg.replace('/20', '')}`} />
      
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-14 h-14 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center`}>
            <Package className={`w-7 h-7 ${colors.text}`} />
          </div>
          <div>
            <h3 className={`font-semibold ${colors.text} text-lg`}>
              {caseData.name}
            </h3>
            <p className="font-mono text-sm text-gray-400">{caseData.code}</p>
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(caseData)}
            className="p-2 rounded-lg text-gray-400 hover:text-primary-400 hover:bg-primary-500/10 transition-all"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(caseData.id)}
            className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Description */}
      {caseData.description && (
        <p className="text-sm text-gray-400 mb-4 line-clamp-2">
          {caseData.description}
        </p>
      )}

      {/* Info */}
      <div className="space-y-3">
        {/* Location */}
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="w-4 h-4 text-gray-500" />
          <span className="text-gray-400">Emplacement:</span>
          <span className="text-gray-300">{caseData.location || 'Non défini'}</span>
        </div>

        {/* Equipment count */}
        <div className={`flex items-center justify-between px-4 py-3 rounded-xl ${colors.bg} border ${colors.border}`}>
          <div className="flex items-center gap-2">
            <span className={`text-2xl font-bold ${colors.text}`}>{equipmentCount}</span>
            <span className="text-gray-400 text-sm">équipement{equipmentCount > 1 ? 's' : ''}</span>
          </div>
          <Link 
            href={`/valises/${caseData.id}`}
            className={`flex items-center gap-1 text-sm font-medium ${colors.text} hover:underline`}
          >
            Voir le contenu
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
