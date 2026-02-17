import Avatar from "../components/Avatar";
import LiveDot from "../components/LiveDot";
import ScreenFrame from "../components/ScreenFrame";
import { S } from "../styles/appStyles";

export default function GameScreen({
  lobby,
  error,
  isImposter,
  myTurn,
  submittedWord,
  wordInput,
  setWordInput,
  submitWord,
  loading
}) {
  const currentPlayer = lobby.players[lobby.currentTurnIndex];

  return (
    <ScreenFrame>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <div style={S.logo}>ROUND {lobby.round || 1}</div>
        <div style={S.pill}>{lobby.words.length}/{lobby.players.length} clues</div>
      </div>

      {error && <div style={S.errorBox}>{error}</div>}

      <div style={{ ...S.card, textAlign: "center", marginBottom: "20px", background: isImposter ? "rgba(220,50,50,0.08)" : "rgba(255,100,0,0.08)", border: `1px solid ${isImposter ? "rgba(220,50,50,0.2)" : "rgba(255,100,0,0.2)"}` }}>
        <div style={{ ...S.label, textAlign: "center" }}>{isImposter ? "You are the IMPOSTER" : "Secret NBA Star"}</div>
        <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "38px", letterSpacing: "2px", color: isImposter ? "#ff6b6b" : "#ff6400", textShadow: isImposter ? "0 0 30px rgba(255,50,50,0.3)" : "0 0 30px rgba(255,100,0,0.3)" }}>
          {isImposter ? "???" : lobby.nbaPlayer}
        </div>
        {isImposter && <div style={{ fontSize: "13px", color: "rgba(240,236,228,0.4)", marginTop: "4px" }}>Infer from the clues. Blend in.</div>}
      </div>

      {lobby.words.length > 0 && (
        <div style={{ ...S.card, marginBottom: "16px" }}>
          <div style={S.label}>Clues So Far</div>
          <div style={{ display: "flex", flexWrap: "wrap" }}>
            {lobby.words.map((w, i) => (
              <span key={i} title={w.playerName} style={S.wordChip}>{w.word}</span>
            ))}
          </div>
          <div style={{ marginTop: "12px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {lobby.words.map((w, i) => (
              <div key={i} style={{ fontSize: "11px", color: "rgba(240,236,228,0.35)", fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.5px" }}>
                <span style={{ color: "rgba(255,100,0,0.6)" }}>{w.playerName}</span>: {w.word}
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={S.card}>
        {myTurn && !submittedWord ? (
          <>
            <div style={{ ...S.label, color: "#ff6400" }}>Your Turn — Enter ONE Word</div>
            <input
              style={S.input}
              placeholder="One word only…"
              value={wordInput}
              onChange={(e) => setWordInput(e.target.value.split(" ")[0])}
              onKeyDown={(e) => e.key === "Enter" && submitWord()}
              autoFocus
              maxLength={30}
            />
            <div style={{ marginTop: "12px" }}>
              <button style={S.btnPrimary} onClick={submitWord} disabled={loading}>
                {loading ? "Submitting…" : "Submit Clue →"}
              </button>
            </div>
            <div style={{ fontSize: "12px", color: "rgba(240,236,228,0.3)", textAlign: "center" }}>
              {isImposter ? "Choose wisely — you don't know the player!" : `Describe ${lobby.nbaPlayer} without saying their name.`}
            </div>
          </>
        ) : submittedWord ? (
          <div style={{ textAlign: "center", padding: "8px 0" }}>
            <div style={{ fontSize: "24px", marginBottom: "8px" }}>✅</div>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "16px", letterSpacing: "1px", color: "rgba(240,236,228,0.6)" }}>Clue submitted! Waiting for others…</div>
          </div>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Avatar name={currentPlayer?.name || "?"} size={42} />
            <div>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "13px", letterSpacing: "1.5px", color: "rgba(240,236,228,0.4)", textTransform: "uppercase" }}>Current Turn</div>
              <div style={{ fontWeight: 600, fontSize: "18px" }}>{currentPlayer?.name}</div>
            </div>
            <LiveDot />
          </div>
        )}
      </div>

      <div style={{ textAlign: "center", marginTop: "16px" }}>
        {lobby.players.map((p, i) => (
          <span key={p.id} style={S.dot(i < lobby.words.length || i === lobby.currentTurnIndex)} />
        ))}
      </div>
    </ScreenFrame>
  );
}
