/**
 * ============================================================================
 * THIẾT KẾ MÔ HÌNH CẤU TRÚC PHÂN TỬ DNA TỪ VẬT LIỆU ĐƠN GIẢN: MAIN JS
 * Modular architecture, offscreen hi-DPI Canvas sphere sprites, GPU FLIP,
 * zero-CLS 3s hero typewriter, works over both HTTP and file://.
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
  ...PROJECT_PHOTOS.map(({ src, alt, caption }) => ({ src, alt, caption })),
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

const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const IS_TOUCH = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window || navigator.maxTouchPoints > 0;
let lenisInstance = null;

/* Shared helpers ------------------------------------------------------------ */

function $(id) {
  return document.getElementById(id);
}

function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null) continue;
    if (k === "text") node.textContent = v;
    else if (k === "class") node.className = v;
    else if (k.startsWith("data-")) node.setAttribute(k, v);
    else node.setAttribute(k, v);
  }
  children.forEach((child) => node.append(child));
  return node;
}

function debounce(fn, delay = 140) {
  let timer = null;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

function bindToggleBtn(btn, labels, onToggle) {
  if (!btn) return;
  btn.addEventListener("click", () => {
    const next = btn.getAttribute("aria-pressed") !== "true";
    btn.setAttribute("aria-pressed", String(next));
    const span = btn.querySelector("span");
    if (span) span.textContent = next ? labels[1] : labels[0];
    onToggle(next);
  });
}

function morphHorizontal(target, dir, { duration = 260, distance = 22, scaleStart = 0.96, activeAnimRef }) {
  if (activeAnimRef.current) {
    activeAnimRef.current.cancel();
    activeAnimRef.current = null;
  }
  if (!target || typeof target.animate !== "function") return null;
  const frames = REDUCED_MOTION
    ? [{ opacity: 0.4 }, { opacity: 1 }]
    : [
        { opacity: 0.2, transform: `translate3d(${distance * dir}px, 0, 0) scale(${scaleStart})`, filter: "blur(4px)" },
        { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)", filter: "blur(0px)" }
      ];
  const anim = target.animate(frames, {
    duration: REDUCED_MOTION ? 140 : duration,
    easing: EASE_OUT,
    fill: "forwards"
  });
  activeAnimRef.current = anim;
  anim.onfinish = () => { if (activeAnimRef.current === anim) activeAnimRef.current = null; };
  return anim;
}

const sphereSpriteCache = new Map();
function getSphereSprite(hex) {
  if (sphereSpriteCache.has(hex)) return sphereSpriteCache.get(hex);
  const size = 64;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const gctx = c.getContext("2d");
  const r = size * 0.5 - 2;
  const grad = gctx.createRadialGradient(size * 0.35, size * 0.35, r * 0.08, size * 0.5, size * 0.5, r);
  grad.addColorStop(0, "#FFFFFF");
  grad.addColorStop(0.36, hex);
  grad.addColorStop(1, "#0E1311");
  gctx.beginPath();
  gctx.arc(size * 0.5, size * 0.5, r, 0, Math.PI * 2);
  gctx.fillStyle = grad;
  gctx.fill();
  sphereSpriteCache.set(hex, c);
  return c;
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

/* Smooth scroll & Navigation ------------------------------------------------ */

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
  const header = $("site-header");
  const toggleBtn = $("mobile-menu-toggle");
  const drawer = $("mobile-nav-drawer");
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

  const applyHeaderTone = (theme) => {
    header.classList.toggle("is-jade", theme === "jade");
    header.classList.toggle("is-walnut", theme === "walnut");
    if (theme) document.body.dataset.scene = theme;
  };
  if (header && window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    document.querySelectorAll("[data-theme]").forEach((sec) => {
      window.ScrollTrigger.create({
        trigger: sec,
        start: "top 64px",
        end: "bottom 64px",
        onEnter: () => applyHeaderTone(sec.dataset.theme),
        onEnterBack: () => applyHeaderTone(sec.dataset.theme)
      });
    });
  }

  const navLinks = document.querySelectorAll(".nav-link");
  const heroEl = $("hero");
  const floatingBtn = $("floating-pptx-btn");
  const inHeroBounds = () => window.scrollY < (heroEl ? Math.max(240, heroEl.offsetHeight * 0.55) : 320);

  const syncTopStates = () => {
    const inHero = inHeroBounds();
    if (inHero) navLinks.forEach((l) => l.classList.remove("is-active"));
    if (floatingBtn) floatingBtn.classList.toggle("is-visible", !inHero);
  };
  window.addEventListener("scroll", syncTopStates, { passive: true });
  syncTopStates();

  const spyTargets = Array.from(navLinks).map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window && spyTargets.length) {
    const spy = new IntersectionObserver((entries) => {
      if (inHeroBounds()) {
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
      const r = btn.getBoundingClientRect();
      const dx = Math.max(-6, Math.min(6, ((e.clientX - (r.left + r.width * 0.5)) / (r.width * 0.5)) * 6));
      const dy = Math.max(-6, Math.min(6, ((e.clientY - (r.top + r.height * 0.5)) / (r.height * 0.5)) * 6));
      btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    });
    btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
  });
}

/* Optimized 3D Helix Canvas Renderer ---------------------------------------- */

