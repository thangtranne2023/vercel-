/**
 * ============================================================================
 * THIẾT KẾ MÔ HÌNH CẤU TRÚC PHÂN TỬ DNA TỪ VẬT LIỆU ĐƠN GIẢN: MAIN JS
 * Thuần JavaScript, kéo xoay 3D có quán tính, chế độ que gỗ Nhóm 2, chạy file://
 * ============================================================================
 */

const EMBED_URL = "";

const SLIDES = [
  { src: "assets/slides/slide-01.jpg", title: "1. Thiết kế mô hình cấu trúc phân tử DNA từ vật liệu đơn giản" },
  { src: "assets/slides/slide-02.jpg", title: "2. Giới thiệu dự án" },
  { src: "assets/slides/slide-03.jpg", title: "3. Câu hỏi khám phá DNA (Mẫu 1)" },
  { src: "assets/slides/slide-04.jpg", title: "4. Câu hỏi khám phá DNA (Mẫu 2)" },
  { src: "assets/slides/slide-05.jpg", title: "5. Cấu trúc phân tử DNA" },
  { src: "assets/slides/slide-06.jpg", title: "6. Nguyên liệu và chế tạo" },
  { src: "assets/slides/slide-07.jpg", title: "7. Sản phẩm hoàn thiện" },
  { src: "assets/slides/slide-08.jpg", title: "8. Câu hỏi vận dụng" }
];

const PROJECT_PHOTOS = [
  {
    src: "assets/images/anh-01.jpg",
    alt: "Khay bút lông hai đầu nhiều màu, bó que kem gỗ, hai thanh xốp trắng cắt góc, cọ cán xanh và lọ màu đỏ nhỏ",
    caption: "Hình 1. Hai khay bút lông màu acrylic thân trắng, bó que kem gỗ, thanh xốp trắng cắt góc, cọ vẽ cán xanh và lọ màu đỏ nhỏ.",
    width: 461,
    height: 1024,
    stepTitle: "Chuẩn bị vật liệu và dụng cụ",
    stepDesc: "Tập hợp que kem gỗ, thanh xốp trắng, thùng carton, bộ bút lông acrylic, bộ màu nước, cọ vẽ và đất sét trắng."
  },
  {
    src: "assets/images/anh-02.jpg",
    alt: "Hai học sinh cắt thùng carton sơn trắng mặt trong, cạnh bộ màu nước, khay xốp trắng và que gỗ tô đỏ vàng",
    caption: "Hình 2. Thùng carton tái chế sơn phủ trắng mặt trong, vỉ màu nước, khay xốp trắng nhiều rãnh, cọ vẽ và que gỗ đã tô hai màu đỏ–vàng, xanh lá.",
    width: 1024,
    height: 461,
    stepTitle: "Tạo khung hộp carton và sơn lót",
    stepDesc: "Cắt thùng carton thành hộp mở một mặt để làm khung trưng bày và sơn phủ lớp trắng lót mặt trong trước khi sơn nền xanh dương."
  },
  {
    src: "assets/images/anh-03.jpg",
    alt: "Tay học sinh cầm bút lông màu xanh lá tô trực tiếp lên que kem gỗ đã sơn sẵn nửa xanh dương",
    caption: "Hình 3. Học sinh dùng bút lông acrylic xanh lá tô lên nửa còn lại của que gỗ nửa xanh dương bên cạnh ba khay bút lông và bó que gỗ.",
    width: 1024,
    height: 461,
    stepTitle: "Tô màu bốn loại base trên que gỗ",
    stepDesc: "Phân chia mỗi que gỗ thành hai nửa theo cặp bổ sung: nửa đỏ–vàng (A–T) và nửa xanh dương–xanh lá (G–C)."
  },
  {
    src: "assets/images/anh-04.jpg",
    alt: "Khung thùng carton mặt trong sơn trắng đặt cạnh bộ màu Water Color, lọ màu vàng, 6 túi đất sét khô trắng và chai nhựa",
    caption: "Hình 4. Khung thùng carton sơn trắng, bộ lọ màu Water Color, lọ màu vàng, 6 túi đất sét trắng cùng cốc và chai nhựa.",
    width: 1024,
    height: 460,
    stepTitle: "Lắp trục, dán xoắn bậc 30°–36° và gắn viên trắng",
    stepDesc: "Dựng trục bìa carton cố định, dán que kem xoay lệch đều 30°–36° theo chiều xoắn phải, nối hai dải mạch 1–1,5 cm và gắn viên đất sét trắng."
  },
  {
    src: "assets/images/anh-05.jpg",
    alt: "Sáu học sinh Nhóm 2 lớp 9A4 cầm khung mô hình cấu trúc phân tử DNA hoàn chỉnh đứng trước màn hình lớp học",
    caption: "Hình 5. Sản phẩm hoàn chỉnh trình bày trước lớp 9A4: khung hộp nền xanh dương bo viền xốp trắng, trục thẳng, que gỗ 4 màu xếp xoắn và dãy viên tròn trắng.",
    focusGroup: true,
    width: 1024,
    height: 767,
    stepTitle: "Bo viền xốp và báo cáo sản phẩm",
    stepDesc: "Dán viền xốp trắng bảo vệ hai đầu khung hộp và mang mô hình hoàn chỉnh ra thuyết trình trước lớp 9A4."
  }
];

const ALL_LIGHTBOX_ITEMS = [
  ...PROJECT_PHOTOS.map((p) => ({ src: p.src, alt: p.alt, caption: p.caption })),
  {
    src: "assets/images/anh-06.jpg",
    alt: "Trang vở viết tay ghi ý tưởng thiết kế, vật liệu sử dụng và bảng quy ước màu base A T G C",
    caption: "Hình 6. Trang ghi chép viết tay trình bày ý tưởng thiết kế, vật liệu sử dụng và bảng quy ước màu base (trang nháp ghi nhóm 3, bài trình bày chính thức thuộc Nhóm 2)."
  },
  {
    src: "assets/images/anh-07.jpg",
    alt: "Trang vở viết tay mô tả hai dải bìa carton 1 đến 1,5 cm và góc xoay que kem 30 đến 36 độ",
    caption: "Hình 7. Trang ghi chép chi tiết cách cắt dải bìa carton 1–1,5 cm, bọc đất sét lên que kem và xoay lệch góc 30°–36° theo chiều xoắn phải."
  }
];

const BASE_INFO = {
  A: { full: "Adenine", complement: "T", bonds: 2, modelColor: "Đỏ", hex: "#EF4444" },
  T: { full: "Thymine", complement: "A", bonds: 2, modelColor: "Vàng", hex: "#F59E0B" },
  G: { full: "Guanine", complement: "C", bonds: 3, modelColor: "Xanh biển", hex: "#0EA5E9" },
  C: { full: "Cytosine", complement: "G", bonds: 3, modelColor: "Xanh lá", hex: "#10B981" }
};

const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const IS_TOUCH = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window || navigator.maxTouchPoints > 0;
let lenisInstance = null;

