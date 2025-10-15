# SmartHealth Platform 🏥

Plateforme de télésanté multilingue complète avec support pour patients, médecins, pharmacies, laboratoires et administrateurs.

## Fonctionnalités Principales

### 🌍 Multilingue
- Français (FR)
- English (EN)
- العربية (AR) avec support RTL automatique

### 👥 5 Rôles Utilisateurs

#### 1. **Patient**
- Assistant IA chatbot pour pré-diagnostic
- Recherche de médecins avec filtres (spécialité, ville, disponibilité)
- Réservation de rendez-vous avec sélection de créneaux personnalisés
- Dossier médical électronique (EHR)
- Gestion des ordonnances
- Historique des consultations

#### 2. **Médecin**
- Dashboard avec statistiques
- Agenda et calendrier des rendez-vous
- Accès aux dossiers patients (EHR complets)
- Création d'ordonnances numériques
- Consultation avec assistant IA pour suggestions de diagnostic
- Gestion des disponibilités

#### 3. **Pharmacie**
- Gestion des commandes d'ordonnances
- Système de livraison
- Gestion du stock avec alertes
- Statistiques des ventes

#### 4. **Laboratoire**
- Gestion des tests et analyses
- Upload de résultats avec notifications automatiques
- Historique des analyses
- Statistiques

#### 5. **Administrateur**
- Dashboard avec statistiques globales
- Gestion de tous les utilisateurs
- Approbation des médecins, pharmacies et laboratoires
- Journal d'activité détaillé
- Paramètres système (général, notifications, sécurité, base de données)

## Comment Utiliser

### Démarrage Rapide

1. **Installation**
\`\`\`bash
npm install
npm run dev
\`\`\`

2. **Accéder à l'application**
Ouvrez [http://localhost:3000](http://localhost:3000)

### Connexion par Rôle

Pour tester chaque interface, utilisez ces comptes de démonstration :

#### Administrateur
- **Email**: `admin@smarthealth.com`
- **Mot de passe**: `admin123`
- **Accès**: `/admin/dashboard`

#### Médecin
- **Email**: `doctor@smarthealth.com`
- **Mot de passe**: `doctor123`
- **Accès**: `/doctor/dashboard`

#### Patient
- **Email**: `patient@smarthealth.com`
- **Mot de passe**: `patient123`
- **Accès**: `/patient/dashboard`

#### Pharmacie
- **Email**: `pharmacy@smarthealth.com`
- **Mot de passe**: `pharmacy123`
- **Accès**: `/pharmacy/dashboard`

#### Laboratoire
- **Email**: `lab@smarthealth.com`
- **Mot de passe**: `lab123`
- **Accès**: `/laboratory/dashboard`

### Navigation

1. **Page d'accueil**: `/` - Présentation de la plateforme
2. **Connexion**: `/login` - Authentification
3. **Inscription**: `/signup` - Création de compte avec sélection de rôle
4. **Dashboard**: `/dashboard` - Redirection automatique selon le rôle

## Structure du Projet

\`\`\`
smarthealth-platform/
├── app/
│   ├── admin/          # Interface administrateur
│   ├── doctor/         # Portail médecin
│   ├── patient/        # Portail patient
│   ├── pharmacy/       # Interface pharmacie
│   ├── laboratory/     # Interface laboratoire
│   ├── login/          # Page de connexion
│   ├── signup/         # Page d'inscription
│   └── dashboard/      # Redirection par rôle
├── components/
│   ├── ui/             # Composants shadcn/ui
│   ├── header.tsx      # En-tête avec navigation
│   ├── footer.tsx      # Pied de page
│   ├── language-switcher.tsx
│   ├── i18n-provider.tsx
│   └── protected-route.tsx
├── lib/
│   ├── auth-context.tsx    # Contexte d'authentification
│   ├── i18n.ts            # Configuration i18n
│   └── mock-data.ts       # Données de démonstration
├── locales/
│   ├── fr/translation.json
│   ├── en/translation.json
│   └── ar/translation.json
└── public/
    └── *.png          # Images médicales
\`\`\`

## Technologies Utilisées

- **Framework**: Next.js 15.1.6 (App Router)
- **UI**: React 19, TailwindCSS 4, shadcn/ui
- **i18n**: react-i18next avec détection automatique de langue
- **Icons**: Lucide React
- **Dates**: date-fns
- **State**: React Context + SWR
- **TypeScript**: Support complet

## Fonctionnalités Techniques

### Authentification
- Système de rôles avec protection des routes
- Persistance de session (localStorage)
- Redirection automatique selon le rôle
- Mot de passe oublié

### Internationalisation
- 3 langues supportées (FR/EN/AR)
- RTL automatique pour l'arabe
- Détection automatique de la langue du navigateur
- Sélecteur de langue dans le header

### Design
- Thème médical professionnel (teal/vert)
- Mode sombre supporté
- Responsive (mobile, tablette, desktop)
- Images médicales riches
- Animations fluides

### Données
- Mock data pour démonstration
- Structure prête pour intégration API
- Types TypeScript complets

## Prochaines Étapes (Production)

Pour passer en production, vous devrez :

1. **Base de données**
   - Intégrer PostgreSQL ou MongoDB
   - Implémenter les schémas de données
   - Migrations de base de données

2. **Backend API**
   - Créer les endpoints REST ou GraphQL
   - Authentification JWT
   - Validation des données

3. **Intégrations**
   - Service d'email (notifications)
   - Service SMS (confirmations)
   - Paiement (Stripe/PayPal)
   - Stockage fichiers (AWS S3)
   - IA médicale (OpenAI, etc.)

4. **Sécurité**
   - HTTPS
   - CORS
   - Rate limiting
   - Validation côté serveur
   - Conformité RGPD/HIPAA

5. **Tests**
   - Tests unitaires (Jest)
   - Tests E2E (Playwright/Cypress)
   - Tests d'accessibilité

## Support

Pour toute question ou problème, contactez l'équipe de développement.

## Licence

Propriétaire - SmartHealth Platform © 2025
