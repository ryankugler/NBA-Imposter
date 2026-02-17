export async function getLobby(code) {
  const key = `nba_lobby:${code}`;
  try {
    if (!window.storage?.get) {
      const value = window.localStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    }
    const r = await window.storage.get(key, true);
    return r ? JSON.parse(r.value) : null;
  } catch {
    return null;
  }
}

export async function saveLobby(code, data) {
  const key = `nba_lobby:${code}`;
  try {
    if (!window.storage?.set) {
      window.localStorage.setItem(key, JSON.stringify(data));
      return true;
    }
    await window.storage.set(key, JSON.stringify(data), true);
    return true;
  } catch {
    return false;
  }
}
