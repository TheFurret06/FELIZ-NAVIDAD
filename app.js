(() => {
  "use strict";

  const config = window.CHRISTMAS_CONFIG;
  if (!config) {
    console.error("No se encontró window.CHRISTMAS_CONFIG en data.js");
    return;
  }

  const videoStage = document.getElementById("video-stage");
  const mainVideo = document.getElementById("main-video");
  const videoPlaceholder = document.getElementById("video-placeholder");
  const nextBtn = document.getElementById("next-btn");
  const nextBtnText = document.getElementById("next-btn-text");

  const galleryStage = document.getElementById("gallery-stage");
  const imagesGrid = document.getElementById("images-grid");
  const downloadAllBtn = document.getElementById("download-all-btn");
  const backBtn = document.getElementById("back-btn");

  const fairyLightsEl = document.getElementById("fairy-lights");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxLabel = document.getElementById("lightbox-label");
  const lightboxDownload = document.getElementById("lightbox-download");
  const lightboxCloseBtn = document.getElementById("lightbox-close-btn");

  // --------------------------------------------------------------------------
  // INICIALIZACIÓN DE CONTENIDO (VIDEO + 2 IMÁGENES)
  // --------------------------------------------------------------------------
  function hydrateContent() {
    document.title = config.pageTitle || "Feliz Navidad ❄";
    nextBtnText.textContent =
      (config.video && config.video.nextButtonText) || "Siguiente";

    // Video principal
    if (config.video && config.video.src) {
      const endTime =
        typeof config.video.endTimeSeconds === "number" &&
        config.video.endTimeSeconds > 0
          ? config.video.endTimeSeconds
          : null;

      mainVideo.src = config.video.src;
      mainVideo.addEventListener("loadeddata", () => {
        videoPlaceholder.classList.add("is-hidden");
        mainVideo.classList.remove("is-hidden");
      });
      mainVideo.addEventListener("error", () => {
        mainVideo.classList.add("is-hidden");
        videoPlaceholder.classList.remove("is-hidden");
      });

      if (endTime !== null) {
        mainVideo.addEventListener("timeupdate", () => {
          if (mainVideo.currentTime >= endTime) {
            mainVideo.pause();
            mainVideo.currentTime = endTime;
          }
        });

        mainVideo.addEventListener("play", () => {
          if (mainVideo.currentTime >= endTime) {
            mainVideo.currentTime = 0;
          }
        });
      }
    }

    // Las imágenes
    imagesGrid.innerHTML = "";
    const images = Array.isArray(config.images) ? config.images : [];
    images.forEach((item, index) => {
      const card = document.createElement("figure");
      card.className = "image-card";

      const frame = document.createElement("button");
      frame.type = "button";
      frame.className = "glass-frame image-frame";
      frame.setAttribute(
        "aria-label",
        `Ampliar ${item.label || `imagen ${index + 1}`}`
      );

      const img = document.createElement("img");
      img.alt = item.alt || `Imagen ${index + 1}`;
      img.className = item.pixelated ? "is-hidden is-pixelated" : "is-hidden";

      const placeholder = document.createElement("div");
      placeholder.className = "media-placeholder";
      placeholder.innerHTML = `
        <span class="placeholder-icon" aria-hidden="true">🖼️</span>
        <p class="placeholder-title">Imagen ${index + 1}</p>
        <p class="placeholder-path">${item.src || "Sin ruta"}</p>
      `;

      if (item.src) {
        img.src = item.src;
        img.addEventListener("load", () => {
          placeholder.classList.add("is-hidden");
          img.classList.remove("is-hidden");
        });
        img.addEventListener("error", () => {
          img.classList.add("is-hidden");
          placeholder.classList.remove("is-hidden");
        });
      }

      frame.appendChild(img);
      frame.appendChild(placeholder);
      frame.addEventListener("click", () => openLightbox(item, index));
      card.appendChild(frame);

      const footer = document.createElement("figcaption");
      footer.className = "image-card-footer";

      const label = document.createElement("span");
      label.className = "image-label";
      label.textContent = item.label || `Imagen ${index + 1}`;

      const dlBtn = document.createElement("a");
      dlBtn.className = "download-btn";
      dlBtn.href = item.src || "#";
      dlBtn.download =
        item.downloadName || `imagen-${index + 1}.png`;
      dlBtn.innerHTML = `<span aria-hidden="true">⬇</span><span>Descargar</span>`;

      footer.appendChild(label);
      footer.appendChild(dlBtn);
      card.appendChild(footer);

      imagesGrid.appendChild(card);
    });
  }

  function openLightbox(item, index) {
    if (!item || !item.src) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt || `Imagen ${index + 1}`;
    lightboxImg.classList.toggle("is-pixelated", Boolean(item.pixelated));
    lightboxLabel.textContent = item.label || `Imagen ${index + 1}`;
    lightboxDownload.href = item.src;
    lightboxDownload.download =
      item.downloadName || `imagen-${index + 1}.png`;

    lightbox.classList.remove("is-hidden");
    lightbox.setAttribute("aria-hidden", "false");
    lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (lightbox.classList.contains("is-hidden")) return;
    lightbox.classList.add("is-hidden");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.removeAttribute("src");
  }

  lightboxCloseBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });

  function triggerDownload(src, filename) {
    if (!src) return;
    const link = document.createElement("a");
    link.href = src;
    link.download = filename || "imagen.png";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  downloadAllBtn.addEventListener("click", () => {
    const images = Array.isArray(config.images) ? config.images : [];
    images.forEach((item, index) => {
      if (!item.src) return;
      setTimeout(() => {
        triggerDownload(
          item.src,
          item.downloadName || `imagen-${index + 1}.png`
        );
      }, index * 320);
    });
  });

  // --------------------------------------------------------------------------
  // TRANSICIÓN ENTRE VIDEO Y LAS DOS IMÁGENES
  // --------------------------------------------------------------------------
  nextBtn.addEventListener("click", () => {
    mainVideo.pause();
    videoStage.classList.add("is-leaving");
    setTimeout(() => {
      videoStage.classList.add("is-hidden");
      videoStage.classList.remove("is-leaving");
      galleryStage.classList.remove("is-hidden");
      galleryStage.setAttribute("aria-hidden", "false");
    }, 260);
  });

  backBtn.addEventListener("click", () => {
    galleryStage.classList.add("is-leaving");
    setTimeout(() => {
      galleryStage.classList.add("is-hidden");
      galleryStage.classList.remove("is-leaving");
      galleryStage.setAttribute("aria-hidden", "true");
      videoStage.classList.remove("is-hidden");
    }, 260);
  });

  // --------------------------------------------------------------------------
  // GUIRNALDA DE FOQUITOS DE NAVIDAD EN LA PARTE SUPERIOR
  // --------------------------------------------------------------------------
  function renderFairyLights() {
    if (!fairyLightsEl) return;
    fairyLightsEl.innerHTML = "";

    const width = window.innerWidth;
    const count = Math.max(12, Math.min(28, Math.floor(width / 56)));
    const palette = [
      { color: "#ff5c6c", glow: "rgba(255, 92, 108, 0.78)" },
      { color: "#ffd86b", glow: "rgba(255, 216, 107, 0.8)" },
      { color: "#52e5a8", glow: "rgba(82, 229, 168, 0.76)" },
      { color: "#6ec6ff", glow: "rgba(110, 198, 255, 0.78)" },
    ];

    // Cable curvo en SVG
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "lights-wire");
    svg.setAttribute("viewBox", `0 0 ${width} 54`);
    svg.setAttribute("preserveAspectRatio", "none");

    const path = document.createElementNS(svgNS, "path");
    const segments = Math.max(3, Math.round(width / 280));
    const segW = width / segments;
    let d = "M 0 6";
    for (let i = 0; i < segments; i++) {
      const x1 = i * segW + segW * 0.5;
      const x2 = (i + 1) * segW;
      d += ` Q ${x1.toFixed(1)} 32, ${x2.toFixed(1)} 6`;
    }
    path.setAttribute("d", d);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "rgba(190, 214, 240, 0.24)");
    path.setAttribute("stroke-width", "1.6");
    svg.appendChild(path);
    fairyLightsEl.appendChild(svg);

    // Foquitos distribuidos siguiendo la curva
    for (let i = 1; i < count; i++) {
      const ratio = i / count;
      const x = ratio * width;
      const localT = (ratio * segments) % 1;
      // Altura aproximada sobre la curva cuadrática entre y=6 y y=19
      const wireY = 6 + 4 * 13 * localT * (1 - localT);

      const wrap = document.createElement("div");
      wrap.className = "bulb-wrap";
      wrap.style.left = `${x.toFixed(1)}px`;
      wrap.style.top = `${wireY.toFixed(1)}px`;

      const tone = palette[i % palette.length];
      wrap.style.setProperty("--bulb-color", tone.color);
      wrap.style.setProperty("--bulb-glow", tone.glow);
      wrap.style.setProperty(
        "--twinkle-duration",
        `${(1.6 + (i % 5) * 0.45).toFixed(2)}s`
      );
      wrap.style.setProperty(
        "--twinkle-delay",
        `${((i % 7) * 0.28).toFixed(2)}s`
      );

      wrap.innerHTML = `
        <span class="bulb-socket"></span>
        <span class="bulb"></span>
      `;
      fairyLightsEl.appendChild(wrap);
    }
  }

  // --------------------------------------------------------------------------
  // NIEVE CAYENDO + ESTRELLITAS SUTILES EN CANVAS
  // --------------------------------------------------------------------------
  function initSnowfall() {
    const canvas = document.getElementById("snow-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let flakes = [];
    let stars = [];

    function buildParticles() {
      const area = width * height;
      const flakeCount = Math.min(180, Math.max(70, Math.floor(area / 9000)));
      const starCount = Math.min(110, Math.max(45, Math.floor(area / 15000)));

      flakes = Array.from({ length: flakeCount }, () => {
        const depth = Math.random() * 0.85 + 0.15;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: depth * 2.6 + 0.8,
          vy: depth * 1.15 + 0.35,
          vx: (Math.random() - 0.5) * 0.35,
          sway: Math.random() * Math.PI * 2,
          swaySpeed: 0.01 + Math.random() * 0.02,
          alpha: 0.35 + depth * 0.55,
        };
      });

      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * (height * 0.65),
        r: Math.random() * 1.15 + 0.3,
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.018,
      }));
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const st = stars[i];
        st.phase += st.speed;
        const alpha = 0.25 + 0.45 * Math.sin(st.phase);
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 240, 255, ${Math.max(0.08, alpha).toFixed(3)})`;
        ctx.fill();
      }

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.sway += f.swaySpeed;
        f.x += f.vx + Math.sin(f.sway) * 0.35;
        f.y += f.vy;

        if (f.y > height + 6) {
          f.y = -6;
          f.x = Math.random() * width;
        }
        if (f.x > width + 6) f.x = -6;
        if (f.x < -6) f.x = width + 6;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240, 248, 255, ${f.alpha.toFixed(3)})`;
        ctx.fill();
      }

      requestAnimationFrame(animate);
    }

    window.addEventListener("resize", () => {
      resize();
      renderFairyLights();
    });

    resize();
    animate();
  }

  hydrateContent();
  renderFairyLights();
  initSnowfall();
})();
