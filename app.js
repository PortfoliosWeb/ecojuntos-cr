// =========================================================
// EcoJuntos CR — Aplicación Web Progresiva Completa
// Paleta Grupo 2: #49351c, #fbfaf8, #344b32
// =========================================================

const STORAGE_KEY = 'ecojuntos_cr_db_v2';

const DEFAULT_STATE = {
  profile: {
    name: 'Pablo Quesada',
    initials: 'PQ',
    email: 'pablo@ecojuntoscr.org',
    canton: 'San José, Costa Rica · TCU / Voluntariado Activo'
  },
  globalKg: 1420.5,
  globalBottles: 8950,
  globalVolunteers: 642,
  userHours: 11.5,
  userKg: 34.2,
  userEvents: 4,
  streakWeeks: 3,
  kitsProgress: 74,
  glovesFunded: 148,
  bagsFunded: 320,
  weekDays: [
    { letter: 'L', num: 9, done: true, note: 'Limpieza Río Torres (2h · 8.5 kg)' },
    { letter: 'K', num: 10, done: false, note: 'Día de descanso' },
    { letter: 'M', num: 11, done: true, note: 'Clasificación de botellas PET para pulseras (1.5h)' },
    { letter: 'J', num: 12, done: false, note: 'Sin actividad registrada' },
    { letter: 'V', num: 13, done: false, note: 'Sin actividad registrada' },
    { letter: 'S', num: 14, done: true, today: true, note: 'Jornada Parque La Sabana (2h · 12.5 kg)' },
    { letter: 'D', num: 15, done: false, note: 'Próxima jornada disponible en Jacó o Heredia' }
  ],

  feedPosts: [
    {
      id: 'post-1',
      user: 'Valeria Mora',
      initials: 'VM',
      timeAgo: 'Hoy · Barrio Tournón, San José',
      title: 'Limpieza matutina en Río Torres c/ Cuadrilla UCR',
      desc: 'Dos horitas antes de clases sacando plástico de la ribera. ¡Salieron 140 botellas limpias listas para el taller de pulseras de EcoJuntos!',
      kg: 18.4,
      duration: '2h 15m',
      bottles: 140,
      photo: '',
      streakText: '¡Valeria alcanzó una racha de 3 semanas de voluntariado!',
      tag: 'Recolección de Río · Válido TCU',
      kudos: 24,
      liked: false,
      commentsList: [
        { author: 'Carlos R.', text: '¡Qué nivel de jornada! Nos vemos el sábado.' },
        { author: 'Sofi UCR', text: 'Ya entregamos las 140 botellas al centro de acopio ♻️' }
      ]
    },
    {
      id: 'post-2',
      user: 'Diego & Club Jacó Limpio',
      initials: 'DJ',
      timeAgo: 'Ayer · Garabito, Puntarenas',
      title: 'Jornada exprés al atardecer en Playa Jacó Sur',
      desc: 'Nos juntamos 18 personas por el chat de EcoJuntos CR. En 2 horas dejamos el sector sur impecable sin tener que quedarnos varios días.',
      kg: 26.0,
      duration: '2h 00m',
      bottles: 210,
      photo: '',
      streakText: '¡Cuadrilla Jacó superó los 200 kg recolectados este mes!',
      tag: 'Playas · Economía Circular',
      kudos: 41,
      liked: true,
      commentsList: [
        { author: 'Elena M.', text: '¡Las pulseras azules de ese lote quedaron chuzísimas!' }
      ]
    },
    {
      id: 'post-3',
      user: 'Mariana Solís',
      initials: 'MS',
      timeAgo: 'Sábado pasado · Parque Metropolitano La Sabana',
      title: 'Mañana verde en el Bosque de La Sabana',
      desc: 'Súper fácil apuntarse sin tener que viajar largo. Conocí a 6 compas nuevos del cantón y clasificamos aluminio y PET.',
      kg: 11.2,
      duration: '1h 45m',
      bottles: 92,
      photo: '',
      streakText: '¡Mariana completó su 1ª jornada corta del mes!',
      tag: 'Parque Urbano · 1h 45m',
      kudos: 17,
      liked: false,
      commentsList: []
    }
  ],

  campaigns: [
    {
      id: 'camp-1',
      month: 'NOV',
      day: '14',
      dow: 'SÁB',
      dateIso: '2026-11-14',
      dateLabel: 'Nov 14, 2026 · 8:00 AM',
      title: 'Rescate Urbano Río Torres',
      shortTitle: 'RESCATE RÍO TORRES',
      location: 'Puente Los Incurables, San José',
      province: 'San José',
      club: 'Amigos del Río Torres · 58 miembros',
      duration: '2.5 horas (8:00 AM - 10:30 AM)',
      category: 'river',
      isShort: true,
      lat: 9.9412,
      lng: -84.0768,
      volunteers: 44,
      registered: false,
      goalBottles: 'Meta: 300 botellas para pulseras',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'camp-2',
      month: 'NOV',
      day: '15',
      dow: 'DOM',
      dateIso: '2026-11-15',
      dateLabel: 'Nov 15, 2026 · 7:30 AM',
      title: 'Gran Limpieza Costera Playa Jacó',
      shortTitle: 'PLAYA JACÓ EXPRÉS',
      location: 'Sector Sur, Garabito, Puntarenas',
      province: 'Puntarenas',
      club: 'Guardacostas & Surfistas CR · 92 miembros',
      duration: '3 horas (7:30 AM - 10:30 AM)',
      category: 'river',
      isShort: true,
      lat: 9.6152,
      lng: -84.6294,
      volunteers: 86,
      registered: false,
      goalBottles: 'Meta: 500 botellas para pulseras',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'camp-3',
      month: 'NOV',
      day: '21',
      dow: 'SÁB',
      dateIso: '2026-11-21',
      dateLabel: 'Nov 21, 2026 · 9:00 AM',
      title: 'Jornada Comunitaria Parque La Sabana',
      shortTitle: 'PARQUE LA SABANA',
      location: 'Lago de La Sabana, San José',
      province: 'San José',
      club: 'Voluntarios GAM · 120 miembros',
      duration: '2 horas (9:00 AM - 11:00 AM)',
      category: 'urban',
      isShort: true,
      lat: 9.9361,
      lng: -84.1046,
      volunteers: 63,
      registered: true,
      goalBottles: 'Meta: 250 botellas para pulseras',
      image: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'camp-4',
      month: 'NOV',
      day: '22',
      dow: 'DOM',
      dateIso: '2026-11-22',
      dateLabel: 'Nov 22, 2026 · 8:30 AM',
      title: 'Senderos Limpios Río Tiribí & Heredia',
      shortTitle: 'SENDEROS RÍO TIRIBÍ',
      location: 'Lagunilla, Heredia',
      province: 'Heredia',
      club: 'Club Eco-UNA Heredia · 64 miembros',
      duration: '2.5 horas (8:30 AM - 11:00 AM)',
      category: 'urban',
      isShort: true,
      lat: 9.9781,
      lng: -84.1322,
      volunteers: 39,
      registered: false,
      goalBottles: 'Meta: 200 botellas para pulseras',
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80'
    }
  ],

  clubs: [
    {
      id: 'club-1',
      name: 'Amigos del Río Torres',
      province: 'San José',
      members: 148,
      joined: true,
      desc: 'Restauración de riberas urbanas y jornadas sabatinas de 2 horas en Montes de Oca y San José.',
      chatId: 'camp-1'
    },
    {
      id: 'club-2',
      name: 'Guardacostas & Surfistas Jacó',
      province: 'Puntarenas',
      members: 215,
      joined: false,
      desc: 'Limpiezas exprés de playa antes de surfear y recolección de plástico marino para pulseras.',
      chatId: 'camp-2'
    },
    {
      id: 'club-3',
      name: 'Voluntariado Universitario GAM (UCR · TEC · UNA)',
      province: 'Heredia',
      members: 310,
      joined: true,
      desc: 'Comunidad estudiantil para convalidar horas de TCU y Servicio Comunal en jornadas de fin de semana.',
      chatId: 'camp-4'
    },
    {
      id: 'club-4',
      name: 'Brigada Verde Cartago & Río Reventazón',
      province: 'Cartago',
      members: 89,
      joined: false,
      desc: 'Recuperación de nacientes, senderos y parques comunitarios en la provincia de Cartago.',
      chatId: 'camp-3'
    }
  ],

  challenges: [
    {
      id: 'chal-1',
      title: 'Reto Noviembre: 300 Botellas para Pulseras',
      subtitle: 'Recolecta botellas PET limpias en jornadas cortas para financiar kits de diciembre.',
      current: 215,
      target: 300,
      unit: 'botellas',
      joined: true,
      reward: 'Medalla Guardián Circular + Descuento en Pulsera'
    },
    {
      id: 'chal-2',
      title: 'Racha Imparable: 4 Fines de Semana Seguidos',
      subtitle: 'Participa en al menos 1 micro-voluntariado (2h) cada semana durante un mes.',
      current: 3,
      target: 4,
      unit: 'semanas',
      joined: true,
      reward: 'Insignia Fuego Verde en tu perfil'
    },
    {
      id: 'chal-3',
      title: 'Meta 20 Horas TCU / Bandera Azul',
      subtitle: 'Acumula 20 horas verificadas con código QR en campañas oficiales de Costa Rica.',
      current: 11.5,
      target: 20,
      unit: 'horas',
      joined: false,
      reward: 'Certificado Oficial Verificado PDF'
    }
  ],

  chats: {
    'camp-1': {
      title: 'Cuadrilla Río Torres (Sáb 14 Nov)',
      province: 'San José',
      subtitle: '44 voluntarios confirmados · San José',
      lastMsg: 'Sofi: ¡Yo llevo 20 pares de guantes del fondo de pulseras!',
      unread: 2,
      messages: [
        { sender: 'Carlos (Coordinador)', text: '¡Bienvenidos a la cuadrilla del sábado! Nos vemos a las 8:00 AM en el puente.', me: false },
        { sender: 'Sofi UCR', text: '¡Pura vida! Yo llevo los 20 pares de guantes y bolsas financiados con las pulseras de la semana pasada 📿♻️', me: false },
        { sender: 'Andrés', text: '¿Alguien sale desde San Pedro / UCR para irnos juntos?', me: false }
      ]
    },
    'camp-2': {
      title: 'Playa Jacó Exprés (Dom 15 Nov)',
      province: 'Puntarenas',
      subtitle: '86 voluntarios confirmados · Puntarenas',
      lastMsg: 'Marco: Salgo con 3 campos en carro desde Escazú a las 6am',
      unread: 1,
      messages: [
        { sender: 'Marco', text: '¡Gente! Salgo con 3 campos libres desde Escazú el domingo a las 6:00 AM por si ocupan ride.', me: false },
        { sender: 'Elena', text: '¡Yo me apunto a 1 campo Marco! Ya confirmé asistencia en el calendario.', me: false }
      ]
    },
    'camp-3': {
      title: 'Parque La Sabana (Sáb 21 Nov)',
      province: 'San José',
      subtitle: '63 voluntarios confirmados · San José',
      lastMsg: 'Tú: ¡Nos vemos en la entrada del Museo de Arte!',
      unread: 0,
      messages: [
        { sender: 'Laura (Organizadora)', text: 'Recuerden traer botella reutilizable de agua, habrá estación de recarga.', me: false },
        { sender: 'Tú', text: '¡Listo! Nos vemos en la entrada del Museo de Arte a las 9 en punto.', me: true }
      ]
    },
    'camp-4': {
      title: 'Senderos Río Tiribí (Dom 22 Nov)',
      province: 'Heredia',
      subtitle: '39 voluntarios confirmados · Heredia',
      lastMsg: 'Valeria: Llevemos sacos separados para vidrio y plástico PET',
      unread: 0,
      messages: [
        { sender: 'Valeria', text: 'Llevemos sacos separados para vidrio y plástico PET apto para pulseras.', me: false }
      ]
    }
  },

  bracelets: [
    {
      id: 'prod-1',
      name: 'Pulsera Tejida "Río Torres Vivo"',
      origin: 'Lote #RT-11 · 4 botellas PET recuperadas en San José',
      impact: 'Financia: 5 pares de guantes reutilizables + 15 bolsas',
      priceColones: 3000,
      stock: 28,
      glovesPerUnit: 5,
      bagsPerUnit: 15
    },
    {
      id: 'prod-2',
      name: 'Pulsera Oceánica "Olas de Jacó"',
      origin: 'Lote #PJ-08 · Plástico recuperado en Playa Jacó Sur',
      impact: 'Financia: 6 pares de guantes + 20 bolsas resistentes',
      priceColones: 3500,
      stock: 19,
      glovesPerUnit: 6,
      bagsPerUnit: 20
    },
    {
      id: 'prod-3',
      name: 'Pack Cuadrilla (3 Pulseras + Llavero HDPE)',
      origin: 'Lote #GAM-04 · 100% tapas y botellas recicladas en CR',
      impact: 'Financia: Kit completo de limpieza para 12 voluntarios',
      priceColones: 8500,
      stock: 12,
      glovesPerUnit: 12,
      bagsPerUnit: 40
    }
  ],

  purchases: [
    {
      id: 'REC-9041',
      itemName: 'Pulsera Tejida "Río Torres Vivo"',
      qty: 1,
      total: 3000,
      date: '02 Nov 2026',
      traceability: 'Lote #RT-11 · Financió 5 guantes y 15 bolsas'
    }
  ]
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

let state = loadState();
let mapInstance = null;
let mapMarkers = [];
let activeChatId = 'camp-1';
let activeQrCampaignId = null;
let activeSignupCampaignId = null;
let activeCheckoutProductId = null;
let searchQuery = '';
let activeMapFilter = 'all';
let chatOnlyMyThreads = false;
let selectedChatProvince = 'Todas';

// Estado del cronómetro en vivo (Tab Registrar)
let timerInterval = null;
let timerSeconds = 0;
let liveKg = 8.5;
let liveBottles = 65;

// =========================================================
// Modern Web Guidance Fallbacks (Dialog & Form Validation)
// =========================================================
const UserInvalidFallback = (() => {
  const dirtyState = new WeakMap();

  const updateState = (input) => {
    const isValid = input.checkValidity();
    input.classList.toggle('user-invalid-fallback', !isValid);
    input.classList.toggle('user-valid-fallback', isValid);
    if (!isValid) {
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.removeAttribute('aria-invalid');
    }
  };

  const handleEvent = (event) => {
    const input = event.target;
    if (event.type === 'reset') {
      const controls = input.elements || [];
      for (const control of controls) {
        dirtyState.delete(control);
        control.classList.remove('user-invalid-fallback', 'user-valid-fallback');
        control.removeAttribute('aria-invalid');
      }
      return;
    }
    if (!input || !input.checkValidity) return;

    if (event.type === 'input' || event.type === 'change') {
      const st = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
      st.hasInteracted = true;
      dirtyState.set(input, st);
      if (st.hasBlurred) updateState(input);
    } else if (event.type === 'blur') {
      const st = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
      st.hasBlurred = true;
      dirtyState.set(input, st);
      if (st.hasInteracted) updateState(input);
    }
  };

  const init = (root = document) => {
    const syncAria = (el) => {
      if (el && el.matches) {
        try {
          el.setAttribute('aria-invalid', el.matches(':user-invalid') ? 'true' : 'false');
        } catch {
          // Ignore unsupported selector
        }
      }
    };
    document.addEventListener('blur', (e) => syncAria(e.target), true);
    document.addEventListener('input', (e) => {
      if (e.target && e.target.hasAttribute && e.target.hasAttribute('aria-invalid')) {
        syncAria(e.target);
      }
    });

    if (typeof CSS !== 'undefined' && CSS.supports('selector(:user-invalid)')) return;
    root.addEventListener('blur', handleEvent, true);
    root.addEventListener('input', handleEvent);
    root.addEventListener('change', handleEvent);
    root.addEventListener('reset', handleEvent, true);
  };

  return { init };
})();

function setupDialogFallbacks() {
  const dialogs = document.querySelectorAll('dialog');
  dialogs.forEach((dialog) => {
    // Fallback obligatorio de modern-web-guidance: light-dismiss-a-dialog
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isDialogContent =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (isDialogContent) return;
        dialog.close();
      });
    }
  });

  document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dlg = document.getElementById(btn.getAttribute('data-close-dialog'));
      if (dlg) dlg.close();
    });
  });
}