function debounce(fn, delay = 140) {
  let timer = null;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

document.addEventListener("DOMContentLoaded", () => {
  initSmoothScroll();
  initNavigationAndTheme();
  initMagneticButtons();
  renderDynamicGalleryAndProcess();
  initHeroOpeningAndHelices();
  initIntroWordReveal();
  initConceptAccordion();
  initStructureLab();
  initBlueprintExplorer();
  initPairingChallenge();
  initFlipLightbox();
  initSlideViewer();
  initScrollEffects();
});

function initSmoothScroll() {
  if (REDUCED_MOTION || IS_TOUCH || typeof window.Lenis !== "function") return;
  lenisInstance = new window.Lenis({
    duration: 1.0,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true
  });

  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    lenisInstance.on("scroll", window.ScrollTrigger.update);
    window.gsap.ticker.add((time) => lenisInstance.raf(time * 1000));
    window.gsap.ticker.lagSmoothing(0);
  } else {
    const raf = (time) => {
      lenisInstance.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }
}

function initNavigationAndTheme() {
  const header = document.getElementById("site-header");
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-nav-drawer");
  let closeTimer = null;

  if (toggleBtn && drawer) {
    const setOpen = (open) => {
      clearTimeout(closeTimer);
      toggleBtn.setAttribute("aria-expanded", String(open));
      if (open) {
        drawer.hidden = false;
        void drawer.offsetWidth;
        drawer.dataset.open = "true";
      } else {
        drawer.dataset.open = "false";
        closeTimer = setTimeout(() => {
          if (drawer.dataset.open === "false") drawer.hidden = true;
        }, REDUCED_MOTION ? 50 : 230);
      }
    };
    toggleBtn.addEventListener("click", () => setOpen(drawer.dataset.open !== "true"));
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.dataset.open === "true") {
        setOpen(false);
        toggleBtn.focus();
      }
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (!id || id.length < 2 || /^#slide-\d+$/i.test(id)) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenisInstance) lenisInstance.scrollTo(target, { offset: -64 });
      else target.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth" });
    });
  });

  const themedBlocks = document.querySelectorAll("[data-theme]");
  const applyHeaderTone = (theme) => {
    header.classList.toggle("is-jade", theme === "jade");
    header.classList.toggle("is-walnut", theme === "walnut");
    if (theme) document.body.dataset.scene = theme;
  };
  if (header && themedBlocks.length) {
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      themedBlocks.forEach((sec) => {
        window.ScrollTrigger.create({
          trigger: sec,
          start: "top 64px",
          end: "bottom 64px",
          onEnter: () => applyHeaderTone(sec.dataset.theme),
          onEnterBack: () => applyHeaderTone(sec.dataset.theme)
        });
      });
    }
  }

  const navLinks = document.querySelectorAll(".nav-link");
  const spyTargets = Array.from(navLinks).map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);
  const heroEl = document.getElementById("hero");
  const floatingBtn = document.getElementById("floating-pptx-btn");

  const syncTopStates = () => {
    const heroLimit = heroEl ? Math.max(240, heroEl.offsetHeight * 0.55) : 320;
    const inHero = window.scrollY < heroLimit;
    if (inHero) navLinks.forEach((l) => l.classList.remove("is-active"));
    if (floatingBtn) floatingBtn.classList.toggle("is-visible", !inHero);
  };
  window.addEventListener("scroll", syncTopStates, { passive: true });
  syncTopStates();

  if ("IntersectionObserver" in window && spyTargets.length) {
    const spy = new IntersectionObserver((entries) => {
      const heroLimit = heroEl ? Math.max(240, heroEl.offsetHeight * 0.55) : 320;
      if (window.scrollY < heroLimit) {
        navLinks.forEach((l) => l.classList.remove("is-active"));
        return;
      }
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const hash = `#${entry.target.id}`;
          navLinks.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === hash));
        }
      });
    }, { rootMargin: "-38% 0px -50% 0px" });
    spyTargets.forEach((sec) => spy.observe(sec));
  }
}

function initMagneticButtons() {
  if (REDUCED_MOTION || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  document.querySelectorAll(".mag-btn").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = Math.max(-6, Math.min(6, ((e.clientX - (rect.left + rect.width * 0.5)) / (rect.width * 0.5)) * 6));
      const dy = Math.max(-6, Math.min(6, ((e.clientY - (rect.top + rect.height * 0.5)) / (rect.height * 0.5)) * 6));
      btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    });
    btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
  });
}

/* ============================================================================
   HELIX 3D CANVAS 2D (KÉO XOAY CÓ QUÁN TÍNH + CHẾ ĐỘ QUE KEM GỖ NHÓM 2)
   ============================================================================ */
