/**
 * Visagism & Barber Styling Consulting Module
 * Provides morpho-facial recommendations and allows barbers/clients to save style notes.
 */

const VisagismoModule = {
  getGuide(faceShape) {
    return VISAGISMO_GUIDES[faceShape?.toLowerCase()] || null;
  },

  getAllGuides() {
    return VISAGISMO_GUIDES;
  },

  saveClientVisagismo(clientId, faceShape, hairTexture, notes) {
    const client = window.store.getUserById(clientId);
    if (!client) return { success: false, message: "Cliente no encontrado." };

    const updatedProfile = {
      faceShape,
      hairTexture,
      notes,
      updatedAt: new Date().toISOString()
    };

    window.store.updateUser(clientId, {
      visagismoProfile: updatedProfile
    });

    return { success: true, message: "Ficha de Visagismo guardada correctamente en el perfil del cliente." };
  }
};

window.VisagismoModule = VisagismoModule;
