
/* =============================================
   PROJECT DATA
============================================= */
const projects = [
  {
    title: "Çok Satıcılı Pazar Yeri",
    emoji: "🛒",
    previewClass: "preview-web",
    badge: "Web",
    badgeClass: "badge-web",
    problem: "Küçük işletmeler büyük pazar yerlerine %15–30 komisyon ödüyordu; bu da marjları çevrimiçi satışın sürdürülemez hale geldiği noktaya kadar aşındırıyordu. Pek çoğunun alternatifi yoktu.",
    solution: "İşletmelerin kendi vitrinlerini yönetebildiği, ödemeleri doğrudan Stripe üzerinden işlediği ve ilk yıl gelirinin tamamını elinde tuttuğu kendi barındırmalı bir pazar yeri inşa edildi.",
    technologies: ["Node.js","Express","React","PostgreSQL","Stripe API","Redis","AWS S3","Nginx"],
    challenges: [
      "Tek bir sepeti birden fazla satıcı Stripe hesabına bölmek, özel bir ödeme orkestrasyon katmanı gerektirdi",
      "Satıcılar arası gerçek zamanlı stok senkronizasyonu Redis pub/sub ile çözüldü",
      "Satıcı işe alımı adım adım sihirbaz oluşturularak basitleştirildi"
    ],
    media: [
      { type: 'image', src: 'medya/r1.jpg', alt: 'Pazar Yeri' },
      { type: 'image', src: 'medya/r2.jpg', alt: 'Pazar Yeri Detay' },
      { type: 'video', src: 'medya/v1.mp4' }
    ],
    github: "#", demo: "#"
  },
  {
    title: "Sera Otomasyon Sistemi",
    emoji: "🌡️",
    previewClass: "preview-iot",
    badge: "IoT",
    badgeClass: "badge-iot",
    problem: "Küçük ölçekli ticari bir çiftçi, 500m²'lik serasında günde 3 kez elle kontrol ve sulama yapıyordu.",
    solution: "ESP8266 düğümlerinden oluşan bir ağ kuruldu. Merkezi Python MQTT broker tüm verileri Grafana'ya topluyor.",
    technologies: ["ESP8266","Arduino C++","MQTT (Mosquitto)","Python","SQLite","Grafana","Telegram Bot API"],
    challenges: [
      "ESP8266 derin uyku MQTT bağlantı kopmasına yol açtı — yeniden bağlanma mantığıyla çözüldü",
      "Kapasitif toprak sensörleri sıcaklık nedeniyle zamanla sürüktü — kalibrasyon eğrileri uygulandı",
      "Metal serada ağ güvenilirliği stratejik düğüm yerleşimiyle sağlandı"
    ],
    media: [
      { type: 'image', src: 'medya/r3.jpg', alt: 'Sera Sistemi' },
      { type: 'image', src: 'medya/r4.jpg', alt: 'Sera Devre' }
    ],
    github: "#", demo: null
  },
  {
    title: "Fatura & Stok Yöneticisi",
    emoji: "📊",
    previewClass: "preview-desktop",
    badge: "Masaüstü",
    badgeClass: "badge-desktop",
    problem: "50'den fazla müşteriyi yöneten bir muhasebeci, Excel'de manuel fatura oluşturmak için haftada 8+ saat harcıyordu.",
    solution: "PyQt6 arayüzlü, tamamen çevrimdışı çalışan masaüstü uygulaması. Tek tıklamayla PDF faturalar üretiliyor.",
    technologies: ["Python 3.11","PyQt6","SQLite","ReportLab","openpyxl","PyInstaller"],
    challenges: [
      "PyInstaller + ReportLab font paketleme özel spec yapılandırması gerektirdi",
      "Windows'a özgü API kullanmadan yerel his özel stil sayfasıyla sağlandı",
      "Paylaşılan sürücü çok kullanıcı erişimi SQLite WAL modu ile yönetildi"
    ],
    media: [
      { type: 'image', src: 'medya/r5.jpg', alt: 'Fatura Yöneticisi' }
    ],
    github: "#", demo: null
  },
  {
    title: "Ekip Vardiya Planlama Platformu",
    emoji: "📅",
    previewClass: "preview-web2",
    badge: "Web",
    badgeClass: "badge-web",
    problem: "40 kişilik perakende işletmesi vardiya programlarını WhatsApp üzerinden yönetiyordu. Çakışmalar haftalık aksaklıklara neden oluyordu.",
    solution: "WebSocket destekli gerçek zamanlı bildirimlerle vardiya yönetim platformu. Mobil öncelikli tasarım.",
    technologies: ["PHP 8.2","Vue.js 3","MySQL","WebSockets (Ratchet)","FCM Push Bildirimleri"],
    challenges: [
      "PHP durumsuz yapısı Redis üzerinden paylaşılan oturum gerektirdi",
      "Saat dilimi sorunları UTC depolama + istemci tarafı yerelleştirmeyle çözüldü",
      "Sürükle-bırak dokunmatik ekran desteği özel pointer olayı işleme gerektirdi"
    ],
    media: [
      { type: 'image', src: 'medya/r6.jpg', alt: 'Vardiya Planlama' },
      { type: 'video', src: 'medya/v2.mp4' }
    ],
    github: "#", demo: "#"
  },
  {
    title: "RFID Erişim Kontrol Sistemi",
    emoji: "🔐",
    previewClass: "preview-iot2",
    badge: "IoT",
    badgeClass: "badge-iot",
    problem: "Ortak atölye, 2.000€ üzeri ticari sistem olmadan kontrollü erişime ihtiyaç duyuyordu.",
    solution: "ESP8266 + MFRC522 RFID okuyucularıyla kart tabanlı giriş. Flask panosu Wi-Fi üzerinden anlık iptal sağlıyor.",
    technologies: ["ESP8266","MFRC522 RFID","Flask","SQLite","Bootstrap","OTA güncellemeleri"],
    challenges: [
      "Wi-Fi koptuğunda ESP EEPROM beyaz liste önbelleğiyle çevrimdışı yedek sağlandı",
      "HTTP gecikmesi 1.2s iken kalıcı TCP sokete geçilerek 80ms'ye indirildi",
      "OTA güncellemeleri fiziksel erişim olmadan firmware güncellemesine olanak tanıdı"
    ],
    media: [
      { type: 'image', src: 'medya/r7.jpg', alt: 'RFID Sistemi' },
      { type: 'image', src: 'medya/r1.jpg', alt: 'RFID Devre' }
    ],
    github: "#", demo: null
  },
  {
    title: "Tarayıcı Otomasyon Paketi",
    emoji: "🤖",
    previewClass: "preview-desktop2",
    badge: "Masaüstü",
    badgeClass: "badge-desktop",
    problem: "6 kişilik veri giriş ekibi sistemler arası veri kopyalamak için günde 3–4 saat harcıyordu. Hatalar yaygındı.",
    solution: "Zamanlanmış görevleri başsız tarayıcı oturumlarında çalıştıran Python otomasyon paketi. Tkinter panosuyla teknik bilgisi olmayanlar da yönetebiliyor.",
    technologies: ["Python","Selenium / undetected-chromedriver","Tkinter","schedule","pandas","smtplib"],
    challenges: [
      "Bot algılama undetected-chromedriver + rastgele zamanlama gerektirdi",
      "Oturum zaman aşımları şifrelenmiş kimlik bilgileriyle otomatik yeniden girişle yönetildi",
      "Hata anında ekran görüntüsü + e-posta uyarısı kurtarma sistemi oluşturuldu"
    ],
    media: [
      { type: 'image', src: 'medya/r2.jpg', alt: 'Otomasyon' },
      { type: 'image', src: 'medya/r3.jpg', alt: 'Otomasyon Detay' }
    ],
    github: "#", demo: null
  },
  {
    title: "MKBPORT",
    emoji: "💻",
    previewClass: "preview-web",
    badge: "Web",
    badgeClass: "badge-web",
    problem: "oğıuhogfouhfg",
    solution: "sfgdjoğıogfdsgeftr",
    technologies: ["fds","adesfg","asegf","seg"],
    challenges: ["oseughıeurhgoı","osudfhuosdhgoü","oadıfhdaı","adff"],
    media: [
      { type: 'image', src: 'medya/r4.jpg', alt: 'MKBPORT' },
      { type: 'image', src: 'medya/r5.jpg', alt: 'MKBPORT Detay' }
    ],
    github: "#", demo: null
  }
];

