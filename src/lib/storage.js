import { getSupabaseClient, hasSupabaseConfig } from "./supabase";

const TABLE_NAME = import.meta.env.VITE_SUPABASE_TABLE || "lobbies";
const CODE_COLUMN = import.meta.env.VITE_SUPABASE_CODE_COLUMN || "code";
const PAYLOAD_COLUMN = import.meta.env.VITE_SUPABASE_PAYLOAD_COLUMN || "data";

function normalizeCode(code) {
  return String(code || "").trim().toUpperCase();
}

export async function getLobby(code) {
  const normalizedCode = normalizeCode(code);
  const localKey = `nba_lobby:${normalizedCode}`;

  try {
    if (hasSupabaseConfig()) {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase
        .from(TABLE_NAME)
        .select(`${CODE_COLUMN}, ${PAYLOAD_COLUMN}`)
        .eq(CODE_COLUMN, normalizedCode)
        .maybeSingle();

      if (error) throw error;
      if (!data) return null;
      const payload = data[PAYLOAD_COLUMN];
      if (!payload) return null;
      return typeof payload === "string" ? JSON.parse(payload) : payload;
    }

    const value = window.localStorage.getItem(localKey);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

export async function saveLobby(code, data) {
  const normalizedCode = normalizeCode(code);
  const localKey = `nba_lobby:${normalizedCode}`;

  if (hasSupabaseConfig()) {
    const supabase = getSupabaseClient();
    const payload = {
      [CODE_COLUMN]: normalizedCode,
      [PAYLOAD_COLUMN]: data
    };

    const { error } = await supabase
      .from(TABLE_NAME)
      .upsert(payload, { onConflict: CODE_COLUMN });

    if (error) {
      throw new Error(error.message || "Failed to save lobby.");
    }
    return true;
  }

  window.localStorage.setItem(localKey, JSON.stringify(data));
  return true;
}
