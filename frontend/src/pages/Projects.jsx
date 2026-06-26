import Navbar from "../components/Navbar";

function Projects() {
  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "40px",
          background: "#f5f7fb",
          minHeight: "100vh",
        }}
      >
        <h1
          style={{
            color: "#111827",
            marginBottom: "30px",
          }}
        >
          Our Project
        </h1>

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "12px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            marginBottom: "30px",
          }}
        >
          <h2>🚀 TaskFlow Pro</h2>

          <p
            style={{
              color: "#4b5563",
              lineHeight: "1.8",
            }}
          >
            TaskFlow Pro is a Project Management Tool that helps users
            organize projects, manage daily tasks, monitor progress,
            and improve productivity through an easy-to-use dashboard.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              width: "250px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3>⚛️ Frontend</h3>
            <p>React.js</p>
          </div>

          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              width: "250px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3>🟢 Backend</h3>
            <p>Node.js + Express.js</p>
          </div>

          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              width: "250px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3>🍃 Database</h3>
            <p>MongoDB</p>
          </div>

          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              width: "250px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3>🔐 Authentication</h3>
            <p>JWT Authentication</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Projects;