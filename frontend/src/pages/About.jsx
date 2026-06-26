import Navbar from "../components/Navbar";

function About() {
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
            marginBottom: "20px",
          }}
        >
          About TaskFlow Pro
        </h1>

        <p
          style={{
            fontSize: "18px",
            lineHeight: "1.8",
            color: "#4b5563",
            maxWidth: "900px",
          }}
        >
          TaskFlow Pro is a modern Project Management System designed to
          help individuals and teams organize their work efficiently.

          Users can create projects, assign tasks, update task status,
          monitor project progress, and manage work in one place.

          This application is developed using the MERN Stack
          (MongoDB, Express.js, React.js and Node.js) with JWT
          Authentication for secure access.
        </p>

        <br />

        <h2>✨ Features</h2>

        <ul
          style={{
            fontSize: "17px",
            lineHeight: "2",
            color: "#374151",
          }}
        >
          <li>Create Projects</li>
          <li>Create Tasks</li>
          <li>Update Task Status</li>
          <li>Delete Tasks</li>
          <li>Search Tasks</li>
          <li>Dashboard Analytics</li>
          <li>User Authentication</li>
          <li>Responsive Design</li>
        </ul>
      </div>
    </>
  );
}

export default About;