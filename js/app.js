/**
 * Main Controller & View Router for BarberFlow Prototype
 */

document.addEventListener("DOMContentLoaded", () => {
  // Global State Reference
  let currentActiveView = "view-client-dashboard";
  let activeVisagismoShape = null;

  // Initialize
  initApp();

  function initApp() {
    renderRoleSwitcher();
    renderNavigation();
    renderCurrentView();
    bindGlobalEvents();

    // Listen to store changes
    window.addEventListener("barberstore:changed", () => {
      renderRoleSwitcher();
      renderNavigation();
      renderCurrentView();
    });
  }

  // --- ROLE SWITCHER RENDERER ---
  function renderRoleSwitcher() {
    const group = document.getElementById("roleSelectorGroup");
    if (!group) return;

    const users = window.store.getUsers();
    const currentUser = window.store.getCurrentUser();

    // Filter key role personas
    const admin = users.find(u => u.role === "admin");
    const barber = users.find(u => u.role === "barber");
    const client = users.find(u => u.role === "client");

    const personas = [
      { user: admin, label: '<i data-lucide="crown" style="width: 13px; height: 13px;"></i> Admin' },
      { user: barber, label: '<i data-lucide="scissors" style="width: 13px; height: 13px;"></i> Barbero (Staff)' },
      { user: client, label: '<i data-lucide="user" style="width: 13px; height: 13px;"></i> Cliente' }
    ];

    group.innerHTML = personas.map(p => {
      if (!p.user) return '';
      const isActive = currentUser && currentUser.id === p.user.id;
      return `
        <button class="role-btn ${isActive ? 'active' : ''}" data-userid="${p.user.id}">
          ${p.label} (${p.user.firstName})
        </button>
      `;
    }).join('');

    // Bind click events
    group.querySelectorAll('.role-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const userId = e.currentTarget.dataset.userid;
        window.AuthModule.switchUser(userId);
        
        // Auto navigate to relevant view on role switch
        const switchedUser = window.store.getCurrentUser();
        if (switchedUser.role === "admin") switchView("view-admin-dashboard");
        else if (switchedUser.role === "barber") switchView("view-barber-agenda");
        else switchView("view-client-dashboard");
      });
    });

    if (window.lucide) window.lucide.createIcons();
  }

  // --- NAVIGATION TAB RENDERER ---
  function renderNavigation() {
    const nav = document.getElementById("mainNavTabs");
    if (!nav) return;

    const currentUser = window.store.getCurrentUser();
    let tabs = [];

    if (!currentUser) {
      tabs = [{ id: "view-auth", label: '<i data-lucide="log-in" style="width: 15px; height: 15px;"></i> Iniciar Sesión / Registro' }];
    } else if (currentUser.role === "admin") {
      tabs = [
        { id: "view-admin-dashboard", label: '<i data-lucide="layout-dashboard" style="width: 15px; height: 15px;"></i> Panel Admin & Personal' },
        { id: "view-barber-agenda", label: '<i data-lucide="calendar-range" style="width: 15px; height: 15px;"></i> Agenda General Barberos' },
        { id: "view-client-dashboard", label: '<i data-lucide="smartphone" style="width: 15px; height: 15px;"></i> Vista de Agendamiento Cliente' },
        { id: "view-visagismo", label: '<i data-lucide="sparkles" style="width: 15px; height: 15px;"></i> Visagismo Capilar' }
      ];
    } else if (currentUser.role === "barber") {
      tabs = [
        { id: "view-barber-agenda", label: '<i data-lucide="calendar" style="width: 15px; height: 15px;"></i> Mi Agenda de Citas' },
        { id: "view-client-dashboard", label: '<i data-lucide="smartphone" style="width: 15px; height: 15px;"></i> Probar Agendamiento Cliente' },
        { id: "view-visagismo", label: '<i data-lucide="sparkles" style="width: 15px; height: 15px;"></i> Asistente de Visagismo' }
      ];
    } else {
      // Client
      tabs = [
        { id: "view-client-dashboard", label: '<i data-lucide="scissors" style="width: 15px; height: 15px;"></i> Agendar & Mi Perfil' },
        { id: "view-visagismo", label: '<i data-lucide="sparkles" style="width: 15px; height: 15px;"></i> Asistente de Visagismo' }
      ];
    }

    nav.innerHTML = tabs.map(t => `
      <button class="tab-btn ${currentActiveView === t.id ? 'active' : ''}" data-view="${t.id}">
        ${t.label}
      </button>
    `).join('');

    nav.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        switchView(e.currentTarget.dataset.view);
      });
    });

    if (window.lucide) window.lucide.createIcons();
  }

  function switchView(viewId) {
    currentActiveView = viewId;
    document.querySelectorAll('.view-section').forEach(sec => {
      sec.classList.remove('active');
    });
    const target = document.getElementById(viewId);
    if (target) target.classList.add('active');
    renderNavigation();
    renderCurrentView();
  }

  // --- VIEW RENDERERS ---
  function renderCurrentView() {
    const currentUser = window.store.getCurrentUser();
    if (!currentUser && currentActiveView !== "view-auth") {
      switchView("view-auth");
      return;
    }

    switch (currentActiveView) {
      case "view-client-dashboard":
        renderClientDashboard();
        break;
      case "view-admin-dashboard":
        renderAdminDashboard();
        break;
      case "view-barber-agenda":
        renderBarberAgenda();
        break;
      case "view-visagismo":
        renderVisagismoStudio();
        break;
      case "view-auth":
        // Auth form state handled by forms
        break;
    }

    if (window.lucide) window.lucide.createIcons();
  }

  // ==================== VIEW 1: CLIENT DASHBOARD ====================
  function renderClientDashboard() {
    const currentUser = window.store.getCurrentUser();
    if (!currentUser) return;

    // 1. Render Loyalty Status Banner
    const loyaltyCard = document.getElementById("clientLoyaltyCard");
    const loyalty = window.LoyaltyModule.getClientLoyaltyStatus(currentUser.id);

    // Build Stamps items
    let stampsHtml = '';
    for (let i = 1; i <= loyalty.threshold; i++) {
      const isCompleted = i <= loyalty.currentProgress;
      const isReward = i === loyalty.threshold;
      
      stampsHtml += `
        <div class="stamp-item ${isCompleted ? 'active' : ''} ${isReward && isCompleted ? 'reward' : ''}">
          <span>${isReward ? '<i data-lucide="gift" style="width: 20px; height: 20px;"></i>' : (isCompleted ? '<i data-lucide="scissors" style="width: 18px; height: 18px;"></i>' : '<i data-lucide="circle-dashed" style="width: 18px; height: 18px; opacity: 0.4;"></i>')}</span>
          <span class="stamp-label">Corte ${i}</span>
        </div>
      `;
    }

    loyaltyCard.innerHTML = `
      <div class="flex-between">
        <div>
          <span class="brand-badge">Programa de Fidelidad Imperium</span>
          <h2 style="font-size: 24px; margin-top: 6px;">¡Hola, ${currentUser.firstName}! 👋</h2>
          <p class="text-muted" style="font-size: 14px;">
            Llevas <strong>${loyalty.currentProgress}</strong> de <strong>${loyalty.threshold}</strong> cortes completados para tu próximo <strong>Corte GRATIS</strong>.
          </p>
        </div>
        ${loyalty.freeCutsAvailable > 0 ? `
          <div style="background: rgba(16, 185, 129, 0.2); border: 1px solid var(--status-success); padding: 12px 18px; border-radius: var(--radius-md); text-align: center;">
            <div style="display: flex; justify-content: center; margin-bottom: 4px;"><i data-lucide="trophy" style="width: 22px; height: 22px; color: var(--status-success);"></i></div>
            <div style="font-weight: 800; color: var(--status-success); font-size: 14px;">${loyalty.freeCutsAvailable} CORTE GRATIS DISPONIBLE</div>
          </div>
        ` : ''}
      </div>

      <div class="stamps-grid">
        ${stampsHtml}
      </div>

      <div class="progress-bar-container">
        <div class="progress-bar-fill" style="width: ${loyalty.percentage}%;"></div>
      </div>
    `;

    // Show/hide Redeem Checkbox in form
    const redeemGroup = document.getElementById("groupRedeemFreeCut");
    if (redeemGroup) {
      redeemGroup.style.display = loyalty.freeCutsAvailable > 0 ? "block" : "none";
    }

    // 2. Populate Barbers & Services Dropdowns
    const selectBarber = document.getElementById("selectBarber");
    const selectService = document.getElementById("selectService");
    const barbers = window.store.getBarbers();
    const services = window.store.getServices();

    if (selectBarber && barbers.length > 0) {
      selectBarber.innerHTML = barbers.map(b => `
        <option value="${b.id}">${b.name} (${b.specialty || 'Barbero'})</option>
      `).join('');
    }

    if (selectService && services.length > 0) {
      selectService.innerHTML = services.map(s => `
        <option value="${s.id}">${s.icon} ${s.name} - $${s.price.toLocaleString('es-CO')} (${s.durationMinutes} min)</option>
      `).join('');
    }

    // Set default booking date to Today
    const inputDate = document.getElementById("inputBookingDate");
    if (inputDate && !inputDate.value) {
      inputDate.value = new Date().toISOString().split('T')[0];
    }

    // Load initial slots for selected barber & date
    updateSlotsGrid();

    // 3. Render Client Appointments
    renderClientAppointmentsList(currentUser.id);
  }

  function updateSlotsGrid() {
    const barberId = document.getElementById("selectBarber")?.value;
    const dateStr = document.getElementById("inputBookingDate")?.value;
    const container = document.getElementById("containerTimeSlots");

    if (!barberId || !dateStr || !container) return;

    const slots = window.BookingModule.getAvailableSlots(barberId, dateStr);

    if (slots.length === 0) {
      container.innerHTML = '<span class="text-muted" style="font-size: 13px;">No hay horarios disponibles para esta fecha.</span>';
      return;
    }

    container.innerHTML = slots.map(s => `
      <button type="button" class="slot-btn ${!s.available ? 'disabled' : ''}" 
        data-time="${s.time}" ${!s.available ? 'disabled' : ''}>
        ${s.time}
      </button>
    `).join('');

    // Slot click handler
    container.querySelectorAll('.slot-btn:not(.disabled)').forEach(btn => {
      btn.addEventListener('click', (e) => {
        container.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('selected'));
        e.currentTarget.classList.add('selected');
      });
    });
  }

  function renderClientAppointmentsList(clientId) {
    const container = document.getElementById("containerClientAppointments");
    if (!container) return;

    const apts = window.store.getAppointmentsByClient(clientId)
      .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));

    if (apts.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 30px; color: var(--text-muted);">
          <div style="margin-bottom: 8px;"><i data-lucide="calendar" style="width: 36px; height: 36px; opacity: 0.5;"></i></div>
          <p>Aún no tienes citas agendadas.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = apts.map(a => {
      const statusLabels = {
        confirmed: "Confirmada",
        pending_confirmation: "Confirmar (15m)",
        completed: "Finalizada",
        canceled: "Cancelada"
      };

      return `
        <div class="appointment-card">
          <div class="apt-time-badge">
            <span class="apt-date">${a.date}</span>
            <span class="apt-hour">${a.time}</span>
          </div>

          <div class="apt-details">
            <div class="apt-client-name">${a.serviceName} ${a.isFreeCut ? '<span style="color: var(--status-success); font-size: 12px; margin-left: 6px;">🎁 CORTE GRATIS</span>' : ''}</div>
            <div class="apt-meta">
              <span><i data-lucide="user" style="width: 13px; height: 13px;"></i> Barbero: ${a.barberName}</span>
              <span><i data-lucide="dollar-sign" style="width: 13px; height: 13px;"></i> Total: $${a.price.toLocaleString('es-CO')}</span>
            </div>
          </div>

          <div>
            <span class="status-badge status-${a.status}">${statusLabels[a.status] || a.status}</span>
            ${a.status !== 'canceled' && a.status !== 'completed' ? `
              <button class="btn-secondary btn-sm btnCancelClientApt" data-aptid="${a.id}" style="margin-left: 8px; color: var(--status-danger);">
                Cancelar
              </button>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');

    // Cancel click handler
    container.querySelectorAll('.btnCancelClientApt').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.dataset.aptid;
        if (confirm("¿Estás seguro de que deseas cancelar esta cita? El cupo se liberará inmediatamente.")) {
          window.store.updateAppointmentStatus(id, "canceled");
        }
      });
    });

    if (window.lucide) window.lucide.createIcons();
  }

  // ==================== VIEW 2: ADMIN DASHBOARD ====================
  function renderAdminDashboard() {
    if (!AuthModule.isAdmin()) {
      alert("Acceso denegado. Se requiere cuenta de Administrador.");
      switchView("view-client-dashboard");
      return;
    }

    const todayStr = new Date().toISOString().split('T')[0];
    const appointments = window.store.getAppointments();
    const todayApts = appointments.filter(a => a.date === todayStr && a.status !== "canceled");
    const barbers = window.store.getBarbers();
    const clients = window.store.getClients();
    const settings = window.store.getSettings();

    // 1. Stats
    document.getElementById("statTodayAppointments").innerText = todayApts.length;
    const rev = todayApts.reduce((sum, a) => sum + (a.price || 0), 0);
    document.getElementById("statTodayRevenue").innerText = `$${rev.toLocaleString('es-CO')}`;
    document.getElementById("statActiveBarbers").innerText = barbers.length;
    document.getElementById("statTotalClients").innerText = clients.length;

    // 2. Barbers List
    const barbersContainer = document.getElementById("containerAdminBarbersList");
    if (barbersContainer) {
      barbersContainer.innerHTML = barbers.map(b => `
        <div style="display: flex; align-items: center; justify-content: space-between; padding: 12px; border-bottom: 1px solid var(--border-color);">
          <div style="display: flex; align-items: center; gap: 12px;">
            <img src="${b.avatar}" style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover;">
            <div>
              <div style="font-weight: 700; color: white;">${b.name} ${b.role === 'admin' ? '<span style="color: var(--accent-gold); font-size: 11px; margin-left: 4px;">👑 (Admin/Fundador)</span>' : ''}</div>
              <div style="font-size: 12px; color: var(--text-muted);">${b.specialty || 'Barbero'} | Cel: ${b.phone}</div>
            </div>
          </div>
          <span class="status-badge status-confirmed">Activo</span>
        </div>
      `).join('');
    }

    // 3. Loyalty Threshold Input
    const thresholdInput = document.getElementById("inputLoyaltyThreshold");
    if (thresholdInput) {
      thresholdInput.value = settings.freeCutThreshold || 5;
    }

    // 4. Global Agenda
    const adminDateInput = document.getElementById("inputAdminAgendaDate");
    if (adminDateInput && !adminDateInput.value) {
      adminDateInput.value = todayStr;
    }
    renderAdminGlobalAgenda(adminDateInput?.value || todayStr);

    if (window.lucide) window.lucide.createIcons();
  }

  function renderAdminGlobalAgenda(dateStr) {
    const container = document.getElementById("containerAdminGlobalAgenda");
    if (!container) return;

    const apts = window.store.getAppointments()
      .filter(a => a.date === dateStr)
      .sort((a, b) => a.time.localeCompare(b.time));

    if (apts.length === 0) {
      container.innerHTML = `<p class="text-muted" style="text-align: center; padding: 20px;">No hay citas registradas para el ${dateStr}.</p>`;
      return;
    }

    container.innerHTML = apts.map(a => `
      <div class="appointment-card">
        <div class="apt-time-badge">
          <span class="apt-hour">${a.time}</span>
        </div>
        <div class="apt-details">
          <div class="apt-client-name">${a.clientName} (Tel: ${a.clientPhone})</div>
          <div class="apt-meta">
            <span><i data-lucide="user" style="width: 13px; height: 13px;"></i> Barbero: ${a.barberName}</span>
            <span><i data-lucide="scissors" style="width: 13px; height: 13px;"></i> Servicio: ${a.serviceName}</span>
          </div>
        </div>
        <span class="status-badge status-${a.status}">${a.status}</span>
      </div>
    `).join('');

    if (window.lucide) window.lucide.createIcons();
  }

  // ==================== VIEW 3: BARBER STAFF AGENDA ====================
  function renderBarberAgenda() {
    const currentUser = window.store.getCurrentUser();
    if (!currentUser) return;

    const headerName = document.getElementById("barberNameHeader");
    if (headerName) {
      headerName.innerText = `Atendiendo como: ${currentUser.name} (${currentUser.role === 'admin' ? 'Admin' : 'Staff Barbero'})`;
    }

    const dateInput = document.getElementById("inputBarberAgendaDate");
    if (dateInput && !dateInput.value) {
      dateInput.value = new Date().toISOString().split('T')[0];
    }

    const dateStr = dateInput?.value || new Date().toISOString().split('T')[0];
    const container = document.getElementById("containerBarberSchedule");
    if (!container) return;

    // Filter appointments for this barber
    let barberApts = window.store.getAppointmentsByBarber(currentUser.id)
      .filter(a => a.date === dateStr)
      .sort((a, b) => a.time.localeCompare(b.time));

    // If logged user is Admin, allow viewing all if no barber-specific ones found
    if (barberApts.length === 0 && currentUser.role === "admin") {
      barberApts = window.store.getAppointments().filter(a => a.date === dateStr);
    }

    if (barberApts.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 30px; color: var(--text-muted);">
          <div style="margin-bottom: 8px;"><i data-lucide="scissors" style="width: 36px; height: 36px; opacity: 0.5;"></i></div>
          <p>No tienes citas agendadas para el día ${dateStr}.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = barberApts.map(a => {
      const waLink = BookingModule.generateWhatsAppLink(a.clientPhone, a.clientName, a.time, a.barberName, a.serviceName);

      return `
        <div class="appointment-card">
          <div class="apt-time-badge">
            <span class="apt-hour">${a.time}</span>
          </div>

          <div class="apt-details">
            <div class="apt-client-name">${a.clientName} ${a.isFreeCut ? '<span style="color: var(--status-success); font-size: 12px; margin-left: 6px;">🎁 (CORTE GRATIS)</span>' : ''}</div>
            <div class="apt-meta">
              <span><i data-lucide="phone" style="width: 13px; height: 13px;"></i> ${a.clientPhone}</span>
              <span><i data-lucide="scissors" style="width: 13px; height: 13px;"></i> ${a.serviceName}</span>
              <span><i data-lucide="dollar-sign" style="width: 13px; height: 13px;"></i> $${a.price.toLocaleString('es-CO')}</span>
            </div>
          </div>

          <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
            <span class="status-badge status-${a.status}">${a.status}</span>
            
            <a href="${waLink}" target="_blank" class="btn-whatsapp">
              <i data-lucide="message-circle" style="width: 14px; height: 14px;"></i> WhatsApp Confirmar
            </a>

            ${a.status !== 'completed' && a.status !== 'canceled' ? `
              <button class="btn-primary btn-sm btnCompleteApt" data-aptid="${a.id}" style="display: inline-flex; align-items: center; gap: 4px;">
                <i data-lucide="check-circle-2" style="width: 14px; height: 14px;"></i> Completar
              </button>
              <button class="btn-secondary btn-sm btnCancelApt" data-aptid="${a.id}" style="color: var(--status-danger); display: inline-flex; align-items: center; gap: 4px;">
                <i data-lucide="x-circle" style="width: 14px; height: 14px;"></i> Cancelar
              </button>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');

    // Action Handlers
    container.querySelectorAll('.btnCompleteApt').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.dataset.aptid;
        window.store.updateAppointmentStatus(id, "completed");
        alert("¡Corte completado! Se ha sumado automáticamente 1 sello de fidelización al perfil del cliente.");
      });
    });

    container.querySelectorAll('.btnCancelApt').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.dataset.aptid;
        if (confirm("¿Cancelar cita y liberar cupo en la agenda?")) {
          window.store.updateAppointmentStatus(id, "canceled");
        }
      });
    });

    if (window.lucide) window.lucide.createIcons();
  }

  // ==================== VIEW 4: VISAGISMO STUDIO ====================
  function renderVisagismoStudio() {
    const guides = window.VisagismoModule.getAllGuides();
    const container = document.getElementById("containerVisagismoShapes");
    if (!container) return;

    container.innerHTML = Object.keys(guides).map(key => {
      const g = guides[key];
      const isSelected = activeVisagismoShape === key;
      return `
        <div class="visagismo-card ${isSelected ? 'selected' : ''}" data-shape="${key}">
          <div class="shape-icon">${g.icon}</div>
          <h3 style="font-size: 18px; color: white;">${g.title}</h3>
          <p class="text-muted" style="font-size: 12px; margin-top: 4px;">${g.tagline}</p>
        </div>
      `;
    }).join('');

    container.querySelectorAll('.visagismo-card').forEach(card => {
      card.addEventListener('click', (e) => {
        const shape = e.currentTarget.dataset.shape;
        activeVisagismoShape = shape;
        renderVisagismoDetails(shape);
        renderVisagismoStudio(); // re-render selected border
      });
    });

    if (activeVisagismoShape) {
      renderVisagismoDetails(activeVisagismoShape);
    }
  }

  function renderVisagismoDetails(shapeKey) {
    const g = window.VisagismoModule.getGuide(shapeKey);
    const panel = document.getElementById("panelVisagismoDetails");
    if (!g || !panel) return;

    panel.style.display = "block";
    panel.innerHTML = `
      <div class="flex-between">
        <h2 class="section-title">${g.icon} Diagnóstico Morfológico: ${g.title}</h2>
        <span class="brand-badge">Recomendaciones Profesionales Barbero</span>
      </div>

      <p style="font-size: 15px; margin: 12px 0 20px;">${g.description}</p>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
        <div style="background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.3); padding: 16px; border-radius: var(--radius-md);">
          <h3 style="color: var(--status-success); font-size: 16px; margin-bottom: 8px;">✅ Cortes & Estilos Recomendados</h3>
          <ul style="padding-left: 20px; font-size: 14px; color: #E5E7EB;">
            ${g.recommendedStyles.map(s => `<li style="margin-bottom: 6px;">${s}</li>`).join('')}
          </ul>
        </div>

        <div style="background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.3); padding: 16px; border-radius: var(--radius-md);">
          <h3 style="color: var(--status-danger); font-size: 16px; margin-bottom: 8px;">❌ Lo que debes Evitar</h3>
          <p style="font-size: 14px; color: #E5E7EB;">${g.avoid}</p>
        </div>
      </div>
    `;
  }

  // --- EVENT BINDINGS ---
  function bindGlobalEvents() {
    // Reset Demo Button
    document.getElementById("btnResetDemo")?.addEventListener('click', () => {
      if (confirm("¿Deseas restablecer todos los datos de prueba a su estado original?")) {
        window.store.resetToSeedData();
        alert("¡Datos restablecidos con éxito!");
      }
    });

    // Booking Select Change listeners
    document.getElementById("selectBarber")?.addEventListener('change', updateSlotsGrid);
    document.getElementById("inputBookingDate")?.addEventListener('change', updateSlotsGrid);

    // Form Booking Submit
    document.getElementById("formBooking")?.addEventListener('submit', (e) => {
      e.preventDefault();
      const barberId = document.getElementById("selectBarber").value;
      const serviceId = document.getElementById("selectService").value;
      const date = document.getElementById("inputBookingDate").value;
      const selectedSlot = document.querySelector("#containerTimeSlots .slot-btn.selected");
      const checkFreeCut = document.getElementById("checkRedeemFreeCut");

      if (!selectedSlot) {
        alert("Por favor selecciona una franja de hora disponible.");
        return;
      }

      const time = selectedSlot.dataset.time;
      const isFreeCut = checkFreeCut && checkFreeCut.checked;

      const res = window.BookingModule.createAppointment({
        barberId,
        serviceId,
        date,
        time,
        isFreeCut
      });

      if (res.success) {
        alert("🎉 ¡Cita agendada exitosamente! Recibirás una notificación de confirmación 15 minutos antes.");
        renderClientDashboard();
      } else {
        alert(res.message);
      }
    });

    // Admin Loyalty Settings Form
    document.getElementById("formLoyaltySettings")?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById("inputLoyaltyThreshold").value;
      const res = window.LoyaltyModule.setThreshold(val);
      alert(res.message);
    });

    // Admin Date Filter Change
    document.getElementById("inputAdminAgendaDate")?.addEventListener('change', (e) => {
      renderAdminGlobalAgenda(e.target.value);
    });

    // Barber Date Filter Change
    document.getElementById("inputBarberAgendaDate")?.addEventListener('change', () => {
      renderBarberAgenda();
    });

    // Admin New Barber Modal Controls
    document.getElementById("btnOpenNewBarberModal")?.addEventListener('click', () => {
      document.getElementById("modalNewBarber").classList.add("active");
    });
    document.getElementById("btnCloseNewBarberModal")?.addEventListener('click', () => {
      document.getElementById("modalNewBarber").classList.remove("active");
    });
    document.getElementById("btnCancelNewBarber")?.addEventListener('click', () => {
      document.getElementById("modalNewBarber").classList.remove("active");
    });

    // Form New Barber Submit
    document.getElementById("formNewBarber")?.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = {
        firstName: document.getElementById("nbFirstName").value,
        lastName: document.getElementById("nbLastName").value,
        specialty: document.getElementById("nbSpecialty").value,
        email: document.getElementById("nbEmail").value,
        phone: document.getElementById("nbPhone").value,
        password: document.getElementById("nbPassword").value
      };

      const res = window.AuthModule.createStaffBarber(data);
      if (res.success) {
        alert(`¡Barbero ${res.barber.name} creado exitosamente!`);
        document.getElementById("modalNewBarber").classList.remove("active");
        document.getElementById("formNewBarber").reset();
      } else {
        alert(res.message);
      }
    });

    // Auth Login & Register Form Toggles
    document.getElementById("linkToggleAuthMode")?.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById("formLogin").style.display = "none";
      document.getElementById("formRegister").style.display = "block";
      document.getElementById("authFormTitle").innerText = "Crear Cuenta de Cliente";
      document.getElementById("authFormSubtitle").innerText = "Regístrate para agendar tus cortes";
    });

    document.getElementById("linkToggleAuthModeBack")?.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById("formRegister").style.display = "none";
      document.getElementById("formLogin").style.display = "block";
      document.getElementById("authFormTitle").innerText = "Iniciar Sesión";
      document.getElementById("authFormSubtitle").innerText = "Ingresa a tu cuenta de Imperium Barber";
    });

    // Form Login Submit
    document.getElementById("formLogin")?.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById("loginIdentifier").value;
      const pass = document.getElementById("loginPassword").value;

      const res = window.AuthModule.login(id, pass);
      if (res.success) {
        switchView(res.user.role === 'admin' ? 'view-admin-dashboard' : (res.user.role === 'barber' ? 'view-barber-agenda' : 'view-client-dashboard'));
      } else {
        alert(res.message);
      }
    });

    // Form Register Submit
    document.getElementById("formRegister")?.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = {
        firstName: document.getElementById("regFirstName").value,
        lastName: document.getElementById("regLastName").value,
        phone: document.getElementById("regPhone").value,
        email: document.getElementById("regEmail").value,
        password: document.getElementById("regPassword").value
      };

      const res = window.AuthModule.registerClient(data);
      if (res.success) {
        alert("¡Registro exitoso! Bienvenido a Imperium Barber.");
        switchView("view-client-dashboard");
      } else {
        alert(res.message);
      }
    });

    // --- SIMULATOR 15M REMINDER TRIGGER ---
    document.getElementById("btnTriggerReminderSim")?.addEventListener('click', () => {
      trigger15MinReminderSim();
    });

    document.getElementById("btnCloseReminderSim")?.addEventListener('click', () => {
      document.getElementById("modalReminderSim").classList.remove("active");
    });
  }

  function trigger15MinReminderSim() {
    const modal = document.getElementById("modalReminderSim");
    const apts = window.store.getAppointments().filter(a => a.status !== "canceled");

    if (apts.length === 0) {
      alert("No hay citas registradas para simular la confirmación.");
      return;
    }

    // Pick first pending or confirmed appointment
    const targetApt = apts.find(a => a.status === "pending_confirmation") || apts[0];

    document.getElementById("simClientName").innerText = targetApt.clientName;
    document.getElementById("simServiceName").innerText = targetApt.serviceName;
    document.getElementById("simBarberName").innerText = targetApt.barberName;
    document.getElementById("simTime").innerText = targetApt.time;

    modal.classList.add("active");

    // Action handlers for modal
    const btnConfirm = document.getElementById("btnSimConfirmApt");
    const btnCancel = document.getElementById("btnSimCancelApt");

    const handleConfirm = () => {
      const res = window.BookingModule.respondToConfirmation(targetApt.id, true);
      alert(res.message);
      modal.classList.remove("active");
      cleanup();
    };

    const handleCancel = () => {
      const res = window.BookingModule.respondToConfirmation(targetApt.id, false);
      alert(res.message);
      modal.classList.remove("active");
      cleanup();
    };

    function cleanup() {
      btnConfirm.removeEventListener('click', handleConfirm);
      btnCancel.removeEventListener('click', handleCancel);
    }

    btnConfirm.addEventListener('click', handleConfirm);
    btnCancel.addEventListener('click', handleCancel);
  }
});
