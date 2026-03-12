import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100vh",
      backgroundColor: "#eaf2ff",
      fontFamily: "Arial"
    }}>

      <h1 style={{ color: "#1e3a8a", marginBottom: "40px" }}>
        My University Buddy Dashboard
      </h1>

      <div style={{ display: "flex", gap: "20px" }}>

        <Link to="/profile">
          <button style={{
            padding: "15px 30px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer"
          }}>
            Student Profile
          </button>
        </Link>

        <Link to="/todo">
          <button style={{
            padding: "15px 30px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer"
          }}>
            Study Notes / Todo
          </button>
        </Link>

      </div>

    </div>
  );
}

export default Dashboard;