import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { getUserById, createUser, updateUser } from "../services/api";

export default function UserForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (isEdit) {
      const user = getUserById(id);
      if (!user) {
        navigate("/users");
        return;
      }
      setName(user.name);
      setEmail(user.email);
    }
  }, [id, isEdit, navigate]);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    let result;
    if (isEdit) {
      result = updateUser(id, name, email);
    } else {
      if (!password) {
        setError("Password is required");
        return;
      }
      result = createUser(name, email, password);
    }
    if (result.error) {
      setError(result.error);
    } else {
      navigate("/users");
    }
  }

  return (
    <div style={{ padding: "40px", maxWidth: "400px", margin: "0 auto" }}>
      <h1>{isEdit ? "Edit User" : "Create User"}</h1>
      <hr />
      {error && (
        <p style={{ color: "red", background: "#ffe0e0", padding: "10px", borderRadius: "4px" }}>
          {error}
        </p>
      )}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
            Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
          />
        </div>
        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
          />
        </div>
        {!isEdit && (
          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
            />
          </div>
        )}
        <button
          type="submit"
          style={{
            background: "#1d3557",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            marginRight: "10px",
          }}
        >
          {isEdit ? "Update" : "Create"}
        </button>
        <Link
          to="/users"
          style={{
            color: "#666",
            padding: "10px 20px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            textDecoration: "none",
          }}
        >
          Cancel
        </Link>
      </form>
    </div>
  );
}