function showToastDialog(title, htmlContent) {
  document.getElementById('toastDialogTitle').textContent = title;
  document.getElementById('toastDialogBody').innerHTML = htmlContent;
  document.getElementById('toastDialog').showModal();
}

// =========================================================
// Renderizado de Racha Semanal y Estadísticas
// =========================================================
function renderWeekStreak() {
  const row = document.getElementById('weekDaysRow');
  row.innerHTML = state.weekDays
    .map(
      (d, idx) => `
      <div class="day-col" data-day-idx="${idx}" title="${d.note}">
        <span class="day-letter">${d.letter}</span>
        <span class="day-num ${d.done ? 'done' : ''} ${d.today ? 'today' : ''}">${d.num}</span>
      </div>
    `
    )
    .join('');

  row.querySelectorAll('[data-day-idx]').forEach((col) => {
    col.addEventListener('click', () => {
      const idx = Number(col.getAttribute('data-day-idx'));
      const day = state.weekDays[idx];
      day.done = !day.done;
      saveState();
      renderWeekStreak();
    });
  });
}

function updateStatsAndProfileUI() {
  document.getElementById('globalKgStat').textContent = `${state.globalKg.toLocaleString('es-CR', { maximumFractionDigits: 1 })} kg`;
  document.getElementById('globalBottlesStat').textContent = state.globalBottles.toLocaleString('es-CR');
  document.getElementById('globalVolStat').textContent = state.globalVolunteers.toLocaleString('es-CR');

  document.getElementById('userHoursStat').textContent = `${state.userHours} h`;
  document.getElementById('userKgStat').textContent = `${state.userKg.toFixed(1)} kg`;
  document.getElementById('userEventsStat').textContent = state.userEvents;
  document.getElementById('streakWeeksBadge').textContent = `🌱 ${state.streakWeeks}`;

  document.getElementById('profileUserName').textContent = state.profile.name;
  document.getElementById('profileUserCanton').textContent = state.profile.canton;
  document.getElementById('profileAvatarBox').textContent = state.profile.initials;

  document.getElementById('kitsProgressLabel').textContent = `${state.kitsProgress}% financiado`;
  document.getElementById('kitsProgressBar').style.width = `${state.kitsProgress}%`;
  document.getElementById('kitsFundedDetail').textContent = `${state.glovesFunded} pares de guantes y ${state.bagsFunded} bolsas financiadas este mes`;
}

