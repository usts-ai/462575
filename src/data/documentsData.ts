export interface Document {
  id: string;
  name: string;
  type: string;
  date: string;
  status: 'authentique' | 'falsifié' | 'en cours' | 'en attente';
  score?: number;
  user: string;
}

export const recentDocuments: Document[] = [
  {
    id: 'doc-001',
    name: 'Carte_Identite_Dupont.jpg',
    type: 'Carte d\'identité',
    date: '16/08/2025',
    status: 'authentique',
    score: 98,
    user: 'Jean Martin'
  },
  {
    id: 'doc-002',
    name: 'Bulletin_Salaire_Juin.pdf',
    type: 'Fiche de paie',
    date: '15/08/2025',
    status: 'en cours',
    user: 'Sophie Dubois'
  },
  {
    id: 'doc-003',
    name: 'Avis_Imposition_2024.pdf',
    type: 'Avis d\'imposition',
    date: '14/08/2025',
    status: 'falsifié',
    score: 32,
    user: 'Laurent Petit'
  },
  {
    id: 'doc-004',
    name: 'Justificatif_Domicile.pdf',
    type: 'Justificatif de domicile',
    date: '12/08/2025',
    status: 'authentique',
    score: 95,
    user: 'Marie Lambert'
  },
  {
    id: 'doc-005',
    name: 'Contrat_Travail_CDI.pdf',
    type: 'Contrat de travail',
    date: '11/08/2025',
    status: 'en attente',
    user: 'Thomas Robert'
  },
];

export const documentStats = {
  total: 1284,
  authentiques: 987,
  falsifiés: 156,
  enAttente: 141
};

export const monthlyDocuments = {
  labels: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août'],
  data: [65, 87, 105, 137, 142, 168, 195, 183]
};

export const documentTypes = {
  labels: ['Carte d\'identité', 'Justificatif de domicile', 'Fiche de paie', 'Avis d\'imposition', 'Autres'],
  data: [35, 25, 20, 15, 5]
};

export const detectionRate = {
  labels: ['Janv', 'Fév', 'Mars', 'Avr', 'Mai', 'Juin', 'Juil', 'Août'],
  authentic: [92, 93, 94, 93, 95, 96, 97, 98],
  fraudulent: [87, 88, 90, 91, 92, 93, 94, 95]
};