function createHelixRenderer(canvas, options = {}) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  let activeSequence = [...(options.sequence || ["A", "G", "T", "C", "A", "G", "C", "T", "G", "A", "T", "C"])];
  const omega = options.omega ?? 0.25;
  const focal = options.focal ?? 420;
  const maxTiltRad = (7 * Math.PI) / 180;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let t = 0;
  let lastTs = 0;
  let rafId = null;
  let isVisible = true;
  let isPlaying = options.autoPlay !== false && !REDUCED_MOTION;
  let showLabels = Boolean(options.showLabels);
  let popsicleTarget = options.popsicleMode ? 1 : 0;
  let popsicleMix = popsicleTarget;
  let activePair = options.activePair ?? -1;
  let focusType = options.focusType || "all";
  let growProgress = options.growDuration && !REDUCED_MOTION ? 0 : 1;

  const mixRgb = (r1, g1, b1, r2, g2, b2, m, a = 1) => {
    const r = Math.round(r1 + (r2 - r1) * m);
    const g = Math.round(g1 + (g2 - g1) * m);
    const b = Math.round(b1 + (b2 - b1) * m);
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  };
  const mixHex = (hexA, hexB, m) => {
    if (m <= 0.01) return hexA;
    if (m >= 0.99) return hexB;
    const p = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
    const [r1, g1, b1] = p(hexA);
    const [r2, g2, b2] = p(hexB);
    return mixRgb(r1, g1, b1, r2, g2, b2, m, 1);
  };

  // Trạng thái kéo xoay trực tiếp có quán tính mượt
  let spinOffset = 0;
  let spinVelocity = 0;
  let isDragging = false;
  let lastDragX = 0;
  let tiltX = 0;
  let tiltY = 0;
  let targetTiltX = 0;
  let targetTiltY = 0;
  let lastProjectedPairs = [];

  function getPairCount() {
    if (typeof options.pairCount === "number") return options.pairCount;
    return window.innerWidth < 768 ? 16 : 22;
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width || canvas.parentElement?.clientWidth || 300;
    height = rect.height || canvas.parentElement?.clientHeight || 280;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    tiltX += (targetTiltX - tiltX) * 0.08;
    tiltY += (targetTiltY - tiltY) * 0.08;
    if (!isDragging && Math.abs(spinVelocity) > 0.0005) {
      spinOffset += spinVelocity;
      spinVelocity *= 0.93;
    }

    const N = getPairCount();
    const cx = width * 0.5;
    const cy = height * 0.5;
    const R = Math.min(width * (options.radiusRatio ?? 0.25), options.maxRadius ?? 112);
    const maxPerspScale = focal / Math.max(focal - R, focal * 0.58);
    const spanH = ((height - 38) * (options.heightRatio ?? 0.90)) / maxPerspScale;
    const gap = spanH / Math.max(N - 1, 1);
    const baseTilt = options.baseTilt ?? 0;

    const cosTilt = Math.cos(baseTilt + tiltX);
    const sinTilt = Math.sin(baseTilt + tiltX);

    const s1Points = [];
    const s2Points = [];
    const items = [];
    lastProjectedPairs = [];

    // Trục đứng giữa tự co giãn mượt khi morph sang chế độ que kem gỗ Nhóm 2
    if (popsicleMix > 0.01) {
      ctx.save();
      ctx.globalAlpha = popsicleMix;
      ctx.beginPath();
      ctx.moveTo(cx, cy - spanH * 0.54 * popsicleMix);
      ctx.lineTo(cx, cy + spanH * 0.54 * popsicleMix);
      ctx.strokeStyle = "rgba(229, 192, 123, 0.42)";
      ctx.lineWidth = 1.5 + popsicleMix * 2.8;
      ctx.stroke();
      ctx.restore();
    }

    for (let i = 0; i < N; i++) {
      const growThreshold = (N - 1 - i) / Math.max(N - 1, 1);
      if (growProgress < 1 && growThreshold > growProgress) continue;

      const theta = i * 0.52 + t * omega + spinOffset + tiltY * 1.1;
      const yLocal = (i - (N - 1) * 0.5) * gap;

      const x1Raw = R * Math.cos(theta);
      const z1 = R * Math.sin(theta);
      const x2Raw = -x1Raw;
      const z2 = -z1;

      const x1Tilt = x1Raw * cosTilt - yLocal * sinTilt;
      const y1Tilt = x1Raw * sinTilt + yLocal * cosTilt;
      const x2Tilt = x2Raw * cosTilt - yLocal * sinTilt;
      const y2Tilt = x2Raw * sinTilt + yLocal * cosTilt;

      const s1 = focal / (focal + z1);
      const s2 = focal / (focal + z2);

      const p1 = { x: cx + x1Tilt * s1, y: cy + y1Tilt * s1, z: z1, s: s1 };
      const p2 = { x: cx + x2Tilt * s2, y: cy + y2Tilt * s2, z: z2, s: s2 };
      s1Points.push(p1);
      s2Points.push(p2);

      const leftCode = activeSequence[i % activeSequence.length];
      const rightCode = BASE_INFO[leftCode].complement;
      const zAvg = (z1 + z2) * 0.5;
      const isSelected = i === activePair;
      const isAT = leftCode === "A" || leftCode === "T";
      const matchFocus =
        focusType === "all" ||
        focusType === "backbone" ||
        (focusType === "AT" && isAT) ||
        (focusType === "GC" && !isAT);

      lastProjectedPairs.push({ index: i, leftCode, rightCode, x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y });

      items.push({
        z: zAvg + 1,
        render: () => {
          const depthNorm = Math.max(0.28, Math.min(1, 0.68 - zAvg / (2 * R + 1)));
          const dimFactor = focusType === "backbone" ? 0.35 : (matchFocus ? 1 : 0.25);
          const midX = (p1.x + p2.x) * 0.5;
          const midY = (p1.y + p2.y) * 0.5;

          ctx.save();
          ctx.lineCap = "round";
          ctx.globalAlpha = (isSelected ? 1 : depthNorm * 0.92) * dimFactor;
          const baseWidth = 3.4 + popsicleMix * 6.8;
          ctx.lineWidth = (isSelected ? baseWidth + 3 : baseWidth) * ((p1.s + p2.s) * 0.5);

          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(midX, midY);
          ctx.strokeStyle = BASE_INFO[leftCode].hex;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(midX, midY);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = BASE_INFO[rightCode].hex;
          ctx.stroke();

          if (isSelected) {
            const bonds = BASE_INFO[leftCode].bonds;
            const dx = p2.x - p1.x;
            const dy = p2.y - p1.y;
            const len = Math.hypot(dx, dy) || 1;
            const ux = dx / len;
            const uy = dy / len;
            for (let b = 0; b < bonds; b++) {
              const offset = (b - (bonds - 1) * 0.5) * 8.5;
              ctx.beginPath();
              ctx.arc(midX + ux * offset, midY + uy * offset, 2.8, 0, Math.PI * 2);
              ctx.fillStyle = "#FFFFFF";
              ctx.fill();
            }
          }
          ctx.restore();
        }
      });

      const baseNodeR = options.nodeRadius ?? 7.4;
      const nodeRadiusScale = baseNodeR + (5.2 - baseNodeR) * popsicleMix;
      const nodeLeftHex = mixHex(BASE_INFO[leftCode].hex, "#F4EFE6", popsicleMix);
      const nodeRightHex = mixHex(BASE_INFO[rightCode].hex, "#F4EFE6", popsicleMix);

      items.push({ z: z1, render: () => drawSphere(p1, nodeLeftHex, leftCode, isSelected, showLabels && popsicleMix < 0.55, R, matchFocus || focusType === "backbone", nodeRadiusScale) });
      items.push({ z: z2, render: () => drawSphere(p2, nodeRightHex, rightCode, isSelected, showLabels && popsicleMix < 0.55, R, matchFocus || focusType === "backbone", nodeRadiusScale) });
    }

    const backboneAlpha = focusType === "backbone" ? 0.94 : 0.48;
    drawBackbone(s1Points, mixRgb(45, 212, 191, 244, 239, 230, popsicleMix, backboneAlpha));
    drawBackbone(s2Points, mixRgb(229, 192, 123, 244, 239, 230, popsicleMix, backboneAlpha));

    items.sort((a, b) => b.z - a.z);
    for (const item of items) item.render();
  }

  function drawBackbone(points, color) {
    if (points.length < 2) return;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
    ctx.strokeStyle = color;
    ctx.lineWidth = focusType === "backbone" ? 4 : 2.5;
    ctx.stroke();
    ctx.restore();
  }

  function drawSphere(p, fillHex, label, isSelected, showLabelText, R, emphasized, baseRadius) {
    const depthAlpha = Math.max(0.34, Math.min(1, 0.74 - p.z / (2 * R + 1)));
    const radius = baseRadius * p.s * (isSelected ? 1.28 : 1);

    ctx.save();
    ctx.globalAlpha = (isSelected ? 1 : depthAlpha) * (emphasized ? 1 : 0.35);

    const g = ctx.createRadialGradient(p.x - radius * 0.3, p.y - radius * 0.3, radius * 0.1, p.x, p.y, radius);
    g.addColorStop(0, "#FFFFFF");
    g.addColorStop(0.36, fillHex);
    g.addColorStop(1, "#0E1311");

    ctx.beginPath();
    ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();

    if (isSelected) {
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#FFFFFF";
      ctx.stroke();
    }

    if (showLabelText && radius > 5.2) {
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `600 ${Math.max(10, Math.round(radius * 0.88))}px 'Be Vietnam Pro', sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, p.x, p.y + 0.5);
    }
    ctx.restore();
  }

  // Hỗ trợ kéo chuột / chạm trực tiếp để xoay Helix với lực quán tính
  if (options.interactiveDrag && !REDUCED_MOTION) {
    canvas.addEventListener("pointerdown", (e) => {
      isDragging = true;
      lastDragX = e.clientX;
      spinVelocity = 0;
      try { canvas.setPointerCapture(e.pointerId); } catch {}
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastDragX;
      lastDragX = e.clientX;
      const deltaAngle = dx * 0.012;
      spinOffset += deltaAngle;
      spinVelocity = deltaAngle;
      ensureLoop();
    });
    const endSpin = (e) => {
      if (!isDragging) return;
      isDragging = false;
      try { canvas.releasePointerCapture(e.pointerId); } catch {}
    };
    canvas.addEventListener("pointerup", endSpin);
    canvas.addEventListener("pointercancel", endSpin);
  }

  let startGrowTs = null;

  function frame(ts) {
    if (!isVisible || document.hidden) {
      rafId = null;
      return;
    }
    if (growProgress < 1 && options.growDuration) {
      if (!startGrowTs) startGrowTs = ts;
      const p = Math.min(1, (ts - startGrowTs) / options.growDuration);
      growProgress = 1 - Math.pow(1 - p, 3);
    }
    if (lastTs) {
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      if (isPlaying && !isDragging) t += dt;
      if (Math.abs(popsicleTarget - popsicleMix) > 0.002) {
        popsicleMix += (popsicleTarget - popsicleMix) * (1 - Math.exp(-9 * dt));
      } else {
        popsicleMix = popsicleTarget;
      }
    }
    lastTs = ts;
    draw();
    if (isPlaying || isDragging || Math.abs(spinVelocity) > 0.0005 || Math.abs(popsicleTarget - popsicleMix) > 0.002 || growProgress < 1 || Math.abs(targetTiltX - tiltX) > 0.001 || Math.abs(targetTiltY - tiltY) > 0.001) {
      rafId = requestAnimationFrame(frame);
    } else {
      rafId = null;
    }
  }

  function ensureLoop() {
    if (!rafId && isVisible && !document.hidden && !REDUCED_MOTION) {
      lastTs = 0;
      rafId = requestAnimationFrame(frame);
    }
  }

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
      if (isVisible) {
        draw();
        ensureLoop();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }, { threshold: 0.04 });
    obs.observe(canvas);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && isVisible) {
      ensureLoop();
    }
  });

  if (options.parallaxTarget && !REDUCED_MOTION) {
    options.parallaxTarget.addEventListener("pointermove", (e) => {
      if (isDragging) return;
      const rect = options.parallaxTarget.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      targetTiltY = Math.max(-1, Math.min(1, nx)) * maxTiltRad;
      targetTiltX = Math.max(-1, Math.min(1, ny)) * maxTiltRad;
      ensureLoop();
    });
    options.parallaxTarget.addEventListener("pointerleave", () => {
      targetTiltX = 0;
      targetTiltY = 0;
    });
  }

  window.addEventListener("resize", debounce(() => { resize(); draw(); }, 140));

  resize();
  draw();
  if (!REDUCED_MOTION && (isPlaying || growProgress < 1)) ensureLoop();

  return {
    setPlaying(val) { isPlaying = Boolean(val) && !REDUCED_MOTION; draw(); if (isPlaying) ensureLoop(); },
    setShowLabels(val) { showLabels = Boolean(val); draw(); },
    setPopsicleMode(val) {
      popsicleTarget = val ? 1 : 0;
      if (REDUCED_MOTION) { popsicleMix = popsicleTarget; draw(); return; }
      draw();
      ensureLoop();
    },
    setActivePair(idx) { activePair = idx; draw(); },
    setSequence(nextSeq) {
      if (Array.isArray(nextSeq) && nextSeq.length) {
        activeSequence = [...nextSeq];
        draw();
      }
    },
    setFocusType(type) { focusType = type; draw(); },
    hitTest(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      let best = null;
      let bestDist = 34;
      for (const p of lastProjectedPairs) {
        const d = pointToSegDist(px, py, p.x1, p.y1, p.x2, p.y2);
        if (d < bestDist) {
          bestDist = d;
          best = p;
        }
      }
      return best;
    }
  };
}

function pointToSegDist(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(px - x1, py - y1);
  const ratio = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
  return Math.hypot(px - (x1 + ratio * dx), py - (y1 + ratio * dy));
}

function initHeroOpeningAndHelices() {
  const heroCanvas = document.getElementById("hero-dna-canvas");
  if (heroCanvas) {
    createHelixRenderer(heroCanvas, {
      omega: 0.25,
      growDuration: 1000,
      radiusRatio: 0.28,
      maxRadius: 118,
      nodeRadius: 8.4,
      interactiveDrag: true,
      parallaxTarget: document.getElementById("hero")
    });
  }

  const endCanvas = document.getElementById("ending-dna-canvas");
  if (endCanvas) {
    createHelixRenderer(endCanvas, {
      pairCount: 18,
      omega: 0.14,
      radiusRatio: 0.18,
      maxRadius: 140,
      baseTilt: 0.24
    });
  }

  if (!REDUCED_MOTION && window.gsap) {
    const lineMain = document.querySelector(".hero-line-main");
    const lineSub = document.querySelector(".hero-line-sub");
    const wrapLine = (el) => {
      if (!el) return null;
      const inner = document.createElement("span");
      inner.className = "mask-line-inner";
      inner.innerHTML = el.innerHTML;
      const outer = document.createElement("span");
      outer.className = "mask-line-outer";
      outer.appendChild(inner);
      el.innerHTML = "";
      el.appendChild(outer);
      return inner;
    };

    const inners = [wrapLine(lineMain), wrapLine(lineSub)].filter(Boolean);
    const tl = window.gsap.timeline({ defaults: { ease: "power3.out" } });
    if (inners.length) {
      tl.from(inners, { yPercent: 105, duration: 0.56, stagger: 0.08, clearProps: "transform" });
    }
    tl.from(".hero-kicker-row, .hero-lead, .hero-cta-row, .hero-index-bar", {
      y: 10,
      opacity: 0,
      duration: 0.48,
      stagger: 0.06,
      clearProps: "transform,opacity"
    }, "-=0.28");
  }
}

function initIntroWordReveal() {
  const prose = document.getElementById("intro-scrub-prose");
  if (!prose || REDUCED_MOTION) return;

  const words = [];
  prose.querySelectorAll("p.scrub-lead").forEach((p) => {
    const rawWords = p.textContent.trim().split(/\s+/);
    p.textContent = "";
    rawWords.forEach((w, idx) => {
      const span = document.createElement("span");
      span.className = "scroll-word";
      span.style.opacity = "0.28";
      span.textContent = w;
      p.appendChild(span);
      if (idx < rawWords.length - 1) p.appendChild(document.createTextNode(" "));
      words.push(span);
    });
  });

  if (window.gsap && window.ScrollTrigger && words.length) {
    window.gsap.to(words, {
      opacity: 1,
      stagger: 0.04,
      ease: "none",
      scrollTrigger: { trigger: prose, start: "top 82%", end: "bottom 58%", scrub: true }
    });
  } else {
    words.forEach((w) => { w.style.opacity = "1"; });
  }
}

function initConceptAccordion() {
  const acc = document.getElementById("concept-accordion");
  const svg = document.getElementById("concept-svg");
  if (!acc) return;
  const items = Array.from(acc.querySelectorAll(".concept-item"));
  let runningStrokeAnims = [];
  let runningStrokeCleanups = [];

  function morphSvgStrokes(part) {
    runningStrokeAnims.forEach((a) => a.cancel());
    runningStrokeCleanups.forEach((fn) => fn());
    runningStrokeAnims = [];
    runningStrokeCleanups = [];
    if (!svg || REDUCED_MOTION) return;
    const selector = part === "nucleotide" ? ".svg-layer--nuc" : (part === "base" ? ".svg-layer--base" : ".svg-layer--helix");
    const layer = svg.querySelector(selector);
    if (!layer) return;
    const drawables = layer.querySelectorAll("path, line, polygon, circle, rect");
    drawables.forEach((node, idx) => {
      if (typeof node.getTotalLength !== "function") return;
      let len = 0;
      try { len = node.getTotalLength(); } catch { return; }
      if (!len || !Number.isFinite(len)) return;
      if (node.getAttribute("stroke-dasharray")) return;
      node.style.strokeDasharray = `${len}`;
      const cleanup = () => { node.style.strokeDasharray = ""; };
      runningStrokeCleanups.push(cleanup);
      const anim = node.animate(
        [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
        {
          duration: 380,
          delay: Math.min(idx * 28, 140),
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards"
        }
      );
      anim.onfinish = cleanup;
      runningStrokeAnims.push(anim);
    });
  }

  function activate(targetItem) {
    items.forEach((item) => {
      const active = item === targetItem;
      item.dataset.open = String(active);
      item.querySelector(".concept-trigger")?.setAttribute("aria-expanded", String(active));
    });
    if (svg && targetItem?.dataset.part) {
      const changed = svg.dataset.focus !== targetItem.dataset.part;
      svg.dataset.focus = targetItem.dataset.part;
      if (changed) morphSvgStrokes(targetItem.dataset.part);
    }
  }

  items.forEach((item) => {
    item.querySelector(".concept-trigger")?.addEventListener("click", () => activate(item));
    if (!IS_TOUCH && window.matchMedia("(hover: hover)").matches) {
      item.addEventListener("pointerenter", () => activate(item));
    }
  });
}

function initStructureLab() {
  const canvas = document.getElementById("interactive-dna-canvas");
  const styleBtn = document.getElementById("helix-style-btn");
  const playBtn = document.getElementById("helix-play-btn");
  const labelsBtn = document.getElementById("helix-labels-btn");
  const pillRow = document.getElementById("pair-pills-row");
  const anatomyTabsWrap = document.getElementById("anatomy-tabs");
  const anatomyTabs = document.querySelectorAll(".anatomy-tab");
  if (!canvas || !pillRow) return;

  // Khung trượt morph bám theo tab cấu trúc đang chọn
  let tabIndicator = null;
  if (anatomyTabsWrap && anatomyTabs.length) {
    tabIndicator = document.createElement("span");
    tabIndicator.className = "tab-morph-indicator";
    tabIndicator.setAttribute("aria-hidden", "true");
    anatomyTabsWrap.prepend(tabIndicator);
  }

  const moveTabIndicator = (tab) => {
    if (!tabIndicator || !tab) return;
    tabIndicator.style.width = `${tab.offsetWidth}px`;
    tabIndicator.style.height = `${tab.offsetHeight}px`;
    tabIndicator.style.transform = `translate3d(${tab.offsetLeft}px, ${tab.offsetTop}px, 0)`;
  };

  requestAnimationFrame(() => moveTabIndicator(anatomyTabsWrap?.querySelector(".anatomy-tab.is-active")));
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => moveTabIndicator(anatomyTabsWrap?.querySelector(".anatomy-tab.is-active")));
  }
  if ("ResizeObserver" in window && anatomyTabsWrap) {
    new ResizeObserver(() => moveTabIndicator(anatomyTabsWrap.querySelector(".anatomy-tab.is-active"))).observe(anatomyTabsWrap);
  }
  window.addEventListener("resize", debounce(() => {
    moveTabIndicator(anatomyTabsWrap?.querySelector(".anatomy-tab.is-active"));
  }, 90));

  const sequence = ["A", "G", "T", "C", "A", "G", "C", "T", "A", "G", "T", "C"];
  const PRESETS = {
    default: ["A", "G", "T", "C", "A", "G", "C", "T", "A", "G", "T", "C"],
    gc: ["G", "C", "G", "A", "G", "C", "C", "G", "T", "G", "C", "G"],
    at: ["A", "T", "A", "G", "T", "A", "T", "C", "A", "T", "A", "T"]
  };
  const CYCLE_ORDER = ["A", "T", "G", "C"];
  let activeIndex = 0;
  let lastSelectedIdx = -1;
  let inspSwapAnim = null;

  const renderer = createHelixRenderer(canvas, {
    sequence,
    pairCount: sequence.length,
    omega: 0.22,
    radiusRatio: 0.24,
    maxRadius: 114,
    heightRatio: 0.86,
    nodeRadius: 10.5,
    showLabels: true,
    interactiveDrag: true,
    activePair: 0,
    autoPlay: true
  });

  const pills = sequence.map((leftCode, idx) => {
    const rightCode = BASE_INFO[leftCode].complement;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pair-pill";
    btn.textContent = `#${idx + 1} ${leftCode}–${rightCode}`;
    btn.addEventListener("click", () => selectPair(idx));
    pillRow.appendChild(btn);
    return btn;
  });

  function updateTelemetry() {
    let atCount = 0;
    let gcCount = 0;
    sequence.forEach((b) => {
      if (b === "A" || b === "T") atCount += 1;
      else gcCount += 1;
    });
    const totalBonds = atCount * 2 + gcCount * 3;
    const lengthNm = (sequence.length * 0.34).toFixed(2).replace(".", ",");
    const pct = Math.max(8, Math.min(100, ((totalBonds - 24) / 12) * 100));

    const hbEl = document.getElementById("telemetry-hbonds");
    const fillEl = document.getElementById("thermal-meter-fill");
    const noteEl = document.getElementById("telemetry-note");
    if (hbEl) hbEl.textContent = `${totalBonds} liên kết hydro (${lengthNm} nm)`;
    if (fillEl) fillEl.style.width = `${pct.toFixed(1)}%`;
    if (noteEl) {
      noteEl.textContent = `${atCount} cặp A=T và ${gcCount} cặp G≡C (${gcCount > atCount ? "tăng độ bền nhiệt của đoạn DNA" : gcCount < atCount ? "ít liên kết H nên dễ tách mạch hơn" : "phân bố cân bằng giữa A=T và G≡C"}).`;
    }
  }

  function syncSequencePills() {
    pills.forEach((btn, idx) => {
      const leftCode = sequence[idx];
      const rightCode = BASE_INFO[leftCode].complement;
      btn.textContent = `#${idx + 1} ${leftCode}–${rightCode}`;
    });
    renderer?.setSequence(sequence);
    updateTelemetry();
  }

  function selectPair(idx, forceAnim = false) {
    const nextIdx = (idx + sequence.length) % sequence.length;
    const dir = lastSelectedIdx >= 0 && nextIdx < lastSelectedIdx ? -1 : 1;
    const changed = forceAnim || (lastSelectedIdx >= 0 && nextIdx !== lastSelectedIdx);
    lastSelectedIdx = nextIdx;
    activeIndex = nextIdx;

    renderer?.setActivePair(activeIndex);
    pills.forEach((p, i) => p.classList.toggle("is-active", i === activeIndex));

    const leftCode = sequence[activeIndex];
    const info = BASE_INFO[leftCode];
    const rightCode = info.complement;
    const rightInfo = BASE_INFO[rightCode];

    const inspBox = document.getElementById("insp-bases-box");
    if (changed && inspBox && !REDUCED_MOTION && typeof inspBox.animate === "function") {
      if (inspSwapAnim) inspSwapAnim.cancel();
      inspSwapAnim = inspBox.animate(
        [
          { opacity: 0.28, transform: `translateX(${10 * dir}px) scale(0.95)`, filter: "blur(3px)" },
          { opacity: 1, transform: "translateX(0) scale(1)", filter: "blur(0px)" }
        ],
        { duration: 220, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
      );
    }

    document.getElementById("insp-idx").textContent = `#${activeIndex + 1}`;
    const bondStatus = document.getElementById("insp-bond-status");
    bondStatus.textContent = `${info.bonds} liên kết hydro`;
    bondStatus.classList.toggle("is-triple", info.bonds === 3);

    document.getElementById("insp-left-dot").style.background = info.hex;
    document.getElementById("insp-left-code").textContent = leftCode;
    document.getElementById("insp-left-name").textContent = info.full;
    document.getElementById("insp-right-dot").style.background = rightInfo.hex;
    document.getElementById("insp-right-code").textContent = rightCode;
    document.getElementById("insp-right-name").textContent = rightInfo.full;
    document.getElementById("insp-bond-bars").innerHTML = Array.from({ length: info.bonds }, () => "<span></span>").join("");
    document.getElementById("insp-title").textContent = `${info.full} (${leftCode}) và ${rightInfo.full} (${rightCode})`;
    document.getElementById("insp-desc").textContent = info.bonds === 2
      ? `${info.full} (${leftCode}) liên kết với ${rightInfo.full} (${rightCode}) bằng 2 liên kết hydro (A = T), giữ đường kính chuỗi xoắn ổn định ở mức 2 nm.`
      : `${info.full} (${leftCode}) liên kết với ${rightInfo.full} (${rightCode}) bằng 3 liên kết hydro (G ≡ C), bền hơn cặp A–T nhờ thêm 1 liên kết hydro.`;
    document.getElementById("insp-model-color").textContent = `Nửa ${info.modelColor.toLowerCase()} (${leftCode}) và nửa ${rightInfo.modelColor.toLowerCase()} (${rightCode})`;
  }

  const presetWrap = document.getElementById("seq-preset-btns");
  if (presetWrap) {
    const presetBtns = presetWrap.querySelectorAll(".preset-chip");
    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextArr = PRESETS[btn.dataset.preset];
        if (!nextArr) return;
        presetBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        sequence.splice(0, sequence.length, ...nextArr);
        syncSequencePills();
        selectPair(activeIndex, true);
      });
    });
  }

  document.getElementById("mutate-pair-btn")?.addEventListener("click", () => {
    const curr = sequence[activeIndex];
    const next = CYCLE_ORDER[(CYCLE_ORDER.indexOf(curr) + 1) % CYCLE_ORDER.length];
    sequence[activeIndex] = next;
    presetWrap?.querySelectorAll(".preset-chip").forEach((b) => b.classList.remove("is-active"));
    syncSequencePills();
    selectPair(activeIndex, true);
  });

  updateTelemetry();

  anatomyTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      anatomyTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      moveTabIndicator(tab);
      const focusType = tab.dataset.focusType || "all";
      renderer?.setFocusType(focusType);
      if (focusType === "AT") selectPair(0);
      else if (focusType === "GC") selectPair(1);
    });
  });

  const onClick = (e) => {
    const hit = renderer?.hitTest(e.clientX, e.clientY);
    if (hit) selectPair(hit.index);
  };
  canvas.addEventListener("click", onClick);
  canvas.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); selectPair(activeIndex + 1); }
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); selectPair(activeIndex - 1); }
  });

  if (styleBtn) {
    styleBtn.addEventListener("click", () => {
      const next = styleBtn.getAttribute("aria-pressed") !== "true";
      renderer?.setPopsicleMode(next);
      styleBtn.setAttribute("aria-pressed", String(next));
      styleBtn.querySelector("span").textContent = next ? "Chế độ phân tử" : "Chế độ que kem (Nhóm 2)";
    });
  }

  if (playBtn) {
    if (REDUCED_MOTION) {
      playBtn.setAttribute("aria-pressed", "false");
      playBtn.querySelector("span").textContent = "Xoay hình";
    }
    playBtn.addEventListener("click", () => {
      const next = playBtn.getAttribute("aria-pressed") !== "true";
      renderer?.setPlaying(next);
      playBtn.setAttribute("aria-pressed", String(next));
      playBtn.querySelector("span").textContent = next ? "Dừng xoay" : "Xoay hình";
    });
  }

  if (labelsBtn) {
    labelsBtn.addEventListener("click", () => {
      const next = labelsBtn.getAttribute("aria-pressed") !== "true";
      renderer?.setShowLabels(next);
      labelsBtn.setAttribute("aria-pressed", String(next));
      labelsBtn.querySelector("span").textContent = next ? "Ẩn tên base" : "Hiện tên base";
    });
  }

  selectPair(0);
}

