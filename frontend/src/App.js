import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

  // Fetch users
  useEffect(() => {
    axios.get("http://localhost:5000/api/users")
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  }, []);

  // Add user
  const addUser = async () => {
    if (!name) return;
    try {
      const res = await axios.post("http://localhost:5000/api/users", { name });
      setUsers([...users, res.data]);
      setName("");
    } catch (err) {
      console.error(err);
    }
  };

  // Delete user
  const deleteUser = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/users/${id}`);
      setUsers(users.filter(u => u._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Data</h1>

      <h2>Users:</h2>
      <ul>
        {users.map(u => (
          <li key={u._id}>
            {u.name} 
            <button onClick={() => deleteUser(u._id)}>❌</button>
          </li>
        ))}
      </ul>

      <h2>Add User:</h2>
      <input 
        type="text"
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Enter name"
      />
      <button onClick={addUser}>Add</button>
    </div>
  );
}

export default App;
