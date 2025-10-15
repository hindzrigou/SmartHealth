# Guide Administrateur - SmartHealth

Guide complet pour utiliser l'interface administrateur de SmartHealth.

## Accès à l'Interface Admin

### Connexion
1. Allez sur [http://localhost:3000/login](http://localhost:3000/login)
2. Utilisez les identifiants administrateur :
   - **Email**: `admin@smarthealth.com`
   - **Mot de passe**: `admin123`
3. Vous serez automatiquement redirigé vers `/admin/dashboard`

### Navigation
L'interface admin est accessible via le menu "Admin" dans le header (visible uniquement pour les administrateurs).

## Fonctionnalités de l'Interface Admin

### 1. Dashboard Principal (`/admin/dashboard`)

Le dashboard affiche une vue d'ensemble complète de la plateforme :

#### Statistiques Clés
- **Utilisateurs Totaux**: Nombre total d'utilisateurs inscrits
- **Médecins Actifs**: Médecins vérifiés et actifs
- **Rendez-vous Aujourd'hui**: Consultations du jour
- **Revenus du Mois**: Chiffre d'affaires mensuel

#### Graphiques
- **Nouveaux Utilisateurs**: Évolution sur 7 jours
- **Rendez-vous par Jour**: Activité quotidienne
- **Revenus Mensuels**: Performance financière

#### Activité Récente
- Liste des dernières actions sur la plateforme
- Horodatage et type d'action
- Utilisateur concerné

#### Approbations en Attente
- Médecins à vérifier
- Pharmacies à approuver
- Laboratoires à valider
- Accès rapide aux pages d'approbation

### 2. Gestion des Utilisateurs (`/admin/users`)

Interface complète pour gérer tous les utilisateurs de la plateforme.

#### Fonctionnalités
- **Recherche**: Rechercher par nom, email ou ID
- **Filtres**: 
  - Par rôle (Patient, Médecin, Pharmacie, Laboratoire, Admin)
  - Par statut (Actif, Inactif, Suspendu)
- **Tri**: Par nom, email, date d'inscription, statut

#### Actions Disponibles
Pour chaque utilisateur :
- **Voir le profil**: Détails complets
- **Modifier**: Éditer les informations
- **Suspendre/Activer**: Gérer l'accès
- **Supprimer**: Retirer définitivement (avec confirmation)

#### Informations Affichées
- Nom complet
- Email
- Rôle
- Statut (badge coloré)
- Date d'inscription
- Dernière connexion

### 3. Gestion des Médecins (`/admin/doctors`)

Interface spécialisée pour la gestion et l'approbation des médecins.

#### Statuts des Médecins
- **Vérifié** (vert): Médecin approuvé et actif
- **En attente** (jaune): Demande en cours de vérification
- **Rejeté** (rouge): Demande refusée

#### Informations Affichées
- Photo de profil
- Nom et spécialité
- Ville et hôpital
- Années d'expérience
- Tarif de consultation
- Note moyenne et nombre d'avis
- Statut de vérification

#### Actions
- **Voir le profil complet**: Détails et documents
- **Approuver**: Valider le médecin (si en attente)
- **Rejeter**: Refuser la demande (si en attente)
- **Suspendre**: Désactiver temporairement
- **Supprimer**: Retirer définitivement

#### Processus d'Approbation
1. Vérifier les informations du médecin
2. Consulter les documents fournis (diplômes, licences)
3. Approuver ou rejeter avec commentaire
4. Le médecin reçoit une notification automatique

### 4. Gestion des Pharmacies (`/admin/pharmacies`)

Gestion des pharmacies partenaires de la plateforme.

#### Informations Affichées
- Nom de la pharmacie
- Adresse complète
- Téléphone et email
- Horaires d'ouverture
- Services (livraison, 24h/24)
- Statut (Actif, En attente, Suspendu)

#### Actions
- **Voir les détails**: Informations complètes
- **Approuver**: Valider la pharmacie
- **Modifier**: Éditer les informations
- **Suspendre/Activer**: Gérer l'accès
- **Voir les commandes**: Historique des ordonnances

### 5. Gestion des Laboratoires (`/admin/laboratories`)

Gestion des laboratoires d'analyses médicales.

#### Informations Affichées
- Nom du laboratoire
- Adresse et contact
- Types d'analyses proposées
- Délais moyens de résultats
- Accréditations
- Statut

#### Actions
- **Voir les détails**: Informations complètes
- **Approuver**: Valider le laboratoire
- **Modifier**: Éditer les informations
- **Suspendre/Activer**: Gérer l'accès
- **Voir les analyses**: Historique des tests

### 6. Approbations (`/admin/approvals`)

Centre de gestion centralisé pour toutes les demandes en attente.

#### Onglets
1. **Médecins**: Demandes de médecins à vérifier
2. **Pharmacies**: Nouvelles pharmacies à approuver
3. **Laboratoires**: Nouveaux laboratoires à valider

#### Processus d'Approbation Rapide
- Vue en liste avec informations essentielles
- Boutons d'action rapide (Approuver/Rejeter)
- Commentaires obligatoires pour les rejets
- Notifications automatiques aux demandeurs

### 7. Journal d'Activité (`/admin/activity`)

Suivi complet de toutes les actions sur la plateforme.

#### Filtres Disponibles
- **Par type d'action**: Connexion, Inscription, Modification, Suppression, etc.
- **Par utilisateur**: Filtrer par email ou nom
- **Par date**: Période personnalisée

#### Informations Enregistrées
- Horodatage précis
- Type d'action
- Utilisateur concerné
- Détails de l'action
- Adresse IP (pour la sécurité)

#### Cas d'Usage
- Audit de sécurité
- Résolution de problèmes
- Analyse d'utilisation
- Conformité réglementaire

### 8. Paramètres Système (`/admin/settings`)

Configuration globale de la plateforme.

#### Onglets de Configuration

##### Général
- Nom de la plateforme
- Description
- Email de contact
- Téléphone de support
- Adresse physique
- Fuseau horaire
- Devise

##### Notifications
- **Email**: Activer/désactiver les notifications par email
- **SMS**: Activer/désactiver les notifications SMS
- **Push**: Notifications push dans le navigateur
- **Fréquence**: Immédiate, quotidienne, hebdomadaire

##### Sécurité
- **Authentification à deux facteurs (2FA)**: Obligatoire/optionnelle
- **Durée de session**: Temps avant déconnexion automatique
- **Politique de mot de passe**: Complexité requise
- **Tentatives de connexion**: Nombre max avant blocage
- **Durée de blocage**: Temps de suspension après échec

##### Base de Données
- **Sauvegardes automatiques**: Activer/désactiver
- **Fréquence**: Quotidienne, hebdomadaire, mensuelle
- **Rétention**: Durée de conservation des sauvegardes
- **Maintenance**: Planification des opérations de maintenance

## Bonnes Pratiques

### Sécurité
1. Changez le mot de passe admin par défaut
2. Activez l'authentification à deux facteurs
3. Vérifiez régulièrement le journal d'activité
4. Limitez le nombre d'administrateurs

### Gestion des Utilisateurs
1. Vérifiez toujours les documents avant d'approuver un médecin
2. Contactez les professionnels en cas de doute
3. Documentez les raisons de rejet
4. Répondez rapidement aux demandes d'approbation

### Maintenance
1. Consultez les statistiques quotidiennement
2. Surveillez les performances
3. Planifiez les sauvegardes régulières
4. Mettez à jour les paramètres selon les besoins

### Support
1. Répondez aux demandes d'assistance
2. Suivez les problèmes signalés
3. Communiquez les changements importants
4. Formez les nouveaux administrateurs

## Raccourcis Clavier (À venir)

- `Ctrl + K`: Recherche rapide
- `Ctrl + D`: Dashboard
- `Ctrl + U`: Utilisateurs
- `Ctrl + A`: Approbations

## FAQ Admin

### Comment approuver un médecin ?
1. Allez dans "Médecins" ou "Approbations"
2. Cliquez sur le médecin en attente
3. Vérifiez les informations et documents
4. Cliquez sur "Approuver" ou "Rejeter"
5. Ajoutez un commentaire si nécessaire

### Comment suspendre un utilisateur ?
1. Allez dans "Utilisateurs"
2. Recherchez l'utilisateur
3. Cliquez sur "Suspendre"
4. Confirmez l'action
5. L'utilisateur ne pourra plus se connecter

### Comment voir l'activité d'un utilisateur spécifique ?
1. Allez dans "Journal d'Activité"
2. Utilisez le filtre "Utilisateur"
3. Entrez l'email ou le nom
4. Consultez l'historique complet

### Comment modifier les paramètres de notification ?
1. Allez dans "Paramètres"
2. Onglet "Notifications"
3. Activez/désactivez les canaux souhaités
4. Cliquez sur "Enregistrer"

## Support Technique

Pour toute question technique ou problème avec l'interface admin :
- Email: support@smarthealth.com
- Téléphone: +33 1 23 45 67 89
- Documentation: [docs.smarthealth.com](https://docs.smarthealth.com)

---

**Dernière mise à jour**: Janvier 2025
**Version**: 1.0.0
