import FontLink from "./FontLink";
import { S } from "../styles/appStyles";

export default function ScreenFrame({ children }) {
  return (
    <div style={S.page}>
      <FontLink />
      <div style={S.court} />
      <div style={S.lines} />
      <div style={S.container}>{children}</div>
    </div>
  );
}
