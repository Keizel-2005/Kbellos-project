export const dashboardStats = {
  clients: {
    value: '248',
    description: '+12 este mes'
  },

  appointments: {
    value: '12',
    description: '4 próximas citas'
  },

  income: {
    value: '₡385.000',
    description: '+8.4% este mes'
  },

  services: {
    value: '86',
    description: '+15 esta semana'
  }
};


export const appointments = [
  {
    id: 1,
    date: '2026-08-08',
    time: '09:00',
    client: 'María González',
    service: 'Corte + Peinado',
    status: 'Confirmada'
  },

  {
    id: 2,
    date: '2026-08-08',
    time: '10:30',
    client: 'Ana Rodríguez',
    service: 'Tratamiento capilar',
    status: 'Pendiente'
  },

  {
    id: 3,
    date: '2026-08-08',
    time: '12:00',
    client: 'Laura Vargas',
    service: 'Coloración',
    status: 'Confirmada'
  },

  {
    id: 4,
    date: '2026-08-08',
    time: '14:30',
    client: 'Sofía Martínez',
    service: 'Corte de cabello',
    status: 'Confirmada'
  },

  {
    id: 5,
    date: '2026-08-09',
    time: '09:30',
    client: 'Carolina Méndez',
    service: 'Balayage',
    status: 'Confirmada'
  },

  {
    id: 6,
    date: '2026-08-10',
    time: '11:00',
    client: 'Gabriela López',
    service: 'Tratamiento capilar',
    status: 'Pendiente'
  }
];

export const recentClients = [
  {
    id: 1,
    name: 'María González',
    phone: '8888-1234',
    lastVisit: 'Hoy'
  },

  {
    id: 2,
    name: 'Ana Rodríguez',
    phone: '8777-4567',
    lastVisit: 'Hoy'
  },

  {
    id: 3,
    name: 'Laura Vargas',
    phone: '8666-7890',
    lastVisit: 'Ayer'
  },

  {
    id: 4,
    name: 'Sofía Martínez',
    phone: '8555-1234',
    lastVisit: 'Hace 2 días'
  }
];

export const popularServices = [
  {
    id: 1,
    icon: 'bi-scissors',
    name: 'Corte de cabello',
    count: 32,
    percentage: 82
  },

  {
    id: 2,
    icon: 'bi-palette',
    name: 'Coloración',
    count: 24,
    percentage: 68
  },

  {
    id: 3,
    icon: 'bi-stars',
    name: 'Balayage',
    count: 18,
    percentage: 52
  },

  {
    id: 4,
    icon: 'bi-droplet',
    name: 'Tratamiento capilar',
    count: 14,
    percentage: 41
  }
];

export const recentActivity = [
  {
    id: 1,
    icon: 'bi-person-plus',
    title: 'Nuevo cliente',
    description: 'Sofía Martínez se registró'
  },

  {
    id: 2,
    icon: 'bi-calendar-check',
    title: 'Nueva cita',
    description: 'Cita agendada para mañana'
  },

  {
    id: 3,
    icon: 'bi-cash-stack',
    title: 'Nuevo ingreso',
    description: '₡25.000 registrados'
  }
];


export const gallery = [

  {
    id: 1,
    title: 'Balayage natural',
    category: 'Coloración',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035',
    description: 'Balayage con acabado natural.',
    status: 'Publicado'
  },

  {
    id: 2,
    title: 'Corte femenino',
    category: 'Cortes',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e',
    description: 'Corte moderno y elegante.',
    status: 'Publicado'
  },

  {
    id: 3,
    title: 'Peinado para evento',
    category: 'Peinados',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2',
    description: 'Peinado elegante para ocasión especial.',
    status: 'Publicado'
  }

];

export const income = [

  {
    id: 1,
    date: '2026-08-08',
    client: 'María González',
    service: 'Corte + Peinado',
    amount: 15000,
    paymentMethod: 'Efectivo',
    status: 'Pagado',
    notes: ''
  },

  {
    id: 2,
    date: '2026-08-08',
    client: 'Ana Rodríguez',
    service: 'Tratamiento capilar',
    amount: 25000,
    paymentMethod: 'Tarjeta',
    status: 'Pagado',
    notes: ''
  },

  {
    id: 3,
    date: '2026-08-08',
    client: 'Laura Vargas',
    service: 'Coloración',
    amount: 35000,
    paymentMethod: 'SINPE',
    status: 'Pagado',
    notes: ''
  },

  {
    id: 4,
    date: '2026-08-09',
    client: 'Carolina Méndez',
    service: 'Balayage',
    amount: 45000,
    paymentMethod: 'Tarjeta',
    status: 'Pagado',
    notes: ''
  },

  {
    id: 5,
    date: '2026-08-10',
    client: 'Gabriela López',
    service: 'Tratamiento capilar',
    amount: 20000,
    paymentMethod: 'Efectivo',
    status: 'Pagado',
    notes: ''
  }

];