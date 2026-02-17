import FontLink from "../components/FontLink";
import { S } from "../styles/appStyles";

export default function FallbackScreen() {
  return (
    <div style={{ ...S.page, justifyContent: "center", alignItems: "center" }}>
      <FontLink />
      <div style={S.court} />
      <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "32px", color: "#ff6400", letterSpacing: "4px" }}>
        Loading…
      </div>
    </div>
  );
}
