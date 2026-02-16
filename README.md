# MetroLab - Gestion du Matériel de Métrologie

Application web moderne pour la gestion et le suivi du matériel de métrologie avec organisation par valises.

## 🎯 Fonctionnalités

- **Gestion des équipements** : Ajout, modification, suppression de matériel de métrologie
- **Catégorisation** : Dimensionnel, Pression, Température, Électrique, Masse, Débit
- **Suivi des calibrations** : Dates de calibration avec alertes visuelles
- **Statuts** : Opérationnel, En calibration, Hors service, En réparation
- **Organisation par valises** : Regroupement du matériel par valise avec code couleur
- **Recherche et filtres** : Recherche par nom, marque, modèle, N° série
- **Interface moderne** : Design sombre avec animations fluides

## 🚀 Installation

```bash
# Installer les dépendances
npm install

# Lancer en mode développement
npm run dev

# Build pour production
npm run build

# Lancer en production
npm start
```

## 🌐 Déploiement sur Vercel

1. Connectez votre repository GitHub à Vercel
2. Vercel détectera automatiquement Next.js
3. Cliquez sur "Deploy"

Ou via CLI:
```bash
npx vercel
```

## 📁 Structure du projet

```
src/
├── app/
│   ├── page.tsx              # Tableau de bord
│   ├── layout.tsx            # Layout principal
│   ├── globals.css           # Styles globaux
│   ├── equipements/
│   │   └── page.tsx          # Liste des équipements
│   └── valises/
│       ├── page.tsx          # Liste des valises
│       └── [id]/page.tsx     # Détail d'une valise
├── components/
│   ├── Header.tsx            # Navigation
│   ├── Modal.tsx             # Composant modal
│   ├── EquipmentCard.tsx     # Carte équipement
│   ├── EquipmentForm.tsx     # Formulaire équipement
│   ├── CaseCard.tsx          # Carte valise
│   └── CaseForm.tsx          # Formulaire valise
├── lib/
│   └── storage.ts            # Gestion localStorage
└── types/
    └── index.ts              # Types TypeScript
```

## 💾 Stockage des données

Les données sont stockées en localStorage. Pour une version production avec persistance serveur, vous pouvez intégrer :
- Supabase
- Firebase
- PostgreSQL
- MongoDB

## 🛠 Technologies

- **Next.js 14** - Framework React
- **TypeScript** - Typage statique
- **TailwindCSS** - Styles utilitaires
- **Lucide React** - Icônes
- **UUID** - Génération d'identifiants uniques

## 📝 License

MIT
