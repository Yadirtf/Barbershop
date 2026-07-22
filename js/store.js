/**
 * Store Manager for BarberFlow Prototype
 * Handles LocalStorage persistence, seed data initialization, and reactivity events.
 */

const STORAGE_KEYS = {
  USERS: "bf_users",
  APPOINTMENTS: "bf_appointments",
  SERVICES: "bf_services",
  SETTINGS: "bf_settings",
  CURRENT_USER: "bf_current_user"
};

class BarberStore {
  constructor() {
    this.init();
  }

  init() {
    // Seed initial data if not present
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      this.resetToSeedData();
    }
  }

  resetToSeedData() {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(INITIAL_USERS));
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(INITIAL_APPOINTMENTS));
    localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(INITIAL_SERVICES));
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(INITIAL_SETTINGS));
    // Default current user to Admin
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(INITIAL_USERS[0]));
    this.notifyChange();
  }

  notifyChange() {
    window.dispatchEvent(new CustomEvent("barberstore:changed"));
  }

  // --- USERS ---
  getUsers() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [];
    } catch {
      return [];
    }
  }

  getBarbers() {
    return this.getUsers().filter(u => u.role === "barber" || u.role === "admin");
  }

  getClients() {
    return this.getUsers().filter(u => u.role === "client");
  }

  getUserById(id) {
    return this.getUsers().find(u => u.id === id);
  }

  getUserByEmailOrPhone(identifier) {
    const term = identifier.trim().toLowerCase();
    return this.getUsers().find(u => 
      u.email.toLowerCase() === term || u.phone.trim() === term
    );
  }

  addUser(user) {
    const users = this.getUsers();
    const newUser = {
      id: "usr-" + Date.now(),
      cutsCompleted: 0,
      avatar: user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.firstName}`,
      ...user
    };
    users.push(newUser);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    this.notifyChange();
    return newUser;
  }

  updateUser(id, updates) {
    const users = this.getUsers();
    const index = users.findIndex(u => u.id === id);
    if (index !== -1) {
      users[index] = { ...users[index], ...updates };
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
      
      // If updating current logged user, update session as well
      const currentUser = this.getCurrentUser();
      if (currentUser && currentUser.id === id) {
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(users[index]));
      }
      
      this.notifyChange();
      return users[index];
    }
    return null;
  }

  // --- CURRENT SESSION ---
  getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER));
    } catch {
      return null;
    }
  }

  setCurrentUser(user) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    this.notifyChange();
  }

  // --- SERVICES ---
  getServices() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.SERVICES)) || [];
    } catch {
      return [];
    }
  }

  // --- SETTINGS ---
  getSettings() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS)) || INITIAL_SETTINGS;
    } catch {
      return INITIAL_SETTINGS;
    }
  }

  updateSettings(newSettings) {
    const current = this.getSettings();
    const updated = { ...current, ...newSettings };
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(updated));
    this.notifyChange();
    return updated;
  }

  // --- APPOINTMENTS ---
  getAppointments() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.APPOINTMENTS)) || [];
    } catch {
      return [];
    }
  }

  getAppointmentsByBarber(barberId) {
    return this.getAppointments().filter(a => a.barberId === barberId);
  }

  getAppointmentsByClient(clientId) {
    return this.getAppointments().filter(a => a.clientId === clientId);
  }

  addAppointment(aptData) {
    const apts = this.getAppointments();
    const newApt = {
      id: "apt-" + Date.now(),
      status: "confirmed", // Default confirmed
      createdAt: new Date().toISOString(),
      ...aptData
    };
    apts.push(newApt);
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(apts));
    this.notifyChange();
    return newApt;
  }

  updateAppointmentStatus(id, newStatus) {
    const apts = this.getAppointments();
    const apt = apts.find(a => a.id === id);
    if (apt) {
      const oldStatus = apt.status;
      apt.status = newStatus;
      localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(apts));

      // If status changed to 'completed', increment client's cuts count
      if (newStatus === "completed" && oldStatus !== "completed") {
        const client = this.getUserById(apt.clientId);
        if (client) {
          this.updateUser(client.id, {
            cutsCompleted: (client.cutsCompleted || 0) + 1
          });
        }
      }

      this.notifyChange();
      return apt;
    }
    return null;
  }

  deleteAppointment(id) {
    let apts = this.getAppointments();
    apts = apts.filter(a => a.id !== id);
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(apts));
    this.notifyChange();
  }
}

// Global Singleton Instance
window.store = new BarberStore();