// =========================================================
// Renderizado del Feed Social (Con Comentarios y Fotos)
// =========================================================
function renderFeed() {
  const container = document.getElementById('feedContainer');
  const q = searchQuery.toLowerCase().trim();

  const filtered = state.feedPosts.filter((p) => {
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.user.toLowerCase().includes(q) ||
      p.timeAgo.toLowerCase().includes(q)
    );
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="product-card" style="text-align:center; padding:24px;">No se encontraron actividades con "${searchQuery}".</div>`;
    return;
  }

  container.innerHTML = filtered
    .map(
      (post) => `
      <article class="feed-card">
        <div class="feed-user-row">
          <div class="feed-user-info">
            <div class="user-avatar">${post.initials}</div>
            <div>
              <div class="user-name">${post.user}</div>
              <div class="activity-meta">🌿 ${post.timeAgo}</div>
            </div>
          </div>
          <span class="product-badge">${post.tag}</span>
        </div>

        <h3 class="activity-title">${post.title}</h3>
        <p class="activity-desc">${post.desc}</p>

        ${post.photo ? `<img src="${post.photo}" alt="${post.title}" class="feed-photo" />` : ''}

        <div class="strava-metrics">
          <div class="metric-item">
            <span class="metric-label">Residuos</span>
            <span class="metric-number">${post.kg} kg</span>
          </div>
          <div class="metric-item">
            <span class="metric-label">Duración</span>
            <span class="metric-number">${post.duration}</span>
          </div>
          <div class="metric-item">
            <span class="metric-label">Botellas → Pulseras</span>
            <span class="metric-number">${post.bottles} uds</span>
          </div>
        </div>

        <div class="streak-callout">
          <div class="callout-icon">🔥</div>
          <div class="callout-text">
            <strong>${post.streakText}</strong>
            <span>Impacto verificado en la base de datos de EcoJuntos CR.</span>
          </div>
        </div>

        <div class="feed-actions">
          <button type="button" class="feed-action-btn ${post.liked ? 'liked' : ''}" data-like-id="${post.id}">
            👏 <span>${post.liked ? 'Aplaudido' : 'Eco-Aplauso'} (${post.kudos})</span>
          </button>
          <button type="button" class="feed-action-btn" data-toggle-comments="${post.id}">
            💬 <span>Comentarios (${(post.commentsList || []).length})</span>
          </button>
        </div>

        <div class="comments-box" id="comments-box-${post.id}">
          <div id="comments-list-${post.id}">
            ${(post.commentsList || [])
              .map(
                (c) => `<div class="comment-item"><strong>${c.author}:</strong> ${c.text}</div>`
              )
              .join('')}
          </div>
          <form class="chat-input-row" data-comment-form="${post.id}" style="margin-top:8px;">
            <input type="text" placeholder="Escribe un comentario..." required />
            <button type="submit" class="action-link-btn">Publicar</button>
          </form>
        </div>
      </article>
    `
    )
    .join('');

  container.querySelectorAll('[data-like-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-like-id');
      const post = state.feedPosts.find((p) => p.id === id);
      if (post) {
        post.liked = !post.liked;
        post.kudos += post.liked ? 1 : -1;
        saveState();
        renderFeed();
      }
    });
  });

  container.querySelectorAll('[data-toggle-comments]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-toggle-comments');
      const box = document.getElementById(`comments-box-${id}`);
      if (box) box.classList.toggle('open');
    });
  });

  container.querySelectorAll('[data-comment-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = form.getAttribute('data-comment-form');
      const input = form.querySelector('input');
      const text = input.value.trim();
      if (!text) return;

      const post = state.feedPosts.find((p) => p.id === id);
      if (post) {
        post.commentsList = post.commentsList || [];
        post.commentsList.push({ author: state.profile.name, text });
        saveState();
        renderFeed();
        const box = document.getElementById(`comments-box-${id}`);
        if (box) box.classList.add('open');
      }
    });
  });
}

// =========================================================
// Generador de Código QR SVG Dinámico + Archivo .ICS
// =========================================================
function generateQrSvg(seedText) {
  let hash = 0;
  for (let i = 0; i < seedText.length; i++) {
    hash = (hash << 5) - hash + seedText.charCodeAt(i);
    hash |= 0;
  }
  const size = 11;
  const cell = 12;
  let rects = '';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const isCorner =
        (r < 3 && c < 3) || (r < 3 && c >= size - 3) || (r >= size - 3 && c < 3);
      const bit = Math.abs((hash * (r + 1) * (c + 3)) % 7) < 3;
      if (isCorner || bit) {
        rects += `<rect x="${c * cell + 8}" y="${r * cell + 8}" width="${cell - 1}" height="${cell - 1}" rx="2" fill="#344b32"/>`;
      }
    }
  }
  return `<svg width="148" height="148" viewBox="0 0 148 148" xmlns="http://www.w3.org/2000/svg" style="background:#fbfaf8; border-radius:12px; border:1px solid rgba(73,53,28,0.15);">${rects}</svg>`;
}

function openQrPassModal(camp) {
  activeQrCampaignId = camp.id;
  document.getElementById('qrPassTitle').textContent = camp.title;
  const contribLabel = camp.userContribution
    ? ` · 💳 Aporte verificado: ₡${camp.userContribution.toLocaleString('es-CR')}`
    : '';
  document.getElementById('qrPassSubtitle').textContent = `📍 ${camp.location} · 🗓️ ${camp.dateLabel} (${camp.duration})${contribLabel}`;
  const serial = `ECO-CR-${camp.id.toUpperCase()}-${state.profile.initials}`;
  document.getElementById('qrCodeSerial').textContent = serial;
  document.getElementById('qrSvgContainer').innerHTML = generateQrSvg(serial + camp.title);
  document.getElementById('qrPassDialog').showModal();
}

function openVolunteerSignupModal(camp) {
  activeSignupCampaignId = camp.id;
  document.getElementById('volSignupCampName').textContent = camp.title;
  document.getElementById('volSignupCampMeta').textContent = `📍 ${camp.location} · 🗓️ ${camp.dateLabel} · ⏱️ ${camp.duration}`;
  const input = document.getElementById('volContributionInput');
  input.value = 1000;
  updateVolContributionPreview(1000);
  document.querySelectorAll('[data-preset-colones]').forEach((chip) => {
    chip.classList.toggle('active', chip.getAttribute('data-preset-colones') === '1000');
  });
  document.getElementById('volunteerSignupDialog').showModal();
}

function updateVolContributionPreview(amount) {
  const clean = Math.max(0, Number(amount) || 0);
  const gloves = Math.max(1, Math.round(clean / 500));
  const bags = Math.max(2, Math.round(clean / 160));
  const impactEl = document.getElementById('volContributionImpactText');
  const btnEl = document.getElementById('btnSubmitVolSignup');

  if (clean > 0) {
    impactEl.textContent = `♻️ Con tu aporte voluntario de ₡${clean.toLocaleString('es-CR')} financias ${gloves} pares de guantes y ${bags} bolsas para la jornada.`;
    btnEl.textContent = `Aportar ₡${clean.toLocaleString('es-CR')} y Obtener mi Pase QR 🎟️`;
  } else {
    impactEl.textContent = '⚠️ Ingresa un monto voluntario mayor a ₡0 colones para confirmar tu inscripción.';
    btnEl.textContent = 'Ingresa un aporte > ₡0';
  }
}

function downloadIcsForCampaign(camp) {
  const dateClean = (camp.dateIso || '2026-11-14').replace(/-/g, '');
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//EcoJuntos CR//Voluntariado//ES',
    'BEGIN:VEVENT',
    `SUMMARY:${camp.title} (EcoJuntos CR)`,
    `DTSTART:${dateClean}T140000Z`,
    `DTEND:${dateClean}T163000Z`,
    `LOCATION:${camp.location}, Costa Rica`,
    `DESCRIPTION:Jornada corta de voluntariado ambiental (${camp.duration}). ${camp.goalBottles}.`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${camp.shortTitle.toLowerCase().replace(/\s+/g, '_')}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// =========================================================
// Renderizado de Jornadas, Clubes y Retos
// =========================================================
function renderGroupsAndEvents() {
  const q = searchQuery.toLowerCase().trim();

  // 1. Carrusel horizontal (Local Club Events)
  const carousel = document.getElementById('localClubEventsCarousel');
  carousel.innerHTML = state.campaigns
    .map(
      (c) => `
      <div class="mini-event-card" data-card-camp="${c.id}">
        <div class="cal-badge">
          <div class="cal-month">${c.month}</div>
          <div class="cal-day">${c.day}</div>
          <div class="cal-dow">${c.dow}</div>
        </div>
        <div class="mini-event-info">
          <h3>${c.shortTitle}</h3>
          <p>🌿 ${c.location}</p>
          <p>${c.club}</p>
        </div>
      </div>
    `
    )
    .join('');

  const buildCampaignCards = (list) =>
    list
      .map(
        (c) => `
      <article class="featured-event-card">
        <div class="featured-img-wrap" style="background-image: linear-gradient(to top, rgba(30,22,12,0.6), rgba(0,0,0,0.08)), url('${c.image}')">
          <span class="date-float-pill">${c.dateLabel}</span>
          <span class="duration-float-pill">⏱️ ${c.duration}</span>
        </div>
        <div class="featured-body">
          <h3>${c.title}</h3>
          <ul class="featured-meta-list">
            <li>📍 ${c.location} (${c.province || 'Costa Rica'})</li>
            <li>♻️ ${c.goalBottles}</li>
            <li>👥 <strong>${c.volunteers} voluntarios inscritos</strong></li>
          </ul>
          <div style="display:flex; gap:8px;">
            <button type="button" class="primary-btn ${c.registered ? 'registered' : ''}" data-toggle-reg="${c.id}">
              ${c.registered ? '🎟️ Ver mi Pase QR / Calendario' : 'Confirmar Asistencia (+1)'}
            </button>
            <button type="button" class="circle-icon-btn" style="flex-shrink:0; width:42px; height:42px;" data-open-chat="${c.id}" title="Abrir chat de la jornada">
              💬
            </button>
          </div>
        </div>
      </article>
    `
      )
      .join('');

  const filteredCampaigns = state.campaigns.filter((c) => {
    const matchesSearch =
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.location.toLowerCase().includes(q) ||
      (c.province || '').toLowerCase().includes(q);
    return matchesSearch;
  });

  document.getElementById('featuredRacesList').innerHTML = buildCampaignCards(filteredCampaigns);

  const mapList = filteredCampaigns.filter((c) => {
    if (activeMapFilter === 'all') return true;
    if (activeMapFilter === 'short') return c.isShort;
    return c.category === activeMapFilter;
  });

  document.getElementById('mapResultsCount').textContent = `${mapList.length} activas`;
  document.getElementById('mapCampaignsList').innerHTML = buildCampaignCards(mapList);

  // Listeners de inscripción / QR (Con aporte voluntario > ₡0 obligatorio al inscribirse)
  document.querySelectorAll('[data-toggle-reg], [data-card-camp]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-toggle-reg') || el.getAttribute('data-card-camp');
      const camp = state.campaigns.find((item) => item.id === id);
      if (!camp) return;

      if (!camp.registered) {
        openVolunteerSignupModal(camp);
      } else {
        openQrPassModal(camp);
      }
    });
  });

  document.querySelectorAll('#view-groups [data-open-chat], #view-map [data-open-chat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openChatModal(btn.getAttribute('data-open-chat'));
    });
  });

  // 2. Renderizar Sub-tab Clubes
  const clubsEl = document.getElementById('clubsContainer');
  clubsEl.innerHTML = state.clubs
    .map(
      (club) => `
      <article class="product-card">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="product-badge">📍 ${club.province}</span>
          <span style="font-size:0.75rem; font-weight:700; color:var(--brown-soft);">👥 ${club.members} miembros</span>
        </div>
        <h3>${club.name}</h3>
        <p style="font-size:0.8rem; color:var(--brown-soft);">${club.desc}</p>
        <div style="display:flex; gap:8px; margin-top:4px;">
          <button type="button" class="primary-btn ${club.joined ? 'registered' : ''}" data-join-club="${club.id}">
            ${club.joined ? '✓ Miembro del Club' : 'Unirse al Club'}
          </button>
          <button type="button" class="secondary-btn" data-open-chat="${club.chatId}">💬 Chat</button>
        </div>
      </article>
    `
    )
    .join('');

  clubsEl.querySelectorAll('[data-join-club]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const club = state.clubs.find((c) => c.id === btn.getAttribute('data-join-club'));
      if (!club) return;
      club.joined = !club.joined;
      club.members += club.joined ? 1 : -1;
      saveState();
      renderGroupsAndEvents();
    });
  });

  clubsEl.querySelectorAll('[data-open-chat]').forEach((btn) => {
    btn.addEventListener('click', () => openChatModal(btn.getAttribute('data-open-chat')));
  });

  // 3. Renderizar Sub-tab Retos (Challenges)
  const chalEl = document.getElementById('challengesContainer');
  chalEl.innerHTML = state.challenges
    .map((ch) => {
      const pct = Math.min(100, Math.round((ch.current / ch.target) * 100));
      return `
      <article class="product-card">
        <span class="product-badge">🏆 ${ch.reward}</span>
        <h3>${ch.title}</h3>
        <p style="font-size:0.8rem; color:var(--brown-soft);">${ch.subtitle}</p>
        <div style="background:var(--brown-tint); padding:10px; border-radius:10px;">
          <div style="display:flex; justify-content:space-between; font-size:0.76rem; font-weight:800;">
            <span>Progreso: ${ch.current} / ${ch.target} ${ch.unit}</span>
            <span>${pct}%</span>
          </div>
          <div class="fund-progress-bar" style="background:rgba(73,53,28,0.15);">
            <div class="fund-progress-fill" style="width:${pct}%; background:var(--green-dark);"></div>
          </div>
        </div>
        <button type="button" class="primary-btn ${ch.joined ? 'registered' : ''}" data-join-chal="${ch.id}">
          ${ch.joined ? '✓ Participando en este Reto' : 'Aceptar Reto Mensual'}
        </button>
      </article>
    `;
    })
    .join('');

  chalEl.querySelectorAll('[data-join-chal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ch = state.challenges.find((item) => item.id === btn.getAttribute('data-join-chal'));
      if (!ch) return;
      ch.joined = !ch.joined;
      saveState();
      renderGroupsAndEvents();
    });
  });
}

// =========================================================
// Mapa Interactivo de Costa Rica (Leaflet + GPS + Pines)
// =========================================================
function initCostaRicaMap() {
  const mapEl = document.getElementById('crMap');
  if (!mapEl || typeof L === 'undefined') return;

  if (!mapInstance) {
    mapInstance = L.map('crMap').setView([9.88, -84.22], 9);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap · EcoJuntos CR'
    }).addTo(mapInstance);
  } else {
    setTimeout(() => mapInstance.invalidateSize(), 150);
  }

  refreshMapMarkers();
}

function refreshMapMarkers() {
  if (!mapInstance || typeof L === 'undefined') return;
  mapMarkers.forEach((m) => m.remove());
  mapMarkers = [];

  state.campaigns.forEach((camp) => {
    const marker = L.marker([camp.lat, camp.lng]).addTo(mapInstance);
    marker.bindPopup(
      `<strong>${camp.title}</strong><br/>📍 ${camp.location}<br/>⏱️ ${camp.duration}<br/>👥 ${camp.volunteers} inscritos`
    );
    mapMarkers.push(marker);
  });
}

// =========================================================
// Cronómetro en Vivo (Tab Registrar estilo Strava)
// =========================================================
function formatTimer(sec) {
  const hrs = String(Math.floor(sec / 3600)).padStart(2, '0');
  const mins = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${hrs}:${mins}:${s}`;
}

function setupLiveRecorder() {
  const display = document.getElementById('liveTimerDisplay');
  const status = document.getElementById('liveTimerStatus');
  const btnToggle = document.getElementById('btnStartPauseTimer');
  const btnReset = document.getElementById('btnResetTimer');

  btnToggle.addEventListener('click', () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      btnToggle.textContent = '▶ Reanudar Jornada';
      status.textContent = 'Jornada en pausa · Lista para guardar';
    } else {
      timerInterval = setInterval(() => {
        timerSeconds += 1;
        display.textContent = formatTimer(timerSeconds);
      }, 1000);
      btnToggle.textContent = '⏸ Pausar';
      status.textContent = 'Grabando tiempo e impacto ambiental en vivo...';
    }
  });

  btnReset.addEventListener('click', () => {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = null;
    timerSeconds = 0;
    display.textContent = '00:00:00';
    btnToggle.textContent = '▶ Iniciar Jornada';
    status.textContent = 'Cronómetro reiniciado';
  });

  document.getElementById('btnKgMinus').addEventListener('click', () => {
    liveKg = Math.max(0.5, Math.round((liveKg - 0.5) * 10) / 10);
    document.getElementById('liveKgVal').textContent = liveKg;
  });
  document.getElementById('btnKgPlus').addEventListener('click', () => {
    liveKg = Math.round((liveKg + 0.5) * 10) / 10;
    document.getElementById('liveKgVal').textContent = liveKg;
  });

  document.getElementById('btnBottlesMinus').addEventListener('click', () => {
    liveBottles = Math.max(1, liveBottles - 5);
    document.getElementById('liveBottlesVal').textContent = liveBottles;
  });
  document.getElementById('btnBottlesPlus').addEventListener('click', () => {
    liveBottles += 5;
    document.getElementById('liveBottlesVal').textContent = liveBottles;
  });

  document.getElementById('logImpactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('inputActivityTitle').value.trim();
    const place = document.getElementById('inputActivityPlace').value.trim();
    const desc = document.getElementById('inputActivityDesc').value.trim();
    const fileInput = document.getElementById('inputActivityPhoto');

    const durationLabel =
      timerSeconds > 60
        ? `${Math.floor(timerSeconds / 60)}m ${timerSeconds % 60}s`
        : '2h 00m';

    const finishPublish = (photoDataUrl) => {
      state.feedPosts.unshift({
        id: `post-${Date.now()}`,
        user: state.profile.name,
        initials: state.profile.initials,
        timeAgo: `Justo ahora · ${place}`,
        title,
        desc,
        kg: liveKg,
        duration: durationLabel,
        bottles: liveBottles,
        photo: photoDataUrl || '',
        streakText: `¡${state.profile.name} sumó ${liveBottles} botellas al fondo de pulseras!`,
        tag: 'Micro-voluntariado Verificado',
        kudos: 1,
        liked: true,
        commentsList: []
      });

      state.globalKg = Math.round((state.globalKg + liveKg) * 10) / 10;
      state.globalBottles += liveBottles;
      state.userKg = Math.round((state.userKg + liveKg) * 10) / 10;
      state.userHours = Math.round((state.userHours + 2) * 10) / 10;
      state.userEvents += 1;

      // Actualizar progreso de retos activos
      state.challenges[0].current = Math.min(
        state.challenges[0].target,
        state.challenges[0].current + liveBottles
      );
      state.challenges[2].current = state.userHours;

      saveState();
      updateStatsAndProfileUI();
      renderFeed();
      renderGroupsAndEvents();
      switchTab('view-home');
      showToastDialog(
        '¡Jornada Publicada en el Feed! 🌱',
        `Se sumaron <strong>${liveKg} kg</strong> de residuos y <strong>${liveBottles} botellas plásticas</strong> a tu pasaporte ambiental.`
      );
    };

    if (fileInput.files && fileInput.files[0]) {
      const reader = new FileReader();
      reader.onload = () => finishPublish(reader.result);
      reader.readAsDataURL(fileInput.files[0]);
    } else {
      finishPublish('');
    }
  });
}