function createHelixRenderer(canvas, options = {}) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  let activeSequence = [...(options.sequence || ["A", "G", "T", "C", "A", "G", "C", "T", "G", "A", "T", "C"])];
  const omega = options.omega ?? 0.25;
  const focal = options.focal ?? 420;
  const maxTiltRad = (7 * Math.PI) / 180;
  const chalkSprite = getSphereSprite("#F4EFE6");

  let width = 0;
  let height = 0;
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

  let spinOffset = 0;
  let spinVelocity = 0;
  let isDragging = false;
  let lastDragX = 0;
  let tiltX = 0;
  let tiltY = 0;
  let targetTiltX = 0;
  let targetTiltY = 0;
  let startGrowTs = null;
  let lastProjectedPairs = [];

  const getPairCount = () => typeof options.pairCount === "number" ? options.pairCount : (window.innerWidth < 768 ? 16 : 22);

  function mixRgb(r1, g1, b1, r2, g2, b2, m, a) {
    return `rgba(${Math.round(r1 + (r2 - r1) * m)}, ${Math.round(g1 + (g2 - g1) * m)}, ${Math.round(b1 + (b2 - b1) * m)}, ${a})`;
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width || canvas.parentElement?.clientWidth || 300;
    height = rect.height || canvas.parentElement?.clientHeight || 280;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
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

  function drawNode(p, code, isSelected, R, emphasized, baseRadius) {
    const depthAlpha = Math.max(0.34, Math.min(1, 0.74 - p.z / (2 * R + 1)));
    const alpha = (isSelected ? 1 : depthAlpha) * (emphasized ? 1 : 0.35);
    const radius = baseRadius * p.s * (isSelected ? 1.28 : 1);
    const drawR = radius * 1.07;

    ctx.save();
    if (popsicleMix < 0.99) {
      ctx.globalAlpha = alpha * (1 - popsicleMix);
      ctx.drawImage(getSphereSprite(BASE_INFO[code].hex), p.x - drawR, p.y - drawR, drawR * 2, drawR * 2);
    }
    if (popsicleMix > 0.01) {
      ctx.globalAlpha = alpha * popsicleMix;
      ctx.drawImage(chalkSprite, p.x - drawR, p.y - drawR, drawR * 2, drawR * 2);
    }

    ctx.globalAlpha = alpha;
    if (isSelected) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#FFFFFF";
      ctx.stroke();
    }

    if (showLabels && popsicleMix < 0.55 && radius > 5.2) {
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `600 ${Math.max(10, Math.round(radius * 0.88))}px 'Be Vietnam Pro', sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(code, p.x, p.y + 0.5);
    }
    ctx.restore();
  }

  function drawRung(p1, p2, leftCode, rightCode, zAvg, isSelected, R, dimFactor) {
    const depthNorm = Math.max(0.28, Math.min(1, 0.68 - zAvg / (2 * R + 1)));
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
      ctx.fillStyle = "#FFFFFF";
      for (let b = 0; b < bonds; b++) {
        const offset = (b - (bonds - 1) * 0.5) * 8.5;
        ctx.beginPath();
        ctx.arc(midX + ux * offset, midY + uy * offset, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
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
    const drawQueue = [];
    lastProjectedPairs = [];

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

    const baseNodeR = options.nodeRadius ?? 7.4;
    const nodeRadiusScale = baseNodeR + (5.2 - baseNodeR) * popsicleMix;

    for (let i = 0; i < N; i++) {
      if (growProgress < 1 && (N - 1 - i) / Math.max(N - 1, 1) > growProgress) continue;

      const theta = i * 0.52 + t * omega + spinOffset + tiltY * 1.1;
      const yLocal = (i - (N - 1) * 0.5) * gap;
      const x1Raw = R * Math.cos(theta);
      const z1 = R * Math.sin(theta);
      const x2Raw = -x1Raw;
      const z2 = -z1;

      const s1 = focal / (focal + z1);
      const s2 = focal / (focal + z2);
      const p1 = { x: cx + (x1Raw * cosTilt - yLocal * sinTilt) * s1, y: cy + (x1Raw * sinTilt + yLocal * cosTilt) * s1, z: z1, s: s1 };
      const p2 = { x: cx + (x2Raw * cosTilt - yLocal * sinTilt) * s2, y: cy + (x2Raw * sinTilt + yLocal * cosTilt) * s2, z: z2, s: s2 };
      s1Points.push(p1);
      s2Points.push(p2);

      const leftCode = activeSequence[i % activeSequence.length];
      const rightCode = BASE_INFO[leftCode].complement;
      const zAvg = (z1 + z2) * 0.5;
      const isSelected = i === activePair;
      const isAT = leftCode === "A" || leftCode === "T";
      const matchFocus = focusType === "all" || focusType === "backbone" || (focusType === "AT" && isAT) || (focusType === "GC" && !isAT);

      lastProjectedPairs.push({ index: i, leftCode, rightCode, x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y });

      drawQueue.push({ z: zAvg + 1, type: 0, p1, p2, leftCode, rightCode, isSelected, dimFactor: focusType === "backbone" ? 0.35 : (matchFocus ? 1 : 0.25) });
      drawQueue.push({ z: z1, type: 1, p: p1, code: leftCode, isSelected, emphasized: matchFocus || focusType === "backbone" });
      drawQueue.push({ z: z2, type: 1, p: p2, code: rightCode, isSelected, emphasized: matchFocus || focusType === "backbone" });
    }

    const backboneAlpha = focusType === "backbone" ? 0.94 : 0.48;
    drawBackbone(s1Points, mixRgb(45, 212, 191, 244, 239, 230, popsicleMix, backboneAlpha));
    drawBackbone(s2Points, mixRgb(229, 192, 123, 244, 239, 230, popsicleMix, backboneAlpha));

    drawQueue.sort((a, b) => b.z - a.z);
    for (let k = 0; k < drawQueue.length; k++) {
      const q = drawQueue[k];
      if (q.type === 0) drawRung(q.p1, q.p2, q.leftCode, q.rightCode, q.z - 1, q.isSelected, R, q.dimFactor);
      else drawNode(q.p, q.code, q.isSelected, R, q.emphasized, nodeRadiusScale);
    }
  }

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
      spinOffset += dx * 0.012;
      spinVelocity = dx * 0.012;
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
    const keepAnimating = isPlaying || isDragging || Math.abs(spinVelocity) > 0.0005 || Math.abs(popsicleTarget - popsicleMix) > 0.002 || growProgress < 1 || Math.abs(targetTiltX - tiltX) > 0.001 || Math.abs(targetTiltY - tiltY) > 0.001;
    rafId = keepAnimating ? requestAnimationFrame(frame) : null;
  }

  function ensureLoop() {
    if (!rafId && isVisible && !document.hidden && !REDUCED_MOTION) {
      lastTs = 0;
      rafId = requestAnimationFrame(frame);
    }
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
      if (isVisible) { draw(); ensureLoop(); }
      else if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    }, { threshold: 0.04 }).observe(canvas);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && rafId) { cancelAnimationFrame(rafId); rafId = null; }
    else if (!document.hidden && isVisible) ensureLoop();
  });

  if (options.parallaxTarget && !REDUCED_MOTION) {
    options.parallaxTarget.addEventListener("pointermove", (e) => {
      if (isDragging) return;
      const r = options.parallaxTarget.getBoundingClientRect();
      targetTiltY = Math.max(-1, Math.min(1, ((e.clientX - r.left) / Math.max(r.width, 1) - 0.5) * 2)) * maxTiltRad;
      targetTiltX = Math.max(-1, Math.min(1, ((e.clientY - r.top) / Math.max(r.height, 1) - 0.5) * 2)) * maxTiltRad;
      ensureLoop();
    });
    options.parallaxTarget.addEventListener("pointerleave", () => { targetTiltX = 0; targetTiltY = 0; });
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
        const dx = p.x2 - p.x1;
        const dy = p.y2 - p.y1;
        const lenSq = dx * dx + dy * dy;
        const ratio = lenSq === 0 ? 0 : Math.max(0, Math.min(1, ((px - p.x1) * dx + (py - p.y1) * dy) / lenSq));
        const d = Math.hypot(px - (p.x1 + ratio * dx), py - (p.y1 + ratio * dy));
        if (d < bestDist) { bestDist = d; best = p; }
      }
      return best;
    }
  };
}

/* Hero Typewriter (Zero-CLS Grid Overlay) ---------------------------------- */

function initHeroOpeningAndHelices() {
  const heroCanvas = $("hero-dna-canvas");
  if (heroCanvas) {
    createHelixRenderer(heroCanvas, {
      omega: 0.25,
      growDuration: 1000,
      radiusRatio: 0.28,
      maxRadius: 118,
      nodeRadius: 8.4,
      interactiveDrag: true,
      parallaxTarget: $("hero")
    });
  }

  const endCanvas = $("ending-dna-canvas");
  if (endCanvas) {
    createHelixRenderer(endCanvas, { pairCount: 18, omega: 0.14, radiusRatio: 0.18, maxRadius: 140, baseTilt: 0.24 });
  }

  if (REDUCED_MOTION) return;

  const titleEl = $("hero-title");
  const lineMain = titleEl?.querySelector(".hero-line-main");
  const lineSub = titleEl?.querySelector(".hero-line-sub");
  if (titleEl && lineMain && lineSub) {
    // Giữ chỗ chiều cao bằng bản sao ẩn để tránh nhảy bố cục trong 3 giây đánh chữ
    const ghost = el("span", { class: "type-ghost", "aria-hidden": "true" });
    ghost.innerHTML = titleEl.innerHTML;

    const live = el("span", { class: "type-live" });
    const liveMain = el("span", { class: "hero-line-main" });
    const mainTextSpan = el("span");
    const dnaSpan = el("span", { class: "dna-italic" });
    const liveSub = el("span", { class: "hero-line-sub" });
    const cursor = el("span", { class: "type-cursor", "aria-hidden": "true" });

    liveMain.append(mainTextSpan, dnaSpan, cursor);
    live.append(liveMain, liveSub);
    titleEl.classList.add("type-wrap");
    titleEl.replaceChildren(ghost, live);

    const mainText = "Thiết kế mô hình cấu trúc phân tử ";
    const dnaText = "DNA";
    const subText = "từ vật liệu đơn giản";
    const totalChars = mainText.length + dnaText.length + subText.length;
    const duration = 3000;
    const start = performance.now();

    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const count = Math.floor(p * totalChars);
      if (count <= mainText.length) {
        mainTextSpan.textContent = mainText.slice(0, count);
        dnaSpan.textContent = "";
        liveSub.textContent = "";
      } else if (count <= mainText.length + dnaText.length) {
        mainTextSpan.textContent = mainText;
        dnaSpan.textContent = dnaText.slice(0, count - mainText.length);
        liveSub.textContent = "";
        if (!liveMain.contains(cursor)) liveMain.append(cursor);
      } else {
        mainTextSpan.textContent = mainText;
        dnaSpan.textContent = dnaText;
        liveSub.textContent = subText.slice(0, count - mainText.length - dnaText.length);
        if (!liveSub.contains(cursor)) liveSub.append(cursor);
      }
      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        cursor.classList.add("is-done");
        setTimeout(() => cursor.remove(), 450);
      }
    };
    requestAnimationFrame(tick);
  }

  if (window.gsap) {
    window.gsap.from(".hero-kicker-row, .hero-lead, .hero-cta-row, .hero-index-bar", {
      y: 10,
      opacity: 0,
      duration: 0.48,
      stagger: 0.06,
      clearProps: "transform,opacity"
    });
  }
}

/* Intro Scrub, Accordion & SVG Morph --------------------------------------- */

function initIntroWordReveal() {
  const prose = $("intro-scrub-prose");
  if (!prose || REDUCED_MOTION) return;

  const words = [];
  prose.querySelectorAll("p.scrub-lead").forEach((p) => {
    const rawWords = p.textContent.trim().split(/\s+/);
    p.textContent = "";
    rawWords.forEach((w, idx) => {
      const span = el("span", { class: "scroll-word", text: w });
      span.style.opacity = "0.28";
      p.append(span);
      if (idx < rawWords.length - 1) p.append(document.createTextNode(" "));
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
  const acc = $("concept-accordion");
  const svg = $("concept-svg");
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

    layer.querySelectorAll("path, line, polygon, circle, rect").forEach((node, idx) => {
      if (typeof node.getTotalLength !== "function" || node.getAttribute("stroke-dasharray")) return;
      let len = 0;
      try { len = node.getTotalLength(); } catch { return; }
      if (!len || !Number.isFinite(len)) return;
      node.style.strokeDasharray = `${len}`;
      const cleanup = () => { node.style.strokeDasharray = ""; };
      runningStrokeCleanups.push(cleanup);
      const anim = node.animate(
        [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
        { duration: 380, delay: Math.min(idx * 28, 140), easing: EASE_OUT, fill: "forwards" }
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

/* Interactive Lab, Sequence Analyzer & Exploded Blueprint ------------------ */

function initStructureLab() {
  const canvas = $("interactive-dna-canvas");
  const pillRow = $("pair-pills-row");
  const tabsWrap = $("anatomy-tabs");
  const anatomyTabs = document.querySelectorAll(".anatomy-tab");
  if (!canvas || !pillRow) return;

  let tabIndicator = null;
  if (tabsWrap && anatomyTabs.length) {
    tabIndicator = el("span", { class: "tab-morph-indicator", "aria-hidden": "true" });
    tabsWrap.prepend(tabIndicator);
  }
  const moveTabIndicator = (tab) => {
    if (!tabIndicator || !tab) return;
    tabIndicator.style.width = `${tab.offsetWidth}px`;
    tabIndicator.style.height = `${tab.offsetHeight}px`;
    tabIndicator.style.transform = `translate3d(${tab.offsetLeft}px, ${tab.offsetTop}px, 0)`;
  };
  const syncActiveTab = () => moveTabIndicator(tabsWrap?.querySelector(".anatomy-tab.is-active"));
  requestAnimationFrame(syncActiveTab);
  document.fonts?.ready?.then(syncActiveTab);
  if ("ResizeObserver" in window && tabsWrap) new ResizeObserver(syncActiveTab).observe(tabsWrap);
  window.addEventListener("resize", debounce(syncActiveTab, 90));

  const sequence = ["A", "G", "T", "C", "A", "G", "C", "T", "A", "G", "T", "C"];
  const PRESETS = {
    default: ["A", "G", "T", "C", "A", "G", "C", "T", "A", "G", "T", "C"],
    gc: ["G", "C", "G", "A", "G", "C", "C", "G", "T", "G", "C", "G"],
    at: ["A", "T", "A", "G", "T", "A", "T", "C", "A", "T", "A", "T"]
  };
  const CYCLE = ["A", "T", "G", "C"];
  let activeIndex = 0;
  let lastSelectedIdx = -1;
  const inspAnimRef = { current: null };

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
    const btn = el("button", { type: "button", class: "pair-pill", text: `#${idx + 1} ${leftCode}–${BASE_INFO[leftCode].complement}` });
    btn.addEventListener("click", () => selectPair(idx));
    pillRow.append(btn);
    return btn;
  });

  function updateTelemetry() {
    let at = 0;
    let gc = 0;
    sequence.forEach((b) => (b === "A" || b === "T" ? at++ : gc++));
    const totalBonds = at * 2 + gc * 3;
    const lenNm = (sequence.length * 0.34).toFixed(2).replace(".", ",");
    const pct = Math.max(8, Math.min(100, ((totalBonds - 24) / 12) * 100));

    if ($("telemetry-hbonds")) $("telemetry-hbonds").textContent = `${totalBonds} liên kết hydro (${lenNm} nm)`;
    if ($("thermal-meter-fill")) $("thermal-meter-fill").style.width = `${pct.toFixed(1)}%`;
    if ($("telemetry-note")) {
      $("telemetry-note").textContent = `${at} cặp A=T và ${gc} cặp G≡C (${gc > at ? "tăng độ bền nhiệt của đoạn DNA" : gc < at ? "ít liên kết H nên dễ tách mạch hơn" : "phân bố cân bằng giữa A=T và G≡C"}).`;
    }
  }

  function syncSequencePills() {
    pills.forEach((btn, idx) => { btn.textContent = `#${idx + 1} ${sequence[idx]}–${BASE_INFO[sequence[idx]].complement}`; });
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

    if (changed) morphHorizontal($("insp-bases-box"), dir, { duration: 220, distance: 10, scaleStart: 0.95, activeAnimRef: inspAnimRef });

    $("insp-idx").textContent = `#${activeIndex + 1}`;
    const bondStatus = $("insp-bond-status");
    bondStatus.textContent = `${info.bonds} liên kết hydro`;
    bondStatus.classList.toggle("is-triple", info.bonds === 3);

    $("insp-left-dot").style.background = info.hex;
    $("insp-left-code").textContent = leftCode;
    $("insp-left-name").textContent = info.full;
    $("insp-right-dot").style.background = rightInfo.hex;
    $("insp-right-code").textContent = rightCode;
    $("insp-right-name").textContent = rightInfo.full;
    $("insp-bond-bars").innerHTML = "<span></span>".repeat(info.bonds);
    $("insp-title").textContent = `${info.full} (${leftCode}) và ${rightInfo.full} (${rightCode})`;
    $("insp-desc").textContent = info.bonds === 2
      ? `${info.full} (${leftCode}) liên kết với ${rightInfo.full} (${rightCode}) bằng 2 liên kết hydro (A = T), giữ đường kính chuỗi xoắn ổn định ở mức 2 nm.`
      : `${info.full} (${leftCode}) liên kết với ${rightInfo.full} (${rightCode}) bằng 3 liên kết hydro (G ≡ C), bền hơn cặp A–T nhờ thêm 1 liên kết hydro.`;
    $("insp-model-color").textContent = `Nửa ${info.modelColor.toLowerCase()} (${leftCode}) và nửa ${rightInfo.modelColor.toLowerCase()} (${rightCode})`;
  }

  const presetWrap = $("seq-preset-btns");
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

  $("mutate-pair-btn")?.addEventListener("click", () => {
    sequence[activeIndex] = CYCLE[(CYCLE.indexOf(sequence[activeIndex]) + 1) % CYCLE.length];
    presetWrap?.querySelectorAll(".preset-chip").forEach((b) => b.classList.remove("is-active"));
    syncSequencePills();
    selectPair(activeIndex, true);
  });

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

  canvas.addEventListener("click", (e) => {
    const hit = renderer?.hitTest(e.clientX, e.clientY);
    if (hit) selectPair(hit.index);
  });
  canvas.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); selectPair(activeIndex + 1); }
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); selectPair(activeIndex - 1); }
  });

  bindToggleBtn($("helix-style-btn"), ["Chế độ que kem (Nhóm 2)", "Chế độ phân tử"], (next) => renderer?.setPopsicleMode(next));
  const playBtn = $("helix-play-btn");
  if (playBtn && REDUCED_MOTION) {
    playBtn.setAttribute("aria-pressed", "false");
    playBtn.querySelector("span").textContent = "Xoay hình";
  }
  bindToggleBtn(playBtn, ["Xoay hình", "Dừng xoay"], (next) => renderer?.setPlaying(next));
  bindToggleBtn($("helix-labels-btn"), ["Hiện tên base", "Ẩn tên base"], (next) => renderer?.setShowLabels(next));

  updateTelemetry();
  selectPair(0);
}

