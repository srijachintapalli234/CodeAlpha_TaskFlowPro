import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#4f46e5",
        padding: "15px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2
        style={{
          color: "white",
          margin: 0,
        }}
      >
        🚀 TaskFlow Pro
      </h2>

      <div>
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
            marginRight: "20px",
            fontWeight: "500",
          }}
        >
          Home
        </Link>

        <Link
          to="/dashboard"
          style={{
            color: "white",
            textDecoration: "none",
            marginRight: "20px",
            fontWeight: "500",
          }}
        >
          Dashboard
        </Link>

        <Link
          to="/projects"
          style={{
            color: "white",
            textDecoration: "none",
            marginRight: "20px",
            fontWeight: "500",
          }}
        >
          Projects
        </Link>

        <Link
          to="/about"
          style={{
            color: "white",
            textDecoration: "none",
            marginRight: "20px",
            fontWeight: "500",
          }}
        >
          About
        </Link>

        <Link
          to="/contact"
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: "500",
          }}
        >
          Contact
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;