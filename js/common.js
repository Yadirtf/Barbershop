/**
 * Common Layout Engine & Auth Route Guard for BarberFlow Multi-Page App
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Auth Guard
  enforceAuthGuard();

  // 2. Render Sidebar Navigation & Mobile Bottom Nav
  renderLayoutNavigation();

  // 3. Render Floating Demo Switcher Widget
  renderFloatingDemoWidget();

  // 4. Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

function enforceAuthGuard() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const publicPages = ["login.html", "register.html", "index.html"];

  const currentUser = window.store.getCurrentUser();

  // Redirect to login if unauthenticated on private pages
  if (!currentUser && !publicPages.includes(currentPage)) {
    window.location.href = "login.html";
    return;
  }

  if (currentUser) {
    // Role permissions check
    if (currentPage === "admin.html" && currentUser.role !== "admin") {
      alert("Acceso denegado: Se requiere perfil de Administrador.");
      window.location.href = currentUser.role === "barber" ? "barber.html" : "client.html";
    } else if (currentPage === "barber.html" && currentUser.role === "client") {
      alert("Acceso denegado: Esta vista es exclusiva para el personal barbero.");
      window.location.href = "client.html";
    }
  }
}

function renderLayoutNavigation() {
  const sidebarContainer = document.getElementById("appSidebarContainer");
  const mobileNavContainer = document.getElementById("appMobileNavContainer");
  
  if (!sidebarContainer) return;

  const currentUser = window.store.getCurrentUser();
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  if (!currentUser) {
    sidebarContainer.innerHTML = '';
    return;
  }

  // Define nav links based on role
  let navItems = [];

  if (currentUser.role === "admin") {
    navItems = [
      { page: "admin.html", label: "Panel Admin", icon: "layout-dashboard" },
      { page: "barber.html", label: "Agenda Barberos", icon: "calendar-range" },
      { page: "client.html", label: "Portal Cliente", icon: "smartphone" },
      { page: "visagismo.html", label: "Visagismo Capilar", icon: "sparkles" }
    ];
  } else if (currentUser.role === "barber") {
    navItems = [
      { page: "barber.html", label: "Mi Agenda", icon: "calendar" },
      { page: "client.html", label: "Portal Cliente", icon: "smartphone" },
      { page: "visagismo.html", label: "Visagismo Studio", icon: "sparkles" }
    ];
  } else {
    // Client
    navItems = [
      { page: "client.html", label: "Agendar Cita", icon: "scissors" },
      { page: "visagismo.html", label: "Visagismo Studio", icon: "sparkles" }
    ];
  }

  // Sidebar HTML
  sidebarContainer.innerHTML = `
    <aside class="app-sidebar">
      <div class="sidebar-brand">
        <div class="logo-box">
          <i data-lucide="scissors" style="width: 22px; height: 22px; color: #000;"></i>
        </div>
        <div>
          <div class="brand-name">IMPERIUM BARBER</div>
          <span style="font-size: 10px; color: var(--accent-gold); font-weight: 700;">MAQUETA OFICIAL</span>
        </div>
      </div>

      <ul class="sidebar-nav-list">
        ${navItems.map(item => `
          <li class="sidebar-nav-item">
            <a href="${item.page}" class="${currentPage === item.page ? 'active' : ''}">
              <i data-lucide="${item.icon}" style="width: 18px; height: 18px;"></i>
              ${item.label}
            </a>
          </li>
        `).join('')}
      </ul>

      <div class="sidebar-user-footer">
        <div class="user-profile-info">
          <img src="${currentUser.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + currentUser.firstName}">
          <div>
            <div class="user-name">${currentUser.firstName} ${currentUser.lastName || ''}</div>
            <div class="user-role">${currentUser.role === 'admin' ? '👑 Admin' : (currentUser.role === 'barber' ? '💈 Staff Barbero' : '👤 Cliente')}</div>
          </div>
        </div>

        <div style="display: flex; gap: 4px;">
          <button class="btn-logout" id="btnSidebarResetDemo" title="Limpiar Caché y Restablecer Demo" style="color: var(--accent-gold);">
            <i data-lucide="rotate-ccw" style="width: 18px; height: 18px;"></i>
          </button>
          <button class="btn-logout" id="btnLogout" title="Cerrar Sesión">
            <i data-lucide="log-out" style="width: 18px; height: 18px;"></i>
          </button>
        </div>
      </div>
    </aside>
  `;

  // Mobile Bottom Nav HTML
  if (mobileNavContainer) {
    mobileNavContainer.innerHTML = `
      <nav class="mobile-bottom-nav">
        <ul>
          ${navItems.map(item => `
            <li>
              <a href="${item.page}" class="${currentPage === item.page ? 'active' : ''}">
                <i data-lucide="${item.icon}" style="width: 20px; height: 20px;"></i>
                <span>${item.label}</span>
              </a>
            </li>
          `).join('')}
        </ul>
      </nav>
    `;
  }

  // Bind Logout & Reset
  document.getElementById("btnLogout")?.addEventListener('click', () => {
    window.AuthModule.logout();
    window.location.href = "login.html";
  });

  document.getElementById("btnSidebarResetDemo")?.addEventListener('click', () => {
    window.showConfirmModal({
      title: "🔄 Restablecer Datos de Prueba",
      message: "¿Deseas limpiar la caché local y restablecer los datos de la barbería (barberos, citas, cupones) a su estado inicial de fábrica?",
      confirmText: "Sí, Restablecer Todo",
      cancelText: "Cancelar",
      onConfirm: () => {
        window.store.resetToSeedData();
        window.showToast("¡Caché limpiada y datos restablecidos correctamente!", "success", "Reinicio Exitoso");
        setTimeout(() => {
          window.location.reload();
        }, 800);
      }
    });
  });
}

function renderFloatingDemoWidget() {
  const users = window.store.getUsers();
  const currentUser = window.store.getCurrentUser();

  const admin = users.find(u => u.role === "admin");
  const barber = users.find(u => u.role === "barber");
  const client = users.find(u => u.role === "client");

  const widget = document.createElement("div");
  widget.className = "demo-floating-widget";
  widget.innerHTML = `
    <span class="widget-label">⚡ PROBAR COMO:</span>
    <select id="selectFloatingRole">
      <option value="${admin?.id}" ${currentUser?.id === admin?.id ? 'selected' : ''}>👑 Admin (${admin?.firstName})</option>
      <option value="${barber?.id}" ${currentUser?.id === barber?.id ? 'selected' : ''}>💈 Barbero (${barber?.firstName})</option>
      <option value="${client?.id}" ${currentUser?.id === client?.id ? 'selected' : ''}>👤 Cliente (${client?.firstName})</option>
    </select>
    <button id="btnTrigger15mModalSim" class="btn-primary btn-sm" style="padding: 4px 10px; font-size: 11px;">
      <i data-lucide="bell" style="width: 12px; height: 12px;"></i> Alerta 15m
    </button>
    <button id="btnResetDemoData" class="btn-secondary btn-sm" style="padding: 4px 10px; font-size: 11px; color: var(--status-danger); border-color: rgba(239, 68, 68, 0.4);" title="Limpiar Caché y Restablecer Datos de Prueba">
      <i data-lucide="rotate-ccw" style="width: 12px; height: 12px;"></i> Reiniciar Demo
    </button>
  `;

  document.body.appendChild(widget);

  document.getElementById("selectFloatingRole")?.addEventListener('change', (e) => {
    const targetUserId = e.target.value;
    window.AuthModule.switchUser(targetUserId);
    const user = window.store.getCurrentUser();
    
    // Redirect to home view for that role
    if (user.role === "admin") window.location.href = "admin.html";
    else if (user.role === "barber") window.location.href = "barber.html";
    else window.location.href = "client.html";
  });

  document.getElementById("btnTrigger15mModalSim")?.addEventListener('click', () => {
    // Trigger Anti No-Show Modal if available on current page
    if (typeof window.trigger15MinReminderSim === "function") {
      window.trigger15MinReminderSim();
    } else {
      window.showToast("Navega al portal de cliente para probar la simulación de confirmación a 15 min.", "info", "Simulación Anti No-Show");
    }
  });

  document.getElementById("btnResetDemoData")?.addEventListener('click', () => {
    window.showConfirmModal({
      title: "🔄 Restablecer Datos de Prueba",
      message: "¿Deseas limpiar la caché local y restablecer los datos de la barbería (barberos, citas, cupones) a su estado inicial de fábrica?",
      confirmText: "Sí, Restablecer Todo",
      cancelText: "Cancelar",
      onConfirm: () => {
        window.store.resetToSeedData();
        window.showToast("¡Caché limpiada y datos restablecidos correctamente!", "success", "Reinicio Exitoso");
        setTimeout(() => {
          window.location.reload();
        }, 800);
      }
    });
  });
}

/**
 * CUSTOM TOAST NOTIFICATION SYSTEM
 * Replaces native browser alert() with sleek slate gold cards
 */
