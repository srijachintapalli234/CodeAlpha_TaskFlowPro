import Navbar from "../components/Navbar";

function Contact() {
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
          Contact Us
        </h1>

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "12px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            maxWidth: "750px",
          }}
        >
          <h2
            style={{
              color: "#4f46e5",
              marginBottom: "20px",
            }}
          >
            👩‍💻 Developer Information
          </h2>

          <p style={{ fontSize: "17px", marginBottom: "12px" }}>
            <strong>Name:</strong> Chintapalli Srija
          </p>

          <p style={{ fontSize: "17px", marginBottom: "12px" }}>
            <strong>Project:</strong> TaskFlow Pro
          </p>

          <p style={{ fontSize: "17px", marginBottom: "12px" }}>
            <strong>Email:</strong>{" "}
            <a
              href="mailto:srijachintapalli234@gmail.com"
              style={{
                color: "#4f46e5",
                textDecoration: "none",
                fontWeight: "500",
              }}
            >
              srijachintapalli234@gmail.com
            </a>
          </p>

          <p style={{ fontSize: "17px", marginBottom: "12px" }}>
            <strong>GitHub:</strong>{" "}
            <a
              href="https://github.com/srijachintapalli234"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#4f46e5",
                textDecoration: "none",
                fontWeight: "500",
              }}
            >
              github.com/srijachintapalli234
            </a>
          </p>

          <p style={{ fontSize: "17px", marginBottom: "12px" }}>
            <strong>LinkedIn:</strong>{" "}
            <a
              href="https://www.linkedin.com/in/chintapalli-srija"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#4f46e5",
                textDecoration: "none",
                fontWeight: "500",
              }}
            >
              linkedin.com/in/chintapalli-srija
            </a>
          </p>

          <hr
            style={{
              margin: "25px 0",
              border: "1px solid #e5e7eb",
            }}
          />

          <p
            style={{
              color: "#6b7280",
              fontSize: "17px",
              lineHeight: "1.8",
            }}
          >
            Thank you for visiting <strong>TaskFlow Pro</strong>.
            This project was developed using the MERN Stack
            (MongoDB, Express.js, React.js, and Node.js) to simplify
            project and task management. Feel free to connect with me for
            internships, collaborations, project discussions, or technical
            feedback.
          </p>
        </div>
      </div>
    </>
  );
}

export default Contact;