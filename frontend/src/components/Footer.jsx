function Footer() {
  return (
    <footer
      style={{
        background: "#111827",
        color: "white",
        padding: "20px",
        textAlign: "center",
        marginTop: "40px",
      }}
    >
      <h3 style={{ margin: 0 }}>🚀 TaskFlow Pro</h3>

      <p
        style={{
          marginTop: "10px",
          color: "#d1d5db",
        }}
      >
        Built with React • Node.js • Express • MongoDB
      </p>

      <p
        style={{
          marginTop: "10px",
          fontSize: "14px",
          color: "#9ca3af",
        }}
      >
        © 2026 Chintapalli Srija. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;