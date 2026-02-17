
export default function LiveDot() {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
      <span
        style={{
          width: "8px",
          height: "8px",
          borderRadius: "50%",
          background: "#4ade80",
          boxShadow: "0 0 0 0 rgba(74,222,128,0.5)",
          animation: "pulse 1.4s infinite"
        }}
      />
      <style>{`@keyframes pulse { 0%{box-shadow:0 0 0 0 rgba(74,222,128,0.4)} 70%{box-shadow:0 0 0 8px rgba(74,222,128,0)} 100%{box-shadow:0 0 0 0 rgba(74,222,128,0)} }`}</style>
    </span>
  );
}