function initBlueprintExplorer() {
  const svg = document.getElementById("blueprint-svg");
  const explodeBtn = document.getElementById("blueprint-explode-btn");
  const legendWrap = document.getElementById("bp-legend-row");
  const noteEl = document.getElementById("bp-part-note");
  if (!svg || !explodeBtn || !legendWrap) return;

  const NOTES = {
    all: "Bấm \"Tách 5 lớp cấu tạo\" hoặc chọn từng lớp vật liệu để kiểm tra cấu trúc lắp ghép của Nhóm 2.",
    1: "1. Thanh xốp trắng cắt vuông góc gắn viền trên và dưới khung hộp giúp giữ dáng mô hình khi vận chuyển.",
    2: "2. Hộp bìa carton tái chế sơn lót trắng và phủ nền xanh dương tạo phông nổi bật cho bốn màu base.",
    3: "3. Trục đứng bằng bìa carton cuộn gắn cố định ở tâm giúp các bậc que kem không bị xô lệch.",
    4: "4. Hai dải bìa carton bản rộng 1–1,5 cm uốn lượn đối song song, gắn viên đất sét trắng biểu diễn khung đường–phosphate.",
    5: "5. Que kem gỗ chia hai nửa màu (đỏ–vàng hoặc xanh biển–xanh lá), dán lệch góc 30°–36° theo chiều xoắn phải."
  };

  explodeBtn.addEventListener("click", () => {
    const next = explodeBtn.getAttribute("aria-pressed") !== "true";
    svg.dataset.exploded = String(next);
    explodeBtn.setAttribute("aria-pressed", String(next));
    explodeBtn.querySelector("span").textContent = next ? "Thu gọn lắp ghép" : "Tách 5 lớp cấu tạo";
  });

  const setFocusLayer = (layerId) => {
    svg.dataset.focusLayer = layerId;
    legendWrap.querySelectorAll(".bp-chip").forEach((c) => {
      c.classList.toggle("is-active", c.dataset.bpLayer === layerId);
    });
    if (noteEl && NOTES[layerId]) noteEl.textContent = NOTES[layerId];
  };

  legendWrap.querySelectorAll(".bp-chip").forEach((btn) => {
    btn.addEventListener("click", () => setFocusLayer(btn.dataset.bpLayer || "all"));
  });
  svg.querySelectorAll(".bp-layer").forEach((layer) => {
    layer.addEventListener("click", () => {
      const id = layer.dataset.layer || "all";
      setFocusLayer(svg.dataset.focusLayer === id ? "all" : id);
    });
  });
}

