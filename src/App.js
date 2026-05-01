import { useState, useEffect } from "react";

function App() {
  const [data, setData] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setData(data));
  }, []);

return (
  <div>
    <h1>Users</h1>

    {data.map(user => (
      <p key={user.id}>{user.name}</p>
    ))}

    <input onChange={(e) => setName(e.target.value)} />

    <button onClick={() => {
      const newUser = {
        id: data.length + 1,
        name: name
      };
      setData([...data, newUser]);  // THIS ADDS
    }}>
      Add
    </button>
  </div>
);
}

export default App;