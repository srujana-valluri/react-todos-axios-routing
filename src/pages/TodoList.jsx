import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTodos } from "../api/todoService";

const TodoList = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    getTodos()
      .then((data) => setTodos(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Todo List</h2>

      {todos.map((todo) => (
        <div
          key={todo.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "8px",
          }}
        >
          <Link to={`/todo/${todo.id}`}>
            <h4>{todo.title}</h4>
          </Link>
          <p>Status: {todo.completed ? "Completed ✅" : "Pending ❌"}</p>
        </div>
      ))}
    </div>
  );
};

export default TodoList;
