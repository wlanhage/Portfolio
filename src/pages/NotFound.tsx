import { Link } from "react-router-dom";

const NotFound = () => (
  <div
    style={{
      minHeight: "100vh",
      background: "#eceae5",
      color: "#0a0a0a",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 28,
      padding: 24,
      fontFamily: '"Space Grotesk", system-ui, sans-serif',
      textAlign: "center",
    }}
  >
    <div
      style={{
        fontFamily: '"Archivo", sans-serif',
        fontWeight: 900,
        fontSize: "clamp(80px, 22vw, 240px)",
        lineHeight: 0.85,
        letterSpacing: "-0.02em",
      }}
    >
      404
    </div>
    <p
      style={{
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: 12,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: "#666460",
      }}
    >
      Page not found
    </p>
    <Link
      to="/"
      style={{
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: 13,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        textDecoration: "none",
        color: "#0a0a0a",
        borderBottom: "1px solid #0a0a0a",
        paddingBottom: 2,
      }}
    >
      ← Back home
    </Link>
  </div>
);

export default NotFound;