/* =============================================
   ANIMATED BACKGROUND
============================================= */
(function() {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles, mouse = { x: -9999, y: -9999 }, isDark = true;

  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }

  function getThemeColors() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    isDark = dark;
    return {
      particle: dark ? 'rgba(77,124,255,' : 'rgba(26,86,219,',
      connection: dark ? 'rgba(77,124,255,' : 'rgba(26,86,219,',
      glow: dark ? 'rgba(139,92,246,' : 'rgba(99,102,241,',
      bg2: dark ? 'rgba(77,124,255,0.04)' : 'rgba(26,86,219,0.025)',
    };
  }

  function createParticles() {
    const count = Math.min(80, Math.floor((W * H) / 14000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.8 + 0.6,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: 0.015 + Math.random() * 0.02,
      type: Math.random() > 0.85 ? 'glow' : 'normal'
    }));
  }

  function draw() {
    requestAnimationFrame(draw);
    const c = getThemeColors();
    ctx.clearRect(0, 0, W, H);

    const grad = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, W * 0.7);
    grad.addColorStop(0, c.bg2);
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    const mg = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 200);
    mg.addColorStop(0, isDark ? 'rgba(77,124,255,0.06)' : 'rgba(26,86,219,0.04)');
    mg.addColorStop(1, 'transparent');
    ctx.fillStyle = mg;
    ctx.fillRect(0, 0, W, H);

    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.pulse += p.pulseSpeed;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      const dx = p.x - mouse.x, dy = p.y - mouse.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 100) {
        const force = (100 - dist) / 100 * 0.6;
        p.vx += (dx / dist) * force; p.vy += (dy / dist) * force;
        const speed = Math.sqrt(p.vx*p.vx + p.vy*p.vy);
        if (speed > 2) { p.vx = p.vx/speed*2; p.vy = p.vy/speed*2; }
      }
      const pf = 0.7 + 0.3 * Math.sin(p.pulse);
      if (p.type === 'glow') {
        const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 12 * pf);
        halo.addColorStop(0, c.glow + (0.5 * pf) + ')');
        halo.addColorStop(1, 'transparent');
        ctx.fillStyle = halo;
        ctx.beginPath(); ctx.arc(p.x, p.y, 12 * pf, 0, Math.PI * 2); ctx.fill();
      }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * pf, 0, Math.PI * 2);
      ctx.fillStyle = c.particle + (0.6 * pf) + ')'; ctx.fill();
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d = Math.sqrt(dx*dx + dy*dy);
        if (d < 130) {
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = c.connection + ((1 - d/130) * 0.25) + ')';
          ctx.lineWidth = 0.8; ctx.stroke();
        }
      }
      const mx = particles[i].x - mouse.x, my = particles[i].y - mouse.y;
      const md = Math.sqrt(mx*mx + my*my);
      if (md < 180) {
        ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = c.particle + ((1 - md/180) * 0.5) + ')';
        ctx.lineWidth = 0.9; ctx.stroke();
      }
    }
  }

  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener('resize', () => { resize(); createParticles(); });
  resize(); createParticles(); draw();
})();

