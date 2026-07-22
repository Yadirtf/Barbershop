/**
 * VISAGISMO STUDIO DATA & ADVISORY ENGINE
 * Guía morfológica estilística con lenguaje cotidiano, fotos y recomendaciones de autor
 */

const VISAGISMO_GUIDES = {
  oval: {
    title: "Rostro Ovalado",
    tagline: "Equilibrado y muy versátil",
    icon: "✨",
    shapeBadge: "Forma Proporcional",
    heroImage: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=800",
    simpleExplanation: "Tu cara tiene proporciones suaves y equilibradas. La frente es ligeramente más ancha que la barbilla y las facciones son armoniosas. Prácticamente cualquier corte te queda excelente.",
    bodyTypeNote: "💡 **Consejo de Contextura**: Si eres de contextura delgada o media, los degradados medios (Mid Fade) resaltan mucho tu mandíbula.",
    bestHaircuts: [
      {
        name: "Fade con Textura Arriba (Textured Crop)",
        desc: "Laterales cortos en degradado y arriba con movimiento. Le da un toque fresco y moderno a tu rostro sin recargarlo.",
        img: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=600"
      },
      {
        name: "Peinado de Lado Clásico (Classic Side Part)",
        desc: "Peinado elegante hacia un lado con fijación natural. Ideal para un look pulido en la oficina o eventos especiales.",
        img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=600"
      }
    ],
    beardGuide: {
      name: "Barba Corta Perfilada (Sombre de 3 Días)",
      desc: "Como tu cara ya tiene buena forma, no necesitas disimular nada. Mantén las mejillas limpias y la línea de la mandíbula marcada.",
      img: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80&w=600"
    },
    avoid: "Evita flequillos rectos muy pesados que caigan sobre tus cejas, ya que hacen que tu cara se vea más corta de lo que es."
  },

  square: {
    title: "Rostro Cuadrado",
    tagline: "Facciones masculinas y mandíbula marcada",
    icon: "📐",
    shapeBadge: "Mandíbula Fuerte",
    heroImage: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800",
    simpleExplanation: "Tienes una mandíbula firme y frente de ancho similar a tus pómulos. Es la forma clásica masculina. El objetivo es resaltar tu mandíbula sin hacer que tu cara se vea tosca.",
    bodyTypeNote: "💡 **Consejo de Contextura**: Si eres de espalda ancha o contextura robusta, un corte con volumen arriba estiliza tu figura general.",
    bestHaircuts: [
      {
        name: "Pompadour o Tupé con Volumen",
        desc: "Peinado elevado hacia atrás que alarga visualmente tu cara y suaviza los ángulos marcados de la frente.",
        img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=600"
      },
      {
        name: "Buzz Cut o Degradado Alto (High Skin Fade)",
        desc: "Laterales muy cortos a piel que hacen destacar la fuerza natural de tu barbilla y pómulos.",
        img: "https://images.unsplash.com/photo-1517832606589-71574620396d?auto=format&fit=crop&q=80&w=600"
      }
    ],
    beardGuide: {
      name: "Barba Perfilada con Perilla o Bajos",
      desc: "Evita barbas muy anchas a los lados. Mantén los laterales recortados y dale un poco más de longitud en el mentón para alargar tu rostro.",
      img: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80&w=600"
    },
    avoid: "Evita peinados completamente planos o cortes con volumen excesivo a los lados a la altura de las orejas."
  },

  round: {
    title: "Rostro Redondo",
    tagline: "Líneas suaves y mejillas prominentes",
    icon: "🟠",
    shapeBadge: "Facciones Suaves",
    heroImage: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=800",
    simpleExplanation: "Tu rostro tiene un ancho y largo muy similares, con pómulos prominentes y barbilla redondeada. Buscamos definir ángulos y crear el efecto visual de una cara más perfilada y larga.",
    bodyTypeNote: "💡 **Consejo de Contextura**: Si eres de cara rellenita o cuello ancho, un degradado bien marcado a los lados estiliza de inmediato tu cuello.",
    bestHaircuts: [
      {
        name: "High Fade con Cresta Moderna (High & Tight / Quiff)",
        desc: "Muy bajito a los lados y alto arriba. Esto crea ángulos rectos artificiales que perfilan tus facciones.",
        img: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=600"
      },
      {
        name: "Corte Asimétrico o Despeinado Texturizado",
        desc: "Rompe la simetría redonda dirigiendo la atención hacia arriba en lugar de hacia las mejillas.",
        img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600"
      }
    ],
    beardGuide: {
      name: "Barba Candado / Perilla Angular",
      desc: "Deja crecer el pelo en la barbilla y recorta a cero las mejillas. Esto crea la ilusión de un mentón afilado y masculino.",
      img: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80&w=600"
    },
    avoid: "Nunca uses cortes tipo 'tazón' ni mantengas pelo largo o abultado a los lados de las orejas, ya que redondearán más tu rostro."
  },

  diamond: {
    title: "Rostro Diamante",
    tagline: "Pómulos anchos y barbilla afilada",
    icon: "💎",
    shapeBadge: "Pómulos Marcados",
    heroImage: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80&w=800",
    simpleExplanation: "Tus pómulos son la parte más ancha de tu rostro, mientras que la frente y la barbilla son delgadas. Es un rostro muy atractivo y estilizado.",
    bodyTypeNote: "💡 **Consejo de Contextura**: Si eres delgado o alto, una barba completa con volumen abajo equilibra la mandíbula perfectamente.",
    bestHaircuts: [
      {
        name: "Corte de Media Melena con Caída (Fringe Sweep)",
        desc: "Un poco de largo arriba y a los lados que caiga naturalmente, aportando ancho a la frente.",
        img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600"
      },
      {
        name: "Mid Fade con Peinado Texturizado Hacia Atrás",
        desc: "Degradado medio que respeta el volumen superior sin endurecer demasiado los pómulos.",
        img: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=600"
      }
    ],
    beardGuide: {
      name: "Barba Abundante en el Mentón (Full Beard)",
      desc: "Una barba tupida abajo le da grosor a tu barbilla afilada, logrando la ilusión de una cara cuadrada y proporcionada.",
      img: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80&w=600"
    },
    avoid: "Evita pelarte excesivamente al cero en los laterales superiores, porque hará parecer que tus pómulos sobresalen demasiado."
  }
};

window.VISAGISMO_GUIDES = VISAGISMO_GUIDES;

window.VisagismoModule = {
  getAllGuides() {
    return window.VISAGISMO_GUIDES || VISAGISMO_GUIDES;
  },
  getGuide(shapeKey) {
    const guides = window.VISAGISMO_GUIDES || VISAGISMO_GUIDES;
    return guides[shapeKey] || guides['oval'];
  }
};
