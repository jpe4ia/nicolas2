'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Modal from '@/components/Modal';
import CaseCard from '@/components/CaseCard';
import CaseForm from '@/components/CaseForm';
import { getCases, getEquipmentByCase, addCase, updateCase, deleteCase, saveCases } from '@/lib/storage';
import { Case } from '@/types';
import { Plus, Search, Briefcase } from 'lucide-react';

export default function ValisesPage() {
  const [cases, setCasesState] = useState<Case[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCase, setEditingCase] = useState<Case | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setCasesState(getCases());
    setIsLoaded(true);
  }, []);

  const handleSubmit = (c: Case) => {
    if (editingCase) {
      const updated = updateCase(c.id, c);
      setCasesState(updated);
    } else {
      const updated = addCase(c);
      setCasesState(updated);
    }
    setIsModalOpen(false);
    setEditingCase(null);
  };

  const handleDelete = (id: string) => {
    const eqCount = getEquipmentByCase(id).length;
    const message = eqCount > 0 
      ? `Cette valise contient ${eqCount} équipement(s). Ils seront dissociés mais pas supprimés. Continuer ?`
      : 'Êtes-vous sûr de vouloir supprimer cette valise ?';
    
    if (confirm(message)) {
      const updated = deleteCase(id);
      setCasesState(updated);
    }
  };

  const handleEdit = (c: Case) => {
    setEditingCase(c);
    setIsModalOpen(true);
  };

  // Filtrage
  const filteredCases = cases.filter(c => {
    return searchQuery === '' || 
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase());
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
            <h1 className="text-3xl font-bold text-white mb-2">Valises</h1>
            <p className="text-gray-400">
              {cases.length} valise{cases.length > 1 ? 's' : ''} au total
            </p>
          </div>
          <button
            onClick={() => {
              setEditingCase(null);
              setIsModalOpen(true);
            }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 transition-all"
          >
            <Plus className="w-5 h-5" />
            Créer une valise
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-6 animate-slide-up">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher par nom, code ou description..."
            className="w-full max-w-md pl-10 pr-4 py-2.5 bg-metro-card border border-metro-border rounded-xl text-white placeholder-gray-500 focus:border-primary-500 transition-colors"
          />
        </div>

        {/* Cases Grid */}
        {filteredCases.length === 0 ? (
          <div className="text-center py-16 animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-metro-card border border-metro-border flex items-center justify-center mx-auto mb-4">
              <Briefcase className="w-10 h-10 text-gray-600" />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">
              {cases.length === 0 ? 'Aucune valise' : 'Aucun résultat'}
            </h3>
            <p className="text-gray-400 mb-6">
              {cases.length === 0 
                ? 'Commencez par créer votre première valise pour organiser votre matériel'
                : 'Essayez de modifier votre recherche'}
            </p>
            {cases.length === 0 && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-500/20 text-primary-400 hover:bg-primary-500/30 transition-all"
              >
                <Plus className="w-5 h-5" />
                Créer une valise
              </button>
            )}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCases.map((c, index) => (
              <div
                key={c.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CaseCard
                  caseData={c}
                  equipmentCount={getEquipmentByCase(c.id).length}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingCase(null);
        }}
        title={editingCase ? 'Modifier la valise' : 'Nouvelle valise'}
        size="md"
      >
        <CaseForm
          caseData={editingCase}
          onSubmit={handleSubmit}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingCase(null);
          }}
        />
      </Modal>
    </div>
  );
}
