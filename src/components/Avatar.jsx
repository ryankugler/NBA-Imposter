import { S } from "../styles/appStyles";

export default function Avatar({ name, size = 36, color }) {
  const colors = [
    "linear-gradient(135deg,#ff6400,#b33a00)",
    "linear-gradient(135deg,#3a7bd5,#00d2ff)",
    "linear-gradient(135deg,#11998e,#38ef7d)",
    "linear-gradient(135deg,#7f00ff,#e100ff)",
    "linear-gradient(135deg,#f7971e,#ffd200)"
  ];
  const bg = color || colors[(name.charCodeAt(0) + name.length) % colors.length];

  return (
    <div style={{ ...S.avatar, width: size, height: size, fontSize: size * 0.44, background: bg }}>
      {name[0].toUpperCase()}
    </div>
  );
}
