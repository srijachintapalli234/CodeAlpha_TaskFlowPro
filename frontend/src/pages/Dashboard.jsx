import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Dashboard() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalTasks: 0,
    pendingTasks: 0,
  });

  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [selectedProject, setSelectedProject] = useState("");

  useEffect(() => {
    fetchDashboard();
    fetchProjects();
    fetchTasks();
  }, []);

  const fetchDashboard = async () => {
    try {
      const { data } = await API.get("/dashboard");
      setStats(data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchProjects = async () => {
    try {
      const { data } = await API.get("/projects");
      setProjects(data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchTasks = async () => {
    try {
      const { data } = await API.get("/tasks");
      setTasks(data);
    } catch (error) {
      console.log(error);
    }
  };

  const createProject = async () => {
    try {
      await API.post("/projects", {
        title,
        description,
      });

      setTitle("");
      setDescription("");

      fetchDashboard();
      fetchProjects();
    } catch (error) {
      console.log(error);
    }
  };

  const createTask = async () => {
    try {
      await API.post("/tasks", {
        title: taskTitle,
        description: taskDescription,
        projectId: selectedProject,
      });

      setTaskTitle("");
      setTaskDescription("");
      setSelectedProject("");

      fetchDashboard();
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const updateTaskStatus = async (id, status) => {
    try {
      await API.put(`/tasks/${id}`, { status });
      fetchTasks();
      fetchDashboard();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
      fetchDashboard();
    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("userInfo");
    window.location.href = "/";
  };
    return (
  <>
    <Navbar />

    <div
      style={{
        padding: "30px",
        background: "#f5f7fb",
        minHeight: "100vh",
      }}
    > <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
       <div>
  <h1
    style={{
      margin: 0,
      fontSize: "32px",
      color: "#111827",
    }}
  >
    🚀 TaskFlow Pro
  </h1>

  <p
    style={{
      color: "#6b7280",
      marginTop: "5px",
      marginBottom: "0px",
    }}
  >
    Project Management Dashboard
  </p>

  <p
    style={{
      color: "#64748b",
      fontSize: "15px",
      marginTop: "8px",
      marginBottom: "0px",
    }}
  >
    Welcome Back, Srija 👋
  </p>
</div>

        <button
          onClick={logout}
          style={{
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "12px 24px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "600",
  boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
}}
        >
          Logout
        </button>
      </div>

      {/* Dashboard Cards */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            background: "#4f46e5",
            color: "white",
            padding: "20px",
            borderRadius: "12px",
            width: "220px",
          }}
        >
          <h3>Total Projects</h3>
          <h2>{stats.totalProjects}</h2>
        </div>

        <div
          style={{
            background: "#16a34a",
            color: "white",
            padding: "20px",
            borderRadius: "12px",
            width: "220px",
          }}
        >
          <h3>Total Tasks</h3>
          <h2>{stats.totalTasks}</h2>
        </div>

        <div
          style={{
            background: "#f59e0b",
            color: "white",
            padding: "20px",
            borderRadius: "12px",
            width: "220px",
          }}
        >
          <h3>Pending Tasks</h3>
          <h2>{stats.pendingTasks}</h2>
        </div>
      </div>

      {/* Create Project */}
      <h2>Create Project</h2>

      <input
  type="text"
  placeholder="Project Title"
  value={title}
  onChange={(e) => setTitle(e.target.value)}
  style={{
    width: "250px",
    padding: "12px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    marginRight: "10px",
  }}
/>

      <input
  type="text"
  placeholder="Description"
  value={description}
  onChange={(e) => setDescription(e.target.value)}
  style={{
    width: "250px",
    padding: "12px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    marginRight: "10px",
  }}
/>

      <button
  onClick={createProject}
  style={{
    padding: "12px 20px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  }}
>
  Create Project
</button>

      <br />
      <br />

      <h2>Projects</h2>
            {projects.map((project) => (
        <div
          key={project._id}
          style={{
            background: "white",
            padding: "15px",
            marginTop: "10px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>
      ))}

      <br />

      <h2>Create Task</h2>

      <select
  value={selectedProject}
  onChange={(e) => setSelectedProject(e.target.value)}
  style={{
    padding: "12px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    marginRight: "10px",
  }}
>
        <option value="">Select Project</option>

        {projects.map((project) => (
          <option key={project._id} value={project._id}>
            {project.title}
          </option>
        ))}
      </select>

      <input
  type="text"
  placeholder="Task Title"
  value={taskTitle}
  onChange={(e) => setTaskTitle(e.target.value)}
  style={{
    width: "250px",
    padding: "12px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    marginLeft: "10px",
    marginRight: "10px",
  }}
/>

      <input
  type="text"
  placeholder="Task Description"
  value={taskDescription}
  onChange={(e) => setTaskDescription(e.target.value)}
  style={{
    width: "250px",
    padding: "12px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    marginRight: "10px",
  }}
/>

      <button
  onClick={createTask}
  style={{
    padding: "12px 20px",
    background: "#16a34a",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  }}
>
  Create Task
</button>
      <br />
      <br />

      <h2>Tasks</h2>

      <input
  type="text"
  placeholder="Search Tasks..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
    width: "300px",
    padding: "12px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    marginBottom: "20px",
    outline: "none",
  }}
/>
            {tasks.length > 0 ? (
        <table
          style={{
            width: "100%",
            background: "white",
            borderCollapse: "collapse",
            borderRadius: "10px",
            overflow: "hidden",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#4f46e5",
                color: "white",
              }}
            >
              <th style={{ padding: "12px" }}>Task</th>
              <th style={{ padding: "12px" }}>Description</th>
              <th style={{ padding: "12px" }}>Status</th>
              <th style={{ padding: "12px" }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {tasks
              .filter((task) =>
                task.title
                  .toLowerCase()
                  .includes(search.toLowerCase())
              )
              .map((task) => (
                <tr
                  key={task._id}
                  style={{
                    borderBottom: "1px solid #ddd",
                  }}
                >
                  <td style={{ padding: "12px" }}>
                    {task.title}
                  </td>

                  <td style={{ padding: "12px" }}>
                    {task.description}
                  </td>

                  <td style={{ padding: "12px" }}>
                    {task.status}
                  </td>

                  <td style={{ padding: "12px" }}>
                    <button
                      onClick={() =>
                        updateTaskStatus(
                          task._id,
                          "In Progress"
                        )
                      }
                      style={{
                        marginRight: "5px",
                        background: "#f59e0b",
                        color: "white",
                        border: "none",
                        padding: "6px 10px",
                        borderRadius: "5px",
                      }}
                    >
                      Progress
                    </button>

                    <button
                      onClick={() =>
                        updateTaskStatus(
                          task._id,
                          "Completed"
                        )
                      }
                      style={{
                        marginRight: "5px",
                        background: "#16a34a",
                        color: "white",
                        border: "none",
                        padding: "6px 10px",
                        borderRadius: "5px",
                      }}
                    >
                      Complete
                    </button>

                    <button
                      onClick={() =>
                        deleteTask(task._id)
                      }
                      style={{
                        background: "#dc2626",
                        color: "white",
                        border: "none",
                        padding: "6px 10px",
                        borderRadius: "5px",
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
           ) : (
        <p>No Tasks Found</p>
      )}
    </div>
  </>
);
}

export default Dashboard;