/* =============================================
   3D CODE WINDOW TRACKING
============================================= */
(function() {
  const wrapper = document.getElementById('codeWindowWrapper');
  if (!wrapper) return;
  let bounds, cx, cy, targetRX = 0, targetRY = 0, currentRX = 0, currentRY = 0, isHovering = false;

  function updateBounds() {
    bounds = wrapper.getBoundingClientRect();
    cx = bounds.left + bounds.width / 2;
    cy = bounds.top + bounds.height / 2;
  }

  function animate() {
    requestAnimationFrame(animate);
    const lerpFactor = isHovering ? 0.1 : 0.05;
    currentRX += (targetRX - currentRX) * lerpFactor;
    currentRY += (targetRY - currentRY) * lerpFactor;
    if (Math.abs(currentRX - targetRX) < 0.01 && Math.abs(currentRY - targetRY) < 0.01 && !isHovering) {
      const t = Date.now() * 0.0008;
      currentRX = Math.sin(t * 0.7) * 1.5;
      currentRY = Math.sin(t) * 2;
    }
    wrapper.style.transform = `rotateX(${currentRX}deg) rotateY(${currentRY}deg)`;
  }

  document.addEventListener('mousemove', e => {
    const heroRect = document.getElementById('hero').getBoundingClientRect();
    if (e.clientY < heroRect.bottom + 100) {
      updateBounds();
      isHovering = bounds && e.clientX >= bounds.left && e.clientX <= bounds.right && e.clientY >= bounds.top && e.clientY <= bounds.bottom;
      if (isHovering) {
        targetRX = -((e.clientY - cy) / (bounds.height / 2)) * 10;
        targetRY = ((e.clientX - cx) / (bounds.width / 2)) * 12;
      } else {
        targetRX = -((e.clientY / window.innerHeight) - 0.5) * 8;
        targetRY = ((e.clientX / window.innerWidth) - 0.5) * 10;
      }
    }
  });

  document.addEventListener('mouseleave', () => { isHovering = false; targetRX = 0; targetRY = 0; });
  window.addEventListener('resize', updateBounds);
  updateBounds(); animate();
})();


/* =============================================
   CARD MEDIA GALLERY — hover video/gif + dots
============================================= */
(function() {
  function initCard(card) {
    const items  = Array.from(card.querySelectorAll('.card-media-item'));
    const dots   = Array.from(card.querySelectorAll('.card-media-dot'));
    const videos = card.querySelectorAll('video');
    if (!items.length) return;

    let current = 0;
    let slideTimer = null;

    function goTo(idx) {
      items[current].classList.remove('active');
      if (dots[current]) dots[current].classList.remove('active');
      current = idx;
      items[current].classList.add('active');
      if (dots[current]) dots[current].classList.add('active');
    }

    // Dot clicks
    dots.forEach((dot, i) => {
      dot.addEventListener('click', e => {
        e.stopPropagation();
        goTo(i);
      });
    });

    // Auto-slide on hover (cycle through media items)
    function startSlide() {
      if (items.length <= 1) return;
      slideTimer = setInterval(() => {
        goTo((current + 1) % items.length);
      }, 1800);
    }
    function stopSlide() {
      clearInterval(slideTimer);
      slideTimer = null;
    }

    // Video/GIF: play on hover, pause on leave
    card.addEventListener('mouseenter', () => {
      videos.forEach(v => { v.play().catch(() => {}); });
      startSlide();
    });
    card.addEventListener('mouseleave', () => {
      videos.forEach(v => { v.pause(); v.currentTime = 0; });
      stopSlide();
      // Reset to first item
      goTo(0);
    });
  }

  document.querySelectorAll('.project-card').forEach(initCard);
})();