// =========================================================
// Chat Comunitario (Estilo Hostelworld con Filtro Provincial)
// =========================================================
function renderChatList() {
  const listEl = document.getElementById('chatRoomsList');
  const entries = Object.entries(state.chats).filter(([id, chat]) => {
    if (selectedChatProvince !== 'Todas' && chat.province !== selectedChatProvince) {
      return false;
    }
    if (chatOnlyMyThreads) {
      const camp = state.campaigns.find((c) => c.id === id);
      return camp ? camp.registered : true;
    }
    return true;
  });

  if (entries.length === 0) {
    listEl.innerHTML = `<div class="product-card" style="margin:0; text-align:center;">No hay cuadrillas en esta selección. Prueba mostrando todas las provincias.</div>`;
    return;
  }

  listEl.innerHTML = entries
    .map(
      ([id, chat]) => `
      <div class="chat-item" data-chat-room="${id}">
        <div class="city-finder-left">
          <div class="user-avatar" style="border-radius:50%; background:var(--green-dark);">🌿</div>
          <div>
            <strong style="font-size:0.88rem; display:block;">${chat.title}</strong>
            <span style="font-size:0.73rem; color:var(--green-dark); font-weight:700;">📍 ${chat.province || 'Costa Rica'}</span>
            <span style="font-size:0.75rem; color:var(--brown-soft); display:block;">${chat.lastMsg}</span>
          </div>
        </div>
        ${
          chat.unread > 0
            ? `<span style="background:var(--accent-flame); color:#fff; font-size:0.7rem; font-weight:800; padding:3px 8px; border-radius:999px;">${chat.unread}</span>`
            : `<span style="color:var(--brown-soft); font-weight:800;">›</span>`
        }
      </div>
    `
    )
    .join('');

  listEl.querySelectorAll('[data-chat-room]').forEach((row) => {
    row.addEventListener('click', () => openChatModal(row.getAttribute('data-chat-room')));
  });
}

