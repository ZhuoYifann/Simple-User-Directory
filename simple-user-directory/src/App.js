import { useState, useEffect } from "react";
import "./index.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");

      if (!response.ok) {
        throw new Error("Something went wrong");
      }

      const data = await response.json();
      const firstFive = data.slice(0, 5);
      setUsers(firstFive);
    } catch (err) {
      setError("Failed to fetch users.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <p className="message">Loading users...</p>;
  }

  if (error) {
    return <p className="message">{error}</p>;
  }

  return (
    <div className="container">
      <h1 className="title">User List</h1>

      {users.map((user) => (
        <div key={user.id} className="card">
          <p className="name">{user.name}</p>
          <p className="info">📧 {user.email}</p>
          <p className="info">🏢 {user.company.name}</p>
        </div>
      ))}
    </div>
  );
}

export default App;