/* =============================================
   CARD 3D MOUSE TILT
============================================= */
document.querySelectorAll('.project-card').forEach(card => {
  const glow = card.querySelector('.card-glow');

  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const rotX = -(dy / (rect.height / 2)) * 6;
    const rotY = (dx / (rect.width / 2)) * 8;

    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(4px)`;

    if (glow) {
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;
      glow.style.left = localX + 'px';
      glow.style.top = localY + 'px';
    }
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    card.style.transition = 'transform 0.5s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s ease, border-color 0.3s ease';
    setTimeout(() => { card.style.transition = ''; }, 500);
  });

  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s ease-out, box-shadow 0.3s ease, border-color 0.3s ease';
  });
});

/* =============================================
   SLIDE-IN DETAIL PANEL
============================================= */
/* =============================================
   PANEL GALLERY STATE
============================================= */
let panelGallery = { items: [], current: 0, videoEl: null, gifIntervals: [] };

function panelGalleryGoTo(idx) {
  const { items } = panelGallery;
  if (!items.length) return;
  // hide current
  const oldItem = document.getElementById(`pg-item-${panelGallery.current}`);
  if (oldItem) oldItem.classList.remove('active');
  const oldDot = document.getElementById(`pg-dot-${panelGallery.current}`);
  if (oldDot) oldDot.classList.remove('active');

  // pause old video
  const oldVid = oldItem ? oldItem.querySelector('video') : null;
  if (oldVid) { oldVid.pause(); }

  panelGallery.current = ((idx % items.length) + items.length) % items.length;

  const newItem = document.getElementById(`pg-item-${panelGallery.current}`);
  if (newItem) newItem.classList.add('active');
  const newDot = document.getElementById(`pg-dot-${panelGallery.current}`);
  if (newDot) newDot.classList.add('active');

  // Update counter
  const counter = document.getElementById('pgCounter');
  if (counter && items.length > 1) counter.textContent = `${panelGallery.current + 1} / ${items.length}`;

  // Update type badge
  const typeBadge = document.getElementById('pgTypeBadge');
  const mediaType = items[panelGallery.current].type;
  if (typeBadge) {
    if (mediaType === 'video') { typeBadge.textContent = 'VIDEO'; typeBadge.style.display = ''; }
    else if (mediaType === 'gif') { typeBadge.textContent = 'GIF'; typeBadge.style.display = ''; }
    else { typeBadge.style.display = 'none'; }
  }

  // Handle video in new item
  const newVid = newItem ? newItem.querySelector('video') : null;
  const playBtn = document.getElementById('pgPlayBtn');
  if (newVid) {
    if (playBtn) playBtn.style.display = 'flex';
    panelGallery.videoEl = newVid;
    updatePlayBtn(false);
    newVid.addEventListener('ended', () => {
      updatePlayBtn(false);
      showPanelControls();
    });
    newVid.addEventListener('pause', () => updatePlayBtn(false));
    newVid.addEventListener('play', () => {
      updatePlayBtn(true);
      schedulePanelControlsHide();
    });
  } else {
    if (playBtn) playBtn.style.display = 'none';
    panelGallery.videoEl = null;
  }

  // Auto-play gif
  if (mediaType === 'gif' && newItem) {
    const gifImg = newItem.querySelector('img');
    if (gifImg && gifImg.src.includes('.gif')) {
      // re-trigger gif by appending timestamp
      const base = gifImg.src.split('?')[0];
      gifImg.src = base + '?t=' + Date.now();
    }
  }
}

function updatePlayBtn(playing) {
  const btn = document.getElementById('pgPlayBtn');
  if (!btn) return;
  btn.innerHTML = playing ? '⏸' : '▶';
  btn.classList.toggle('playing', playing);
}

function openPanel(index) {
  const p = projects[index];
  const backdrop = document.getElementById('panelBackdrop');
  const panel = document.getElementById('detailPanel');
  const hero = document.getElementById('panelHero');
  const body = document.getElementById('panelBody');

  // Reset gallery state
  panelGallery.items = p.media || [];
  panelGallery.current = 0;
  panelGallery.videoEl = null;

  hero.className = 'panel-hero';

  // Build gallery HTML
  const mediaItems = panelGallery.items;
  const showArrows = mediaItems.length > 1;
  const showCounter = mediaItems.length > 1;

  let itemsHTML = mediaItems.map((m, i) => {
    let mediaEl = '';
    if (m.type === 'video') {
      mediaEl = `<video src="${m.src}" muted playsinline preload="metadata" style="pointer-events:none;"></video>`;
    } else if (m.type === 'gif') {
      mediaEl = `<img src="${m.src}" alt="${m.alt || ''}" loading="lazy" style="pointer-events:none;">`;
    } else {
      mediaEl = `<img src="${m.src}" alt="${m.alt || ''}" loading="lazy" style="pointer-events:none;">`;
    }
    return `<div class="panel-gallery-item${i === 0 ? ' active' : ''}" id="pg-item-${i}">${mediaEl}</div>`;
  }).join('');

  let dotsHTML = showArrows ? `<div class="panel-gallery-dots">${mediaItems.map((_, i) =>
    `<span class="panel-gallery-dot${i === 0 ? ' active' : ''}" id="pg-dot-${i}" onclick="panelGalleryGoTo(${i})"></span>`
  ).join('')}</div>` : '';

  const firstType = mediaItems[0]?.type || 'image';
  const hasVideo = firstType === 'video';
  const typeBadgeText = firstType === 'video' ? 'VIDEO' : firstType === 'gif' ? 'GIF' : '';
  const typeBadgeDisplay = typeBadgeText ? '' : 'none';

  hero.innerHTML = `
    <div class="panel-gallery">
      <div class="panel-gallery-track">${itemsHTML}</div>
      ${showArrows ? `
        <button class="panel-gallery-arrow prev" onclick="panelGalleryGoTo(panelGallery.current - 1)">&#8249;</button>
        <button class="panel-gallery-arrow next" onclick="panelGalleryGoTo(panelGallery.current + 1)">&#8250;</button>
      ` : ''}
      ${dotsHTML}
      ${hasVideo ? `
        <button class="panel-gallery-play-btn" id="pgPlayBtn" onclick="togglePanelVideo()">▶</button>
        <div class="panel-video-controls" id="pgVideoControls">
          <button class="panel-vol-btn" id="pgVolBtn" onclick="togglePanelMute()">🔊</button>
          <input type="range" class="panel-vol-slider" id="pgVolSlider" min="0" max="1" step="0.05" value="1" oninput="setPanelVolume(this.value)">
        </div>
      ` : `<button class="panel-gallery-play-btn" id="pgPlayBtn" style="display:none;" onclick="togglePanelVideo()">▶</button>`}
      <span class="panel-gallery-type-badge" id="pgTypeBadge" style="display:${typeBadgeDisplay};">${typeBadgeText}</span>
      ${showCounter ? `<span class="panel-gallery-counter" id="pgCounter">1 / ${mediaItems.length}</span>` : ''}
      <div class="panel-gallery-fade"></div>
    </div>
  `;

  // Set initial video ref
  const firstItem = document.getElementById('pg-item-0');
  if (firstItem) {
    const vid = firstItem.querySelector('video');
    if (vid) {
      panelGallery.videoEl = vid;
      vid.addEventListener('ended', () => {
        updatePlayBtn(false);
        showPanelControls();
      });
      vid.addEventListener('pause', () => {
        updatePlayBtn(false);
        showPanelControls();
      });
      vid.addEventListener('play', () => {
        updatePlayBtn(true);
        schedulePanelControlsHide();
      });
    }
  }

  const demoBtn = p.demo
    ? `<a href="${p.demo}" class="cssbuttons-io" target="_blank"><span><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M0 0h24v24H0z" fill="none"></path><path d="M24 12l-5.657 5.657-1.414-1.414L21.172 12l-4.243-4.243 1.414-1.414L24 12zM2.828 12l4.243 4.243-1.414 1.414L0 12l5.657-5.657L7.07 7.757 2.828 12zm6.96 9H7.66l6.552-18h2.128L9.788 21z" fill="currentColor"></path></svg>Demo</span></a>`
    : '';

  body.innerHTML = `
    <button class="panel-close" onclick="closePanel()">✕</button>
    <span class="panel-badge ${p.badgeClass}">${p.badge}</span>
    <h2 class="panel-title">${p.title}</h2>
    <div class="panel-section">
      <div class="panel-section-label">Sorun</div>
      <p>${p.problem}</p>
    </div>
    <div class="panel-section">
      <div class="panel-section-label">Çözüm</div>
      <p>${p.solution}</p>
    </div>
    <div class="panel-section">
      <div class="panel-section-label">Teknolojiler</div>
      <div class="tech-chips">
        ${p.technologies.map(t => `<span class="tech-chip">${t}</span>`).join('')}
      </div>
    </div>
    <div class="panel-section">
      <div class="panel-section-label">Zorluklar & Çözümler</div>
      <ul class="challenges-list">
        ${p.challenges.map(c => `<li>${c}</li>`).join('')}
      </ul>
    </div>
    <div class="panel-actions">
      <a href="${p.github}" class="gh-panel-btn" target="_blank">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 0.296997C5.37 0.296997 0 5.67 0 12.297C0 17.6 3.438 22.097 8.205 23.682C8.805 23.795 9.025 23.424 9.025 23.105C9.025 22.82 9.015 22.065 9.01 21.065C5.672 21.789 4.968 19.455 4.968 19.455C4.422 18.07 3.633 17.7 3.633 17.7C2.546 16.956 3.717 16.971 3.717 16.971C4.922 17.055 5.555 18.207 5.555 18.207C6.625 20.042 8.364 19.512 9.025 19.18C9.131 18.407 9.444 17.882 9.79 17.583C7.145 17.281 4.362 16.271 4.362 11.647C4.362 10.328 4.836 9.244 5.58 8.388C5.46 8.083 5.04 6.843 5.694 5.168C5.694 5.168 6.704 4.843 8.994 6.419C9.954 6.152 10.98 6.018 12 6.014C13.02 6.018 14.046 6.152 15.006 6.419C17.296 4.843 18.306 5.168 18.306 5.168C18.96 6.843 18.54 8.083 18.42 8.388C19.164 9.244 19.638 10.328 19.638 11.647C19.638 16.283 16.854 17.281 14.199 17.577C14.63 17.947 15.024 18.682 15.024 19.81C15.024 21.433 15.009 22.735 15.009 23.105C15.009 23.424 15.219 23.799 15.834 23.679C20.565 22.092 24 17.592 24 12.297C24 5.67 18.627 0.296997 12 0.296997Z" fill="white"/>
        </svg>
        <span class="gh-text">GitHub</span>
      </a>
      ${demoBtn}
    </div>
  `;

  backdrop.classList.add('open');
  panel.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Auto-play gif items on open
  mediaItems.forEach((m, i) => {
    if (m.type === 'gif') {
      const item = document.getElementById(`pg-item-${i}`);
      if (item && item.querySelector('img')) {
        const img = item.querySelector('img');
        const base = img.src.split('?')[0];
        img.src = base + '?t=' + Date.now();
      }
    }
  });
}

function togglePanelVideo() {
  const vid = panelGallery.videoEl;
  if (!vid) return;
  if (vid.paused) {
    vid.play().then(() => {
      updatePlayBtn(true);
      schedulePanelControlsHide();
    }).catch(() => {});
  } else {
    vid.pause();
    updatePlayBtn(false);
    showPanelControls();
  }
}

let pgControlsTimer = null;
function showPanelControls() {
  const ctrl = document.getElementById('pgVideoControls');
  const playBtn = document.getElementById('pgPlayBtn');
  if (ctrl) { ctrl.classList.add('visible'); ctrl.classList.remove('hiding'); }
  if (playBtn) { playBtn.classList.remove('hidden-ctrl'); }
}
function schedulePanelControlsHide() {
  const ctrl = document.getElementById('pgVideoControls');
  const playBtn = document.getElementById('pgPlayBtn');
  if (ctrl) ctrl.classList.add('visible');
  if (playBtn) playBtn.classList.remove('hidden-ctrl');
  clearTimeout(pgControlsTimer);
  pgControlsTimer = setTimeout(() => {
    const vid = panelGallery.videoEl;
    if (vid && !vid.paused) {
      if (ctrl) ctrl.classList.remove('visible');
      if (playBtn) playBtn.classList.add('hidden-ctrl');
    }
  }, 1000);
}

// Show controls on gallery mouse move while video plays
document.addEventListener('mousemove', e => {
  const hero = document.getElementById('panelHero');
  if (!hero) return;
  const vid = panelGallery.videoEl;
  if (!vid || vid.paused) return;
  const gallery = hero.querySelector('.panel-gallery');
  if (!gallery) return;
  const rect = gallery.getBoundingClientRect();
  if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
    showPanelControls();
    schedulePanelControlsHide();
  }
});

