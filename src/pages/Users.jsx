import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUsersList, deleteUser } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Users() {
  const [users, setUsers] = useState([]);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    setUsers(getUsersList());
  }, []);

  function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    deleteUser(id);
    setUsers(getUsersList());
  }

  return (
    <div style={{ padding: "40px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Users</h1>
        <Link
          to="/users/new"
          style={{
            background: "#2a9d4e",
            color: "white",
            padding: "8px 16px",
            borderRadius: "4px",
            textDecoration: "none",
          }}
        >
          + Add User
        </Link>
      </div>
      <hr />
      {users.length === 0 ? (
        <p>No users found. Create one!</p>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "white",
            borderRadius: "8px",
            overflow: "hidden",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <thead>
            <tr style={{ background: "#1d3557", color: "white" }}>
              <th style={{ padding: "12px", textAlign: "left" }}>Name</th>
              <th style={{ padding: "12px", textAlign: "left" }}>Email</th>
              <th style={{ padding: "12px", textAlign: "left" }}>Created</th>
              <th style={{ padding: "12px", textAlign: "center" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "12px" }}>
                  {u.name}
                  {u.id === currentUser?.id && (
                    <span style={{ color: "#1d3557", fontWeight: "bold", marginLeft: "5px" }}>
                      (You)
                    </span>
                  )}
                </td>
                <td style={{ padding: "12px" }}>{u.email}</td>
                <td style={{ padding: "12px" }}>
                  {new Date(u.createdAt).toLocaleDateString()}
                </td>
                <td style={{ padding: "12px", textAlign: "center" }}>
                  <Link
                    to={`/users/edit/${u.id}`}
                    style={{
                      color: "#1d3557",
                      marginRight: "10px",
                      fontWeight: "bold",
                    }}
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(u.id)}
                    style={{
                      background: "#e63946",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
