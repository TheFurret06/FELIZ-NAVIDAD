/**
 * ============================================================================
 * CONFIGURACIÓN — PÁGINA DE NAVIDAD
 * ============================================================================
 */

window.CHRISTMAS_CONFIG = {
  pageTitle: "Feliz Navidad ❄",

  // 1. VIDEO INICIAL (aparece enfrente de todo al entrar)
  video: {
    src: "https://github.com/TheFurret06/FELIZ-NAVIDAD/releases/download/v1.0/Sequence.01.mp4",
    endTimeSeconds: 11 * 60 + 9, // Se detiene automáticamente en 11:09
    nextButtonText: "Siguiente",
  },

  // 2. IMÁGENES (aparecen después de pulsar "Siguiente")
  images: [
    {
      src: "assets/images/imagen-1.png",
      downloadName: "pezpada-render.png",
      alt: "Render 3D de la skin",
      label: "Render 3D",
      pixelated: false,
    },
    {
      src: "assets/images/imagen-2.png",
      downloadName: "pezpada-icono.png",
      alt: "Ilustración del personaje",
      label: "Ilustración",
      pixelated: false,
    },
    {
      src: "assets/images/imagen-3.jpg",
      downloadName: "pezpada-referencia.jpg",
      alt: "Hoja de referencia de Pezpada",
      label: "Hoja de referencia",
      pixelated: false,
    },
    {
      src: "assets/images/skin-minecraft.png",
      downloadName: "pezpada-skin-minecraft.png",
      alt: "Skin de Minecraft",
      label: "Skin de Minecraft",
      pixelated: true,
    },
  ],
};