function initPairingChallenge() {
  const board = document.getElementById("pairing-board");
  const statusEl = document.getElementById("pairing-status");
  const scoreEl = document.getElementById("pairing-score");
  const resetBtn = document.getElementById("widget-reset-btn");
  const pickBtns = document.querySelectorAll(".base-pick-btn");
  if (!board || !statusEl || !resetBtn) return;

  const pool = ["A", "T", "G", "C"];
  let template = [];
  let currentSlot = 0;

  function renderBoard() {
    board.innerHTML = "";
    template.forEach((base, idx) => {
      const col = document.createElement("div");
      col.className = "pair-col";
      if (idx === currentSlot) col.classList.add("is-current");

      const top = document.createElement("div");
      top.className = "template-chip";
      top.textContent = base;

      const bond = document.createElement("div");
      bond.className = "hbond-mini";
      bond.textContent = "·";

      const ans = document.createElement("div");
      ans.className = "answer-chip";
      ans.textContent = "?";

      col.append(top, bond, ans);
      board.appendChild(col);
    });
  }

  function startChallenge() {
    template = Array.from({ length: 6 }, () => pool[Math.floor(Math.random() * pool.length)]);
    currentSlot = 0;
    renderBoard();
    if (scoreEl) scoreEl.textContent = "0 / 6";
    statusEl.textContent = "Chọn base bổ sung cho ô đầu tiên đang sáng viền";
  }

  function handlePick(choice) {
    if (currentSlot >= template.length) return;
    const expected = BASE_INFO[template[currentSlot]].complement;
    const cols = board.querySelectorAll(".pair-col");
    const activeCol = cols[currentSlot];

    if (choice === expected) {
      activeCol.classList.remove("is-current", "is-shake");
      activeCol.classList.add("is-solved");
      const bonds = BASE_INFO[template[currentSlot]].bonds;
      activeCol.querySelector(".hbond-mini").textContent = bonds === 2 ? "= 2H" : "≡ 3H";
      activeCol.querySelector(".answer-chip").textContent = choice;
      currentSlot += 1;
      if (scoreEl) scoreEl.textContent = `${currentSlot} / 6`;

      if (currentSlot < template.length) {
        cols[currentSlot].classList.add("is-current");
        statusEl.textContent = `Đúng cặp ${template[currentSlot - 1]}–${choice}, chọn tiếp vị trí #${currentSlot + 1}`;
      } else {
        statusEl.textContent = "Hoàn thành 6/6 cặp theo nguyên tắc bổ sung (A=T, G≡C)";
      }
    } else {
      activeCol.classList.remove("is-shake");
      void activeCol.offsetWidth;
      activeCol.classList.add("is-shake");
      statusEl.textContent = `Chưa khớp với ${template[currentSlot]} (A ghép T, G ghép C)`;
    }
  }

  pickBtns.forEach((btn) => btn.addEventListener("click", () => handlePick(btn.dataset.pick)));
  document.getElementById("pairing-widget")?.addEventListener("keydown", (e) => {
    const key = e.key.toUpperCase();
    if (["A", "T", "G", "C"].includes(key) && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      handlePick(key);
    }
  });
  resetBtn.addEventListener("click", startChallenge);

  startChallenge();
}

