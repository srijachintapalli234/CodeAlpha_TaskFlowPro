import {
  FaTachometerAlt,
  FaProjectDiagram,
  FaTasks,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  return (
    <div
      style={{
        width: "250px",
        height: "100vh",
        background: "#1e293b",
        color: "white",
        padding: "20px",
      }}
    >
      <h2>TaskFlow Pro</h2>

      <div style={{ marginTop: "30px" }}>
        <p>
          <FaTachometerAlt /> Dashboard
        </p>

        <p>
          <FaProjectDiagram /> Projects
        </p>

        <p>
          <FaTasks /> Tasks
        </p>

        <p>
          <FaSignOutAlt /> Logout
        </p>
      </div>
    </div>
  );
}

export default Sidebar;