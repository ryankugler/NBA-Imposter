import ScreenFrame from "../components/ScreenFrame";
import { S } from "../styles/appStyles";

export default function HomeScreen({
  error,
  nameInput,
  setNameInput,
  joinInput,
  setJoinInput,
  createLobby,
  joinLobby,
  loading
}) {
  return (
    <ScreenFrame>
      <div style={S.logo}>NBA IMPOSTER</div>
      <div style={S.sub}>Who doesn't know the player?</div>

      {error && <div style={S.errorBox}>{error}</div>}

      <div style={S.card}>
        <div style={S.label}>Your Name</div>
        <input
          style={S.input}
          placeholder="Enter your name…"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && createLobby()}
          maxLength={20}
        />
      </div>

      <button style={S.btnPrimary} onClick={createLobby} disabled={loading}>
        {loading ? "Creating…" : "🏀 Create New Lobby"}
      </button>

      <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "8px 0" }}>
        <hr style={{ ...S.divider, flex: 1, margin: 0 }} />
        <span style={{ color: "rgba(240,236,228,0.3)", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "13px", letterSpacing: "2px" }}>OR JOIN</span>
        <hr style={{ ...S.divider, flex: 1, margin: 0 }} />
      </div>

      <div style={{ ...S.card, marginTop: "8px" }}>
        <div style={S.label}>Lobby Code</div>
        <input
          style={{ ...S.input, textTransform: "uppercase", letterSpacing: "4px", fontFamily: "'Bebas Neue', cursive", fontSize: "22px" }}
          placeholder="ENTER CODE"
          value={joinInput}
          onChange={(e) => setJoinInput(e.target.value.toUpperCase())}
          onKeyDown={(e) => e.key === "Enter" && joinLobby()}
          maxLength={5}
        />
      </div>
      <button style={S.btnSecondary} onClick={joinLobby} disabled={loading}>
        {loading ? "Joining…" : "Join Lobby"}
      </button>

      <div style={{ marginTop: "32px", ...S.card, background: "rgba(255,100,0,0.04)", border: "1px solid rgba(255,100,0,0.1)" }}>
        <div style={{ ...S.label, color: "rgba(255,100,0,0.6)", marginBottom: "12px" }}>How to Play</div>
        {[
          ["🏀", "Everyone except the Imposter gets a secret NBA star's name."],
          ["💬", "Players take turns saying ONE word as a clue about the player."],
          ["🕵️", "The Imposter tries to blend in by inferring who it might be."],
          ["🗳️", "Vote on who you think the Imposter is."],
          ["🎯", "Imposter gets 5 pts for guessing the player. Others get 1 pt each for correctly identifying the Imposter."]
        ].map(([icon, text], i) => (
          <div key={i} style={{ display: "flex", gap: "12px", marginBottom: "10px", fontSize: "14px", color: "rgba(240,236,228,0.7)", lineHeight: 1.4 }}>
            <span>{icon}</span><span>{text}</span>
          </div>
        ))}
      </div>
    </ScreenFrame>
  );
}