function openChatModal(chatId) {
  const room = state.chats[chatId] || state.chats['camp-1'];
  activeChatId = state.chats[chatId] ? chatId : 'camp-1';
  room.unread = 0;
  saveState();
  renderChatList();

  document.getElementById('chatRoomTitle').textContent = room.title;
  document.getElementById('chatRoomSub').textContent = room.subtitle;

  const box = document.getElementById('chatMessagesContainer');
  box.innerHTML = room.messages
    .map(
      (m) => `
      <div class="msg-bubble ${m.me ? 'me' : 'other'}">
        <strong style="display:block; font-size:0.68rem; opacity:0.85; margin-bottom:2px;">${m.sender}</strong>
        <span>${m.text}</span>
      </div>
    `
    )
    .join('');

  const dialog = document.getElementById('chatRoomDialog');
  if (!dialog.open) dialog.showModal();
  box.scrollTop = box.scrollHeight;
}

function sendChatMessage(text) {
  const room = state.chats[activeChatId];
  if (!room || !text) return;

  room.messages.push({ sender: state.profile.name, text, me: true });
  room.lastMsg = `Tú: ${text}`;
  saveState();
  openChatModal(activeChatId);

  // Respuesta automática contextual del coordinador de la cuadrilla
  setTimeout(() => {
    const lower = text.toLowerCase();
    let reply = '¡Pura vida! Te esperamos en el punto de encuentro con los kits de guantes y bolsas listos 🌿';
    if (lower.includes('ride') || lower.includes('carro')) {
      reply = '¡Excelente! Compartir carro reduce la huella y nos ayuda a llegar todos juntos a tiempo 🚗🙌';
    } else if (lower.includes('guante') || lower.includes('bolsa')) {
      reply = '¡Buenísimo! Con ese aporte de guantes y bolsas cubrimos a los voluntarios nuevos de hoy 🧤♻️';
    } else if (lower.includes('punto')) {
      reply = 'Estaremos justo en la entrada principal con la bandera verde de EcoJuntos CR 📍';
    }
    room.messages.push({ sender: 'Coordinador EcoJuntos', text: reply, me: false });
    room.lastMsg = `Coordinador: ${reply}`;
    saveState();
    const dlg = document.getElementById('chatRoomDialog');
    if (dlg.open) openChatModal(activeChatId);
  }, 900);
}

