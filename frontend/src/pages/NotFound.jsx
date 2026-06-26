import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f7fb",
      }}
    >
      <h1
        style={{
          fontSize: "80px",
          color: "#4f46e5",
          margin: 0,
        }}
      >
        404
      </h1>

      <h2>Page Not Found</h2>

      <p style={{ color: "#6b7280" }}>
        The page you are looking for doesn't exist.
      </p>

      <Link
        to="/"
        style={{
          marginTop: "20px",
          background: "#4f46e5",
          color: "white",
          padding: "12px 25px",
          borderRadius: "8px",
          textDecoration: "none",
        }}
      >
        Go Home
      </Link>
    </div>
  );
}

export default NotFound;