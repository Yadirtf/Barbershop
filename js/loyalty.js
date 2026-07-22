/**
 * Loyalty Program Engine for BarberFlow
 * Handles client stamp cards, thresholds (N cuts = 1 Free Cut), and voucher generation.
 */

const LoyaltyModule = {
  // Get loyalty status for a client
  getClientLoyaltyStatus(clientId) {
    const client = window.store.getUserById(clientId);
    const settings = window.store.getSettings();
    const threshold = settings.freeCutThreshold || 5;

    if (!client) {
      return { totalCuts: 0, threshold, currentProgress: 0, freeCutsAvailable: 0 };
    }

    const totalCuts = client.cutsCompleted || 0;
    const currentProgress = totalCuts % threshold;
    const freeCutsEarned = Math.floor(totalCuts / threshold);

    // Count how many free cut appointments the client has already used
    const clientApts = window.store.getAppointmentsByClient(clientId);
    const freeCutsUsed = clientApts.filter(a => a.isFreeCut && a.status !== "canceled").length;

    const freeCutsAvailable = Math.max(0, freeCutsEarned - freeCutsUsed);

    return {
      totalCuts,
      threshold,
      currentProgress,
      neededForNext: threshold - currentProgress,
      freeCutsEarned,
      freeCutsUsed,
      freeCutsAvailable,
      percentage: Math.min(100, Math.round((currentProgress / threshold) * 100))
    };
  },

  // Update threshold (Admin action)
  setThreshold(newThreshold) {
    if (!AuthModule.isAdmin()) {
      return { success: false, message: "Solo el Administrador puede cambiar las reglas del programa de fidelización." };
    }
    const val = parseInt(newThreshold, 10);
    if (isNaN(val) || val < 1) {
      return { success: false, message: "La cantidad debe ser un número entero mayor a 0." };
    }
    window.store.updateSettings({ freeCutThreshold: val });
    return { success: true, message: `Meta de cortes gratis actualizada a ${val} cortes.` };
  }
};

window.LoyaltyModule = LoyaltyModule;
