'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Modal from '@/components/Modal';
import EquipmentCard from '@/components/EquipmentCard';
import EquipmentForm from '@/components/EquipmentForm';
import { getCases, getEquipment, getEquipmentByCase, getUnassignedEquipment, assignEquipmentToCase, updateEquipment, deleteEquipment, addEquipment } from '@/lib/storage';
import { Case, Equipment, CASE_COLORS } from '@/types';
import { ArrowLeft, Plus, Package, MapPin, Calendar, Edit2, Trash2, PackagePlus } from 'lucide-react';
import Link from 'next/link';

export default function CaseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const caseId = params.id as string;

  const [caseData, setCaseData] = useState<Case | null>(null);
  const [caseEquipment, setCaseEquipment] = useState<Equipment[]>([]);
  const [unassignedEquipment, setUnassignedEquipment] = useState<Equipment[]>([]);
  const [allCases, setAllCases] = useState<Case[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isNewEquipmentModalOpen, setIsNewEquipmentModalOpen] = useState(false);
  const [editingEquipment, setEditingEquipment] = useState<Equipment | null>(null);

  useEffect(() => {
    const cases = getCases();
    const foundCase = cases.find(c => c.id === caseId);
    if (!foundCase) {
      router.push('/valises');
      return;
    }
    setCaseData(foundCase);
    setCaseEquipment(getEquipmentByCase(caseId));
    setUnassignedEquipment(getUnassignedEquipment());
    setAllCases(cases);
    setIsLoaded(true);
  }, [caseId, router]);

  const refreshData = () => {
    setCaseEquipment(getEquipmentByCase(caseId));
    setUnassignedEquipment(getUnassignedEquipment());
  };

  const handleAddExisting = (equipmentId: string) => {
    assignEquipmentToCase(equipmentId, caseId);
    refreshData();
    setIsAddModalOpen(false);
  };

  const handleRemoveFromCase = (equipmentId: string) => {
    if (confirm('Retirer cet équipement de la valise ?')) {
      assignEquipmentToCase(equipmentId, null);
      refreshData();
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet équipement ?')) {
      deleteEquipment(id);
      refreshData();
    }
  };

  const handleEdit = (eq: Equipment) => {
    setEditingEquipment(eq);
    setIsNewEquipmentModalOpen(true);
  };

  const handleSubmitNewEquipment = (eq: Equipment) => {
    if (editingEquipment) {
      updateEquipment(eq.id, eq);
    } else {
      addEquipment({ ...eq, caseId });
    }
    refreshData();
    setIsNewEquipmentModalOpen(false);
    setEditingEquipment(null);
  };

  if (!isLoaded || !caseData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  const colors = CASE_COLORS[caseData.color];

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back button */}
        <Link
          href="/valises"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour aux valises
        </Link>

        {/* Case Header */}
        <div className={`${colors.bg} border ${colors.border} rounded-2xl p-6 mb-8 animate-fade-in`}>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center`}>
                <Package className={`w-8 h-8 ${colors.text}`} />
              </div>
              <div>
                <h1 className={`text-2xl font-bold ${colors.text}`}>{caseData.name}</h1>
                <p className="font-mono text-gray-400">{caseData.code}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-sm">
              {caseData.location && (
                <div className="flex items-center gap-2 text-gray-300">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  {caseData.location}
                </div>
              )}
              <div className="flex items-center gap-2 text-gray-300">
                <Calendar className="w-4 h-4 text-gray-500" />
                Créée le {new Date(caseData.createdAt).toLocaleDateString('fr-FR')}
              </div>
            </div>
          </div>

          {caseData.description && (
            <p className="text-gray-300 mt-4 pt-4 border-t border-white/10">
              {caseData.description}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3 mb-6 animate-slide-up">
          <button
            onClick={() => {
              setEditingEquipment(null);
              setIsNewEquipmentModalOpen(true);
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 transition-all"
          >
            <Plus className="w-4 h-4" />
            Nouvel équipement
          </button>
          
          {unassignedEquipment.length > 0 && (
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-metro-card border border-metro-border text-gray-300 hover:text-white hover:border-primary-500/50 transition-all"
            >
              <PackagePlus className="w-4 h-4" />
              Ajouter existant ({unassignedEquipment.length})
            </button>
          )}
        </div>

        {/* Equipment count */}
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-white">
            Contenu de la valise
            <span className="ml-2 text-gray-400 font-normal">
              ({caseEquipment.length} équipement{caseEquipment.length > 1 ? 's' : ''})
            </span>
          </h2>
        </div>

        {/* Equipment Grid */}
        {caseEquipment.length === 0 ? (
          <div className="text-center py-16 bg-metro-card border border-metro-border rounded-xl animate-fade-in">
            <Package className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">Valise vide</h3>
            <p className="text-gray-400 mb-6">
              Ajoutez des équipements à cette valise
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => setIsNewEquipmentModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-500/20 text-primary-400 hover:bg-primary-500/30 transition-all"
              >
                <Plus className="w-4 h-4" />
                Créer un équipement
              </button>
              {unassignedEquipment.length > 0 && (
                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-accent-500/20 text-accent-400 hover:bg-accent-500/30 transition-all"
                >
                  <PackagePlus className="w-4 h-4" />
                  Ajouter existant
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {caseEquipment.map((eq, index) => (
              <div
                key={eq.id}
                className="animate-slide-up relative group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <EquipmentCard
                  equipment={eq}
                  caseData={caseData}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
                {/* Remove from case button */}
                <button
                  onClick={() => handleRemoveFromCase(eq.id)}
                  className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-red-500/20 border border-red-500/30 text-red-400 flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-red-500/30 transition-all"
                  title="Retirer de la valise"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Modal: Ajouter équipement existant */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Ajouter un équipement existant"
        size="md"
      >
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {unassignedEquipment.length === 0 ? (
            <p className="text-center text-gray-400 py-8">
              Tous les équipements sont déjà assignés à des valises.
            </p>
          ) : (
            unassignedEquipment.map((eq) => (
              <button
                key={eq.id}
                onClick={() => handleAddExisting(eq.id)}
                className="w-full p-4 rounded-xl bg-metro-darker border border-metro-border hover:border-primary-500/50 transition-all text-left flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center text-xl">
                  📦
                </div>
                <div className="flex-1">
                  <div className="text-white font-medium">{eq.name}</div>
                  <div className="text-sm text-gray-400">
                    {eq.brand} {eq.model} • {eq.serialNumber}
                  </div>
                </div>
                <Plus className="w-5 h-5 text-primary-400" />
              </button>
            ))
          )}
        </div>
      </Modal>

      {/* Modal: Nouvel équipement */}
      <Modal
        isOpen={isNewEquipmentModalOpen}
        onClose={() => {
          setIsNewEquipmentModalOpen(false);
          setEditingEquipment(null);
        }}
        title={editingEquipment ? 'Modifier l\'équipement' : 'Nouvel équipement'}
        size="lg"
      >
        <EquipmentForm
          equipment={editingEquipment}
          cases={allCases}
          onSubmit={handleSubmitNewEquipment}
          onCancel={() => {
            setIsNewEquipmentModalOpen(false);
            setEditingEquipment(null);
          }}
        />
      </Modal>
    </div>
  );
}
