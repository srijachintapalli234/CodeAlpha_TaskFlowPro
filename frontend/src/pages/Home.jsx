import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
function Home() {
  return (
    <>
      <Navbar />

      <div
        style={{
          background: "#f5f7fb",
          minHeight: "100vh",
          padding: "60px 40px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "48px",
            color: "#111827",
            marginBottom: "20px",
          }}
        >
          🚀 TaskFlow Pro
        </h1>

        <p
          style={{
            fontSize: "22px",
            color: "#6b7280",
            maxWidth: "800px",
            margin: "0 auto 40px",
            lineHeight: "1.8",
          }}
        >
          A modern Project Management System built using the MERN Stack.
          Organize projects, manage tasks, track progress, and boost your
          productivity with an easy-to-use dashboard.
        </p>

        <div>
          <Link to="/register">
            <button
              style={{
                padding: "15px 35px",
                background: "#4f46e5",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "18px",
                marginRight: "20px",
              }}
            >
              Get Started
            </button>
          </Link>

          <Link to="/login">
            <button
              style={{
                padding: "15px 35px",
                background: "#16a34a",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "18px",
              }}
            >
              Login
            </button>
          </Link>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "25px",
            marginTop: "70px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              width: "280px",
              background: "white",
              padding: "25px",
              borderRadius: "12px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h2>📁 Projects</h2>
            <p>Create and manage unlimited projects.</p>
          </div>

          <div
            style={{
              width: "280px",
              background: "white",
              padding: "25px",
              borderRadius: "12px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h2>✅ Tasks</h2>
            <p>Track task progress and completion easily.</p>
          </div>

          <div
            style={{
              width: "280px",
              background: "white",
              padding: "25px",
              borderRadius: "12px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h2>📊 Dashboard</h2>
            <p>Monitor project statistics in real time.</p>
          </div>
        </div>
      </div>
          <Footer />
    </>
  );
}

export default Home;