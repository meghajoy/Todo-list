import { useState } from "react";

export default function Todo() {
  const [todos, setTodos] = useState({
    title: "",
    description: "",
    completed: false,
  });
  const [list, setList] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setList([...list, todos]);
    setTodos({ title: "", description: "", completed: false });
  };

  return (
    <div>
      <div>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Title"
            value={todos.title}
            onChange={(e) => {
              setTodos({ ...todos, title: e.target.value });
            }}
          />
          <input
            type="text"
            placeholder="Description"
            value={todos.description}
            onChange={(e) => {
              setTodos({ ...todos, description: e.target.value });
            }}
          />
          <button type="submit">Add</button>
        </form>
      </div>
      <div>
        <h2>Todo Lists:</h2>
        {list.length === 0 ? (
          <p>No Todos</p>
        ) : (
          list.map((item, index) => (
            <div key={index}>
              <p>{item.title}</p>
              <p>{item.description}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
