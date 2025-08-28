export interface Competitor {
  id: string;
  name: string;
  url: string;
  products: Product[];
}

export interface Product {
  id: string;
  name: string;
  currentPrice: number;
  previousPrice: number;
  priceHistory: { date: string; price: number }[];
  stock: 'En stock' | 'Stock limité' | 'Rupture de stock';
  reviews: Review[];
  promotions: Promotion[];
}

export interface Review {
  id: string;
  rating: number;
  comment: string;
  date: string;
  sentiment: 'positive' | 'neutral' | 'negative';
}

export interface Promotion {
  id: string;
  type: 'Pourcentage' | 'Prix fixe' | 'Cadeau';
  value: string;
  startDate: string;
  endDate: string;
}

export const competitors: Competitor[] = [
  {
    id: '1',
    name: 'TechWorld',
    url: 'https://www.techworldexample.com',
    products: [
      {
        id: '101',
        name: 'Smartphone Galaxy Ultra Z',
        currentPrice: 899,
        previousPrice: 999,
        priceHistory: [
          { date: '2025-08-15', price: 999 },
          { date: '2025-08-20', price: 949 },
          { date: '2025-08-25', price: 899 }
        ],
        stock: 'En stock',
        reviews: [
          {
            id: 'r1',
            rating: 4.5,
            comment: 'Excellent smartphone avec une autonomie impressionnante',
            date: '2025-08-27',
            sentiment: 'positive'
          },
          {
            id: 'r2',
            rating: 3,
            comment: 'Bonnes performances mais se réchauffe rapidement',
            date: '2025-08-26',
            sentiment: 'neutral'
          }
        ],
        promotions: [
          {
            id: 'p1',
            type: 'Pourcentage',
            value: '10%',
            startDate: '2025-08-20',
            endDate: '2025-08-30'
          }
        ]
      }
    ]
  },
  {
    id: '2',
    name: 'DigiMart',
    url: 'https://www.digimart.example',
    products: [
      {
        id: '201',
        name: 'Ordinateur Portable ProBook Air',
        currentPrice: 1299,
        previousPrice: 1299,
        priceHistory: [
          { date: '2025-08-10', price: 1399 },
          { date: '2025-08-18', price: 1349 },
          { date: '2025-08-25', price: 1299 }
        ],
        stock: 'Stock limité',
        reviews: [
          {
            id: 'r3',
            rating: 5,
            comment: 'Ultra-léger et puissant, parfait pour le télétravail',
            date: '2025-08-25',
            sentiment: 'positive'
          },
          {
            id: 'r4',
            rating: 4,
            comment: 'Bonne machine mais l\'écran pourrait être meilleur',
            date: '2025-08-22',
            sentiment: 'positive'
          }
        ],
        promotions: []
      }
    ]
  },
  {
    id: '3',
    name: 'ElectroShop',
    url: 'https://www.electroshop.example',
    products: [
      {
        id: '301',
        name: 'Tablette MediaPad Pro',
        currentPrice: 449,
        previousPrice: 499,
        priceHistory: [
          { date: '2025-08-05', price: 499 },
          { date: '2025-08-15', price: 479 },
          { date: '2025-08-25', price: 449 }
        ],
        stock: 'En stock',
        reviews: [
          {
            id: 'r5',
            rating: 2,
            comment: 'Écran tactile peu réactif, déçu par la qualité',
            date: '2025-08-27',
            sentiment: 'negative'
          },
          {
            id: 'r6',
            rating: 3,
            comment: 'Rapport qualité-prix correct mais pas exceptionnel',
            date: '2025-08-24',
            sentiment: 'neutral'
          }
        ],
        promotions: [
          {
            id: 'p2',
            type: 'Cadeau',
            value: 'Étui offert',
            startDate: '2025-08-24',
            endDate: '2025-09-05'
          }
        ]
      }
    ]
  },
  {
    id: '4',
    name: 'GadgetZone',
    url: 'https://www.gadgetzone.example',
    products: [
      {
        id: '401',
        name: 'Écouteurs sans fil SoundPro X',
        currentPrice: 129,
        previousPrice: 179,
        priceHistory: [
          { date: '2025-08-10', price: 179 },
          { date: '2025-08-20', price: 149 },
          { date: '2025-08-27', price: 129 }
        ],
        stock: 'En stock',
        reviews: [
          {
            id: 'r7',
            rating: 5,
            comment: 'Qualité sonore exceptionnelle et très confortable',
            date: '2025-08-26',
            sentiment: 'positive'
          },
          {
            id: 'r8',
            rating: 4.5,
            comment: 'Excellent rapport qualité-prix, bonne autonomie',
            date: '2025-08-23',
            sentiment: 'positive'
          }
        ],
        promotions: [
          {
            id: 'p3',
            type: 'Pourcentage',
            value: '28%',
            startDate: '2025-08-20',
            endDate: '2025-09-01'
          }
        ]
      }
    ]
  }
];