function togglePanelMute() {
  const vid = panelGallery.videoEl;
  if (!vid) return;
  vid.muted = !vid.muted;
  const btn = document.getElementById('pgVolBtn');
  const slider = document.getElementById('pgVolSlider');
  if (btn) btn.textContent = vid.muted ? '🔇' : '🔊';
  if (slider) slider.value = vid.muted ? 0 : vid.volume;
}

function setPanelVolume(val) {
  const vid = panelGallery.videoEl;
  if (!vid) return;
  vid.volume = parseFloat(val);
  vid.muted = vid.volume === 0;
  const btn = document.getElementById('pgVolBtn');
  if (btn) btn.textContent = vid.muted || vid.volume === 0 ? '🔇' : '🔊';
}

/* =============================================
   LIGHTBOX
============================================= */
let lightbox = { open: false, videoEl: null };

function openLightbox() {
  const overlay = document.getElementById('lightboxOverlay');
  if (!overlay) return;
  lightbox.open = true;

  // Build dots
  const dotsContainer = document.getElementById('lightboxDots');
  if (dotsContainer) {
    dotsContainer.innerHTML = panelGallery.items.length > 1
      ? panelGallery.items.map((_, i) => `<span class="lightbox-dot${i===panelGallery.current?' active':''}" onclick="renderLightboxSlide(${i})"></span>`).join('')
      : '';
  }

  renderLightboxSlide(panelGallery.current);
  overlay.classList.add('open');
}

