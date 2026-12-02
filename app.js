/* ==========================================================================
   1. CONFIGURAÇÕES DE TEMAS & DADOS INICIAIS (AUTOCONTIDO + SUPORTE A users.json)
   ========================================================================== */
const THEMES = [
  { id: "dark-oled", label: "🌑 Escuro 1: Palco OLED" },
  { id: "dark-slate", label: "🎛️ Escuro 2: Grafite Estúdio" },
  { id: "dark-midnight", label: "🌌 Escuro 3: Noite Profunda" },
  { id: "dark-contrast", label: "⚡ Escuro 4: Carbono Contraste" },
  { id: "light", label: "☀️ Claro: Clean Day" },
  { id: "olive", label: "🌿 Verde Oliva: Worship" },
  { id: "blue", label: "🌊 Azul: Royal Ocean" },
];

const ROLES_LIST = [
  "Ministro / Vocal",
  "Back Vocal",
  "Violão",
  "Guitarra",
  "Baixo",
  "Bateria",
  "Teclado",
];

const USERS_JSON_URL = "./users.json";
const STORAGE_KEY = "louvorflow_v3_state";
const SESSION_STORAGE_KEY = "louvorflow_session_v3";

const INITIAL_DATA = {
  theme: "dark-oled",
  currentUserId: null,
  users: [
    {
      id: "u1",
      name: "Pr. Lucas Almeida",
      email: "admin@igreja.com",
      password: "123",
      role: "admin",
      active: true,
      functions: ["Ministro / Vocal", "Violão"],
      daysSinceLastService: 14,
    },
    {
      id: "u2",
      name: "Mariana Costa",
      email: "mariana@igreja.com",
      password: "123",
      role: "ministro",
      active: true,
      functions: ["Ministro / Vocal", "Teclado"],
      daysSinceLastService: 7,
    },
    {
      id: "u3",
      name: "Gabriel Santos",
      email: "gabriel@igreja.com",
      password: "123",
      role: "musico",
      active: true,
      functions: ["Violão", "Guitarra"],
      daysSinceLastService: 21,
    },
    {
      id: "u4",
      name: "Rafael Mendes",
      email: "rafael@igreja.com",
      password: "123",
      role: "musico",
      active: true,
      functions: ["Baixo"],
      daysSinceLastService: 28,
    },
    {
      id: "u5",
      name: "Camila Rocha",
      email: "camila@igreja.com",
      password: "123",
      role: "musico",
      active: true,
      functions: ["Back Vocal"],
      daysSinceLastService: 14,
    },
    {
      id: "u6",
      name: "Thiago Oliveira",
      email: "thiago@igreja.com",
      password: "123",
      role: "musico",
      active: true,
      functions: ["Bateria"],
      daysSinceLastService: 35,
    },
    {
      id: "u7",
      name: "Ana Beatriz",
      email: "ana@igreja.com",
      password: "123",
      role: "musico",
      active: true,
      functions: ["Back Vocal", "Teclado"],
      daysSinceLastService: 7,
    },
  ],
  songs: [
    {
      id: "s1",
      title: "Bondade de Deus",
      artist: "Isaías Saad",
      defaultKey: "G",
      bpm: 63,
      durationMin: 6,
      lastSung: "18/10/2026",
      timesThisYear: 8,
      lastMinister: "Mariana Costa",
      arrangements: {
        violao: {
          note: "Capotraste na 2ª casa opcional (shapes de F) ou aberto em G. Dedilhado suave na 1ª estrofe.",
          content: `[Intro]
G   G4   G   G4

[Verso 1]
G              G4           G
Te amo, Deus, Tua graça nunca falha
D/F#   Em7          C9          D
Todos os dias eu estou em Tuas mãos
         Em7          C9
Desde o momento em que acordo
     G     D/F#  Em7
Até o eu me deitar
C9            D          G
Eu cantarei da bondade de Deus

[Refrão]
C9                     G
Em toda a minha vida tens sido tão bom
C9                     G          D
Em toda a minha vida tens sido tão bom
C9                     G      D/F#  Em7
Com todo o fôlego que tenho em mim
C9            D          G
Eu cantarei da bondade de Deus`,
        },
        baixo: {
          note: "Entra apenas no 1º Refrão em notas longas (semibreves). Cresce na Ponte.",
          content: `[Intro & Verso 1]
(Tacet - Aguardar entrada no Refrão)

[Refrão 1]
| C . . . | G . . . |
| C . . . | G . D . |
| C . . . | G D/F# Em |
| C . D . | G . . . |

[Ponte - Crescendo]
| G/B . C . | D . Em . |
| G/B . C . | D . . .  | (Marcar colcheias no 2º ciclo)`,
        },
        back: {
          note: "1ª estrofe só voz principal. Entrar em uníssono no 1º Refrão e abrir 3ª acima no 2º Refrão.",
          content: `[Verso 1 - Solo Ministro]
Te amo, Deus, Tua graça nunca falha
Todos os dias eu estou em Tuas mãos...

[Refrão - Todos / Abertura de Vozes]
(Voz 1: Melodia | Voz 2: Terça acima em "tão bom")
Em toda a minha vida tens sido tão bom
Em toda a minha vida tens sido tão bom
Com todo o fôlego que tenho em mim
Eu cantarei da bondade de Deus

[Ponte - Dinâmica Forte]
Tua bondade me seguirá, me seguirá, Senhor!`,
        },
        geral: {
          note: "Estrutura: Intro -> V1 -> R1 -> V2 -> R2 -> Ponte (3x) -> Refrão Final -> Outro.",
          content: `BPM: 63 | Compasso: 4/4 | Duração: ~6 min
Intro: Piano + Pad suave
Verso 1: Voz + Piano/Violão
Refrão 1: Entra Baixo e Bateria leve (sidestick)
Ponte: Crescente gradual até explosão no 3º giro`,
        },
      },
    },
    {
      id: "s2",
      title: "Lugar Secreto",
      artist: "Gabriela Rocha",
      defaultKey: "Am",
      bpm: 68,
      durationMin: 6,
      lastSung: "04/10/2026",
      timesThisYear: 6,
      lastMinister: "Pr. Lucas Almeida",
      arrangements: {
        violao: {
          note: "Batida marcada com dinâmica crescente no pré-refrão.",
          content: `[Intro]
F   C   Am   G

[Verso]
F                  C
Tu és tudo o que eu mais quero
Am                 G
O meu fôlego, Tu és
F                  C
Em Teus braços é o meu lugar
Am                 G
Estou aqui, estou aqui

[Refrão]
F              C
Espírito, Espírito
Am             G
Que aquece o meu coração`,
        },
        baixo: {
          note: "Progressão constante F - C - Am - G. Atenção às viradas antes do refrão.",
          content: `[Base Principal]
| F . . . | C . . . | Am . . . | G . . . |

[Pré-Refrão]
Subir oitava no G antes de cair no F do Refrão.`,
        },
        back: {
          note: "Fazer resposta no 'Estou aqui' e sustentar 'Ohhh' na ponte.",
          content: `[Verso]
Tu és tudo o que eu mais quero (Back: Tudo o que eu quero)
O meu fôlego, Tu és
Em Teus braços é o meu lugar
Estou aqui, estou aqui

[Refrão]
Espírito, Espírito
Que aquece o meu coração`,
        },
        geral: {
          note: "Manter clima de adoração contínua; preparar transição para próxima música.",
          content: `BPM: 68 | Compasso: 4/4
Progressão única: F - C - Am - G
Atenção: Ministro pode repetir o refrão espontaneamente.`,
        },
      },
    },
    {
      id: "s3",
      title: "A Casa É Sua",
      artist: "Casa Worship",
      defaultKey: "D",
      bpm: 72,
      durationMin: 7,
      lastSung: "15/09/2026",
      timesThisYear: 5,
      lastMinister: "Mariana Costa",
      arrangements: {
        violao: {
          note: "Acordes abertos deixando soar as cordas soltas.",
          content: `[Intro]
D   G   Bm   A

[Verso]
D
Você é bem-vindo aqui
G
A casa é Sua, pode entrar
Bm                    A
Me esvazio de mim, me esvazio de mim

[Refrão]
D
Sopra o Teu vento aqui
G
Toma o Teu trono, vem reinar`,
        },
        baixo: {
          note: "Groove firme no bumbo em D - G - Bm - A.",
          content: `[Ciclo Completo]
| D . . . | G . . . | Bm . . . | A . . . |`,
        },
        back: {
          note: "Harmonia aberta no refrão; atenção ao corte seco antes da ponte.",
          content: `[Verso]
Você é bem-vindo aqui
A casa é Sua, pode entrar
Me esvazio de mim, me esvazio de mim

[Refrão]
Sopra o Teu vento aqui
Toma o Teu trono, vem reinar`,
        },
        geral: {
          note: "Música de abertura/acolhimento do culto.",
          content: `BPM: 72 | Tom: D
Break da banda no último verso antes do refrão final.`,
        },
      },
    },
    {
      id: "s4",
      title: "Santo Pra Sempre",
      artist: "Gabriel Guedes",
      defaultKey: "G",
      bpm: 70,
      durationMin: 6,
      lastSung: "22/08/2026",
      timesThisYear: 4,
      lastMinister: "Pr. Lucas Almeida",
      arrangements: {
        violao: {
          note: "Atenção à passagem C - D - Em - Bm no refrão.",
          content: `[Verso]
G              C9          G
As muitas gerações rendidas em louvor
Em7            D           C9
Cantando ao Cordeiro uma canção

[Refrão]
C9        D        Em7       Bm7
Teu nome é o mais alto, Teu nome é o maior
C9        D        Em7
Teu nome é sobre todos`,
        },
        baixo: {
          note: "Notas graves sustentadas; oitavar na segunda metade do refrão.",
          content: `[Refrão]
| C . D . | Em . Bm . |
| C . D . | Em . . .  |`,
        },
        back: {
          note: "Coro forte em 'Santo, Santo, Santo'.",
          content: `[Refrão]
Teu nome é o mais alto, Teu nome é o maior
Teu nome é sobre todos
Céus e terra cantam: Santo!`,
        },
        geral: {
          note: "Ideal para momento de clímax da adoração.",
          content: `BPM: 70 | Tom: G | Duração: ~6 min`,
        },
      },
    },
  ],
  cultos: [
    {
      id: "c1",
      title: "Culto de Celebração — Domingo Noite",
      date: "06/12/2026",
      soundcheck: "16:30",
      rehearsalTime: "17:15",
      serviceTime: "19:00",
      notice: "Pessoal, chegaremos pontualmente às 16h30 para passar 'Santo Pra Sempre' com calma.",
      setlistSongIds: ["s3", "s1", "s4", "s2"],
      scale: {
        "Ministro / Vocal": [{ userId: "u2", status: "accepted", reason: "" }],
        "Back Vocal": [
          { userId: "u5", status: "pending", reason: "" },
          { userId: "u7", status: "accepted", reason: "" },
        ],
        Violão: [{ userId: "u3", status: "pending", reason: "" }],
        Baixo: [{ userId: "u4", status: "pending", reason: "" }],
        Bateria: [{ userId: "u6", status: "accepted", reason: "" }],
        Guitarra: [],
        Teclado: [{ userId: "u7", status: "pending", reason: "" }],
      },
    },
    {
      id: "c2",
      title: "Culto de Oração e Ensino — Quinta",
      date: "10/12/2026",
      soundcheck: "18:15",
      rehearsalTime: "18:40",
      serviceTime: "19:30",
      notice: "Formação mais acústica e intimista.",
      setlistSongIds: ["s1", "s2"],
      scale: {
        "Ministro / Vocal": [{ userId: "u1", status: "accepted", reason: "" }],
        "Back Vocal": [{ userId: "u5", status: "pending", reason: "" }],
        Violão: [{ userId: "u3", status: "pending", reason: "" }],
        Baixo: [],
        Bateria: [],
        Guitarra: [],
        Teclado: [],
      },
    },
  ],
  studiedSongsByUser: {
    u3: ["s3"],
  },
};

