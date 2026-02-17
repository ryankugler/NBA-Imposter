import Avatar from "../components/Avatar";
import LiveDot from "../components/LiveDot";
import ScreenFrame from "../components/ScreenFrame";
import { S } from "../styles/appStyles";

export default function ResultsScreen({
  lobby,
  imposterPlayer,
  imposterIsVotedOut,
  myId,
  isHost,
  playAgain,
  loading
}) {
  const correct = lobby.imposterGuess?.toLowerCase() === lobby.nbaPlayer?.toLowerCase();
  const sorted = [...lobby.players].sort((a, b) => b.score - a.score);

  return (
    <ScreenFrame>
      <div style={S.logo}>RESULTS</div>
      <div style={S.sub}>Round {lobby.round || 1} Complete</div>

      <div style={{ ...S.card, textAlign: "center", background: "rgba(255,100,0,0.06)", border: "1px solid rgba(255,100,0,0.2)", marginBottom: "20px" }}>
        <div style={S.label}>The Secret NBA Star Was</div>
        <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "42px", letterSpacing: "2px", color: "#ff6400" }}>{lobby.nbaPlayer}</div>
        <hr style={S.divider} />
        <div style={S.label}>The Imposter Was</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", marginTop: "8px" }}>
          <Avatar name={imposterPlayer?.name || "?"} size={44} />
          <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "28px", letterSpacing: "2px", color: imposterIsVotedOut ? "#4ade80" : "#ff6b6b" }}>
            {imposterPlayer?.name}
            <span style={{ fontSize: "18px", marginLeft: "8px" }}>{imposterIsVotedOut ? "🎯" : "🕵️"}</span>
          </div>
        </div>
        <div style={{ fontSize: "13px", color: "rgba(240,236,228,0.5)", marginTop: "8px" }}>
          {imposterIsVotedOut ? "Players voted correctly!" : "Imposter escaped the vote!"}
        </div>
        <hr style={S.divider} />
        <div style={S.label}>Imposter's Guess</div>
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "20px", fontWeight: 600, color: correct ? "#4ade80" : "#ff6b6b" }}>
          {lobby.imposterGuess === "—" ? "No guess made" : `"${lobby.imposterGuess}"`}
          <span style={{ marginLeft: "8px" }}>{correct ? "✅ Correct! (+5 pts)" : lobby.imposterGuess === "—" ? "" : "❌ Wrong"}</span>
        </div>
      </div>

      <div style={S.card}>
        <div style={S.sectionTitle}>Scoreboard</div>
        <div style={{ height: "4px" }} />
        {sorted.map((p, i) => {
          const isTop = i === 0;
          const isMe = p.id === myId;
          return (
            <div key={p.id} style={{ ...S.scoreRow, background: isTop ? "rgba(255,100,0,0.1)" : "rgba(255,255,255,0.03)", border: isMe ? "1px solid rgba(255,100,0,0.3)" : "1px solid transparent" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "22px", color: "rgba(240,236,228,0.25)", width: "24px" }}>{i + 1}</div>
                <Avatar name={p.name} size={34} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: "15px" }}>{p.name} {p.id === imposterPlayer?.id && <span style={{ fontSize: "11px", color: "#ff6400", fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "1px" }}>IMPOSTER</span>}</div>
                  {isMe && <div style={{ fontSize: "11px", color: "rgba(240,236,228,0.35)" }}>you</div>}
                </div>
              </div>
              <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "32px", color: isTop ? "#ff6400" : "#f0ece4" }}>
                {p.score}
                <span style={{ fontSize: "13px", color: "rgba(240,236,228,0.4)", fontFamily: "'DM Sans', sans-serif", marginLeft: "2px" }}>pts</span>
              </div>
            </div>
          );
        })}
      </div>

      {isHost ? (
        <button style={S.btnPrimary} onClick={playAgain} disabled={loading}>
          {loading ? "Resetting…" : "🏀 Play Again"}
        </button>
      ) : (
        <div style={{ ...S.card, textAlign: "center", color: "rgba(240,236,228,0.5)" }}>
          <LiveDot /> Waiting for host to start next round…
        </div>
      )}
    </ScreenFrame>
  );
}
