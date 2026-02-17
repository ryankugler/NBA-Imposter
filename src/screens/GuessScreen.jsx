
import Avatar from "../components/Avatar";
import LiveDot from "../components/LiveDot";
import ScreenFrame from "../components/ScreenFrame";
import { countVotes } from "../lib/utils";
import { S } from "../styles/appStyles";

export default function GuessScreen({
  lobby,
  error,
  votedOutPlayer,
  amIActualImposter,
  guessInput,
  setGuessInput,
  submitGuess,
  loading,
  submittedGuess,
  skipGuess,
  isHost
}) {
  const voteCounts = countVotes(lobby.votes || {});

  return (
    <ScreenFrame>
      <div style={S.logo}>FINAL GUESS</div>
      <div style={S.sub}>The Imposter's Last Stand</div>

      {error && <div style={S.errorBox}>{error}</div>}

      <div style={{ ...S.card, marginBottom: "20px" }}>
        <div style={S.label}>Vote Results</div>
        {lobby.players.map((p) => {
          const votes = voteCounts[p.id] || 0;
          const isVotedOut = p.id === lobby.votedOut;
          return (
            <div key={p.id} style={{ ...S.playerBadge, border: isVotedOut ? "1px solid rgba(255,100,0,0.3)" : "1px solid rgba(255,255,255,0.07)", background: isVotedOut ? "rgba(255,100,0,0.1)" : "rgba(255,255,255,0.04)" }}>
              <Avatar name={p.name} />
              <div style={{ flex: 1, fontWeight: 600 }}>{p.name}</div>
              <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "24px", color: votes > 0 ? "#ff6400" : "rgba(240,236,228,0.2)" }}>{votes} <span style={{ fontSize: "12px", fontFamily: "'DM Sans',sans-serif", color: "rgba(240,236,228,0.3)" }}>vote{votes !== 1 ? "s" : ""}</span></div>
              {isVotedOut && <span style={{ fontSize: "18px" }}>👆</span>}
            </div>
          );
        })}
        <div style={{ marginTop: "12px", fontSize: "14px", color: "rgba(240,236,228,0.5)", textAlign: "center" }}>
          <span style={{ color: "#ff6400", fontWeight: 600 }}>{votedOutPlayer?.name}</span> was voted out.
        </div>
      </div>

      {amIActualImposter ? (
        <div style={{ ...S.card, border: "1px solid rgba(255,50,50,0.25)" }}>
          <div style={{ ...S.label, color: "#ff6b6b" }}>You are the Imposter — Guess the NBA Star!</div>
          <div style={{ fontSize: "13px", color: "rgba(240,236,228,0.5)", marginBottom: "14px" }}>
            A correct guess earns you <span style={{ color: "#ff6400", fontWeight: 700 }}>5 points</span>.
          </div>
          <input
            style={S.input}
            placeholder="Full player name…"
            value={guessInput}
            onChange={(e) => setGuessInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submitGuess()}
            autoFocus
          />
          <div style={{ marginTop: "12px" }}>
            <button style={S.btnPrimary} onClick={submitGuess} disabled={loading || submittedGuess}>
              {loading ? "Guessing…" : "Submit Guess 🎯"}
            </button>
            <button style={S.btnDanger} onClick={skipGuess} disabled={loading}>
              Pass (no guess)
            </button>
          </div>
        </div>
      ) : (
        <div style={{ ...S.card, textAlign: "center" }}>
          <div style={{ fontSize: "28px", marginBottom: "8px" }}>🎯</div>
          <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "18px", letterSpacing: "1px" }}>The Imposter is guessing…</div>
          <div style={{ color: "rgba(240,236,228,0.4)", fontSize: "14px", marginTop: "8px" }}>
            <LiveDot /> Waiting for their answer
          </div>
          {isHost && (
            <button style={{ ...S.btnDanger, marginTop: "16px" }} onClick={skipGuess} disabled={loading}>
              Host: Skip Guess
            </button>
          )}
        </div>
      )}
    </ScreenFrame>
  );
}
