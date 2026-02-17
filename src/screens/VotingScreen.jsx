import Avatar from "../components/Avatar";
import ScreenFrame from "../components/ScreenFrame";
import { S } from "../styles/appStyles";

export default function VotingScreen({
  lobby,
  error,
  myId,
  submittedVote,
  voteFor,
  setVoteFor,
  submitVote,
  loading
}) {
  const myVote = lobby.votes?.[myId];

  return (
    <ScreenFrame>
      <div style={S.logo}>VOTE</div>
      <div style={S.sub}>Who is the Imposter?</div>

      {error && <div style={S.errorBox}>{error}</div>}

      <div style={{ ...S.card, marginBottom: "20px" }}>
        <div style={S.label}>All Clues Given</div>
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {lobby.words.map((w, i) => (
            <span key={i} style={S.wordChip}>{w.playerName}: {w.word}</span>
          ))}
        </div>
      </div>

      {!myVote && !submittedVote ? (
        <div style={S.card}>
          <div style={S.label}>Select the Imposter</div>
          {lobby.players.map((p) => (
            p.id !== myId && (
              <div
                key={p.id}
                onClick={() => setVoteFor(p.id)}
                style={{
                  ...S.playerBadge,
                  cursor: "pointer",
                  border: voteFor === p.id ? "1px solid #ff6400" : "1px solid rgba(255,255,255,0.07)",
                  background: voteFor === p.id ? "rgba(255,100,0,0.12)" : "rgba(255,255,255,0.04)",
                  transition: "all 0.2s"
                }}
              >
                <Avatar name={p.name} />
                <div style={{ flex: 1, fontWeight: 600 }}>{p.name}</div>
                {voteFor === p.id && <span style={{ color: "#ff6400", fontSize: "20px" }}>●</span>}
              </div>
            )
          ))}
          <button style={{ ...S.btnPrimary, marginTop: "8px" }} onClick={submitVote} disabled={loading || !voteFor}>
            {loading ? "Voting…" : "Cast Vote 🗳️"}
          </button>
        </div>
      ) : (
        <div style={{ ...S.card, textAlign: "center" }}>
          <div style={{ fontSize: "28px", marginBottom: "8px" }}>🗳️</div>
          <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "16px", letterSpacing: "1px", color: "rgba(240,236,228,0.6)" }}>Vote cast! Waiting for others…</div>
          <div style={{ marginTop: "16px", display: "flex", justifyContent: "center", gap: "12px" }}>
            {lobby.players.map((p) => (
              <div key={p.id} style={{ textAlign: "center" }}>
                <Avatar name={p.name} />
                <div style={{ fontSize: "10px", marginTop: "4px", color: lobby.votes?.[p.id] ? "#4ade80" : "rgba(240,236,228,0.3)" }}>
                  {lobby.votes?.[p.id] ? "✓" : "…"}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </ScreenFrame>
  );
}