/* ==========================================================================
   2. ESTADO GLOBAL, SESSÃO E BANCO users.json
   ========================================================================== */
let state = loadState();
let activeCultoId = state.cultos[0]?.id || "c1";
let activeSongId = null;
let activeRoleTab = "violao";
let transposeSteps = 0;
let chordFontSize = 15;
let autoScrollTimer = null;
let modalTargetRole = null;

function cloneInitial() {
  return JSON.parse(JSON.stringify(INITIAL_DATA));
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && Array.isArray(parsed.cultos) && Array.isArray(parsed.songs)) {
        const base = cloneInitial();
        return {
          ...base,
          ...parsed,
          users: Array.isArray(parsed.users) && parsed.users.length > 0 ? parsed.users : base.users,
          songs: parsed.songs.length > 0 ? parsed.songs : base.songs,
          cultos: parsed.cultos.length > 0 ? parsed.cultos : base.cultos,
          studiedSongsByUser: parsed.studiedSongsByUser || base.studiedSongsByUser,
        };
      }
    }
  } catch (e) {
    console.warn("Erro ao carregar estado:", e);
  }
  return cloneInitial();
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Erro ao salvar estado:", e);
  }
}

async function loadUsersDatabase() {
  try {
    const res = await fetch(USERS_JSON_URL, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      const fileUsers = Array.isArray(data.users) ? data.users : [];
      if (fileUsers.length > 0) {
        const savedUsers = Array.isArray(state.users) ? state.users : [];
        const extraUsers = savedUsers.filter(
          (su) =>
            !fileUsers.some(
              (fu) =>
                fu.id === su.id ||
                String(fu.email || "").toLowerCase() === String(su.email || "").toLowerCase()
            )
        );
        state.users = [...fileUsers, ...extraUsers];
        saveState();
      }
    }
  } catch (_) {
    // Em file:// ou offline, mantém INITIAL_DATA.users / localStorage
  }
}

