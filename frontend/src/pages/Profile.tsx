import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

type Profile = {
  name: string;
  course: string;
  year: string;
  email: string;
};

function Profile() {

  const [profile, setProfile] = useState<Profile | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:3000/profile")
      .then(res => setProfile(res.data));
  }, []);

  if (!profile) return <p style={{textAlign:"center", color:"#1e3a8a"}}>Loading...</p>;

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

      <button
        onClick={() => navigate("/")}
        style={{
          marginBottom: "20px",
          padding: "8px 15px",
          border: "none",
          backgroundColor: "#2563eb",
          color: "white",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        ← Back to Dashboard
      </button>

      <div style={{
        backgroundColor: "#ffffff",
        borderRadius: "12px",
        width: "350px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
        overflow: "hidden"
      }}>

        <div style={{
          backgroundColor: "#2563eb",
          color: "white",
          padding: "20px",
          textAlign: "center",
          fontSize: "22px",
          fontWeight: "bold"
        }}>
          Student Profile
        </div>

        <div style={{ padding: "20px", color: "#1e3a8a" }}>

          <p><strong>Name:</strong> {profile.name}</p>
          <p><strong>Course:</strong> {profile.course}</p>
          <p><strong>Year:</strong> {profile.year}</p>
          <p><strong>Email:</strong> {profile.email}</p>

        </div>

      </div>

    </div>
  );
}

export default Profile;