// =========================================================
// Tienda de Pulseras (Checkout SINPE Móvil) & Certificado
// =========================================================
function renderBraceletShop() {
  const container = document.getElementById('braceletShopList');
  container.innerHTML = state.bracelets
    .map(
      (item) => `
      <article class="product-card">
        <span class="product-badge">♻️ ${item.origin}</span>
        <h3>${item.name}</h3>
        <p style="font-size:0.8rem; color:var(--brown-soft);">${item.impact}</p>
        <div class="product-price-row">
          <div>
            <span class="price-tag">₡${item.priceColones.toLocaleString('es-CR')}</span>
            <span style="display:block; font-size:0.7rem; color:var(--brown-soft);">${item.stock} en inventario</span>
          </div>
          <button type="button" class="primary-btn" style="width:auto; padding:9px 16px;" data-checkout-id="${item.id}" ${item.stock <= 0 ? 'disabled' : ''}>
            ${item.stock > 0 ? 'Comprar 📿' : 'Agotado'}
          </button>
        </div>
      </article>
    `
    )
    .join('');

  container.querySelectorAll('[data-checkout-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const prod = state.bracelets.find((b) => b.id === btn.getAttribute('data-checkout-id'));
      if (!prod) return;
      activeCheckoutProductId = prod.id;
      document.getElementById('checkoutProdName').textContent = `${prod.name} (₡${prod.priceColones.toLocaleString('es-CR')})`;
      document.getElementById('checkoutProdImpact').textContent = prod.impact;
      document.getElementById('checkoutQty').value = 1;
      document.getElementById('checkoutTotalColones').textContent = `₡${prod.priceColones.toLocaleString('es-CR')}`;
      document.getElementById('checkoutDialog').showModal();
    });
  });

  renderPurchasesList();
}

function renderPurchasesList() {
  const el = document.getElementById('myPurchasesContainer');
  if (!state.purchases || state.purchases.length === 0) {
    el.innerHTML = `<p style="font-size:0.8rem; color:var(--brown-soft);">Aún no tienes pulseras registradas.</p>`;
    return;
  }
  el.innerHTML = state.purchases
    .map(
      (p) => `
      <div class="chat-item" style="cursor:default;">
        <div>
          <strong style="font-size:0.86rem; display:block;">📿 ${p.itemName} (x${p.qty})</strong>
          <span style="font-size:0.74rem; color:var(--green-dark); font-weight:700;">${p.traceability}</span>
          <span style="font-size:0.72rem; color:var(--brown-soft); display:block;">Comprobante ${p.id} · ${p.date}</span>
        </div>
        <strong style="font-size:0.86rem;">₡${p.total.toLocaleString('es-CR')}</strong>
      </div>
    `
    )
    .join('');
}

function printOfficialCertificate() {
  const win = window.open('', '_blank', 'width=800,height=680');
  if (!win) {
    showToastDialog(
      'Certificado Oficial Generado 📄',
      `Voluntario: <strong>${state.profile.name}</strong><br/>Horas verificadas: <strong>${state.userHours} horas</strong><br/>Residuos retirados: <strong>${state.userKg.toFixed(1)} kg</strong> en ${state.userEvents} jornadas en Costa Rica.`
    );
    return;
  }
  win.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <title>Certificado EcoJuntos CR - ${state.profile.name}</title>
      <style>
        body { font-family: 'Helvetica Neue', Arial, sans-serif; background: #fbfaf8; color: #49351c; padding: 36px; text-align: center; }
        .cert { border: 6px double #344b32; border-radius: 20px; padding: 36px; max-width: 680px; margin: 0 auto; background: #fff; }
        .logo-cert { width: 92px; height: 92px; border-radius: 50%; object-fit: cover; border: 2px solid #344b32; margin-bottom: 10px; }
        h1 { color: #344b32; margin-bottom: 6px; }
        .metrics { display: flex; justify-content: space-around; margin: 24px 0; padding: 18px; background: #e8efe7; border-radius: 12px; }
      </style>
    </head>
    <body>
      <div class="cert">
        <img src="logo.jpg" alt="EcoJuntos Voluntariado CR" class="logo-cert" />
        <p style="font-weight:bold; letter-spacing:2px; color:#344b32; margin-top:0;">ECOJUNTOS COSTA RICA · CERTIFICACIÓN DE IMPACTO</p>
        <h1>Certificado de Voluntariado Ambiental</h1>
        <p>Se otorga el presente reconocimiento a:</p>
        <h2 style="font-size:28px; margin:12px 0;">${state.profile.name}</h2>
        <p>${state.profile.canton}</p>
        <div class="metrics">
          <div><strong>${state.userHours} Horas</strong><br/><small>Participación Verificada</small></div>
          <div><strong>${state.userKg.toFixed(1)} kg</strong><br/><small>Residuos Recolectados</small></div>
          <div><strong>${state.userEvents} Jornadas</strong><br/><small>Corta Duración CR</small></div>
        </div>
        <p style="font-size:13px; color:#6e5332;">Válido para respaldar horas de Trabajo Comunal, Servicio Comunal Estudiantil y Programas de Responsabilidad Social / Bandera Azul Ecológica.</p>
        <p style="margin-top:20px; font-weight:bold;">Código de Verificación: ECOJUNTOS-CR-2026-${state.profile.initials}</p>
      </div>
      <script>window.onload = () => window.print();</script>
    </body>
    </html>
  `);
  win.document.close();
}

// =========================================================
// Panel Administrativo / Organizaciones Ambientales
// =========================================================
function renderAdminDashboard() {
  const tbody = document.getElementById('adminCampaignsTableBody');
  if (!tbody) return;

  const totalSignups = state.campaigns.reduce((acc, c) => acc + c.volunteers, 0);
  const totalSalesColones = (state.purchases || []).reduce((acc, p) => acc + p.total, 245500);

  document.getElementById('adminKpiCampaigns').textContent = state.campaigns.length;
  document.getElementById('adminKpiSignups').textContent = totalSignups;
  document.getElementById('adminKpiBottles').textContent = `${state.globalBottles.toLocaleString('es-CR')} uds`;
  document.getElementById('adminKpiFunds').textContent = `₡${totalSalesColones.toLocaleString('es-CR')}`;
  document.getElementById('adminKpiKitsSummary').textContent = `${state.glovesFunded} guantes · ${state.bagsFunded} bolsas`;

  tbody.innerHTML = state.campaigns
    .map(
      (c) => `
      <tr>
        <th>${c.title}</th>
        <td>📍 ${c.location} (${c.province || 'CR'})</td>
        <td>🗓️ ${c.dateLabel}<br/><small>${c.duration}</small></td>
        <td><strong>${c.volunteers}</strong> inscritos</td>
        <td>♻️ ${c.goalBottles}</td>
        <td>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="action-link-btn" data-admin-close-act="${c.id}">
              ✓ Cerrar Acta (+15 kg)
            </button>
            <button type="button" class="secondary-btn" style="padding:5px 10px; font-size:0.75rem;" data-admin-qr="${c.id}">
              🎟️ Ver QR
            </button>
          </div>
        </td>
      </tr>
    `
    )
    .join('');

  tbody.querySelectorAll('[data-admin-close-act]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const camp = state.campaigns.find((item) => item.id === btn.getAttribute('data-admin-close-act'));
      if (!camp) return;
      state.globalKg = Math.round((state.globalKg + 15.5) * 10) / 10;
      state.globalBottles += 110;
      state.feedPosts.unshift({
        id: `post-${Date.now()}`,
        user: `Acta Oficial · ${camp.club.split('·')[0].trim()}`,
        initials: 'CR',
        timeAgo: `Cierre Administrativo · ${camp.location}`,
        title: `Acta Verificada: ${camp.title}`,
        desc: `La organización validó la asistencia de ${camp.volunteers} voluntarios. Se retiraron 15.5 kg de residuos y 110 botellas PET ingresaron a acopio para pulseras.`,
        kg: 15.5,
        duration: camp.duration.split('(')[0].trim(),
        bottles: 110,
        photo: camp.image,
        streakText: '¡Jornada certificada en la base de datos nacional de EcoJuntos CR!',
        tag: 'Acta Oficial Organización',
        kudos: 12,
        liked: true,
        commentsList: []
      });
      saveState();
      updateStatsAndProfileUI();
      renderFeed();
      renderAdminDashboard();
      showToastDialog(
        '¡Acta de Jornada Registrada! 🏛️',
        `Se certificaron <strong>+15.5 kg</strong> y <strong>+110 botellas plásticas</strong> de "${camp.title}" en la base de datos nacional.`
      );
    });
  });

  tbody.querySelectorAll('[data-admin-qr]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const camp = state.campaigns.find((item) => item.id === btn.getAttribute('data-admin-qr'));
      if (camp) openQrPassModal(camp);
    });
  });
}

function exportDatabaseCsv() {
  const rows = [
    ['ID', 'Campana', 'Provincia', 'Ubicacion', 'Fecha', 'Duracion', 'Voluntarios_Inscritos', 'Meta_Circular']
  ];
  state.campaigns.forEach((c) => {
    rows.push([
      c.id,
      `"${c.title.replace(/"/g, '""')}"`,
      c.province || 'Costa Rica',
      `"${c.location.replace(/"/g, '""')}"`,
      c.dateLabel,
      `"${c.duration}"`,
      c.volunteers,
      `"${c.goalBottles}"`
    ]);
  });
  const csvContent = rows.map((r) => r.join(',')).join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'ecojuntos_cr_base_datos_impacto.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// =========================================================