function createSession(user) {
  const session = {
    userId: user.id,
    email: user.email,
    role: user.role,
    loggedAt: new Date().toISOString(),
    expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000,
  };
  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  state.currentUserId = user.id;
  saveState();
}

function clearSession() {
  localStorage.removeItem(SESSION_STORAGE_KEY);
  state.currentUserId = null;
  saveState();
}

function validateSession() {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) {
      state.currentUserId = null;
      return null;
    }
    const session = JSON.parse(raw);
    if (!session || !session.userId || Date.now() > Number(session.expiresAt)) {
      clearSession();
      return null;
    }
    const validUser = (state.users || []).find(
      (u) => u.id === session.userId && u.active !== false
    );
    if (!validUser) {
      clearSession();
      return null;
    }
    state.currentUserId = validUser.id;
    return validUser;
  } catch (_) {
    clearSession();
    return null;
  }
}

function getCurrentUser() {
  if (!state.currentUserId) return null;
  return (state.users || []).find((u) => u.id === state.currentUserId && u.active !== false) || null;
}

function getActiveCulto() {
  return (state.cultos || []).find((c) => c.id === activeCultoId) || state.cultos[0];
}

function canManageMinistry(user) {
  return Boolean(user && (user.role === "admin" || user.role === "ministro"));
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ==========================================================================
   3. TRANSPOSIÇÃO DE ACORDES EM TEMPO REAL
   ========================================================================== */
const NOTES_SHARP = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const FLAT_TO_SHARP = { Db: "C#", Eb: "D#", Gb: "F#", Ab: "G#", Bb: "A#" };

function transposeNote(note, steps) {
  const normalized = FLAT_TO_SHARP[note] || note;
  const idx = NOTES_SHARP.indexOf(normalized);
  if (idx === -1) return note;
  const newIdx = (idx + steps + 120) % 12;
  return NOTES_SHARP[newIdx];
}

function transposeChordText(text, steps) {
  if (!steps) return text;
  return text.replace(
    /\b([A-G](?:#|b)?)(m|maj|min|sus|dim|aug|add)?(\d*)(\/[A-G](?:#|b)?)?\b/g,
    (match, root, qual = "", num = "", bass = "") => {
      const newRoot = transposeNote(root, steps);
      let newBass = "";
      if (bass) {
        const bassNote = bass.slice(1);
        newBass = "/" + transposeNote(bassNote, steps);
      }
      return `${newRoot}${qual}${num}${newBass}`;
    }
  );
}

/* ==========================================================================
   4. GERENCIAMENTO DE TEMAS
   ========================================================================== */
function applyTheme(themeId) {
  const valid = THEMES.some((t) => t.id === themeId) ? themeId : "dark-oled";
  document.documentElement.setAttribute("data-theme", valid);
  state.theme = valid;
  saveState();

  document.querySelectorAll(".theme-selector").forEach((sel) => {
    sel.value = valid;
  });
}

function initThemeSelectors() {
  document.querySelectorAll(".theme-selector").forEach((sel) => {
    sel.innerHTML = THEMES.map((t) => `<option value="${t.id}">${t.label}</option>`).join("");
    sel.value = state.theme || "dark-oled";
    sel.addEventListener("change", (e) => applyTheme(e.target.value));
  });
  applyTheme(state.theme || "dark-oled");
}

/* ==========================================================================
   5. LOGIN & CONTROLE DE SESSÃO
   ========================================================================== */
function renderQuickLogin() {
  const container = document.getElementById("quick-login-buttons");
  if (!container) return;

  const sampleUsers = [
    state.users.find((u) => u.role === "admin"),
    state.users.find((u) => u.role === "ministro"),
    state.users.find((u) => (u.functions || []).includes("Violão") && u.role === "musico"),
    state.users.find((u) => (u.functions || []).includes("Back Vocal") && u.role === "musico"),
    state.users.find((u) => (u.functions || []).includes("Baixo") && u.role === "musico"),
    state.users.find((u) => (u.functions || []).includes("Bateria") && u.role === "musico"),
  ].filter(Boolean);

  const roleNames = {
    admin: "Administrador",
    ministro: "Ministro de Louvor",
    musico: "Músico / Integrante",
  };

  container.innerHTML = sampleUsers
    .map(
      (u) => `
      <button type="button" class="quick-user-btn" data-uid="${escapeHtml(u.id)}">
        <strong>${escapeHtml(u.name)}</strong>
        <span>${escapeHtml(roleNames[u.role] || u.role)} • ${escapeHtml((u.functions && u.functions[0]) || "")}</span>
      </button>
    `
    )
    .join("");

  container.querySelectorAll(".quick-user-btn").forEach((btn) => {
    btn.addEventListener("click", () => loginAs(btn.dataset.uid));
  });
}

function loginAs(userId) {
  const user = (state.users || []).find((u) => u.id === userId && u.active !== false);
  if (!user) return;
  const loginError = document.getElementById("login-error");
  if (loginError) loginError.classList.add("hidden");
  createSession(user);
  stopAutoScroll();
  renderApp();
}

function logout() {
  clearSession();
  stopAutoScroll();
  renderApp();
}

function authenticateUser(email, password) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const cleanPass = String(password || "");

  if (!cleanEmail) {
    return { ok: false, message: "Informe o seu e-mail." };
  }
  if (!cleanPass) {
    return { ok: false, message: "Informe a sua senha." };
  }

  const user = (state.users || []).find(
    (u) => String(u.email || "").toLowerCase() === cleanEmail
  );

  if (!user) {
    return {
      ok: false,
      message: "E-mail não cadastrado. Use admin@igreja.com ou um botão de acesso rápido.",
    };
  }
  if (user.active === false) {
    return { ok: false, message: "Este usuário está desativado." };
  }
  if (String(user.password) !== cleanPass) {
    return { ok: false, message: "Senha incorreta. Para os usuários de exemplo, use: 123" };
  }

  createSession(user);
  return { ok: true, user };
}

/* ==========================================================================
   6. RENDERIZAÇÃO PRINCIPAL DO APP
   ========================================================================== */
function renderApp() {
  validateSession();
  const user = getCurrentUser();
  const loginScreen = document.getElementById("login-screen");
  const appShell = document.getElementById("app-shell");

  if (!user) {
    loginScreen.classList.remove("hidden");
    appShell.classList.add("hidden");
    renderQuickLogin();
    return;
  }

  loginScreen.classList.add("hidden");
  appShell.classList.remove("hidden");

  const roleLabelMap = {
    admin: "Administrador",
    ministro: "Ministro de Louvor",
    musico: "Músico / Integrante",
  };
  document.getElementById("role-badge").textContent = roleLabelMap[user.role] || user.role;
  document.getElementById("current-user-name").textContent = user.name;
  document.getElementById("current-user-func").textContent = (user.functions || []).join(", ");

  const adminTab = document.getElementById("nav-admin-tab");
  if (user.role === "admin" || user.role === "ministro") {
    adminTab.classList.remove("hidden");
  } else {
    adminTab.classList.add("hidden");
    if (adminTab.classList.contains("active")) {
      document.querySelector('.nav-tab[data-tab="tab-culto"]')?.click();
    }
  }

  renderCultoSelector();
  renderRehearsalCard();
  renderMyInvites();
  renderScaleGrid();
  renderSetlist();
  renderHistoryTable();
  renderAdminPanel();
}

/* ==========================================================================
   7. CULTO, ENSAIO & ESCALA COM PRÉ-SELEÇÃO
   ========================================================================== */
function renderCultoSelector() {
  const select = document.getElementById("culto-select");
  select.innerHTML = state.cultos
    .map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.title)} (${escapeHtml(c.date)})</option>`)
    .join("");
  select.value = activeCultoId;

  const culto = getActiveCulto();
  const totalSongs = culto.setlistSongIds.length;
  const totalMin = culto.setlistSongIds.reduce((acc, sid) => {
    const s = state.songs.find((item) => item.id === sid);
    return acc + (s ? s.durationMin : 0);
  }, 0);

  document.getElementById("culto-meta-badges").innerHTML = `
    <span class="badge">📅 ${escapeHtml(culto.date)}</span>
    <span class="badge">🎶 ${totalSongs} músicas (~${totalMin} min)</span>
  `;
}

function renderRehearsalCard() {
  const user = getCurrentUser();
  const culto = getActiveCulto();
  const btnEdit = document.getElementById("btn-edit-rehearsal");

  if (canManageMinistry(user)) {
    btnEdit.classList.remove("hidden");
  } else {
    btnEdit.classList.add("hidden");
  }

  document.getElementById("rehearsal-info").innerHTML = `
    <div class="rehearsal-item">
      <span>🎚️ Passagem de Som</span>
      <strong>${escapeHtml(culto.soundcheck)}</strong>
    </div>
    <div class="rehearsal-item">
      <span>🎼 Ensaio Geral</span>
      <strong>${escapeHtml(culto.rehearsalTime)}</strong>
    </div>
    <div class="rehearsal-item">
      <span>⛪ Início do Culto</span>
      <strong>${escapeHtml(culto.serviceTime)}</strong>
    </div>
    <div class="rehearsal-notice">
      <strong>📢 Direcionamento do Ministro:</strong> ${escapeHtml(culto.notice || "Sem avisos adicionais.")}
    </div>
  `;
}

function renderMyInvites() {
  const user = getCurrentUser();
  const culto = getActiveCulto();
  const box = document.getElementById("my-invites-box");
  const list = document.getElementById("my-invites-list");

  const myInvites = [];
  Object.entries(culto.scale || {}).forEach(([roleName, entries]) => {
    (entries || []).forEach((entry) => {
      if (entry.userId === user.id) {
        myInvites.push({ roleName, ...entry });
      }
    });
  });

  if (myInvites.length === 0) {
    box.classList.add("hidden");
    return;
  }

  box.classList.remove("hidden");
  list.innerHTML = myInvites
    .map((inv) => {
      const statusBadge =
        inv.status === "accepted"
          ? `<span class="badge badge-success">✅ Confirmado</span>`
          : inv.status === "declined"
          ? `<span class="badge badge-danger">❌ Recusado</span>`
          : `<span class="badge badge-warning">⏳ Aguardando sua escolha</span>`;

      return `
        <div class="invite-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong>${escapeHtml(inv.roleName)}</strong>
            ${statusBadge}
          </div>
          <div class="btn-group" style="display:flex;gap:0.5rem;">
            <button type="button" class="btn btn-success btn-sm" onclick="respondInvite('${escapeHtml(inv.roleName)}', 'accepted')">
              Participar
            </button>
            <button type="button" class="btn btn-outline btn-sm" onclick="respondInvite('${escapeHtml(inv.roleName)}', 'declined')">
              Não Posso
            </button>
          </div>
        </div>
      `;
    })
    .join("");
}

window.respondInvite = function (roleName, newStatus) {
  const user = getCurrentUser();
  const culto = getActiveCulto();
  const list = culto.scale[roleName] || [];
  const item = list.find((e) => e.userId === user.id);
  if (!item) return;

  if (newStatus === "declined") {
    const reason = prompt("Motivo da indisponibilidade (opcional):", item.reason || "Compromisso pessoal");
    if (reason === null) return;
    item.reason = reason;
  } else {
    item.reason = "";
  }
  item.status = newStatus;
  saveState();
  renderMyInvites();
  renderScaleGrid();
};

function renderScaleGrid() {
  const user = getCurrentUser();
  const culto = getActiveCulto();
  const isManager = canManageMinistry(user);
  const grid = document.getElementById("scale-roles-grid");

  grid.innerHTML = ROLES_LIST.map((roleName) => {
    const entries = culto.scale[roleName] || [];
    const candidatesHtml =
      entries.length === 0
        ? `<p class="muted-text" style="font-size:0.82rem;">Nenhum integrante liberado ainda.</p>`
        : entries
            .map((entry) => {
              const member = state.users.find((u) => u.id === entry.userId);
              if (!member) return "";
              let statusIcon = "⏳";
              let statusClass = "badge-warning";
              let statusText = "Aguardando";
              if (entry.status === "accepted") {
                statusIcon = "✅";
                statusClass = "badge-success";
                statusText = "Confirmado";
              } else if (entry.status === "declined") {
                statusIcon = "❌";
                statusClass = "badge-danger";
                statusText = entry.reason ? `Recusou (${entry.reason})` : "Recusou";
              }

              return `
                <div class="candidate-chip">
                  <span>${statusIcon} <strong>${escapeHtml(member.name)}</strong></span>
                  <span class="badge ${statusClass}">${escapeHtml(statusText)}</span>
                </div>
              `;
            })
            .join("");

    const manageBtn = isManager
      ? `<button type="button" class="btn btn-outline btn-xs" onclick="openPreselectModal('${escapeHtml(roleName)}')">+ Liberar Músicos</button>`
      : "";

    return `
      <div class="role-box">
        <div class="role-box-header">
          <strong>${escapeHtml(roleName)}</strong>
          ${manageBtn}
        </div>
        ${candidatesHtml}
      </div>
    `;
  }).join("");
}

/* ==========================================================================
   8. MODAL DE PRÉ-SELEÇÃO DO MINISTRO
   ========================================================================== */
window.openPreselectModal = function (roleName) {
  modalTargetRole = roleName;
  const culto = getActiveCulto();
  const currentEntries = culto.scale[roleName] || [];
  const selectedIds = new Set(currentEntries.map((e) => e.userId));

  document.getElementById("modal-preselect-title").textContent = `Liberar Integrantes — ${roleName}`;

  const eligibleUsers = [...state.users]
    .filter((u) => u.active !== false)
    .sort((a, b) => (b.daysSinceLastService || 0) - (a.daysSinceLastService || 0));

  document.getElementById("modal-candidates-list").innerHTML = eligibleUsers
    .map((u) => {
      const funcs = u.functions || [];
      const hasRole = funcs.includes(roleName);
      const checked = selectedIds.has(u.id) ? "checked" : "";
      return `
        <label class="candidate-option">
          <div>
            <input type="checkbox" value="${escapeHtml(u.id)}" ${checked} />
            <strong>${escapeHtml(u.name)}</strong>
            <div class="muted-text" style="font-size:0.78rem;">
              ${hasRole ? "⭐ Função principal" : `Outras funções: ${escapeHtml(funcs.join(", "))}`}
            </div>
          </div>
          <span class="badge">Há ${escapeHtml(u.daysSinceLastService)} dias</span>
        </label>
      `;
    })
    .join("");

  document.getElementById("modal-preselect").classList.remove("hidden");
};

function savePreselection() {
  if (!modalTargetRole) return;
  const culto = getActiveCulto();
  const oldEntries = culto.scale[modalTargetRole] || [];
  const checkboxes = document.querySelectorAll("#modal-candidates-list input[type='checkbox']:checked");

  const updated = Array.from(checkboxes).map((cb) => {
    const existing = oldEntries.find((e) => e.userId === cb.value);
    return existing || { userId: cb.value, status: "pending", reason: "" };
  });

  culto.scale[modalTargetRole] = updated;
  saveState();
  document.getElementById("modal-preselect").classList.add("hidden");
  renderMyInvites();
  renderScaleGrid();
}

/* ==========================================================================
   9. SETLIST DO CULTO & VISUALIZADOR DE CIFRAS POR FUNÇÃO
   ========================================================================== */
function renderSetlist() {
  const user = getCurrentUser();
  const culto = getActiveCulto();
  const isManager = canManageMinistry(user);
  const container = document.getElementById("setlist-container");

  const addBox = document.getElementById("ministro-add-song-box");
  if (isManager) {
    addBox.classList.remove("hidden");
    const selectAdd = document.getElementById("select-song-to-add");
    selectAdd.innerHTML = state.songs
      .map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.title)} (${escapeHtml(s.defaultKey)})</option>`)
      .join("");
  } else {
    addBox.classList.add("hidden");
  }

  const totalMin = culto.setlistSongIds.reduce((acc, id) => {
    const s = state.songs.find((item) => item.id === id);
    return acc + (s ? s.durationMin : 0);
  }, 0);

  document.getElementById("setlist-summary").textContent =
    `${culto.title} • ${culto.setlistSongIds.length} músicas • Duração total estimada: ${totalMin} min`;

  const studiedList = (state.studiedSongsByUser && state.studiedSongsByUser[user.id]) || [];

  container.innerHTML = culto.setlistSongIds
    .map((songId, index) => {
      const song = state.songs.find((s) => s.id === songId);
      if (!song) return "";
      const isStudied = studiedList.includes(song.id);

      const reorderControls = isManager
        ? `
          <button type="button" class="btn btn-outline btn-xs" onclick="moveSetlistSong(${index}, -1)" ${index === 0 ? "disabled" : ""} title="Subir na ordem">▲</button>
          <button type="button" class="btn btn-outline btn-xs" onclick="moveSetlistSong(${index}, 1)" ${index === culto.setlistSongIds.length - 1 ? "disabled" : ""} title="Descer na ordem">▼</button>
          <button type="button" class="btn btn-ghost btn-xs" onclick="removeSetlistSong(${index})" title="Remover do culto">🗑️</button>
        `
        : "";

      return `
        <div class="setlist-item">
          <div class="setlist-left">
            <span class="order-number">${index + 1}</span>
            <div>
              <strong>${escapeHtml(song.title)}</strong> <span class="muted-text">— ${escapeHtml(song.artist)}</span>
              <div style="margin-top:0.25rem;display:flex;gap:0.4rem;flex-wrap:wrap;">
                <span class="badge">Tom: ${escapeHtml(song.defaultKey)}</span>
                <span class="badge">${escapeHtml(song.bpm)} BPM</span>
                <span class="badge">~${escapeHtml(song.durationMin)} min</span>
                ${isStudied ? `<span class="badge badge-success">✅ Estudada</span>` : ""}
              </div>
            </div>
          </div>

          <div class="setlist-actions">
            ${reorderControls}
            <button type="button" class="btn btn-primary btn-sm" onclick="openSongViewer('${escapeHtml(song.id)}')">
              📖 Abrir Cifra / Letra
            </button>
          </div>
        </div>
      `;
    })
    .join("");
}

