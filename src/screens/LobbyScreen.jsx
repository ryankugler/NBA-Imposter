import Avatar from "../components/Avatar";
import LiveDot from "../components/LiveDot";
import ScreenFrame from "../components/ScreenFrame";
import { S } from "../styles/appStyles";

export default function LobbyScreen({ lobby, error, myId, isHost, startGame, loading }) {
  return (
    <ScreenFrame>
      <div style={S.logo}>NBA IMPOSTER</div>

      <div style={{ textAlign: "center", marginBottom: "24px" }}>
        <div style={S.label}>Lobby Code</div>
        <div style={S.codeBox}>{lobby.code}</div>
        <div style={{ fontSize: "13px", color: "rgba(240,236,228,0.4)" }}>Share this code with friends</div>
      </div>

      {error && <div style={S.errorBox}>{error}</div>}

      <div style={S.card}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <div style={S.sectionTitle}>Players</div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "rgba(240,236,228,0.5)" }}>
            <LiveDot /> {lobby.players.length} / 8
          </div>
        </div>
        {lobby.players.map((p) => (
          <div key={p.id} style={S.playerBadge}>
            <Avatar name={p.name} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: "15px" }}>{p.name} {p.id === myId && <span style={{ color: "rgba(240,236,228,0.35)", fontSize: "12px" }}>(you)</span>}</div>
              <div style={{ fontSize: "12px", color: "rgba(240,236,228,0.35)", fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "1px" }}>Score: {p.score}</div>
            </div>
            {p.id === lobby.hostId && <span style={{ ...S.pill, marginBottom: 0, fontSize: "11px" }}>HOST</span>}
          </div>
        ))}
      </div>

      {isHost ? (
        <button style={S.btnPrimary} onClick={startGame} disabled={loading || lobby.players.length < 2}>
          {loading ? "Starting…" : lobby.players.length < 2 ? "Waiting for Players…" : "🏀 Start Game"}
        </button>
      ) : (
        <div style={{ ...S.card, textAlign: "center", color: "rgba(240,236,228,0.5)", fontSize: "15px" }}>
          <LiveDot /> Waiting for host to start…
        </div>
      )}
    </ScreenFrame>
  );
}
