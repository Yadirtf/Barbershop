/**
 * Seed data for BarberFlow Interactive Mockup
 * Provides realistic initial state for Admin, Barber Staff, Clients, Services, Appointments, and Visagism guides.
 */

const INITIAL_SERVICES = [
  {
    id: "srv-1",
    name: "Corte Clásico & Fade",
    description: "Corte personalizado con degradado a navaja o tijera, lavado y peinado con producto premium.",
    durationMinutes: 45,
    price: 35000,
    icon: "✂️"
  },
  {
    id: "srv-2",
    name: "Perfilado & Ritual de Barba",
    description: "Diseño y perfilado de barba con toalla caliente, aceites hidratantes y masaje facial.",
    durationMinutes: 30,
    price: 25000,
    icon: "🪒"
  },
  {
    id: "srv-3",
    name: "Combo VIP (Corte + Barba)",
    description: "Experiencia completa: Corte de autor, tratamiento de barba, lavado y asesoría de visagismo.",
    durationMinutes: 65,
    price: 52000,
    icon: "👑"
  },
  {
    id: "srv-4",
    name: "Asesoría de Visagismo Capilar",
    description: "Análisis morfológico de rostro y cráneo para definir la estructura de corte ideal.",
    durationMinutes: 20,
    price: 15000,
    icon: "📐"
  }
];

const INITIAL_USERS = [
  {
    id: "usr-admin-1",
    role: "admin",
    name: "Brayan (Master Barber & Fundador)",
    firstName: "Brayan",
    lastName: "Fundador",
    email: "brayan@barberflow.com",
    phone: "3001234567",
    password: "admin",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    specialty: "Master Barber & Fundador"
  },
  {
    id: "usr-barber-1",
    role: "barber",
    name: "Mateo 'Fade Master' Silva",
    firstName: "Mateo",
    lastName: "Silva",
    email: "mateo@barberflow.com",
    phone: "3119876543",
    password: "barber123",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    specialty: "Especialista en Skin Fade & Freestyles",
    workingHours: { start: "08:00", end: "20:00" },
    createdById: "usr-admin-1"
  },
  {
    id: "usr-barber-2",
    role: "barber",
    name: "Carlos 'Beard King' Gómez",
    firstName: "Carlos",
    lastName: "Gómez",
    email: "carlos@barberflow.com",
    phone: "3205551234",
    password: "barber123",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    specialty: "Rituales de Barba & Cortes Clásicos",
    workingHours: { start: "09:00", end: "19:00" },
    createdById: "usr-admin-1"
  },
  {
    id: "usr-client-1",
    role: "client",
    name: "David Restrepo",
    firstName: "David",
    lastName: "Restrepo",
    email: "david@gmail.com",
    phone: "3154448899",
    password: "client123",
    avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=200",
    cutsCompleted: 4,
    visagismoProfile: {
      faceShape: "cuadrado",
      hairTexture: "liso_grueso",
      notes: "Prefiere perfilado de cejas sutil. Degradado marcado 0.5."
    }
  },
  {
    id: "usr-client-2",
    role: "client",
    name: "Santiago Morales",
    firstName: "Santiago",
    lastName: "Morales",
    email: "santiago@outlook.com",
    phone: "3017772233",
    password: "client123",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200",
    cutsCompleted: 7, // Con meta en 5 ya habría redimido o tendría disponible!
    visagismoProfile: {
      faceShape: "redondo",
      hairTexture: "ondulado",
      notes: "Evitar volumen a los lados para estilizar rostro."
    }
  }
];

// Helper to get today's date formatted YYYY-MM-DD
function getTodayString(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}