window.moveSetlistSong = function (index, direction) {
  const culto = getActiveCulto();
  const targetIndex = index + direction;
  if (targetIndex < 0 || targetIndex >= culto.setlistSongIds.length) return;

  const list = culto.setlistSongIds;
  [list[index], list[targetIndex]] = [list[targetIndex], list[index]];
  saveState();
  renderSetlist();
  if (activeSongId) renderSongViewer();
};

window.removeSetlistSong = function (index) {
  const culto = getActiveCulto();
  culto.setlistSongIds.splice(index, 1);
  saveState();
  renderCultoSelector();
  renderSetlist();
};

function detectDefaultTabForUser(user) {
  const funcs = (user.functions || []).join(" ").toLowerCase();
  if (funcs.includes("baixo")) return "baixo";
  if (funcs.includes("back")) return "back";
  if (funcs.includes("violão") || funcs.includes("violao") || funcs.includes("guitarra")) return "violao";
  return "geral";
}

window.openSongViewer = function (songId) {
  const user = getCurrentUser();
  activeSongId = songId;
  transposeSteps = 0;
  activeRoleTab = detectDefaultTabForUser(user);
  stopAutoScroll();
  renderSongViewer();
  document.getElementById("song-viewer-card").scrollIntoView({ behavior: "smooth" });
};