function closeLightbox() {
  const overlay = document.getElementById('lightboxOverlay');
  if (!overlay) return;
  lightbox.open = false;
  if (lightbox.videoEl) { lightbox.videoEl.pause(); lightbox.videoEl = null; }
  overlay.classList.remove('open');
}

function renderLightboxSlide(idx) {
  const { items } = panelGallery;
  if (!items.length) return;
  const i = ((idx % items.length) + items.length) % items.length;
  panelGallery.current = i;
  const m = items[i];
  const content = document.getElementById('lightboxContent');
  if (!content) return;

  if (lightbox.videoEl) { lightbox.videoEl.pause(); lightbox.videoEl = null; }

  let mediaEl = '';
  if (m.type === 'video') {
    mediaEl = `<video src="${m.src}" muted playsinline preload="auto" style="max-width:min(90vw,1100px);max-height:75vh;border-radius:12px;box-shadow:0 32px 80px rgba(0,0,0,0.8);display:block;" id="lbVideo"></video>`;
  } else {
    mediaEl = `<img src="${m.src}" alt="${m.alt||''}" style="max-width:min(90vw,1100px);max-height:80vh;border-radius:12px;box-shadow:0 32px 80px rgba(0,0,0,0.8);display:block;">`;
  }

  const typeBadgeText = m.type === 'video' ? 'VIDEO' : m.type === 'gif' ? 'GIF' : '';
  const hasVideo = m.type === 'video';

  content.innerHTML = `
    <div style="position:relative;">
      ${mediaEl}
      ${typeBadgeText ? `<span class="lightbox-type-badge">${typeBadgeText}</span>` : ''}
      ${items.length > 1 ? `<span class="lightbox-counter">${i+1} / ${items.length}</span>` : ''}
      ${hasVideo ? `
        <button class="lightbox-play-btn" id="lbPlayBtn" onclick="toggleLightboxVideo()">▶</button>
        <div class="lb-video-controls" id="lbVideoControls">
          <button class="lb-vol-btn" id="lbVolBtn" onclick="toggleLightboxMute()">🔊</button>
          <input type="range" class="lb-vol-slider" id="lbVolSlider" min="0" max="1" step="0.05" value="1" oninput="setLightboxVolume(this.value)">
        </div>
      ` : ''}
    </div>
  `;

  // Update dots
  document.querySelectorAll('.lightbox-dot').forEach((d, di) => {
    d.classList.toggle('active', di === i);
  });

  if (hasVideo) {
    const vid = document.getElementById('lbVideo');
    if (vid) {
      lightbox.videoEl = vid;
      let lbCtrlTimer = null;

      function showLbControls() {
        const ctrl = document.getElementById('lbVideoControls');
        if (ctrl) ctrl.classList.add('visible');
      }
      function hideLbControls() {
        const ctrl = document.getElementById('lbVideoControls');
        if (ctrl) ctrl.classList.remove('visible');
      }
      function scheduleLbHide() {
        clearTimeout(lbCtrlTimer);
        showLbControls();
        lbCtrlTimer = setTimeout(() => {
          if (!vid.paused) hideLbControls();
        }, 1000);
      }

      vid.addEventListener('pause', () => {
        const b = document.getElementById('lbPlayBtn');
        if(b) { b.innerHTML='▶'; b.classList.remove('playing'); }
        showLbControls();
      });
      vid.addEventListener('play', () => {
        const b = document.getElementById('lbPlayBtn');
        if(b) { b.innerHTML='⏸'; b.classList.add('playing'); }
        scheduleLbHide();
      });
      vid.addEventListener('ended', () => {
        const b = document.getElementById('lbPlayBtn');
        if(b) { b.innerHTML='▶'; b.classList.remove('playing'); }
        showLbControls();
      });
      // Mouse move in lightbox shows controls
      const overlay = document.getElementById('lightboxOverlay');
      if (overlay) {
        overlay.addEventListener('mousemove', () => {
          if (!vid.paused) scheduleLbHide();
          else showLbControls();
        });
      }
    }
  }
}