function renderDynamicGalleryAndProcess() {
  const galleryHost = document.getElementById("stagger-gallery");
  if (galleryHost && PROJECT_PHOTOS.length) {
    galleryHost.innerHTML = "";
    PROJECT_PHOTOS.forEach((item, idx) => {
      const fig = document.createElement("figure");
      fig.className = `gal-card ${item.focusGroup ? "gal-card--focus-group" : ""}`.trim();
      fig.dataset.slot = idx < 5 ? String(idx) : "extra";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "photo-trigger flip-source";
      btn.dataset.lightboxSrc = item.src;
      btn.setAttribute("aria-label", `Phóng to ${item.caption}`);

      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt;
      img.width = item.width || 1024;
      img.height = item.height || 768;
      img.loading = "lazy";
      img.decoding = "async";

      const tag = document.createElement("span");
      tag.className = "photo-tag";
      tag.textContent = `Hình ${idx + 1}`;

      const zoom = document.createElement("span");
      zoom.className = "zoom-chip";
      zoom.textContent = "Xem";

      btn.append(img, tag, zoom);

      const cap = document.createElement("figcaption");
      cap.className = "gal-caption";
      cap.textContent = item.caption;

      fig.append(btn, cap);
      galleryHost.appendChild(fig);
    });
  }

  const processTrack = document.getElementById("process-track");
  if (processTrack && PROJECT_PHOTOS.length) {
    processTrack.innerHTML = "";
    PROJECT_PHOTOS.forEach((item, idx) => {
      const card = document.createElement("article");
      card.className = "proc-card gs-reveal";
      const stepNum = String(idx + 1).padStart(2, "0");

      const num = document.createElement("span");
      num.className = "proc-num";
      num.textContent = stepNum;

      const body = document.createElement("div");
      body.className = "proc-body";
      const title = document.createElement("h3");
      title.textContent = item.stepTitle || `Công đoạn ${stepNum}`;
      const desc = document.createElement("p");
      desc.textContent = item.stepDesc || item.caption;
      body.append(title, desc);

      const mediaBtn = document.createElement("button");
      mediaBtn.type = "button";
      mediaBtn.className = "proc-media flip-source";
      mediaBtn.dataset.lightboxSrc = item.src;
      mediaBtn.setAttribute("aria-label", `Xem ảnh Bước ${stepNum}: ${title.textContent}`);

      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt;
      img.width = item.width || 1024;
      img.height = item.height || 768;
      img.loading = "lazy";
      img.decoding = "async";
      mediaBtn.appendChild(img);

      card.append(num, body, mediaBtn);
      processTrack.appendChild(card);
    });
  }
}

