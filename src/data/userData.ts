export interface User {
  id: string;
  name: string;
  email: string;
  company: string;
  plan: string;
  documentsAnalyzed: number;
  lastLogin: string;
}

export const users: User[] = [
  {
    id: 'user-001',
    name: 'Jean Martin',
    email: 'jean.martin@entreprise.fr',
    company: 'Agence Immobilière Centrale',
    plan: 'Premium',
    documentsAnalyzed: 87,
    lastLogin: '16/08/2025 09:45'
  },
  {
    id: 'user-002',
    name: 'Sophie Dubois',
    email: 's.dubois@recrutement-pro.fr',
    company: 'Recrutement Pro',
    plan: 'Entreprise',
    documentsAnalyzed: 245,
    lastLogin: '15/08/2025 16:30'
  },
  {
    id: 'user-003',
    name: 'Laurent Petit',
    email: 'l.petit@gmail.com',
    company: 'Particulier',
    plan: 'Standard',
    documentsAnalyzed: 12,
    lastLogin: '14/08/2025 11:20'
  },
  {
    id: 'user-004',
    name: 'Marie Lambert',
    email: 'marie.lambert@immobilier-group.fr',
    company: 'Immobilier Group',
    plan: 'Premium',
    documentsAnalyzed: 156,
    lastLogin: '16/08/2025 08:15'
  }
];

export const userStats = {
  total: 432,
  nouveauxCeMois: 47,
  actifs: 378,
  abonnementsPremium: 184
};

export const subscriptionData = {
  labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août'],
  standard: [10, 15, 17, 19, 22, 25, 30, 35],
  premium: [5, 8, 12, 15, 19, 24, 28, 33],
  entreprise: [2, 3, 5, 7, 9, 11, 13, 16]
};

export const commercialData = {
  labels: ['Jean Dupont', 'Marie Leroy', 'Thomas Dubois', 'Céline Martin', 'Paul Bernard'],
  commissions: [4500, 3800, 3200, 2900, 2500]
};