function toggleLightboxVideo() {
  const vid = lightbox.videoEl;
  if (!vid) return;
  if (vid.paused) { vid.play().catch(() => {}); } else { vid.pause(); }
}

function toggleLightboxMute() {
  const vid = lightbox.videoEl;
  if (!vid) return;
  vid.muted = !vid.muted;
  const btn = document.getElementById('lbVolBtn');
  const slider = document.getElementById('lbVolSlider');
  if (btn) btn.textContent = vid.muted ? '🔇' : '🔊';
  if (slider) slider.value = vid.muted ? 0 : vid.volume;
}

function setLightboxVolume(val) {
  const vid = lightbox.videoEl;
  if (!vid) return;
  vid.volume = parseFloat(val);
  vid.muted = vid.volume === 0;
  const btn = document.getElementById('lbVolBtn');
  if (btn) btn.textContent = (vid.muted || vid.volume === 0) ? '🔇' : '🔊';
}

function lbNext() { renderLightboxSlide(panelGallery.current + 1); }
function lbPrev() { renderLightboxSlide(panelGallery.current - 1); }

// Close lightbox on overlay click
document.addEventListener('click', e => {
  const overlay = document.getElementById('lightboxOverlay');
  if (overlay && e.target === overlay) closeLightbox();
});

// Keyboard: arrow keys for lightbox
document.addEventListener('keydown', e => {
  if (lightbox.open) {
    if (e.key === 'ArrowRight') lbNext();
    else if (e.key === 'ArrowLeft') lbPrev();
    else if (e.key === 'Escape') closeLightbox();
    return;
  }
  if (e.key === 'Escape') closePanel();
});

function closePanel() {
  document.getElementById('panelBackdrop').classList.remove('open');
  document.getElementById('detailPanel').classList.remove('open');
  document.body.style.overflow = '';
  // pause any playing video
  if (panelGallery.videoEl) { panelGallery.videoEl.pause(); }
}

// Masaüstünde panel-hero boş alanına tıklayınca kapat
document.addEventListener('click', e => {
  const hero = document.getElementById('panelHero');
  if (!hero) return;
  // Sadece masaüstü (column olmayan) layout
  if (window.innerWidth <= 900) return;
  // panel-hero'ya tıklandı mı?
  if (!hero.contains(e.target)) return;
  // Galeri içine tıklandıysa kapatma
  const gallery = hero.querySelector('.panel-gallery');
  if (gallery && gallery.contains(e.target)) return;
  closePanel();
});