function initFlipLightbox() {
  const lightbox = document.getElementById("lightbox");
  const dialog = document.getElementById("lightbox-dialog");
  const backdrop = document.getElementById("lightbox-backdrop");
  const img = document.getElementById("lightbox-img");
  const caption = document.getElementById("lightbox-caption");
  const counter = document.getElementById("lightbox-counter");
  const closeBtn = document.getElementById("lightbox-close-btn");
  const prevBtn = document.getElementById("lightbox-prev-btn");
  const nextBtn = document.getElementById("lightbox-next-btn");
  const zoomBtn = document.getElementById("lightbox-zoom-btn");
  const stage = document.getElementById("lightbox-stage");
  const proxy = document.getElementById("flip-proxy");
  if (!lightbox || !dialog || !img || !ALL_LIGHTBOX_ITEMS.length) return;

  let current = 0;
  let lastTrigger = null;
  let flipTimer = null;
  let swapAnim = null;
  let closeToken = 0;

  function render(idx, dir = 0) {
    current = (idx + ALL_LIGHTBOX_ITEMS.length) % ALL_LIGHTBOX_ITEMS.length;
    const item = ALL_LIGHTBOX_ITEMS[current];
    if (swapAnim) { swapAnim.cancel(); swapAnim = null; }
    img.src = item.src;
    img.alt = item.alt;
    img.classList.remove("is-zoomed");
    zoomBtn.setAttribute("aria-pressed", "false");
    zoomBtn.textContent = "Phóng to 1.5×";
    caption.textContent = item.caption;
    counter.textContent = `${current + 1} / ${ALL_LIGHTBOX_ITEMS.length}`;

    if (dir !== 0 && !REDUCED_MOTION && typeof img.animate === "function") {
      swapAnim = img.animate(
        [
          { opacity: 0.25, transform: `translateX(${22 * dir}px) scale(0.96)`, filter: "blur(4px)" },
          { opacity: 1, transform: "translateX(0) scale(1)", filter: "blur(0px)" }
        ],
        { duration: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
      );
    }
  }

  function open(idx, trigger) {
    closeToken += 1;
    clearTimeout(flipTimer);
    lastTrigger = trigger || document.activeElement;
    render(idx, 0);
    if (lenisInstance) lenisInstance.stop();
    document.body.style.overflow = "hidden";

    const sourceImg = trigger?.querySelector("img");
    const sourceRect = !REDUCED_MOTION && sourceImg ? sourceImg.getBoundingClientRect() : null;

    lightbox.hidden = false;
    lightbox.dataset.open = "true";

    if (sourceRect && sourceRect.width > 0 && proxy) {
      const targetRect = img.getBoundingClientRect();
      img.style.opacity = "0";
      proxy.src = ALL_LIGHTBOX_ITEMS[current].src;
      proxy.hidden = false;
      proxy.style.left = `${sourceRect.left}px`;
      proxy.style.top = `${sourceRect.top}px`;
      proxy.style.width = `${sourceRect.width}px`;
      proxy.style.height = `${sourceRect.height}px`;
      proxy.style.transition = "none";

      requestAnimationFrame(() => {
        const destRect = targetRect.width > 0 ? targetRect : img.getBoundingClientRect();
        proxy.style.transition = "left 340ms cubic-bezier(0.22, 1, 0.36, 1), top 340ms cubic-bezier(0.22, 1, 0.36, 1), width 340ms cubic-bezier(0.22, 1, 0.36, 1), height 340ms cubic-bezier(0.22, 1, 0.36, 1)";
        proxy.style.left = `${destRect.left}px`;
        proxy.style.top = `${destRect.top}px`;
        proxy.style.width = `${destRect.width}px`;
        proxy.style.height = `${destRect.height}px`;
        flipTimer = setTimeout(() => {
          img.style.opacity = "1";
          proxy.hidden = true;
        }, 345);
      });
    } else {
      img.style.opacity = "1";
    }

    closeBtn.focus();
  }

  function close() {
    if (lightbox.hidden) return;
    const token = ++closeToken;
    clearTimeout(flipTimer);
    if (swapAnim) { swapAnim.cancel(); swapAnim = null; }

    const item = ALL_LIGHTBOX_ITEMS[current];
    const targetCardImg = document.querySelector(`.flip-source[data-lightbox-src="${item.src}"] img`) || lastTrigger?.querySelector("img");
    const fromRect = !REDUCED_MOTION ? img.getBoundingClientRect() : null;
    const toRect = !REDUCED_MOTION && targetCardImg ? targetCardImg.getBoundingClientRect() : null;
    const canFlipBack = Boolean(
      fromRect && toRect && fromRect.width > 0 && toRect.width > 0 && proxy &&
      toRect.bottom > 0 && toRect.top < window.innerHeight
    );

    const finalizeClose = () => {
      if (token !== closeToken) return;
      if (proxy) proxy.hidden = true;
      img.style.opacity = "1";
      lightbox.dataset.open = "false";
      lightbox.hidden = true;
      document.body.style.overflow = "";
      if (lenisInstance) lenisInstance.start();
      lastTrigger?.focus?.();
    };

    if (canFlipBack) {
      img.style.opacity = "0";
      lightbox.dataset.open = "false";
      proxy.src = item.src;
      proxy.hidden = false;
      proxy.style.transition = "none";
      proxy.style.left = `${fromRect.left}px`;
      proxy.style.top = `${fromRect.top}px`;
      proxy.style.width = `${fromRect.width}px`;
      proxy.style.height = `${fromRect.height}px`;
      requestAnimationFrame(() => {
        if (token !== closeToken) return;
        proxy.style.transition = "left 280ms cubic-bezier(0.22, 1, 0.36, 1), top 280ms cubic-bezier(0.22, 1, 0.36, 1), width 280ms cubic-bezier(0.22, 1, 0.36, 1), height 280ms cubic-bezier(0.22, 1, 0.36, 1)";
        proxy.style.left = `${toRect.left}px`;
        proxy.style.top = `${toRect.top}px`;
        proxy.style.width = `${toRect.width}px`;
        proxy.style.height = `${toRect.height}px`;
        flipTimer = setTimeout(finalizeClose, 285);
      });
    } else {
      finalizeClose();
    }
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest(".flip-source[data-lightbox-src]");
    if (!trigger) return;
    const src = trigger.dataset.lightboxSrc;
    const foundIdx = ALL_LIGHTBOX_ITEMS.findIndex((it) => it.src === src);
    open(foundIdx >= 0 ? foundIdx : 0, trigger);
  });

  closeBtn.addEventListener("click", close);
  backdrop.addEventListener("click", close);
  prevBtn.addEventListener("click", () => render(current - 1, -1));
  nextBtn.addEventListener("click", () => render(current + 1, 1));

  zoomBtn.addEventListener("click", () => {
    const zoomed = img.classList.toggle("is-zoomed");
    zoomBtn.setAttribute("aria-pressed", String(zoomed));
    zoomBtn.textContent = zoomed ? "Thu gọn 1×" : "Phóng to 1.5×";
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") { e.preventDefault(); render(current - 1, -1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); render(current + 1, 1); }
    else if (e.key === "Tab") {
      const focusables = Array.from(dialog.querySelectorAll("button:not([disabled])"));
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  attachSwipeGesture(stage, {
    onSwipeLeft: () => render(current + 1, 1),
    onSwipeRight: () => render(current - 1, -1),
    dragElement: img
  });
}

function attachSwipeGesture(container, { onSwipeLeft, onSwipeRight, dragElement }) {
  let activePointerId = null;
  let startX = 0;
  let startY = 0;
  let startTime = 0;

  container.addEventListener("pointerdown", (e) => {
    if (activePointerId !== null || e.target.closest("button, a")) return;
    activePointerId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    startTime = Date.now();
    try { container.setPointerCapture(activePointerId); } catch {}
    if (dragElement && !REDUCED_MOTION) dragElement.style.transition = "none";
  });

  container.addEventListener("pointermove", (e) => {
    if (e.pointerId !== activePointerId || !dragElement || REDUCED_MOTION) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) > Math.abs(dy)) dragElement.style.transform = `translateX(${dx * 0.24}px)`;
  });

  const endDrag = (e) => {
    if (e.pointerId !== activePointerId) return;
    activePointerId = null;
    try { container.releasePointerCapture(e.pointerId); } catch {}

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    const velocity = Math.abs(dx) / Math.max(1, Date.now() - startTime);

    if (dragElement) {
      dragElement.style.transition = "transform 200ms cubic-bezier(0.22, 1, 0.36, 1)";
      dragElement.style.transform = "";
    }
    if (Math.abs(dx) > Math.abs(dy) && (Math.abs(dx) >= 44 || (velocity > 0.11 && Math.abs(dx) >= 18))) {
      if (dx < 0) onSwipeLeft();
      else onSwipeRight();
    }
  };

  container.addEventListener("pointerup", endDrag);
  container.addEventListener("pointercancel", endDrag);
}

function initSlideViewer() {
  const viewer = document.getElementById("slide-viewer");
  const prevBuffer = document.getElementById("slide-prev-buffer");
  const mainImg = document.getElementById("slide-main-img");
  const fallback = document.getElementById("slide-fallback");
  const fbBadge = document.getElementById("fallback-badge");
  const fbTitle = document.getElementById("fallback-title");
  const fbPath = document.getElementById("fallback-path");
  const counter = document.getElementById("slide-counter");
  const titleEl = document.getElementById("slide-current-title");
  const progress = document.getElementById("slide-progress-fill");
  const thumbs = document.getElementById("slide-thumbs");
  const prevBtn = document.getElementById("slide-prev-btn");
  const nextBtn = document.getElementById("slide-next-btn");
  const fsBtn = document.getElementById("slide-fullscreen-btn");
  const viewport = document.getElementById("slide-viewport");
  const embedHost = document.getElementById("embed-host");
  const embedFrame = document.getElementById("slide-embed-frame");

  if (EMBED_URL && EMBED_URL.trim() !== "" && embedHost && embedFrame && viewer) {
    embedFrame.src = EMBED_URL.trim();
    embedHost.hidden = false;
    viewer.hidden = true;
    return;
  }

  if (!viewer || !mainImg || !thumbs || !SLIDES.length) return;

  const total = SLIDES.length;
  let current = 0;
  let slideDir = 1;
  let slideAnim = null;
  let exitAnim = null;
  let shouldAnimate = false;

  function readSlideFromHash() {
    const match = window.location.hash.match(/^#slide-(\d+)$/i);
    if (!match) return 0;
    const n = Number(match[1]);
    return n >= 1 && n <= total ? n - 1 : 0;
  }

  const thumbBtns = SLIDES.map((slide, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "thumb-btn";
    btn.setAttribute("role", "listitem");
    btn.setAttribute("aria-label", `Xem Slide ${idx + 1}: ${slide.title}`);

    const img = document.createElement("img");
    img.src = slide.src;
    img.alt = `Thu nhỏ Slide ${idx + 1}`;
    img.loading = "lazy";
    img.decoding = "async";

    const num = document.createElement("span");
    num.className = "thumb-num";
    num.textContent = String(idx + 1).padStart(2, "0");

    img.addEventListener("error", () => {
      img.remove();
      const box = document.createElement("span");
      box.textContent = `Slide ${idx + 1}`;
      box.style.fontSize = "11px";
      btn.prepend(box);
    });

    btn.append(img, num);
    btn.addEventListener("click", () => goTo(idx, { scrollThumb: true, updateHash: true, animate: true, dir: idx >= current ? 1 : -1 }));
    thumbs.appendChild(btn);
    return btn;
  });

  function preloadNext(idx) {
    const pre = new Image();
    pre.src = SLIDES[(idx + 1) % total].src;
  }

  function animateSlideIn() {
    if (slideAnim) { slideAnim.cancel(); slideAnim = null; }
    if (exitAnim) { exitAnim.cancel(); exitAnim = null; }
    if (!shouldAnimate) {
      if (prevBuffer) prevBuffer.hidden = true;
      return;
    }
    if (prevBuffer && !prevBuffer.hidden && typeof prevBuffer.animate === "function" && !REDUCED_MOTION) {
      exitAnim = prevBuffer.animate(
        [
          { opacity: 1, transform: "translateX(0) scale(1)", filter: "blur(0px)" },
          { opacity: 0, transform: `translateX(${-26 * slideDir}px) scale(0.965)`, filter: "blur(4px)" }
        ],
        { duration: 360, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
      );
    }
    if (typeof mainImg.animate === "function") {
      const frames = REDUCED_MOTION
        ? [{ opacity: 0 }, { opacity: 1 }]
        : [
            { opacity: 0, transform: `translateX(${26 * slideDir}px) scale(1.02)`, filter: "blur(4px)" },
            { opacity: 1, transform: "translateX(0) scale(1)", filter: "blur(0px)" }
          ];
      slideAnim = mainImg.animate(frames, {
        duration: REDUCED_MOTION ? 160 : 380,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards"
      });
      slideAnim.onfinish = () => { if (prevBuffer) prevBuffer.hidden = true; slideAnim = null; };
    } else if (prevBuffer) {
      prevBuffer.hidden = true;
    }
    shouldAnimate = false;
  }

  function showImage() {
    fallback.hidden = true;
    mainImg.hidden = false;
    animateSlideIn();
  }

  function showFallback(slide, idx) {
    if (prevBuffer) prevBuffer.hidden = true;
    mainImg.hidden = true;
    fallback.hidden = false;
    fbBadge.textContent = `Slide ${String(idx + 1).padStart(2, "0")} / ${total}`;
    fbTitle.textContent = slide.title;
    fbPath.textContent = slide.src;
  }

  mainImg.addEventListener("load", showImage);
  mainImg.addEventListener("error", () => showFallback(SLIDES[current], current));

  function goTo(idx, opts = { scrollThumb: true, updateHash: true, animate: true }) {
    const prevSrc = mainImg.getAttribute("src");
    const targetIdx = (idx + total) % total;
    slideDir = typeof opts.dir === "number" ? opts.dir : (idx >= current ? 1 : -1);
    if (opts.animate !== false && prevBuffer && !mainImg.hidden && mainImg.complete && mainImg.naturalWidth > 0 && prevSrc !== SLIDES[targetIdx].src) {
      prevBuffer.src = prevSrc;
      prevBuffer.hidden = false;
    } else if (prevBuffer) {
      prevBuffer.hidden = true;
    }

    current = targetIdx;
    const slide = SLIDES[current];

    counter.textContent = `${current + 1} / ${total}`;
    titleEl.textContent = slide.title;
    progress.style.transform = `scaleX(${((current + 1) / total).toFixed(4)})`;

    thumbBtns.forEach((b, i) => {
      const active = i === current;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-current", active ? "true" : "false");
      if (active && opts.scrollThumb) {
        const left = b.offsetLeft - (thumbs.clientWidth - b.clientWidth) * 0.5;
        thumbs.scrollTo({ left: Math.max(0, left), behavior: REDUCED_MOTION ? "auto" : "smooth" });
      }
    });

    if (opts.updateHash && window.history?.replaceState) {
      window.history.replaceState(null, "", `#slide-${current + 1}`);
    }

    mainImg.alt = `Slide ${current + 1}: ${slide.title}`;
    shouldAnimate = opts.animate !== false;

    if (mainImg.getAttribute("src") === slide.src) {
      if (mainImg.complete) {
        if (mainImg.naturalWidth > 0) showImage();
        else showFallback(slide, current);
      }
    } else {
      mainImg.src = slide.src;
    }
    preloadNext(current);
  }

  prevBtn.addEventListener("click", () => goTo(current - 1, { scrollThumb: true, updateHash: true, animate: true, dir: -1 }));
  nextBtn.addEventListener("click", () => goTo(current + 1, { scrollThumb: true, updateHash: true, animate: true, dir: 1 }));

  const presentationSec = document.getElementById("presentation");
  let secInView = false;
  if ("IntersectionObserver" in window && presentationSec) {
    new IntersectionObserver((entries) => {
      secInView = entries[0].isIntersecting;
    }, { threshold: 0.35 }).observe(presentationSec);
  }

  const isFs = () => document.fullscreenElement === viewer || viewer.classList.contains("is-pseudo-fullscreen");
  const syncFsLabel = () => {
    const span = fsBtn.querySelector("span");
    if (span) span.textContent = isFs() ? "Thoát toàn màn hình" : "Toàn màn hình";
  };

  fsBtn.addEventListener("click", async () => {
    if (isFs()) {
      if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
      viewer.classList.remove("is-pseudo-fullscreen");
      document.body.style.overflow = "";
      if (lenisInstance) lenisInstance.start();
    } else {
      try {
        if (viewer.requestFullscreen) await viewer.requestFullscreen();
        else throw new Error("no-fs");
      } catch {
        viewer.classList.add("is-pseudo-fullscreen");
        document.body.style.overflow = "hidden";
        if (lenisInstance) lenisInstance.stop();
      }
    }
    syncFsLabel();
  });
  document.addEventListener("fullscreenchange", syncFsLabel);

  document.addEventListener("keydown", (e) => {
    const lb = document.getElementById("lightbox");
    if (lb && !lb.hidden) return;
    if (e.key === "Escape" && viewer.classList.contains("is-pseudo-fullscreen")) {
      viewer.classList.remove("is-pseudo-fullscreen");
      document.body.style.overflow = "";
      if (lenisInstance) lenisInstance.start();
      syncFsLabel();
      return;
    }
    if (!(viewer.contains(document.activeElement) || isFs() || secInView)) return;

    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(current - 1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); goTo(current + 1); }
    else if (e.key === "Home") { e.preventDefault(); goTo(0); }
    else if (e.key === "End") { e.preventDefault(); goTo(total - 1); }
  });

  attachSwipeGesture(viewport, {
    onSwipeLeft: () => goTo(current + 1),
    onSwipeRight: () => goTo(current - 1),
    dragElement: mainImg
  });

  window.addEventListener("hashchange", () => {
    if (/^#slide-\d+$/i.test(window.location.hash)) {
      goTo(readSlideFromHash(), { scrollThumb: true, updateHash: false, animate: true });
    }
  });

  const initialIdx = readSlideFromHash();
  const hasSlideHash = /^#slide-\d+$/i.test(window.location.hash);
  goTo(initialIdx, { scrollThumb: false, updateHash: hasSlideHash, animate: false });
  if (hasSlideHash && presentationSec) {
    requestAnimationFrame(() => presentationSec.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth" }));
  }
}

function initScrollEffects() {
  const cyanRail = document.getElementById("dna-rail-cyan");
  const violetRail = document.getElementById("dna-rail-violet");
  const railPct = document.getElementById("scroll-rail-pct");
  const railRungs = document.querySelectorAll("#scroll-dna-rail .rail-rung");
  const timelineWrap = document.getElementById("process-timeline-wrap");
  const railFill = document.getElementById("timeline-rail-fill");

  const paths = [cyanRail, violetRail].filter(Boolean);
  const lengths = paths.map((p) => {
    const len = p.getTotalLength();
    p.style.strokeDasharray = `${len}`;
    p.style.strokeDashoffset = `${len}`;
    return len;
  });

  const updateRail = (ratio) => {
    const r = Math.max(0, Math.min(1, ratio));
    paths.forEach((p, i) => { p.style.strokeDashoffset = `${lengths[i] * (1 - r)}`; });
    railRungs.forEach((rung) => {
      const step = parseFloat(rung.dataset.step || "0");
      rung.classList.toggle("is-lit", r >= step);
    });
    if (railPct) railPct.textContent = `${Math.round(r * 100)}%`;
  };

  if (window.gsap && window.ScrollTrigger && !REDUCED_MOTION) {
    window.gsap.registerPlugin(window.ScrollTrigger);

    window.gsap.utils.toArray(".gs-reveal").forEach((el) => {
      window.gsap.from(el, {
        y: 16,
        scale: 0.985,
        opacity: 0,
        duration: 0.56,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: el, start: "top 90%", once: true }
      });
    });

    window.gsap.utils.toArray(".lab-shell, .pairing-surface, .product-split-card, .cinema-viewer").forEach((panel) => {
      window.gsap.from(panel, {
        clipPath: "inset(4% 1% 4% 1% round 16px)",
        scale: 0.985,
        opacity: 0.72,
        duration: 0.65,
        ease: "power3.out",
        clearProps: "transform,opacity,clipPath",
        scrollTrigger: { trigger: panel, start: "top 86%", once: true }
      });
    });

    if (timelineWrap && railFill) {
      window.gsap.to(railFill, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: timelineWrap, start: "top 68%", end: "bottom 60%", scrub: true }
      });
    }

    window.ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => updateRail(self.progress)
    });
  } else {
    if (railFill) railFill.style.transform = "scaleY(1)";
    let ticking = false;
    const syncNative = () => {
      const doc = document.documentElement;
      const max = Math.max(doc.scrollHeight - window.innerHeight, 1);
      updateRail(window.scrollY / max);
    };
    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          syncNative();
        });
      }
    }, { passive: true });
    syncNative();
  }
}
