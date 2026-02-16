'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import { getEquipment, getCases, getEquipmentByCase } from '@/lib/storage';
import { Equipment, Case, CATEGORY_LABELS, STATUS_LABELS, STATUS_COLORS, CASE_COLORS } from '@/types';
import { Gauge, Briefcase, AlertTriangle, CheckCircle2, Clock, Wrench, TrendingUp, Package } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [cases, setCases] = useState<Case[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setEquipment(getEquipment());
    setCases(getCases());
    setIsLoaded(true);
  }, []);

  const stats = {
    totalEquipment: equipment.length,
    totalCases: cases.length,
    operational: equipment.filter(e => e.status === 'operationnel').length,
    needCalibration: equipment.filter(e => {
      if (!e.nextCalibrationDate) return false;
      return new Date(e.nextCalibrationDate) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    }).length,
    outOfService: equipment.filter(e => e.status === 'hors_service').length,
    unassigned: equipment.filter(e => !e.caseId).length,
  };

  const statCards = [
    { label: 'Total Équipements', value: stats.totalEquipment, icon: Gauge, color: 'primary', href: '/equipements' },
    { label: 'Total Valises', value: stats.totalCases, icon: Briefcase, color: 'accent', href: '/valises' },
    { label: 'Opérationnels', value: stats.operational, icon: CheckCircle2, color: 'emerald' },
    { label: 'Calibration à prévoir', value: stats.needCalibration, icon: Clock, color: 'amber' },
    { label: 'Hors service', value: stats.outOfService, icon: AlertTriangle, color: 'red' },
    { label: 'Non assignés', value: stats.unassigned, icon: Package, color: 'gray' },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; shadow: string }> = {
      primary: { bg: 'bg-primary-500/20', text: 'text-primary-400', shadow: 'shadow-primary-500/20' },
      accent: { bg: 'bg-accent-500/20', text: 'text-accent-400', shadow: 'shadow-accent-500/20' },
      emerald: { bg: 'bg-emerald-500/20', text: 'text-emerald-400', shadow: 'shadow-emerald-500/20' },
      amber: { bg: 'bg-amber-500/20', text: 'text-amber-400', shadow: 'shadow-amber-500/20' },
      red: { bg: 'bg-red-500/20', text: 'text-red-400', shadow: 'shadow-red-500/20' },
      gray: { bg: 'bg-gray-500/20', text: 'text-gray-400', shadow: 'shadow-gray-500/20' },
    };
    return colors[color] || colors.primary;
  };

  // Catégories breakdown
  const categoryBreakdown = Object.entries(CATEGORY_LABELS).map(([key, label]) => ({
    category: key,
    label,
    count: equipment.filter(e => e.category === key).length,
  })).filter(c => c.count > 0);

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
        {/* Hero Section */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-white mb-2">
            Tableau de bord
          </h1>
          <p className="text-gray-400">
            Vue d'ensemble de votre matériel de métrologie
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {statCards.map((stat, index) => {
            const colors = getColorClasses(stat.color);
            const Icon = stat.icon;
            const content = (
              <div
                key={stat.label}
                className={`bg-metro-card border border-metro-border rounded-xl p-4 card-hover animate-slide-up`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center mb-3`}>
                  <Icon className={`w-5 h-5 ${colors.text}`} />
                </div>
                <div className={`text-2xl font-bold ${colors.text} mb-1`}>{stat.value}</div>
                <div className="text-xs text-gray-400">{stat.label}</div>
              </div>
            );
            return stat.href ? (
              <Link key={stat.label} href={stat.href}>
                {content}
              </Link>
            ) : (
              <div key={stat.label}>{content}</div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Cases */}
          <div className="bg-metro-card border border-metro-border rounded-xl p-6 animate-slide-up" style={{ animationDelay: '200ms' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white">Valises récentes</h2>
              <Link href="/valises" className="text-sm text-primary-400 hover:text-primary-300">
                Voir toutes →
              </Link>
            </div>
            {cases.length === 0 ? (
              <div className="text-center py-8">
                <Briefcase className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-400 mb-4">Aucune valise créée</p>
                <Link
                  href="/valises"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-500/20 text-primary-400 hover:bg-primary-500/30 transition-all"
                >
                  Créer une valise
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {cases.slice(0, 4).map((c) => {
                  const eqCount = getEquipmentByCase(c.id).length;
                  const colors = CASE_COLORS[c.color];
                  return (
                    <Link
                      key={c.id}
                      href={`/valises/${c.id}`}
                      className={`flex items-center justify-between p-3 rounded-xl ${colors.bg} border ${colors.border} hover:scale-[1.02] transition-all`}
                    >
                      <div className="flex items-center gap-3">
                        <Package className={`w-5 h-5 ${colors.text}`} />
                        <div>
                          <div className={`font-medium ${colors.text}`}>{c.name}</div>
                          <div className="text-xs text-gray-400">{c.code}</div>
                        </div>
                      </div>
                      <div className="text-sm text-gray-400">
                        {eqCount} équip.
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Category Breakdown */}
          <div className="bg-metro-card border border-metro-border rounded-xl p-6 animate-slide-up" style={{ animationDelay: '300ms' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white">Répartition par catégorie</h2>
            </div>
            {categoryBreakdown.length === 0 ? (
              <div className="text-center py-8">
                <Gauge className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-400 mb-4">Aucun équipement</p>
                <Link
                  href="/equipements"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-500/20 text-primary-400 hover:bg-primary-500/30 transition-all"
                >
                  Ajouter un équipement
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {categoryBreakdown.map((cat) => {
                  const percentage = Math.round((cat.count / stats.totalEquipment) * 100);
                  return (
                    <div key={cat.category}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-gray-300">{cat.label}</span>
                        <span className="text-sm text-gray-400">{cat.count} ({percentage}%)</span>
                      </div>
                      <div className="h-2 bg-metro-darker rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid sm:grid-cols-2 gap-4 animate-slide-up" style={{ animationDelay: '400ms' }}>
          <Link
            href="/equipements"
            className="flex items-center gap-4 p-6 bg-gradient-to-br from-primary-500/10 to-primary-500/5 border border-primary-500/20 rounded-xl hover:border-primary-500/40 transition-all group"
          >
            <div className="w-14 h-14 rounded-xl bg-primary-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Gauge className="w-7 h-7 text-primary-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white mb-1">Gérer les équipements</h3>
              <p className="text-sm text-gray-400">Ajouter, modifier ou supprimer du matériel</p>
            </div>
          </Link>
          <Link
            href="/valises"
            className="flex items-center gap-4 p-6 bg-gradient-to-br from-accent-500/10 to-accent-500/5 border border-accent-500/20 rounded-xl hover:border-accent-500/40 transition-all group"
          >
            <div className="w-14 h-14 rounded-xl bg-accent-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Briefcase className="w-7 h-7 text-accent-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white mb-1">Gérer les valises</h3>
              <p className="text-sm text-gray-400">Organiser le matériel par valise</p>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
}
