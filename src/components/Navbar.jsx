import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px",
        background: "#1d3557",
      }}
    >
      <h2 style={{ color: "white" }}>Supplementary Assessment</h2>

      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <Link style={{ color: "white" }} to="/">
          Home
        </Link>
        <Link style={{ color: "white" }} to="/student">
          Student
        </Link>
        <Link style={{ color: "white" }} to="/about">
          About
        </Link>
        {user && (
          <Link style={{ color: "white" }} to="/users">
            Users
          </Link>
        )}
        {user ? (
          <>
            <span style={{ color: "#a8dadc" }}>{user.name}</span>
            <button
              onClick={logout}
              style={{
                background: "transparent",
                color: "white",
                border: "1px solid white",
                padding: "5px 12px",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              style={{
                color: "white",
                border: "1px solid white",
                padding: "5px 12px",
                borderRadius: "4px",
              }}
            >
              Login
            </Link>
            <Link
              to="/signup"
              style={{
                background: "white",
                color: "#1d3557",
                padding: "5px 12px",
                borderRadius: "4px",
                fontWeight: "bold",
              }}
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
