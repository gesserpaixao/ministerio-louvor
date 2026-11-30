/* ==========================================================================
   AUTENTICAÇÃO A PARTIR DE users.json + VALIDAÇÃO DE SESSÃO
   ========================================================================== */
const USERS_JSON_URL = "./users.json";
const SESSION_STORAGE_KEY = "louvorflow_session_v1";

function cloneData(obj) {
  if (typeof structuredClone === "function") {
    return structuredClone(obj);
  }
  return JSON.parse(JSON.stringify(obj));
}

async function loadUsersDatabase() {
  let fileUsers = [];
  try {
    const res = await fetch(USERS_JSON_URL, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      fileUsers = Array.isArray(data.users) ? data.users : [];
    }
  } catch (err) {
    console.warn("Aviso ao ler users.json:", err);
  }

  const savedUsers = Array.isArray(state.users) ? state.users : [];
  if (fileUsers.length > 0) {
    const extraUsers = savedUsers.filter(
      (su) =>
        !fileUsers.some(
          (fu) =>
            fu.id === su.id ||
            String(fu.email || "").toLowerCase() === String(su.email || "").toLowerCase()
        )
    );
    state.users = [...fileUsers, ...extraUsers];
  } else if (savedUsers.length === 0 && typeof INITIAL_DATA !== "undefined") {
    state.users = cloneData(INITIAL_DATA.users);
  }

  if (typeof saveState === "function") {
    saveState();
  }
  return state.users;
}

function createSession(user) {
  const session = {
    userId: user.id,
    email: user.email,
    role: user.role,
    loggedAt: new Date().toISOString(),
    expiresAt: Date.now() + 1000 * 60 * 60 * 24 * 7,
  };
  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  state.currentUserId = user.id;
  if (typeof saveState === "function") {
    saveState();
  }
}

function clearSession() {
  localStorage.removeItem(SESSION_STORAGE_KEY);
  state.currentUserId = null;
  if (typeof saveState === "function") {
    saveState();
  }
}

function validateSession() {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) {
      state.currentUserId = null;
      return null;
    }

    const session = JSON.parse(raw);
    if (!session || !session.userId || !session.expiresAt) {
      clearSession();
      return null;
    }

    if (Date.now() > Number(session.expiresAt)) {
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
  } catch (e) {
    clearSession();
    return null;
  }
}

async function authenticateUser(email, password) {
  await loadUsersDatabase();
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
      message: "E-mail não encontrado em users.json. Use admin@igreja.com ou um acesso rápido.",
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
