export default function SiteFooter() {
  return (
    <footer className="wrap" style={{ paddingBottom: 48, display: "flex", flexWrap: "wrap", gap: "20px 40px", justifyContent: "space-between", alignItems: "center", fontSize: 14, color: "var(--stone)" }}>
      <img src="/logo_white.png" alt="Tru Studio" style={{ height: 30, width: "auto" }} />
      <span>Lagos, Nigeria. Filming worldwide.</span>
      <span>© {new Date().getFullYear()} The Tru Studio, RC 8545211</span>
    </footer>
  );
}