// Navegación General y Eventos DOM
// =========================================================
function switchTab(tabId) {
  document.querySelectorAll('.tab-view').forEach((view) => {
    view.classList.toggle('active', view.id === tabId);
  });
  document.querySelectorAll('.nav-item, .top-nav-link').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
  });
  if (tabId === 'view-map') {
    initCostaRicaMap();
  }
  if (tabId === 'view-admin') {
    renderAdminDashboard();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  UserInvalidFallback.init(document);
  setupDialogFallbacks();
  renderWeekStreak();
  updateStatsAndProfileUI();
  renderFeed();
  renderGroupsAndEvents();
  renderChatList();
  renderBraceletShop();
  renderAdminDashboard();
  setupLiveRecorder();

  // Navegación superior (Web) e inferior (Móvil)
  document.querySelectorAll('.nav-item, .top-nav-link').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
  });

  document.querySelectorAll('[data-tab-jump]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab-jump')));
  });

  // Sub-tabs en Grupos (Retos / Clubes / Jornadas)
  document.querySelectorAll('.sub-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.sub-tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.getAttribute('data-subtab');
      document.querySelectorAll('.subtab-panel').forEach((panel) => {
        panel.classList.toggle('active', panel.id === `subtab-${target}`);
      });
    });
  });

  // Buscador global en vivo
  const searchDrawer = document.getElementById('searchDrawer');
  const searchInput = document.getElementById('globalSearchInput');
  document.getElementById('btnToggleSearch').addEventListener('click', () => {
    searchDrawer.classList.toggle('open');
    if (searchDrawer.classList.contains('open')) searchInput.focus();
  });
  searchInput.addEventListener('input', () => {
    searchQuery = searchInput.value;
    renderFeed();
    renderGroupsAndEvents();
  });
  document.getElementById('btnClearSearch').addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    renderFeed();
    renderGroupsAndEvents();
    searchDrawer.classList.remove('open');
  });

  // Filtros del mapa
  document.querySelectorAll('.filter-chips .chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chips .chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      activeMapFilter = chip.getAttribute('data-filter');
      renderGroupsAndEvents();
    });
  });

  // Botón GPS en el mapa
  document.getElementById('btnLocateMe').addEventListener('click', () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          if (mapInstance) {
            mapInstance.setView([pos.coords.latitude, pos.coords.longitude], 13);
          }
        },
        () => {
          if (mapInstance) mapInstance.setView([9.9361, -84.1046], 13);
        }
      );
    }
  });

  // Crear nueva campaña ambiental
  const openCreateCamp = () => document.getElementById('createCampaignDialog').showModal();
  document.getElementById('btnOpenCreateCampaign').addEventListener('click', openCreateCamp);
  document.getElementById('btnCreateFromMap').addEventListener('click', openCreateCamp);
  document.getElementById('btnNewEventFromGroups').addEventListener('click', openCreateCamp);

  document.getElementById('createCampaignForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('campTitleInput').value.trim();
    const location = document.getElementById('campLocationInput').value.trim();
    const province = document.getElementById('campProvinceSelect').value;
    const dateVal = document.getElementById('campDateInput').value;
    const duration = document.getElementById('campDurationSelect').value;
    const category = document.getElementById('campCategorySelect').value;
    const goal = document.getElementById('campGoalInput').value;

    const coordsByProvince = {
      'San José': [9.935, -84.085],
      Alajuela: [10.016, -84.211],
      Cartago: [9.864, -83.919],
      Heredia: [9.998, -84.116],
      Puntarenas: [9.976, -84.838],
      Guanacaste: [10.634, -85.44],
      Limón: [9.99, -83.035]
    };
    const [lat, lng] = coordsByProvince[province] || [9.935, -84.085];
    const id = `camp-${Date.now()}`;
    const dayNum = dateVal ? dateVal.split('-')[2] : '28';

    const newCamp = {
      id,
      month: 'NOV',
      day: dayNum,
      dow: 'SÁB',
      dateIso: dateVal,
      dateLabel: `Nov ${dayNum}, 2026 · 8:00 AM`,
      title,
      shortTitle: title.toUpperCase().slice(0, 18),
      location,
      province,
      club: `Organizado por ${state.profile.name}`,
      duration,
      category,
      isShort: true,
      lat: lat + (Math.random() - 0.5) * 0.02,
      lng: lng + (Math.random() - 0.5) * 0.02,
      volunteers: 1,
      registered: true,
      userContribution: 3000,
      goalBottles: `Meta: ${goal} botellas para pulseras`,
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=900&q=80'
    };

    // Cobro fijo de ₡3.000 por creación de evento
    const creationFee = 3000;
    state.glovesFunded += 6;
    state.bagsFunded += 18;
    state.kitsProgress = Math.min(100, state.kitsProgress + 3);
    state.purchases.unshift({
      id: `EVENTO-${Math.floor(1000 + Math.random() * 9000)}`,
      itemName: `Creación de Jornada: ${title}`,
      qty: 1,
      total: creationFee,
      date: 'Hoy',
      traceability: 'Tarifa de publicación (₡3.000) · Financió kit inicial de 6 guantes y 18 bolsas'
    });

    state.campaigns.unshift(newCamp);
    state.chats[id] = {
      title: `${title} (Nov ${dayNum})`,
      province,
      subtitle: `1 voluntario confirmado · ${province}`,
      lastMsg: 'Cuadrilla recién creada · ¡Invita a tus amigos!',
      unread: 0,
      messages: [
        { sender: state.profile.name, text: `¡Hola! Acabo de crear la jornada "${title}" en ${location} (Kit inicial de ₡3.000 activado).`, me: true }
      ]
    };

    saveState();
    updateStatsAndProfileUI();
    renderGroupsAndEvents();
    renderChatList();
    renderBraceletShop();
    renderAdminDashboard();
    refreshMapMarkers();
    document.getElementById('createCampaignDialog').close();
    e.target.reset();
    openQrPassModal(newCamp);
  });

  // Inscripción de Voluntario con Aporte Voluntario > ₡0
  const volContribInput = document.getElementById('volContributionInput');
  document.querySelectorAll('[data-preset-colones]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const val = Number(chip.getAttribute('data-preset-colones'));
      volContribInput.value = val;
      document.querySelectorAll('[data-preset-colones]').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      updateVolContributionPreview(val);
    });
  });

  volContribInput.addEventListener('input', () => {
    document.querySelectorAll('[data-preset-colones]').forEach((c) => {
      c.classList.toggle('active', c.getAttribute('data-preset-colones') === volContribInput.value);
    });
    updateVolContributionPreview(volContribInput.value);
  });

  document.getElementById('volunteerSignupForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const amount = Math.floor(Number(volContribInput.value) || 0);
    if (amount <= 0) {
      volContribInput.focus();
      return;
    }

    const camp = state.campaigns.find((c) => c.id === activeSignupCampaignId);
    if (!camp) return;

    const glovesAdded = Math.max(1, Math.round(amount / 500));
    const bagsAdded = Math.max(2, Math.round(amount / 160));

    camp.registered = true;
    camp.volunteers += 1;
    camp.userContribution = amount;
    state.globalVolunteers += 1;
    state.glovesFunded += glovesAdded;
    state.bagsFunded += bagsAdded;
    state.kitsProgress = Math.min(100, state.kitsProgress + 2);

    state.purchases.unshift({
      id: `APORTE-${Math.floor(1000 + Math.random() * 9000)}`,
      itemName: `Inscripción Voluntaria: ${camp.title}`,
      qty: 1,
      total: amount,
      date: 'Hoy',
      traceability: `Aporte voluntario (> ₡0) · Financió ${glovesAdded} guantes y ${bagsAdded} bolsas`
    });

    saveState();
    updateStatsAndProfileUI();
    renderGroupsAndEvents();
    renderBraceletShop();
    renderAdminDashboard();
    document.getElementById('volunteerSignupDialog').close();
    openQrPassModal(camp);
  });

  // Botones dentro del modal de Pase QR
  document.getElementById('btnDownloadIcs').addEventListener('click', () => {
    const camp = state.campaigns.find((c) => c.id === activeQrCampaignId);
    if (camp) downloadIcsForCampaign(camp);
  });

  document.getElementById('btnCancelRegistration').addEventListener('click', () => {
    const camp = state.campaigns.find((c) => c.id === activeQrCampaignId);
    if (camp && camp.registered) {
      camp.registered = false;
      camp.volunteers = Math.max(0, camp.volunteers - 1);
      state.globalVolunteers = Math.max(1, state.globalVolunteers - 1);
      saveState();
      updateStatsAndProfileUI();
      renderGroupsAndEvents();
    }
    document.getElementById('qrPassDialog').close();
  });

  // Chat: Filtro Mis Cuadrillas y Provincias
  const btnMyThreads = document.getElementById('btnFilterMyThreads');
  btnMyThreads.addEventListener('click', () => {
    chatOnlyMyThreads = !chatOnlyMyThreads;
    btnMyThreads.classList.toggle('active', chatOnlyMyThreads);
    renderChatList();
  });

  document.getElementById('btnFindCanton').addEventListener('click', () => {
    const provinces = ['Todas', 'San José', 'Alajuela', 'Cartago', 'Heredia', 'Guanacaste', 'Puntarenas', 'Limón'];
    const box = document.getElementById('provinceListButtons');
    box.innerHTML = provinces
      .map(
        (prov) => `
        <button type="button" class="primary-btn" style="background:${selectedChatProvince === prov ? 'var(--green-dark)' : 'var(--brown-tint)'}; color:${selectedChatProvince === prov ? 'var(--bg-cream)' : 'var(--brown-dark)'};" data-select-prov="${prov}">
          📍 ${prov === 'Todas' ? 'Todas las provincias de Costa Rica' : prov}
        </button>
      `
      )
      .join('');

    box.querySelectorAll('[data-select-prov]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedChatProvince = btn.getAttribute('data-select-prov');
        document.getElementById('selectedProvinceLabel').textContent = `Provincia seleccionada: ${selectedChatProvince}`;
        renderChatList();
        document.getElementById('provinceDialog').close();
      });
    });

    document.getElementById('provinceDialog').showModal();
  });

  document.getElementById('chatSendForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('chatMessageInput');
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    sendChatMessage(text);
  });

  document.querySelectorAll('[data-quick-msg]').forEach((chip) => {
    chip.addEventListener('click', () => {
      sendChatMessage(chip.getAttribute('data-quick-msg'));
    });
  });

  // Checkout de Pulseras (Economía Circular)
  const qtyInput = document.getElementById('checkoutQty');
  qtyInput.addEventListener('input', () => {
    const prod = state.bracelets.find((b) => b.id === activeCheckoutProductId);
    if (!prod) return;
    const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
    document.getElementById('checkoutTotalColones').textContent = `₡${(prod.priceColones * qty).toLocaleString('es-CR')}`;
  });

  document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const prod = state.bracelets.find((b) => b.id === activeCheckoutProductId);
    if (!prod) return;
    const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
    const total = prod.priceColones * qty;

    prod.stock = Math.max(0, prod.stock - qty);
    state.kitsProgress = Math.min(100, state.kitsProgress + qty * 4);
    state.glovesFunded += prod.glovesPerUnit * qty;
    state.bagsFunded += prod.bagsPerUnit * qty;

    const recId = `SINPE-${Math.floor(1000 + Math.random() * 9000)}`;
    state.purchases.unshift({
      id: recId,
      itemName: prod.name,
      qty,
      total,
      date: 'Hoy',
      traceability: `${prod.origin} · Financió ${prod.glovesPerUnit * qty} guantes y ${prod.bagsPerUnit * qty} bolsas`
    });

    saveState();
    updateStatsAndProfileUI();
    renderBraceletShop();
    document.getElementById('checkoutDialog').close();
    showToastDialog(
      '¡Compra Circular Confirmada! ♻️📿',
      `Comprobante <strong>${recId}</strong> por <strong>₡${total.toLocaleString('es-CR')}</strong>.<br/>Tu compra acaba de financiar <strong>${prod.glovesPerUnit * qty} pares de guantes</strong> y <strong>${prod.bagsPerUnit * qty} bolsas</strong> para las próximas jornadas de EcoJuntos CR.`
    );
  });

  // Editar Perfil y Certificado
  document.getElementById('btnEditProfile').addEventListener('click', () => {
    document.getElementById('profNameInput').value = state.profile.name;
    document.getElementById('profEmailInput').value = state.profile.email;
    document.getElementById('profCantonInput').value = state.profile.canton;
    document.getElementById('profileDialog').showModal();
  });

  document.getElementById('profileEditForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('profNameInput').value.trim();
    const email = document.getElementById('profEmailInput').value.trim();
    const canton = document.getElementById('profCantonInput').value.trim();
    const parts = name.split(' ').filter(Boolean);
    const initials = parts.length >= 2 ? (parts[0][0] + parts[1][0]).toUpperCase() : name.slice(0, 2).toUpperCase();

    state.profile = { name, email, canton, initials };
    saveState();
    updateStatsAndProfileUI();
    document.getElementById('profileDialog').close();
  });

  document.getElementById('btnPrintCert').addEventListener('click', printOfficialCertificate);

  // Botones rápidos de cabecera y Panel Admin
  document.getElementById('btnQuickChat').addEventListener('click', () => switchTab('view-chat'));
  document.getElementById('btnOpenCircularInfo').addEventListener('click', () => switchTab('view-home'));

  document.getElementById('btnExportCsv').addEventListener('click', exportDatabaseCsv);
  document.getElementById('btnAdminNewCamp').addEventListener('click', () => {
    document.getElementById('createCampaignDialog').showModal();
  });

  document.getElementById('btnAdminProduceBatch').addEventListener('click', () => {
    state.globalBottles = Math.max(0, state.globalBottles - 200);
    state.bracelets.forEach((b) => {
      b.stock += 8;
    });
    saveState();
    updateStatsAndProfileUI();
    renderBraceletShop();
    renderAdminDashboard();
    showToastDialog(
      '¡Lote de Pulseras Producido! 🏭📿',
      'Se procesaron <strong>200 botellas PET</strong> del centro de acopio y se agregaron <strong>+24 pulseras recicladas</strong> al inventario de la Tienda Circular.'
    );
  });

  document.getElementById('btnAdminDispatchKits').addEventListener('click', () => {
    state.glovesFunded += 20;
    state.bagsFunded += 50;
    state.kitsProgress = Math.min(100, state.kitsProgress + 5);
    saveState();
    updateStatsAndProfileUI();
    renderAdminDashboard();
    showToastDialog(
      '¡Kits de Limpieza Despachados! 🧤📦',
      'Se enviaron <strong>+20 pares de guantes reutilizables</strong> y <strong>+50 bolsas biodegradables</strong> a los coordinadores de las jornadas de este fin de semana.'
    );
  });

  document.getElementById('btnNotifs').addEventListener('click', () => {
    document.getElementById('notifCount').style.display = 'none';
    showToastDialog(
      'Centro de Notificaciones 🔔',
      '• <strong>Recordatorio:</strong> Tienes inscripción activa en Parque La Sabana (Sábado 9:00 AM).<br/>• <strong>Economía Circular:</strong> El fondo de guantes y bolsas llegó al ' +
        state.kitsProgress +
        '% de la meta mensual.'
    );
  });

  document.getElementById('btnShareStreak').addEventListener('click', async () => {
    const shareText = `🌱 Llevo ${state.streakWeeks} semanas de racha en EcoJuntos CR: ${state.userKg.toFixed(1)} kg de residuos retirados en jornadas cortas.`;
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(shareText).catch(() => {});
    }
    showToastDialog(
      '¡Resumen Copiado al Portapapeles! 📤',
      `Listo para pegar en WhatsApp o Instagram:<br/><br/><em>"${shareText}"</em>`
    );
  });

  // Service Worker PWA con actualización inmediata
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .register('./sw.js')
      .then((reg) => reg.update())
      .catch(() => {});
  }
});