function initBlueprintExplorer() {
  const svg = $("blueprint-svg");
  const explodeBtn = $("blueprint-explode-btn");
  const legendWrap = $("bp-legend-row");
  const noteEl = $("bp-part-note");
  if (!svg || !explodeBtn || !legendWrap) return;

  const NOTES = {
    all: "Bấm \"Tách 5 lớp cấu tạo\" hoặc chọn từng lớp vật liệu để kiểm tra cấu trúc lắp ghép của Nhóm 2.",
    1: "1. Thanh xốp trắng cắt vuông góc gắn viền trên và dưới khung hộp giúp giữ dáng mô hình khi vận chuyển.",
    2: "2. Hộp bìa carton tái chế sơn lót trắng và phủ nền xanh dương tạo phông nổi bật cho bốn màu base.",
    3: "3. Trục đứng bằng bìa carton cuộn gắn cố định ở tâm giúp các bậc que kem không bị xô lệch.",
    4: "4. Hai dải bìa carton bản rộng 1–1,5 cm uốn lượn đối song song, gắn viên đất sét trắng biểu diễn khung đường–phosphate.",
    5: "5. Que kem gỗ chia hai nửa màu (đỏ–vàng hoặc xanh biển–xanh lá), dán lệch góc 30°–36° theo chiều xoắn phải."
  };

  bindToggleBtn(explodeBtn, ["Tách 5 lớp cấu tạo", "Thu gọn lắp ghép"], (next) => { svg.dataset.exploded = String(next); });

  const setFocusLayer = (layerId) => {
    svg.dataset.focusLayer = layerId;
    legendWrap.querySelectorAll(".bp-chip").forEach((c) => c.classList.toggle("is-active", c.dataset.bpLayer === layerId));
    if (noteEl && NOTES[layerId]) noteEl.textContent = NOTES[layerId];
  };
  legendWrap.querySelectorAll(".bp-chip").forEach((btn) => btn.addEventListener("click", () => setFocusLayer(btn.dataset.bpLayer || "all")));
  svg.querySelectorAll(".bp-layer").forEach((layer) => layer.addEventListener("click", () => {
    const id = layer.dataset.layer || "all";
    setFocusLayer(svg.dataset.focusLayer === id ? "all" : id);
  }));
}