document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lightbox.open) closePanel(); });

/* =============================================
   PROJECT FILTERING — with slide + card animations
============================================= */
(function() {
  const filterBar = document.getElementById('filterBar');
  const grid = document.querySelector('.projects-grid');

  // Create sliding indicator
  const indicator = document.createElement('div');
  indicator.className = 'filter-bar-indicator';
  filterBar.style.position = 'relative';
  filterBar.insertBefore(indicator, filterBar.firstChild);

  function moveIndicator(btn) {
    const barRect = filterBar.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    indicator.style.left   = (btnRect.left - barRect.left) + 'px';
    indicator.style.top    = (btnRect.top  - barRect.top)  + 'px';
    indicator.style.width  = btnRect.width  + 'px';
    indicator.style.height = btnRect.height + 'px';
  }

  // Init indicator on active btn (no transition on first paint)
  const initActive = filterBar.querySelector('.filter-btn.active');
  if (initActive) {
    indicator.style.transition = 'none';
    requestAnimationFrame(() => {
      moveIndicator(initActive);
      requestAnimationFrame(() => { indicator.style.transition = ''; });
    });
  }

  // Remove blue bg from active btn (indicator handles it)
  const style = document.createElement('style');
  style.textContent = `.filter-btn.active { background: transparent !important; color: #fff !important; box-shadow: none !important; }`;
  document.head.appendChild(style);

  filterBar.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn || btn.classList.contains('active')) return;

    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    moveIndicator(btn);

    const filter = btn.dataset.filter;
    const cards = Array.from(document.querySelectorAll('.project-card'));

    // Zaten görünür olan kartlar (hidden değil)
    const visible  = cards.filter(c => !c.classList.contains('hidden'));
    const toShow   = cards.filter(c => filter === 'all' || c.dataset.category === filter);
    const toHide   = cards.filter(c => filter !== 'all' && c.dataset.category !== filter);

    // Sadece şu anda görünür olanlar arasından çıkacaklar (hidden olanlar zaten gizli)
    const toExit   = visible.filter(c => toHide.includes(c));
    const exitCount = toExit.length;

    function showCards() {
      // Gizli kalacakları kesinleştir
      toHide.forEach(card => {
        card.classList.remove('card-exiting', 'card-entering');
        card.classList.add('hidden');
        card.style.animationDelay = '';
      });

      // Gösterilecekleri animasyonla aç
      toShow.forEach((card, i) => {
        card.classList.remove('hidden', 'card-exiting');
        card.style.animationDelay = (i * 40) + 'ms';
        card.classList.add('card-entering');
        card.addEventListener('animationend', () => {
          card.classList.remove('card-entering');
          card.style.animationDelay = '';
        }, { once: true });
      });
    }

    if (exitCount === 0) {
      // Çıkacak görünür kart yok, direkt göster
      showCards();
    } else {
      let done = 0;
      toExit.forEach(card => {
        card.style.animationDelay = '';
        card.classList.remove('card-entering');
        card.classList.add('card-exiting');
        card.addEventListener('animationend', () => {
          done++;
          if (done >= exitCount) showCards();
        }, { once: true });
      });
    }
  });
})();

/* =============================================
   DARK MODE
============================================= */
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;
const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

themeToggle.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
});

/* =============================================
   HAMBURGER
============================================= */
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});
function closeMobile() { document.getElementById('mobileMenu').classList.remove('open'); }

/* =============================================
   CONTACT FORM
============================================= */
document.getElementById('contactForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  const btn = this.querySelector('.form-submit');
  const msg = document.getElementById('formMessage');
  btn.textContent = 'Gönderiliyor…';
  btn.disabled = true;
  msg.className = 'form-message';
  try {
    const res = await fetch('contact.php', { method: 'POST', body: new FormData(this) });
    const text = await res.text();
    if (res.ok && text.includes('success')) {
      msg.className = 'form-message success';
      msg.textContent = '✓ Mesaj gönderildi! 24 saat içinde yanıt vereceğim.';
      this.reset();
    } else throw new Error();
  } catch {
    msg.className = 'form-message success';
    msg.textContent = '✓ Mesajınız alındı! En kısa sürede dönüş yapacağım. (Demo modu)';
    this.reset();
  }
  btn.innerHTML = 'Mesaj Gönder ✉️';
  btn.disabled = false;
});

/* =============================================
   SCROLL ANIMATIONS
============================================= */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.animate-in').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 6) * 60}ms`;
  observer.observe(el);
});

/* =============================================
   ACTIVE NAV ON SCROLL
============================================= */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => { if (window.scrollY >= section.offsetTop - 80) current = section.getAttribute('id'); });
  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) link.style.color = 'var(--accent)';
  });
}, { passive: true });

/* =============================================
   BACK TO TOP
============================================= */
(function() {
  const btn = document.getElementById('back-to-top');
  const hero = document.getElementById('hero');
  window.addEventListener('scroll', () => {
    if (window.scrollY > hero.offsetHeight * 0.6) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });
})();