window.showToast = function(message, type = "success", title = "") {
  let container = document.getElementById("globalToastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "globalToastContainer";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast-card toast-${type}`;

  const iconMap = {
    success: 'check-circle-2',
    error: 'alert-triangle',
    info: 'bell'
  };

  const defaultTitles = {
    success: '¡Operación Exitosa!',
    error: 'Atención / Error',
    info: 'Notificación'
  };

  toast.innerHTML = `
    <div class="toast-icon">
      <i data-lucide="${iconMap[type] || 'info'}" style="width: 22px; height: 22px;"></i>
    </div>
    <div class="toast-content">
      <div class="toast-title">${title || defaultTitles[type]}</div>
      <div class="toast-message">${message}</div>
    </div>
  `;

  container.appendChild(toast);
  if (window.lucide) window.lucide.createIcons();

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(60px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
};

/**
 * CUSTOM CONFIRMATION MODAL SYSTEM
 * Replaces native browser confirm() with elegant modal dialogs
 */
window.showConfirmModal = function({ title = "💡 Confirmar Acción", message, confirmText = "Sí, Confirmar", cancelText = "Cancelar", onConfirm, onCancel }) {
  const modalOverlay = document.createElement("div");
  modalOverlay.className = "modal-overlay active";

  modalOverlay.innerHTML = `
    <div class="modal-box" style="max-width: 440px;">
      <div class="modal-header">
        <div class="modal-icon" style="background: rgba(245, 158, 11, 0.2); color: var(--accent-gold); border-color: var(--accent-gold);">
          <i data-lucide="help-circle" style="width: 24px; height: 24px;"></i>
        </div>
        <div style="margin-left: 14px; flex: 1;">
          <h2 class="section-title" style="font-size: 18px;">${title}</h2>
        </div>
      </div>

      <div style="margin: 16px 0; font-size: 14px; color: var(--text-muted); line-height: 1.5;">
        ${message}
      </div>

      <div class="modal-actions">
        <button class="btn-secondary btnCancelDialog">${cancelText}</button>
        <button class="btn-primary btnConfirmDialog">${confirmText}</button>
      </div>
    </div>
  `;

  document.body.appendChild(modalOverlay);
  if (window.lucide) window.lucide.createIcons();

  modalOverlay.querySelector(".btnConfirmDialog").addEventListener("click", () => {
    modalOverlay.remove();
    if (typeof onConfirm === "function") onConfirm();
  });

  modalOverlay.querySelector(".btnCancelDialog").addEventListener("click", () => {
    modalOverlay.remove();
    if (typeof onCancel === "function") onCancel();
  });
};