function initPairingChallenge() {
  const board = $("pairing-board");
  const statusEl = $("pairing-status");
  const scoreEl = $("pairing-score");
  const resetBtn = $("widget-reset-btn");
  if (!board || !statusEl || !resetBtn) return;

  const pool = ["A", "T", "G", "C"];
  let template = [];
  let currentSlot = 0;

  function startChallenge() {
    template = Array.from({ length: 6 }, () => pool[Math.floor(Math.random() * pool.length)]);
    currentSlot = 0;
    board.replaceChildren(...template.map((base, idx) => el("div", { class: idx === 0 ? "pair-col is-current" : "pair-col" }, [
      el("div", { class: "template-chip", text: base }),
      el("div", { class: "hbond-mini", text: "·" }),
      el("div", { class: "answer-chip", text: "?" })
    ])));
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

  document.querySelectorAll(".base-pick-btn").forEach((btn) => btn.addEventListener("click", () => handlePick(btn.dataset.pick)));
  $("pairing-widget")?.addEventListener("keydown", (e) => {
    const key = e.key.toUpperCase();
    if (["A", "T", "G", "C"].includes(key) && !e.ctrlKey && !e.metaKey) { e.preventDefault(); handlePick(key); }
  });
  resetBtn.addEventListener("click", startChallenge);
  startChallenge();
}

/* Gallery, Process, GPU FLIP Lightbox & Slide Viewer ----------------------- */

function renderDynamicGalleryAndProcess() {
  const galleryHost = $("stagger-gallery");
  if (galleryHost && PROJECT_PHOTOS.length) {
    galleryHost.replaceChildren(...PROJECT_PHOTOS.map((item, idx) => {
      const btn = el("button", { type: "button", class: "photo-trigger flip-source", "data-lightbox-src": item.src, "aria-label": `Phóng to ${item.caption}` }, [
        el("img", { src: item.src, alt: item.alt, width: item.width || 1024, height: item.height || 768, loading: "lazy", decoding: "async" }),
        el("span", { class: "photo-tag", text: `Hình ${idx + 1}` }),
        el("span", { class: "zoom-chip", text: "Xem" })
      ]);
      return el("figure", { class: `gal-card ${item.focusGroup ? "gal-card--focus-group" : ""}`.trim(), "data-slot": idx < 5 ? String(idx) : "extra" }, [
        btn,
        el("figcaption", { class: "gal-caption", text: item.caption })
      ]);
    }));
  }

  const processTrack = $("process-track");
  if (processTrack && PROJECT_PHOTOS.length) {
    processTrack.replaceChildren(...PROJECT_PHOTOS.map((item, idx) => {
      const stepNum = String(idx + 1).padStart(2, "0");
      const titleText = item.stepTitle || `Công đoạn ${stepNum}`;
      return el("article", { class: "proc-card gs-reveal" }, [
        el("span", { class: "proc-num", text: stepNum }),
        el("div", { class: "proc-body" }, [el("h3", { text: titleText }), el("p", { text: item.stepDesc || item.caption })]),
        el("button", { type: "button", class: "proc-media flip-source", "data-lightbox-src": item.src, "aria-label": `Xem ảnh Bước ${stepNum}: ${titleText}` }, [
          el("img", { src: item.src, alt: item.alt, width: item.width || 1024, height: item.height || 768, loading: "lazy", decoding: "async" })
        ])
      ]);
    }));
  }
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
    if (Math.abs(dx) > Math.abs(e.clientY - startY)) dragElement.style.transform = `translate3d(${dx * 0.24}px, 0, 0)`;
  });

  const endDrag = (e) => {
    if (e.pointerId !== activePointerId) return;
    activePointerId = null;
    try { container.releasePointerCapture(e.pointerId); } catch {}
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    const velocity = Math.abs(dx) / Math.max(1, Date.now() - startTime);
    if (dragElement) {
      dragElement.style.transition = `transform 200ms ${EASE_OUT}`;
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

function initFlipLightbox() {
  const lightbox = $("lightbox");
  const dialog = $("lightbox-dialog");
  const img = $("lightbox-img");
  const zoomBtn = $("lightbox-zoom-btn");
  const closeBtn = $("lightbox-close-btn");
  const proxy = $("flip-proxy");
  if (!lightbox || !dialog || !img || !ALL_LIGHTBOX_ITEMS.length) return;

  let current = 0;
  let lastTrigger = null;
  let flipAnim = null;
  const swapAnimRef = { current: null };
  let closeToken = 0;

  function runGpuFlip(srcUrl, baseRect, fromRect, toRect, duration, onDone) {
    if (flipAnim) { flipAnim.cancel(); flipAnim = null; }
    proxy.src = srcUrl;
    proxy.hidden = false;
    proxy.style.left = `${baseRect.left}px`;
    proxy.style.top = `${baseRect.top}px`;
    proxy.style.width = `${baseRect.width}px`;
    proxy.style.height = `${baseRect.height}px`;

    const fromT = `translate3d(${fromRect.left - baseRect.left}px, ${fromRect.top - baseRect.top}px, 0) scale(${fromRect.width / baseRect.width}, ${fromRect.height / baseRect.height})`;
    const toT = `translate3d(${toRect.left - baseRect.left}px, ${toRect.top - baseRect.top}px, 0) scale(${toRect.width / baseRect.width}, ${toRect.height / baseRect.height})`;
    flipAnim = proxy.animate([{ transform: fromT }, { transform: toT }], { duration, easing: EASE_OUT, fill: "forwards" });
    flipAnim.onfinish = () => { if (flipAnim) { flipAnim = null; onDone(); } };
  }

  function render(idx, dir = 0) {
    current = (idx + ALL_LIGHTBOX_ITEMS.length) % ALL_LIGHTBOX_ITEMS.length;
    const item = ALL_LIGHTBOX_ITEMS[current];
    img.src = item.src;
    img.alt = item.alt;
    img.classList.remove("is-zoomed");
    zoomBtn.setAttribute("aria-pressed", "false");
    zoomBtn.textContent = "Phóng to 1.5×";
    $("lightbox-caption").textContent = item.caption;
    $("lightbox-counter").textContent = `${current + 1} / ${ALL_LIGHTBOX_ITEMS.length}`;
    if (dir !== 0) morphHorizontal(img, dir, { duration: 280, distance: 22, scaleStart: 0.96, activeAnimRef: swapAnimRef });
  }

  function open(idx, trigger) {
    closeToken += 1;
    lastTrigger = trigger || document.activeElement;
    render(idx, 0);
    if (lenisInstance) lenisInstance.stop();
    document.body.style.overflow = "hidden";

    const sourceImg = trigger?.querySelector("img");
    const sourceRect = !REDUCED_MOTION && sourceImg ? sourceImg.getBoundingClientRect() : null;
    lightbox.hidden = false;
    lightbox.dataset.open = "true";

    if (sourceRect && sourceRect.width > 0 && proxy && typeof proxy.animate === "function") {
      const destRect = img.getBoundingClientRect();
      if (destRect.width > 0) {
        img.style.opacity = "0";
        runGpuFlip(ALL_LIGHTBOX_ITEMS[current].src, destRect, sourceRect, destRect, 330, () => {
          img.style.opacity = "1";
          proxy.hidden = true;
        });
      } else {
        img.style.opacity = "1";
      }
    } else {
      img.style.opacity = "1";
    }
    closeBtn.focus();
  }

  function close() {
    if (lightbox.hidden) return;
    const token = ++closeToken;
    if (swapAnimRef.current) { swapAnimRef.current.cancel(); swapAnimRef.current = null; }

    const item = ALL_LIGHTBOX_ITEMS[current];
    const targetImg = document.querySelector(`.flip-source[data-lightbox-src="${item.src}"] img`) || lastTrigger?.querySelector("img");
    const fromRect = !REDUCED_MOTION ? img.getBoundingClientRect() : null;
    const toRect = !REDUCED_MOTION && targetImg ? targetImg.getBoundingClientRect() : null;
    const canFlipBack = Boolean(fromRect && toRect && fromRect.width > 0 && toRect.width > 0 && proxy && toRect.bottom > 0 && toRect.top < window.innerHeight && typeof proxy.animate === "function");

    const finalize = () => {
      if (token !== closeToken) return;
      if (flipAnim) { flipAnim.cancel(); flipAnim = null; }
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
      runGpuFlip(item.src, fromRect, fromRect, toRect, 270, finalize);
    } else {
      finalize();
    }
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest(".flip-source[data-lightbox-src]");
    if (!trigger) return;
    const foundIdx = ALL_LIGHTBOX_ITEMS.findIndex((it) => it.src === trigger.dataset.lightboxSrc);
    open(foundIdx >= 0 ? foundIdx : 0, trigger);
  });

  closeBtn.addEventListener("click", close);
  $("lightbox-backdrop").addEventListener("click", close);
  $("lightbox-prev-btn").addEventListener("click", () => render(current - 1, -1));
  $("lightbox-next-btn").addEventListener("click", () => render(current + 1, 1));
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
      const f = Array.from(dialog.querySelectorAll("button:not([disabled])"));
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  attachSwipeGesture($("lightbox-stage"), { onSwipeLeft: () => render(current + 1, 1), onSwipeRight: () => render(current - 1, -1), dragElement: img });
}

function initSlideViewer() {
  const viewer = $("slide-viewer");
  const prevBuffer = $("slide-prev-buffer");
  const mainImg = $("slide-main-img");
  const fallback = $("slide-fallback");
  const thumbs = $("slide-thumbs");
  const embedHost = $("embed-host");
  const embedFrame = $("slide-embed-frame");

  if (EMBED_URL?.trim() && embedHost && embedFrame && viewer) {
    embedFrame.src = EMBED_URL.trim();
    embedHost.hidden = false;
    viewer.hidden = true;
    return;
  }
  if (!viewer || !mainImg || !thumbs || !SLIDES.length) return;

  const total = SLIDES.length;
  let current = 0;
  let slideDir = 1;
  let shouldAnimate = false;
  const inAnimRef = { current: null };
  let exitAnim = null;

  const readSlideHash = () => {
    const m = window.location.hash.match(/^#slide-(\d+)$/i);
    const n = m ? Number(m[1]) : 1;
    return n >= 1 && n <= total ? n - 1 : 0;
  };

  const thumbBtns = SLIDES.map((slide, idx) => {
    const thumbImg = el("img", { src: slide.src, alt: `Thu nhỏ Slide ${idx + 1}`, loading: "lazy", decoding: "async" });
    thumbImg.addEventListener("error", () => {
      thumbImg.remove();
      const span = el("span", { text: `Slide ${idx + 1}` });
      span.style.fontSize = "11px";
      btn.prepend(span);
    });
    const btn = el("button", { type: "button", class: "thumb-btn", role: "listitem", "aria-label": `Xem Slide ${idx + 1}: ${slide.title}` }, [
      thumbImg,
      el("span", { class: "thumb-num", text: String(idx + 1).padStart(2, "0") })
    ]);
    btn.addEventListener("click", () => goTo(idx, { scrollThumb: true, updateHash: true, animate: true, dir: idx >= current ? 1 : -1 }));
    thumbs.append(btn);
    return btn;
  });

  function showImage() {
    fallback.hidden = true;
    mainImg.hidden = false;
    if (exitAnim) { exitAnim.cancel(); exitAnim = null; }
    if (!shouldAnimate) {
      if (prevBuffer) prevBuffer.hidden = true;
      return;
    }
    if (prevBuffer && !prevBuffer.hidden && typeof prevBuffer.animate === "function" && !REDUCED_MOTION) {
      exitAnim = prevBuffer.animate(
        [
          { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)", filter: "blur(0px)" },
          { opacity: 0, transform: `translate3d(${-26 * slideDir}px, 0, 0) scale(0.965)`, filter: "blur(4px)" }
        ],
        { duration: 360, easing: EASE_OUT, fill: "forwards" }
      );
    }
    const anim = morphHorizontal(mainImg, slideDir, { duration: 380, distance: 26, scaleStart: 1.02, activeAnimRef: inAnimRef });
    if (anim) anim.onfinish = () => { if (prevBuffer) prevBuffer.hidden = true; if (inAnimRef.current === anim) inAnimRef.current = null; };
    else if (prevBuffer) prevBuffer.hidden = true;
    shouldAnimate = false;
  }

  mainImg.addEventListener("load", showImage);
  mainImg.addEventListener("error", () => {
    if (prevBuffer) prevBuffer.hidden = true;
    mainImg.hidden = true;
    fallback.hidden = false;
    $("fallback-badge").textContent = `Slide ${String(current + 1).padStart(2, "0")} / ${total}`;
    $("fallback-title").textContent = SLIDES[current].title;
    $("fallback-path").textContent = SLIDES[current].src;
  });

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
    $("slide-counter").textContent = `${current + 1} / ${total}`;
    $("slide-current-title").textContent = slide.title;
    $("slide-progress-fill").style.transform = `scaleX(${((current + 1) / total).toFixed(4)})`;

    thumbBtns.forEach((b, i) => {
      const active = i === current;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-current", active ? "true" : "false");
      if (active && opts.scrollThumb) {
        thumbs.scrollTo({ left: Math.max(0, b.offsetLeft - (thumbs.clientWidth - b.clientWidth) * 0.5), behavior: REDUCED_MOTION ? "auto" : "smooth" });
      }
    });

    if (opts.updateHash && window.history?.replaceState) window.history.replaceState(null, "", `#slide-${current + 1}`);
    mainImg.alt = `Slide ${current + 1}: ${slide.title}`;
    shouldAnimate = opts.animate !== false;

    if (mainImg.getAttribute("src") === slide.src && mainImg.complete) {
      if (mainImg.naturalWidth > 0) showImage();
    } else {
      mainImg.src = slide.src;
    }
    const pre = new Image();
    pre.src = SLIDES[(current + 1) % total].src;
  }

  $("slide-prev-btn").addEventListener("click", () => goTo(current - 1, { scrollThumb: true, updateHash: true, animate: true, dir: -1 }));
  $("slide-next-btn").addEventListener("click", () => goTo(current + 1, { scrollThumb: true, updateHash: true, animate: true, dir: 1 }));

  const presentationSec = $("presentation");
  let secInView = false;
  if ("IntersectionObserver" in window && presentationSec) {
    new IntersectionObserver((entries) => { secInView = entries[0].isIntersecting; }, { threshold: 0.35 }).observe(presentationSec);
  }

  const fsBtn = $("slide-fullscreen-btn");
  const isFs = () => document.fullscreenElement === viewer || viewer.classList.contains("is-pseudo-fullscreen");
  const syncFsLabel = () => { const s = fsBtn.querySelector("span"); if (s) s.textContent = isFs() ? "Thoát toàn màn hình" : "Toàn màn hình"; };
  fsBtn.addEventListener("click", async () => {
    if (isFs()) {
      if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
      viewer.classList.remove("is-pseudo-fullscreen");
      document.body.style.overflow = "";
      lenisInstance?.start();
    } else {
      try {
        if (viewer.requestFullscreen) await viewer.requestFullscreen();
        else throw new Error("no-fs");
      } catch {
        viewer.classList.add("is-pseudo-fullscreen");
        document.body.style.overflow = "hidden";
        lenisInstance?.stop();
      }
    }
    syncFsLabel();
  });
  document.addEventListener("fullscreenchange", syncFsLabel);

  document.addEventListener("keydown", (e) => {
    if (!$("lightbox")?.hidden) return;
    if (e.key === "Escape" && viewer.classList.contains("is-pseudo-fullscreen")) {
      viewer.classList.remove("is-pseudo-fullscreen");
      document.body.style.overflow = "";
      lenisInstance?.start();
      syncFsLabel();
      return;
    }
    if (!(viewer.contains(document.activeElement) || isFs() || secInView)) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(current - 1, { scrollThumb: true, updateHash: true, animate: true, dir: -1 }); }
    else if (e.key === "ArrowRight") { e.preventDefault(); goTo(current + 1, { scrollThumb: true, updateHash: true, animate: true, dir: 1 }); }
    else if (e.key === "Home") { e.preventDefault(); goTo(0, { scrollThumb: true, updateHash: true, animate: true, dir: -1 }); }
    else if (e.key === "End") { e.preventDefault(); goTo(total - 1, { scrollThumb: true, updateHash: true, animate: true, dir: 1 }); }
  });

  attachSwipeGesture($("slide-viewport"), {
    onSwipeLeft: () => goTo(current + 1, { scrollThumb: true, updateHash: true, animate: true, dir: 1 }),
    onSwipeRight: () => goTo(current - 1, { scrollThumb: true, updateHash: true, animate: true, dir: -1 }),
    dragElement: mainImg
  });

  window.addEventListener("hashchange", () => {
    if (/^#slide-\d+$/i.test(window.location.hash)) goTo(readSlideHash(), { scrollThumb: true, updateHash: false, animate: true });
  });

  const hasSlideHash = /^#slide-\d+$/i.test(window.location.hash);
  goTo(readSlideHash(), { scrollThumb: false, updateHash: hasSlideHash, animate: false });
  if (hasSlideHash && presentationSec) requestAnimationFrame(() => presentationSec.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth" }));
}

/* Scroll Progress Rail & Section Reveals ------------------------------------ */

function initScrollEffects() {
  const railRungs = document.querySelectorAll("#scroll-dna-rail .rail-rung");
  const railPct = $("scroll-rail-pct");
  const railFill = $("timeline-rail-fill");
  const paths = [$("dna-rail-cyan"), $("dna-rail-violet")].filter(Boolean);
  const lengths = paths.map((p) => {
    const len = p.getTotalLength();
    p.style.strokeDasharray = `${len}`;
    p.style.strokeDashoffset = `${len}`;
    return len;
  });

  const updateRail = (ratio) => {
    const r = Math.max(0, Math.min(1, ratio));
    paths.forEach((p, i) => { p.style.strokeDashoffset = `${lengths[i] * (1 - r)}`; });
    railRungs.forEach((rung) => rung.classList.toggle("is-lit", r >= parseFloat(rung.dataset.step || "0")));
    if (railPct) railPct.textContent = `${Math.round(r * 100)}%`;
  };

  if (window.gsap && window.ScrollTrigger && !REDUCED_MOTION) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.utils.toArray(".gs-reveal").forEach((node) => {
      window.gsap.from(node, { y: 16, scale: 0.985, opacity: 0, duration: 0.56, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: node, start: "top 90%", once: true } });
    });
    window.gsap.utils.toArray(".lab-shell, .pairing-surface, .product-split-card, .cinema-viewer").forEach((panel) => {
      window.gsap.from(panel, { clipPath: "inset(4% 1% 4% 1% round 16px)", scale: 0.985, opacity: 0.72, duration: 0.65, ease: "power3.out", clearProps: "transform,opacity,clipPath", scrollTrigger: { trigger: panel, start: "top 86%", once: true } });
    });
    const timelineWrap = $("process-timeline-wrap");
    if (timelineWrap && railFill) {
      window.gsap.to(railFill, { scaleY: 1, ease: "none", scrollTrigger: { trigger: timelineWrap, start: "top 68%", end: "bottom 60%", scrub: true } });
    }
    window.ScrollTrigger.create({ trigger: document.body, start: "top top", end: "bottom bottom", onUpdate: (self) => updateRail(self.progress) });
  } else {
    if (railFill) railFill.style.transform = "scaleY(1)";
    let ticking = false;
    const syncNative = () => {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      updateRail(window.scrollY / max);
    };
    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => { ticking = false; syncNative(); });
      }
    }, { passive: true });
    syncNative();
  }
}
