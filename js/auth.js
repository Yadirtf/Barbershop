/**
 * Authentication & Role Management Module for BarberFlow
 */

const AuthModule = {
  // Login user with phone/email and password
  login(identifier, password) {
    const user = window.store.getUserByEmailOrPhone(identifier);
    if (!user) {
      return { success: false, message: "Usuario no encontrado. Revisa el correo o número de celular." };
    }
    if (user.password !== password) {
      return { success: false, message: "Contraseña incorrecta." };
    }
    window.store.setCurrentUser(user);
    return { success: true, user };
  },

  // Register new Client
  registerClient(data) {
    const existing = window.store.getUserByEmailOrPhone(data.email) || window.store.getUserByEmailOrPhone(data.phone);
    if (existing) {
      return { success: false, message: "Ya existe un usuario registrado con este correo o teléfono." };
    }

    const newUser = window.store.addUser({
      role: "client",
      firstName: data.firstName,
      lastName: data.lastName,
      name: `${data.firstName} ${data.lastName}`,
      email: data.email,
      phone: data.phone,
      password: data.password,
      cutsCompleted: 0
    });

    window.store.setCurrentUser(newUser);
    return { success: true, user: newUser };
  },

  // Create Staff Barber (Only accessible by Admin)
  createStaffBarber(data) {
    const currentUser = window.store.getCurrentUser();
    if (!currentUser || currentUser.role !== "admin") {
      return { success: false, message: "Acceso denegado: Solo el Administrador puede agregar miembros al personal." };
    }

    const existing = window.store.getUserByEmailOrPhone(data.email);
    if (existing) {
      return { success: false, message: "Ya existe un usuario con este correo electrónico." };
    }

    const newBarber = window.store.addUser({
      role: "barber",
      firstName: data.firstName,
      lastName: data.lastName,
      name: `${data.firstName} ${data.lastName}`,
      email: data.email,
      phone: data.phone,
      password: data.password || "barber123",
      specialty: data.specialty || "Barbero Profesional",
      workingHours: { start: "08:00", end: "20:00" },
      createdById: currentUser.id
    });

    return { success: true, barber: newBarber };
  },

  // Switch role quickly for demo testing
  switchUser(userId) {
    const user = window.store.getUserById(userId);
    if (user) {
      window.store.setCurrentUser(user);
      return true;
    }
    return false;
  },

  logout() {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    window.store.notifyChange();
  },

  // Helper guards
  isAdmin() {
    const user = window.store.getCurrentUser();
    return user && user.role === "admin";
  },

  isBarber() {
    const user = window.store.getCurrentUser();
    return user && (user.role === "barber" || user.role === "admin");
  },

  isClient() {
    const user = window.store.getCurrentUser();
    return user && user.role === "client";
  }
};

window.AuthModule = AuthModule;
