# Supervision des Réseaux d'Accès — Tunisie Telecom

Tableau de bord de supervision et d'analyse des indicateurs de performance (KPI) des réseaux d'accès mobiles et fixes de Tunisie Telecom, développé dans le cadre du projet **PFE-25-26-TT-13**.

---

## 🎓 Cadre du stage

| | |
|---|---|
| **Type** | Projet de stage d'été |
| **Période** | Du 03/08/2026 au 31/08/2026 |
| **Entreprise d'accueil** | Tunisie Telecom — Boulevard de la Terre, 5000 Monastir |
| **Établissement** | Institut Supérieur d'Informatique et des Technologies de Communication de Hammam Sousse, Université de Sousse |
| **Référence projet** | PFE-25-26-TT-13 |

---

## 📋 Présentation

Cette application permet de centraliser, analyser et visualiser en temps réel les indicateurs de qualité de service (QoS) des réseaux d'accès — 2G, 3G, 4G, 5G, Fibre optique et ADSL — à travers une interface de supervision unifiée.

Le projet couvre l'ensemble de la chaîne de valeur de la donnée réseau :

- **Simulation de topologie réseau** reproduisant une architecture d'accès réaliste (CORE → BNG → agrégation → sites d'accès), avec propagation de pannes le long des chemins réseau.
- **Centralisation des données** au sein d'une base PostgreSQL hébergée, structurée selon un modèle dimensionnel en étoile.
- **Analyse avancée des performances** : détection d'anomalies et prévision de l'évolution des indicateurs.
- **Restitution multi-canal** : tableau de bord applicatif, supervision temps réel et reporting décisionnel.
- **Notification automatique** des équipes d'exploitation par courrier électronique en cas d'anomalie critique.

---

## ✨ Fonctionnalités

| Page | Description |
|---|---|
| **Vue d'ensemble** | Synthèse transversale des KPI réseau, trafic en direct, disponibilité par région et par technologie |
| **Réseau** | Inventaire filtrable de l'ensemble des entités supervisées (sites, POP, agences) |
| **Topologie** | Visualisation graphique de la topologie du réseau d'accès et de la propagation des incidents |
| **Alarmes** | Journal des anomalies détectées, classées par sévérité |
| **Prévisions IA** | Projection de l'évolution des indicateurs avec intervalle de confiance |
| **Paramètres** | Configuration des seuils d'alerte et des destinataires de notification |

---

## 🛠️ Stack technique

- **Frontend** — React 18, Vite, Tailwind CSS, Recharts, Framer Motion, Lucide Icons
- **Base de données** — PostgreSQL (hébergement cloud)
- **Supervision temps réel** — Grafana
- **Reporting décisionnel** — Microsoft Power BI
- **Notifications** — SMTP (courrier électronique)

---

## 📁 Structure du projet

```
tt13_stage/
├── public/
│   └── tt.png                     # Logo
├── src/
│   ├── App.jsx                    # Point d'entrée et navigation
│   ├── theme.js                   # Palette de couleurs
│   ├── data/
│   │   ├── mockData.js            # Adaptation des données pour l'affichage
│   │   ├── dashboard_data.json    # Données consolidées (KPI, régions, alertes)
│   │   ├── ia_data.json           # Résultats des modèles d'analyse (prévisions, anomalies)
│   │   └── entites.json           # Référentiel des entités réseau
│   ├── hooks/
│   │   └── useCountUp.js          # Animation des compteurs numériques
│   └── components/
│       ├── layout/                # Sidebar, en-tête, sélecteur de technologie
│       ├── ui/                    # Composants réutilisables (panneaux, info-bulles, légendes)
│       ├── kpi/                   # Cartes et grilles d'indicateurs
│       ├── charts/                # Graphiques (trafic, régions, prévisions, technologies)
│       ├── alerts/                # Panneau des anomalies
│       └── pages/                 # Pages Topologie, Réseau, Paramètres
├── package.json
└── README.md
```

---

## 🚀 Installation et mise en route

### Prérequis

- [Node.js](https://nodejs.org/) version 18 ou supérieure
- npm (installé avec Node.js)

### 1. Cloner ou récupérer le projet

```bash
cd tt13_stage
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Lancer le serveur de développement

```bash
npm run dev
```

L'application est accessible par défaut à l'adresse :

```
http://localhost:5173
```

### 4. Construire une version de production (optionnel)

```bash
npm run build
```

Les fichiers optimisés sont générés dans le dossier `dist/`.

---

## ⚙️ Configuration des données

Les données affichées proviennent de fichiers JSON situés dans `src/data/` :

- `dashboard_data.json` — indicateurs globaux, disponibilité par région, trafic
- `ia_data.json` — prévisions et anomalies détectées
- `entites.json` — inventaire des entités réseau

Ces fichiers sont générés à partir de la base de données centrale et peuvent être régénérés périodiquement pour refléter l'état courant du réseau.

---

## 📊 Écosystème décisionnel

Ce tableau de bord s'inscrit dans un écosystème de supervision plus large :

- **Base de données centrale** — modèle en étoile regroupant l'ensemble des mesures, consultable par tous les outils de restitution.
- **Grafana** — tableaux de supervision temps réel avec système d'alerte sur franchissement de seuil.
- **Power BI** — rapports de pilotage managérial (taux de conformité SLA, indicateurs de fiabilité, classement des sites).
- **Notification email** — alerte automatique des équipes d'exploitation en cas d'anomalie critique consolidée.

---

## 👥 Auteurs

Projet réalisé dans le cadre d'un stage d'été au sein de **Tunisie Telecom**.

**Élaboré par :** Maize Salma & Aguir Tasnime
**Encadré par :** M. Ben Saâd Abdelwaheb

---