function renderSongViewer() {
  const viewerCard = document.getElementById("song-viewer-card");
  const culto = getActiveCulto();
  const songIndex = culto.setlistSongIds.indexOf(activeSongId);
  const song = state.songs.find((s) => s.id === activeSongId);

  if (!song || songIndex === -1) {
    viewerCard.classList.add("hidden");
    return;
  }

  viewerCard.classList.remove("hidden");
  document.getElementById("viewer-order-badge").textContent = `Música ${songIndex + 1} de ${culto.setlistSongIds.length}`;
  document.getElementById("viewer-song-title").textContent = song.title;
  document.getElementById("viewer-song-meta").textContent = `${song.artist} • Tom Original: ${song.defaultKey} • ${song.bpm} BPM`;

  document.getElementById("btn-prev-song").disabled = songIndex === 0;
  document.getElementById("btn-next-song").disabled = songIndex === culto.setlistSongIds.length - 1;

  const roleTabs = [
    { id: "violao", label: "🎸 Violão / Guitarra" },
    { id: "baixo", label: "🎸 Baixo" },
    { id: "back", label: "🎤 Back Vocal / Voz" },
    { id: "geral", label: "🥁 Bateria / Teclado / Geral" },
  ];

  document.getElementById("viewer-role-tabs").innerHTML = roleTabs
    .map(
      (t) => `
      <button type="button" class="role-view-tab ${activeRoleTab === t.id ? "active" : ""}" onclick="switchViewerRole('${t.id}')">
        ${t.label}
      </button>
    `
    )
    .join("");

  const transposedKey = transposeNote(song.defaultKey, transposeSteps);
  document.getElementById("current-key-display").textContent =
    transposeSteps === 0 ? transposedKey : `${transposedKey} (${transposeSteps > 0 ? "+" : ""}${transposeSteps})`;

  const user = getCurrentUser();
  const studiedList = (state.studiedSongsByUser && state.studiedSongsByUser[user.id]) || [];
  document.getElementById("chk-studied-song").checked = studiedList.includes(song.id);

  const arrangement = song.arrangements[activeRoleTab] || song.arrangements.geral;
  const transposedBody =
    activeRoleTab === "violao" || activeRoleTab === "baixo"
      ? transposeChordText(arrangement.content, transposeSteps)
      : arrangement.content;

  const formattedLines = transposedBody
    .split("\n")
    .map((line) => {
      const safeLine = escapeHtml(line);
      if (line.trim().startsWith("[") && line.trim().endsWith("]")) {
        return `<span class="section-tag">${safeLine}</span>`;
      }
      const isChordLine =
        (activeRoleTab === "violao" || activeRoleTab === "baixo") &&
        /^[A-G0-9#bmajminsusdimaugadd/|\s.()-]+$/.test(line.trim()) &&
        /[A-G]/.test(line);
      return isChordLine ? `<span class="chord-line">${safeLine}</span>` : safeLine;
    })
    .join("\n");

  const contentArea = document.getElementById("viewer-content-area");
  contentArea.style.fontSize = `${chordFontSize}px`;
  contentArea.innerHTML = `<div class="role-note-banner">💡 <strong>Dica da Função:</strong> ${escapeHtml(arrangement.note)}</div>${formattedLines}`;
}

window.switchViewerRole = function (roleTabId) {
  activeRoleTab = roleTabId;
  renderSongViewer();
};

/* ==========================================================================
   10. ROLAGEM AUTOMÁTICA OPCIONAL
   ========================================================================== */
function toggleAutoScroll() {
  if (autoScrollTimer) {
    stopAutoScroll();
  } else {
    startAutoScroll();
  }
}

function startAutoScroll() {
  const btn = document.getElementById("btn-toggle-autoscroll");
  btn.textContent = "⏸ Rolagem Auto: ON";
  btn.classList.remove("btn-outline");
  btn.classList.add("btn-primary");

  autoScrollTimer = setInterval(() => {
    const speed = Number(document.getElementById("autoscroll-speed").value) || 2;
    window.scrollBy({ top: speed * 0.7, behavior: "auto" });
  }, 50);
}

function stopAutoScroll() {
  if (autoScrollTimer) {
    clearInterval(autoScrollTimer);
    autoScrollTimer = null;
  }
  const btn = document.getElementById("btn-toggle-autoscroll");
  if (btn) {
    btn.textContent = "▶ Rolagem Auto: OFF";
    btn.classList.add("btn-outline");
    btn.classList.remove("btn-primary");
  }
}

/* ==========================================================================
   11. HISTÓRICO & PAINEL ADMIN
   ========================================================================== */
function renderHistoryTable(filterText = "") {
  const tbody = document.getElementById("history-table-body");
  const term = String(filterText || "").toLowerCase();

  const filtered = state.songs.filter(
    (s) => s.title.toLowerCase().includes(term) || s.defaultKey.toLowerCase().includes(term)
  );

  tbody.innerHTML = filtered
    .map((s) => {
      const freqBadge =
        s.timesThisYear >= 8
          ? `<span class="badge badge-warning">Muito tocada (${s.timesThisYear}x)</span>`
          : `<span class="badge badge-success">Equilibrada (${s.timesThisYear}x)</span>`;

      return `
        <tr>
          <td><strong>${escapeHtml(s.title)}</strong><br><small class="muted-text">${escapeHtml(s.artist)}</small></td>
          <td><span class="badge">${escapeHtml(s.defaultKey)}</span></td>
          <td>${escapeHtml(s.lastSung)}</td>
          <td>${escapeHtml(s.lastMinister)}</td>
          <td>${escapeHtml(s.timesThisYear)}x no ano</td>
          <td>${freqBadge}</td>
        </tr>
      `;
    })
    .join("");
}

function renderAdminPanel() {
  const user = getCurrentUser();
  const formNewUser = document.getElementById("form-new-user");
  const list = document.getElementById("admin-users-list");

  if (user && user.role === "admin") {
    formNewUser.classList.remove("hidden");
  } else {
    formNewUser.classList.add("hidden");
  }

  const roleLabels = {
    admin: "Administrador",
    ministro: "Ministro",
    musico: "Músico",
  };

  list.innerHTML = state.users
    .map(
      (u) => `
      <div class="user-admin-row">
        <div>
          <strong>${escapeHtml(u.name)}</strong> <span class="badge">${escapeHtml(roleLabels[u.role] || u.role)}</span>
          <div class="muted-text" style="font-size:0.8rem;">${escapeHtml(u.email)} • Funções: ${escapeHtml((u.functions || []).join(", "))}</div>
        </div>
        <span class="badge">Sem tocar há ${escapeHtml(u.daysSinceLastService || 0)}d</span>
      </div>
    `
    )
    .join("");
}

/* ==========================================================================
   12. INICIALIZAÇÃO
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initThemeSelectors();
  renderQuickLogin();
  renderApp();

  loadUsersDatabase().then(() => {
    renderQuickLogin();
    renderApp();
  });

  const loginForm = document.getElementById("login-form");
  const loginError = document.getElementById("login-error");

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;
    const result = authenticateUser(email, password);

    if (!result.ok) {
      loginError.textContent = result.message;
      loginError.classList.remove("hidden");
      return;
    }

    loginError.classList.add("hidden");
    stopAutoScroll();
    renderApp();
  });

  document.getElementById("btn-logout").addEventListener("click", logout);

  const oneClickBtn = document.getElementById("btn-one-click-admin");
  if (oneClickBtn) {
    oneClickBtn.addEventListener("click", () => {
      const validUser =
        (state.users || []).find(
          (u) => u.active !== false && String(u.email || "").toLowerCase() === "admin@igreja.com"
        ) || (state.users || []).find((u) => u.active !== false);

      if (validUser) {
        const emailInput = document.getElementById("login-email");
        const passInput = document.getElementById("login-password");
        if (emailInput) emailInput.value = validUser.email;
        if (passInput) passInput.value = validUser.password;
        loginAs(validUser.id);
      }
    });
  }


  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      stopAutoScroll();
      document.querySelectorAll(".nav-tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(tab.dataset.tab).classList.add("active");
    });
  });

  document.getElementById("culto-select").addEventListener("change", (e) => {
    activeCultoId = e.target.value;
    activeSongId = null;
    stopAutoScroll();
    document.getElementById("song-viewer-card").classList.add("hidden");
    renderCultoSelector();
    renderRehearsalCard();
    renderMyInvites();
    renderScaleGrid();
    renderSetlist();
  });

  document.getElementById("btn-edit-rehearsal").addEventListener("click", () => {
    const culto = getActiveCulto();
    document.getElementById("edit-soundcheck").value = culto.soundcheck;
    document.getElementById("edit-rehearsal-time").value = culto.rehearsalTime;
    document.getElementById("edit-service-time").value = culto.serviceTime;
    document.getElementById("edit-notice").value = culto.notice;
    document.getElementById("rehearsal-edit-form").classList.remove("hidden");
  });

  document.getElementById("btn-cancel-rehearsal").addEventListener("click", () => {
    document.getElementById("rehearsal-edit-form").classList.add("hidden");
  });

  document.getElementById("btn-save-rehearsal").addEventListener("click", () => {
    const culto = getActiveCulto();
    culto.soundcheck = document.getElementById("edit-soundcheck").value;
    culto.rehearsalTime = document.getElementById("edit-rehearsal-time").value;
    culto.serviceTime = document.getElementById("edit-service-time").value;
    culto.notice = document.getElementById("edit-notice").value;
    saveState();
    document.getElementById("rehearsal-edit-form").classList.add("hidden");
    renderRehearsalCard();
  });

  document.getElementById("btn-close-modal").addEventListener("click", () => {
    document.getElementById("modal-preselect").classList.add("hidden");
  });
  document.getElementById("btn-save-preselect").addEventListener("click", savePreselection);

  document.getElementById("btn-add-song-setlist").addEventListener("click", () => {
    const songId = document.getElementById("select-song-to-add").value;
    const culto = getActiveCulto();
    if (songId && !culto.setlistSongIds.includes(songId)) {
      culto.setlistSongIds.push(songId);
      saveState();
      renderCultoSelector();
      renderSetlist();
    }
  });

  document.getElementById("btn-close-viewer").addEventListener("click", () => {
    stopAutoScroll();
    activeSongId = null;
    document.getElementById("song-viewer-card").classList.add("hidden");
  });

  document.getElementById("btn-prev-song").addEventListener("click", () => {
    const culto = getActiveCulto();
    const idx = culto.setlistSongIds.indexOf(activeSongId);
    if (idx > 0) openSongViewer(culto.setlistSongIds[idx - 1]);
  });

  document.getElementById("btn-next-song").addEventListener("click", () => {
    const culto = getActiveCulto();
    const idx = culto.setlistSongIds.indexOf(activeSongId);
    if (idx < culto.setlistSongIds.length - 1) openSongViewer(culto.setlistSongIds[idx + 1]);
  });

  document.getElementById("btn-transpose-down").addEventListener("click", () => {
    transposeSteps -= 1;
    renderSongViewer();
  });

  document.getElementById("btn-transpose-up").addEventListener("click", () => {
    transposeSteps += 1;
    renderSongViewer();
  });

  document.getElementById("btn-transpose-reset").addEventListener("click", () => {
    transposeSteps = 0;
    renderSongViewer();
  });

  document.getElementById("btn-font-down").addEventListener("click", () => {
    chordFontSize = Math.max(12, chordFontSize - 2);
    renderSongViewer();
  });

  document.getElementById("btn-font-up").addEventListener("click", () => {
    chordFontSize = Math.min(26, chordFontSize + 2);
    renderSongViewer();
  });

  document.getElementById("btn-toggle-autoscroll").addEventListener("click", toggleAutoScroll);

  document.getElementById("chk-studied-song").addEventListener("change", (e) => {
    const user = getCurrentUser();
    if (!state.studiedSongsByUser[user.id]) state.studiedSongsByUser[user.id] = [];
    const list = state.studiedSongsByUser[user.id];
    if (e.target.checked && !list.includes(activeSongId)) {
      list.push(activeSongId);
    } else if (!e.target.checked) {
      state.studiedSongsByUser[user.id] = list.filter((id) => id !== activeSongId);
    }
    saveState();
    renderSetlist();
  });

  document.getElementById("search-history").addEventListener("input", (e) => {
    renderHistoryTable(e.target.value);
  });

  document.getElementById("form-new-user").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("new-user-name").value.trim();
    const email = document.getElementById("new-user-email").value.trim();
    const role = document.getElementById("new-user-role").value;
    const functions = document
      .getElementById("new-user-funcs")
      .value.split(",")
      .map((f) => f.trim())
      .filter(Boolean);

    state.users.push({
      id: "u" + Date.now(),
      name,
      email,
      password: "123",
      role,
      active: true,
      functions,
      daysSinceLastService: 30,
    });
    saveState();
    e.target.reset();
    renderAdminPanel();
  });

  document.getElementById("btn-reset-demo").addEventListener("click", () => {
    if (confirm("Deseja restaurar os dados originais de demonstração?")) {
      localStorage.removeItem(STORAGE_KEY);
      clearSession();
      state = loadState();
      loadUsersDatabase().then(() => {
        activeCultoId = state.cultos[0].id;
        activeSongId = null;
        applyTheme(state.theme);
        renderApp();
      });
    }
  });
});
