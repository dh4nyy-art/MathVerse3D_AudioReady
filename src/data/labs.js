export const LABS = [
  {
    id: 'vector', title: 'Laboratorium Navigasi Vektor', shortLabel: 'VEKTOR', icon: '🧭',
    status: 'playable', position: [-12, 0, -9], color: '#0d9488', badge: 'Navigator Vektor',
    description: 'Eksplorasi vektor gerak dan resultan melalui navigasi visual.',
  },
  {
    id: 'stats', title: 'Observatorium Data Kota', shortLabel: 'STATISTIKA', icon: '📊',
    status: 'playable', position: [12, 0, -9], color: '#d97706', badge: 'Analis Data Kota',
    description: 'Eksplorasi distribusi data, pencilan, dan hubungan dua variabel.',
  },
  {
    id: 'circle', title: 'Pusat Radar Lingkaran', shortLabel: 'LINGKARAN', icon: '🎯',
    status: 'playable', position: [0, 0, -18], color: '#4f46e5', badge: 'Operator Radar Geometri',
    description: 'Geser pusat radar dan radius untuk memahami persamaan lingkaran.',
  },
  {
    id: 'function', title: 'Galeri Transformasi Fungsi', shortLabel: 'FUNGSI', icon: '〽️',
    badge: 'Kurator Transformasi Fungsi', status: 'playable', position: [-13, 0, 16],
    buildingStyle: 'glass-dome', color: '#e879f9',
    description: 'Geser parameter a, h, dan k untuk melihat perubahan grafik parabola.',
  },
  {
    id: 'solid', title: 'Studio Dimensi Tiga', shortLabel: 'DIMENSI 3', icon: '🧊',
    badge: 'Arsitek Ruang 3D', status: 'playable', position: [13, 0, 16],
    buildingStyle: 'polyhedron-lab', color: '#38bdf8',
    description: 'Bangun balok 3D, ubah dimensinya, dan temukan hubungan volume serta luas permukaan.',
  },
];

export const PLAYER_START = [0, 0, 8];
export const CITY_LIMIT = 25;

export const DEFAULT_PROGRESS = {
  nickname: 'Penjelajah', xp: 0, coins: 0, badges: [], laboratoriesVisited: [],
  discoveriesUnlocked: {}, labProgress: {}, xpMilestones: [],
};