// Statistiques générales
export const stats = {
  prixMoyenDuMarché: 669.25,
  variationPrixHebdo: -4.2,
  produitsSurveillés: 24,
  alertesAujourdhui: 7,
  concurrentsActifs: 12
};

// Données pour graphiques
export const priceEvolutionData = {
  labels: ['24 Juil', '31 Juil', '07 Août', '14 Août', '21 Août', '28 Août'],
  datasets: [
    {
      label: 'TechWorld',
      data: [1050, 1020, 990, 999, 949, 899],
      borderColor: 'rgb(255, 99, 132)',
      backgroundColor: 'rgba(255, 99, 132, 0.5)',
      tension: 0.3,
    },
    {
      label: 'DigiMart',
      data: [1420, 1400, 1380, 1399, 1349, 1299],
      borderColor: 'rgb(53, 162, 235)',
      backgroundColor: 'rgba(53, 162, 235, 0.5)',
      tension: 0.3,
    },
    {
      label: 'ElectroShop',
      data: [520, 510, 500, 499, 479, 449],
      borderColor: 'rgb(75, 192, 192)',
      backgroundColor: 'rgba(75, 192, 192, 0.5)',
      tension: 0.3,
    },
    {
      label: 'GadgetZone',
      data: [190, 185, 180, 179, 149, 129],
      borderColor: 'rgb(255, 159, 64)',
      backgroundColor: 'rgba(255, 159, 64, 0.5)',
      tension: 0.3,
    }
  ]
};

export const sentimentData = {
  labels: ['Positifs', 'Neutres', 'Négatifs'],
  datasets: [
    {
      data: [65, 25, 10],
      backgroundColor: [
        'rgba(75, 192, 192, 0.6)',
        'rgba(255, 206, 86, 0.6)',
        'rgba(255, 99, 132, 0.6)'
      ],
      borderColor: [
        'rgba(75, 192, 192, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(255, 99, 132, 1)'
      ],
      borderWidth: 1
    }
  ]
};

export const promotionsData = {
  labels: ['Sans promotion', 'Réduction', 'Cadeau offert', 'Frais de port offerts'],
  datasets: [
    {
      data: [45, 30, 15, 10],
      backgroundColor: [
        'rgba(201, 203, 207, 0.6)',
        'rgba(255, 99, 132, 0.6)',
        'rgba(54, 162, 235, 0.6)',
        'rgba(153, 102, 255, 0.6)'
      ],
      borderColor: [
        'rgba(201, 203, 207, 1)',
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(153, 102, 255, 1)'
      ],
      borderWidth: 1
    }
  ]
};

export const stockData = {
  labels: ['En stock', 'Stock limité', 'Rupture de stock'],
  datasets: [
    {
      data: [70, 20, 10],
      backgroundColor: [
        'rgba(75, 192, 192, 0.6)',
        'rgba(255, 206, 86, 0.6)',
        'rgba(255, 99, 132, 0.6)'
      ],
      borderColor: [
        'rgba(75, 192, 192, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(255, 99, 132, 1)'
      ],
      borderWidth: 1
    }
  ]
};

export const recentAlerts = [
  { 
    id: 'a1',
    type: 'price',
    message: 'Baisse de prix sur "Smartphone Galaxy Ultra Z" chez TechWorld (-10%)',
    date: '2025-08-27 08:15',
    priority: 'high'
  },
  { 
    id: 'a2',
    type: 'stock',
    message: 'Stock limité pour "Ordinateur Portable ProBook Air" chez DigiMart',
    date: '2025-08-27 07:30',
    priority: 'medium'
  },
  { 
    id: 'a3',
    type: 'promo',
    message: 'Nouvelle promotion: Étui offert pour "Tablette MediaPad Pro" chez ElectroShop',
    date: '2025-08-26 14:45',
    priority: 'medium'
  },
  { 
    id: 'a4',
    type: 'review',
    message: 'Avis négatif important sur "Tablette MediaPad Pro" chez ElectroShop',
    date: '2025-08-26 09:20',
    priority: 'low'
  },
  { 
    id: 'a5',
    type: 'price',
    message: 'Baisse de prix sur "Écouteurs sans fil SoundPro X" chez GadgetZone (-28%)',
    date: '2025-08-25 16:10',
    priority: 'high'
  }
];