const INITIAL_APPOINTMENTS = [
  {
    id: "apt-1",
    clientId: "usr-client-1",
    clientName: "David Restrepo",
    clientPhone: "3154448899",
    barberId: "usr-barber-1",
    barberName: "Mateo 'Fade Master' Silva",
    serviceId: "srv-3",
    serviceName: "Combo VIP (Corte + Barba)",
    price: 52000,
    date: getTodayString(0),
    time: "10:30",
    status: "confirmed", // 'pending_confirmation', 'confirmed', 'completed', 'canceled'
    createdAt: new Date().toISOString(),
    isFreeCut: false
  },
  {
    id: "apt-2",
    clientId: "usr-client-2",
    clientName: "Santiago Morales",
    clientPhone: "3017772233",
    barberId: "usr-barber-1",
    barberName: "Mateo 'Fade Master' Silva",
    serviceId: "srv-1",
    serviceName: "Corte Clásico & Fade",
    price: 35000,
    date: getTodayString(0),
    time: "14:00",
    status: "pending_confirmation", // Simula la cita que necesita confirmación a 15 min!
    createdAt: new Date().toISOString(),
    isFreeCut: false
  },
  {
    id: "apt-3",
    clientId: "usr-client-1",
    clientName: "David Restrepo",
    clientPhone: "3154448899",
    barberId: "usr-barber-2",
    barberName: "Carlos 'Beard King' Gómez",
    serviceId: "srv-2",
    serviceName: "Perfilado & Ritual de Barba",
    price: 25000,
    date: getTodayString(1),
    time: "11:00",
    status: "confirmed",
    createdAt: new Date().toISOString(),
    isFreeCut: false
  }
];

const INITIAL_SETTINGS = {
  freeCutThreshold: 5, // Cada 5 cortes 1 gratis
  businessName: "Imperium Master Barbershop",
  whatsappNumber: "+573001234567",
  autoReminderMinutes: 15,
  openTime: "08:00",
  closeTime: "20:00"
};

const VISAGISMO_GUIDES = {
  cuadrado: {
    title: "Rostro Cuadrado",
    tagline: "Facciones fuertes, mandíbula marcada",
    description: "Este tipo de rostro transmite masculinidad y firmeza. Ideal para cortes con volumen superior y degradados altos que suavicen el ancho facial.",
    recommendedStyles: [
      "Mid or High Skin Fade con Pompadour",
      "Texturizado corto arriba (Crop Top)",
      "Barba corta perfilada para resaltar la mandíbula sin agrandarla"
    ],
    avoid: "Cortes completamente rapados uniformes o flequillos planos.",
    icon: '<i data-lucide="square" style="width: 32px; height: 32px; color: var(--accent-gold);"></i>'
  },
  redondo: {
    title: "Rostro Redondo",
    tagline: "Ángulos suaves, anchura y longitud similares",
    description: "Buscamos crear la ilusión de alargamiento y altura vertical en la cabeza.",
    recommendedStyles: [
      "Quiff o Tupé con bastante altura vertical",
      "Fade bajo o medio bien apretado a los lados",
      "Barba en punta o estilo candado para alargar el mentón"
    ],
    avoid: "Mucho volumen a los lados o cortes redondos tipo tazón.",
    icon: '<i data-lucide="circle" style="width: 32px; height: 32px; color: var(--accent-gold);"></i>'
  },
  ovalado: {
    title: "Rostro Ovalado",
    tagline: "El rostro simétrico ideal",
    description: "Proporciones equilibradas que se adaptan prácticamente a cualquier tipo de corte o peinado.",
    recommendedStyles: [
      "Slicked Back (Peinado hacia atrás) con barba de 3 días",
      "Buzz Cut con degradado limpio",
      "Corte largo texturizado"
    ],
    avoid: "Flequillos largos que tapen demasiado la frente.",
    icon: '<i data-lucide="sparkles" style="width: 32px; height: 32px; color: var(--accent-gold);"></i>'
  },
  diamante: {
    title: "Rostro Diamante",
    tagline: "Pómulos anchos, frente y barbilla estrechas",
    description: "Buscamos aportar suavidad a los pómulos y llenar ligeramente el mentón.",
    recommendedStyles: [
      "Corte con caída natural o raya al lado",
      "Texturizado medio con flequillo suave hacia un lado",
      "Barba tupida o cuadrada para dar cuerpo a la parte inferior"
    ],
    avoid: "Degradados extremadamente altos que dejen los pómulos muy expuestos.",
    icon: '<i data-lucide="gem" style="width: 32px; height: 32px; color: var(--accent-gold);"></i>'
  }
};
