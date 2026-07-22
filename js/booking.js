/**
 * Booking Engine & Anti No-Show Confirmation System for BarberFlow
 */

const BookingModule = {
  // Generate available time slots for a barber on a date
  getAvailableSlots(barberId, dateStr) {
    const settings = window.store.getSettings();
    const barber = window.store.getUserById(barberId);
    
    const startHour = parseInt((barber?.workingHours?.start || settings.openTime).split(':')[0], 10);
    const endHour = parseInt((barber?.workingHours?.end || settings.closeTime).split(':')[0], 10);

    const appointments = window.store.getAppointmentsByBarber(barberId)
      .filter(a => a.date === dateStr && a.status !== "canceled");

    const takenTimes = appointments.map(a => a.time);

    const slots = [];
    for (let h = startHour; h < endHour; h++) {
      // 30 min intervals
      const time1 = `${String(h).padStart(2, '0')}:00`;
      const time2 = `${String(h).padStart(2, '0')}:30`;

      slots.push({ time: time1, available: !takenTimes.includes(time1) });
      slots.push({ time: time2, available: !takenTimes.includes(time2) });
    }

    return slots;
  },

  // Create an appointment
  createAppointment({ barberId, serviceId, date, time, isFreeCut = false }) {
    const currentUser = window.store.getCurrentUser();
    if (!currentUser) {
      return { success: false, message: "Debes iniciar sesión para agendar una cita." };
    }

    // Anti-spam rule: Check if client already has an active appointment
    const clientAppointments = window.store.getAppointmentsByClient(currentUser.id);
    const activeAppointment = clientAppointments.find(a => a.status === "confirmed" || a.status === "pending_confirmation");

    if (activeAppointment) {
      return {
        success: false,
        message: `Ya tienes una cita activa agendada para el ${activeAppointment.date} a las ${activeAppointment.time}. Debes asistir a tu servicio o cancelarlo antes de agendar un nuevo horario.`
      };
    }

    const barber = window.store.getUserById(barberId);
    const service = window.store.getServices().find(s => s.id === serviceId);

    if (!barber || !service) {
      return { success: false, message: "Barbero o servicio no válido." };
    }

    // Check slot availability
    const existing = window.store.getAppointmentsByBarber(barberId)
      .find(a => a.date === date && a.time === time && a.status !== "canceled");

    if (existing) {
      return { success: false, message: "Este horario ya fue reservado por otro cliente. Elige otro horario." };
    }

    const price = isFreeCut ? 0 : service.price;

    const apt = window.store.addAppointment({
      clientId: currentUser.id,
      clientName: currentUser.name,
      clientPhone: currentUser.phone,
      barberId: barber.id,
      barberName: barber.name,
      serviceId: service.id,
      serviceName: service.name,
      price: price,
      date: date,
      time: time,
      status: "confirmed",
      isFreeCut: isFreeCut
    });

    return { success: true, appointment: apt };
  },

  // WhatsApp One-Click Notification builder
  generateWhatsAppLink(phone, clientName, time, barberName, serviceName) {
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const fullPhone = cleanPhone.length === 10 ? `57${cleanPhone}` : cleanPhone;
    
    const message = encodeURIComponent(
      `💈 *${barberName} - Imperium Barber* 💈\n\n` +
      `Hola *${clientName}*, te recordamos tu cita de hoy a las *${time}* para *${serviceName}*.\n\n` +
      `¿Nos confirmas tu asistencia? Responde *SI* para mantener tu cupo o *NO* para reprogramar. ¡Te esperamos!`
    );

    return `https://wa.me/${fullPhone}?text=${message}`;
  },

  // Anti No-Show: Confirm or release appointment
  respondToConfirmation(aptId, confirm) {
    if (confirm) {
      window.store.updateAppointmentStatus(aptId, "confirmed");
      return { success: true, message: "¡Excelente! Cita reconfirmada. Te esperamos a tiempo." };
    } else {
      window.store.updateAppointmentStatus(aptId, "canceled");
      return { success: true, message: "Cita cancelada correctamente. El cupo ha sido liberado automáticamente para otro cliente." };
    }
  }
};

window.BookingModule = BookingModule;
