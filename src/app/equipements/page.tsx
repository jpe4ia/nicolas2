'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Modal from '@/components/Modal';
import EquipmentCard from '@/components/EquipmentCard';
import EquipmentForm from '@/components/EquipmentForm';
import { getEquipment, getCases, addEquipment, updateEquipment, deleteEquipment, saveEquipment, assignEquipmentToCase } from '@/lib/storage';
import { Equipment, Case, EquipmentCategory, EquipmentStatus, CATEGORY_LABELS, STATUS_LABELS } from '@/types';
import { Plus, Search, Filter, SlidersHorizontal, Package } from 'lucide-react';

export default function EquipementsPage() {
  const [equipment, setEquipmentState] = useState<Equipment[]>([]);
  const [cases, setCases] = useState<Case[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [editingEquipment, setEditingEquipment] = useState<Equipment | null>(null);
  const [assigningEquipment, setAssigningEquipment] = useState<Equipment | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<EquipmentCategory | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<EquipmentStatus | 'all'>('all');

  useEffect(() => {
    setEquipmentState(getEquipment());
    setCases(getCases());
    setIsLoaded(true);
  }, []);

  const handleSubmit = (eq: Equipment) => {
    if (editingEquipment) {
      const updated = updateEquipment(eq.id, eq);
      setEquipmentState(updated);
    } else {
      const updated = addEquipment(eq);
      setEquipmentState(updated);
    }
    setIsModalOpen(false);
    setEditingEquipment(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet équipement ?')) {
      const updated = deleteEquipment(id);
      setEquipmentState(updated);
    }
  };

  const handleEdit = (eq: Equipment) => {
    setEditingEquipment(eq);
    setIsModalOpen(true);
  };

  const handleAssignCase = (eq: Equipment) => {
    setAssigningEquipment(eq);
    setIsAssignModalOpen(true);
  };

  const handleAssignSubmit = (caseId: string | null) => {
    if (assigningEquipment) {
      const updated = assignEquipmentToCase(assigningEquipment.id, caseId);
      setEquipmentState(updated);
    }
    setIsAssignModalOpen(false);
    setAssigningEquipment(null);
  };

  const getCaseById = (id: string | null) => {
    if (!id) return null;
    return cases.find(c => c.id === id) || null;
  };

  // Filtrage
  const filteredEquipment = equipment.filter(eq => {
    const matchesSearch = searchQuery === '' || 
      eq.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      eq.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      eq.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      eq.serialNumber.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = categoryFilter === 'all' || eq.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || eq.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 animate-fade-in">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Équipements</h1>
            <p className="text-gray-400">
              {equipment.length} équipement{equipment.length > 1 ? 's' : ''} au total
            </p>
          </div>
          <button
            onClick={() => {
              setEditingEquipment(null);
              setIsModalOpen(true);
            }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 transition-all"
          >
            <Plus className="w-5 h-5" />
            Ajouter un équipement
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6 animate-slide-up">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher par nom, marque, modèle ou N° série..."
              className="w-full pl-10 pr-4 py-2.5 bg-metro-card border border-metro-border rounded-xl text-white placeholder-gray-500 focus:border-primary-500 transition-colors"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as EquipmentCategory | 'all')}
              className="appearance-none pl-9 pr-8 py-2.5 bg-metro-card border border-metro-border rounded-xl text-white focus:border-primary-500 transition-colors cursor-pointer"
            >
              <option value="all">Toutes catégories</option>
              {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="relative">
            <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as EquipmentStatus | 'all')}
              className="appearance-none pl-9 pr-8 py-2.5 bg-metro-card border border-metro-border rounded-xl text-white focus:border-primary-500 transition-colors cursor-pointer"
            >
              <option value="all">Tous statuts</option>
              {Object.entries(STATUS_LABELS).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Equipment Grid */}
        {filteredEquipment.length === 0 ? (
          <div className="text-center py-16 animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-metro-card border border-metro-border flex items-center justify-center mx-auto mb-4">
              <Package className="w-10 h-10 text-gray-600" />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">
              {equipment.length === 0 ? 'Aucun équipement' : 'Aucun résultat'}
            </h3>
            <p className="text-gray-400 mb-6">
              {equipment.length === 0 
                ? 'Commencez par ajouter votre premier équipement'
                : 'Essayez de modifier vos filtres de recherche'}
            </p>
            {equipment.length === 0 && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-500/20 text-primary-400 hover:bg-primary-500/30 transition-all"
              >
                <Plus className="w-5 h-5" />
                Ajouter un équipement
              </button>
            )}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEquipment.map((eq, index) => (
              <div
                key={eq.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <EquipmentCard
                  equipment={eq}
                  caseData={getCaseById(eq.caseId)}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onAssignCase={handleAssignCase}
                />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Modal Ajout/Modification */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingEquipment(null);
        }}
        title={editingEquipment ? 'Modifier l\'équipement' : 'Nouvel équipement'}
        size="lg"
      >
        <EquipmentForm
          equipment={editingEquipment}
          cases={cases}
          onSubmit={handleSubmit}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingEquipment(null);
          }}
        />
      </Modal>

      {/* Modal Assignation Valise */}
      <Modal
        isOpen={isAssignModalOpen}
        onClose={() => {
          setIsAssignModalOpen(false);
          setAssigningEquipment(null);
        }}
        title="Assigner à une valise"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-400">
            Choisissez une valise pour <span className="text-white font-medium">{assigningEquipment?.name}</span>
          </p>
          
          <div className="space-y-2">
            <button
              onClick={() => handleAssignSubmit(null)}
              className="w-full p-3 rounded-xl border border-dashed border-metro-border text-gray-400 hover:text-white hover:border-primary-500/50 transition-all text-left"
            >
              Aucune valise (retirer de la valise actuelle)
            </button>
            {cases.map((c) => (
              <button
                key={c.id}
                onClick={() => handleAssignSubmit(c.id)}
                className="w-full p-3 rounded-xl bg-metro-darker border border-metro-border hover:border-primary-500/50 transition-all text-left flex items-center gap-3"
              >
                <Package className="w-5 h-5 text-primary-400" />
                <div>
                  <div className="text-white font-medium">{c.name}</div>
                  <div className="text-xs text-gray-400">{c.code}</div>
                </div>
              </button>
            ))}
          </div>

          {cases.length === 0 && (
            <p className="text-center text-gray-500 py-4">
              Aucune valise disponible. Créez d'abord une valise.
            </p>
          )}
        </div>
      </Modal>
    </div>
  );
}
