const STORAGE_KEYS = {
  token: 'ui-auth-token',
  user: 'ui-auth-user',
  remember: 'ui-auth-remember',
  users: 'ui-auth-users',
  pending: 'ui-auth-pending',
};

const demoUser = {
  id: 'u-demo',
  name: 'Demo User',
  email: 'demo@site.com',
  password: 'Demo123!',
  role: 'admin',
  phone: '+1 415 555 0148',
  twoFactorEnabled: true,
  verified: true,
};

function getRandomDelay() {
  return 300 + Math.floor(Math.random() * 500);
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function generateToken() {
  return `tok_${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
}

function getUsers() {
  const users = readJSON(STORAGE_KEYS.users, null);
  if (users?.length) return users;
  writeJSON(STORAGE_KEYS.users, [demoUser]);
  return [demoUser];
}

function saveUsers(users) {
  writeJSON(STORAGE_KEYS.users, users);
}

function sanitizeUser(user) {
  const { password, ...safe } = user;
  return safe;
}

function persistAuth({ token, user, rememberMe }) {
  localStorage.setItem(STORAGE_KEYS.token, token);
  writeJSON(STORAGE_KEYS.user, sanitizeUser(user));
  localStorage.setItem(STORAGE_KEYS.remember, rememberMe ? '1' : '0');
}

function clearAuthStorage() {
  localStorage.removeItem(STORAGE_KEYS.token);
  localStorage.removeItem(STORAGE_KEYS.user);
  localStorage.removeItem(STORAGE_KEYS.remember);
  localStorage.removeItem(STORAGE_KEYS.pending);
}

export async function login({ email, password, rememberMe }) {
  await wait(getRandomDelay());
  const users = getUsers();
  const user = users.find((item) => item.email.toLowerCase() === String(email).toLowerCase());

  if (!user || user.password !== password) {
    throw new Error('Invalid credentials. Try demo@site.com / Demo123!');
  }

  if (!user.verified) {
    throw new Error('Please verify your email before signing in.');
  }

  const token = generateToken();

  if (user.twoFactorEnabled) {
    const pending = { token, user: sanitizeUser(user), rememberMe: !!rememberMe };
    writeJSON(STORAGE_KEYS.pending, pending);
    return { requires2FA: true, pending };
  }

  persistAuth({ token, user, rememberMe: !!rememberMe });
  return { requires2FA: false, token, user: sanitizeUser(user) };
}

export async function register(payload) {
  await wait(getRandomDelay());
  const users = getUsers();

  const exists = users.some((item) => item.email.toLowerCase() === payload.email.toLowerCase());
  if (exists) throw new Error('An account with this email already exists.');

  const next = {
    id: `u_${Date.now()}`,
    name: payload.name,
    email: payload.email,
    password: payload.password,
    role: 'viewer',
    phone: '',
    twoFactorEnabled: false,
    verified: false,
  };

  saveUsers([...users, next]);
  return sanitizeUser(next);
}

export async function verifyEmail({ email, code }) {
  await wait(getRandomDelay());
  if (!code || String(code).length !== 6) throw new Error('Enter a valid 6-digit code.');

  const users = getUsers();
  const index = users.findIndex((item) => item.email.toLowerCase() === String(email).toLowerCase());
  if (index < 0) return true;

  users[index] = { ...users[index], verified: true };
  saveUsers(users);
  return true;
}

export async function forgotPassword() {
  await wait(getRandomDelay());
  return true;
}

export async function resetPassword({ token, password }) {
  await wait(getRandomDelay());
  if (!token) throw new Error('Reset token is missing. Please request a new password link.');

  const users = getUsers();
  const demoIndex = users.findIndex((item) => item.email === demoUser.email);
  if (demoIndex >= 0) {
    users[demoIndex] = { ...users[demoIndex], password };
    saveUsers(users);
  }

  return true;
}

export async function verify2FA({ code }) {
  await wait(getRandomDelay());
  if (!code || String(code).length !== 6) throw new Error('Enter a valid 6-digit code.');

  const pending = readJSON(STORAGE_KEYS.pending, null);
  if (!pending?.user || !pending?.token) throw new Error('2FA session expired. Please sign in again.');

  persistAuth({ token: pending.token, user: pending.user, rememberMe: !!pending.rememberMe });
  localStorage.removeItem(STORAGE_KEYS.pending);

  return { token: pending.token, user: pending.user };
}

export async function logout() {
  await wait(220);
  clearAuthStorage();
  return true;
}

export async function updateProfile(patch) {
  await wait(getRandomDelay());

  const currentUser = readJSON(STORAGE_KEYS.user, null);
  if (!currentUser) throw new Error('Not authenticated');

  const users = getUsers();
  const idx = users.findIndex((item) => item.email.toLowerCase() === currentUser.email.toLowerCase());
  if (idx >= 0) {
    users[idx] = { ...users[idx], ...patch };
    saveUsers(users);
  }

  const nextUser = { ...currentUser, ...patch };
  writeJSON(STORAGE_KEYS.user, nextUser);

  return nextUser;
}

export function getStoredAuth() {
  const token = localStorage.getItem(STORAGE_KEYS.token);
  const user = readJSON(STORAGE_KEYS.user, null);
  const rememberMe = localStorage.getItem(STORAGE_KEYS.remember) === '1';
  const pending = readJSON(STORAGE_KEYS.pending, null);

  return { token, user, rememberMe, pending };
}

export function clearPendingAuth() {
  localStorage.removeItem(STORAGE_KEYS.pending);
}
