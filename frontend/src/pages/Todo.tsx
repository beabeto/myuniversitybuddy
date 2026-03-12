import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

type Todo = {
  id: number;
  task: string;
};

function TodoPage() {

  const [task, setTask] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  const navigate = useNavigate();

  const fetchTodos = () => {
    axios.get("http://localhost:3000/todos")
      .then(res => setTodos(res.data));
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = () => {
    if (!task) return;

    axios.post("http://localhost:3000/todos", { task })
      .then(() => {
        setTask("");
        fetchTodos();
      });
  };

  const deleteTodo = (id: number) => {
    axios.delete(`http://localhost:3000/todos/${id}`)
      .then(() => fetchTodos());
  };

  const startEdit = (todo: Todo) => {
    setTask(todo.task);
    setEditingId(todo.id);
  };

  const saveEdit = () => {
    const updated = todos.map(t =>
      t.id === editingId ? { ...t, task } : t
    );

    setTodos(updated);
    setTask("");
    setEditingId(null);
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      minHeight: "100vh",
      backgroundColor: "#eaf2ff",
      fontFamily: "Arial",
      paddingTop: "40px"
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
        width: "420px",
        padding: "25px",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.15)"
      }}>

        <h2 style={{
          textAlign: "center",
          color: "#1e3a8a",
          marginBottom: "20px"
        }}>
          Study Notes / Todo
        </h2>

        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>

          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter a task"
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #2563eb"
            }}
          />

          {editingId ? (
            <button
              onClick={saveEdit}
              style={{
                backgroundColor: "#16a34a",
                color: "white",
                border: "none",
                padding: "10px 15px",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Save
            </button>
          ) : (
            <button
              onClick={addTodo}
              style={{
                backgroundColor: "#2563eb",
                color: "white",
                border: "none",
                padding: "10px 15px",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Add
            </button>
          )}

        </div>

        <ul style={{ listStyle: "none", padding: 0 }}>

          {todos.map(todo => (
            <li key={todo.id} style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              backgroundColor: "#f0f5ff",
              padding: "10px",
              borderRadius: "6px",
              marginBottom: "10px",
              color: "#1e3a8a"
            }}>

              {todo.task}

              <div style={{ display: "flex", gap: "5px" }}>

                <button
                  onClick={() => startEdit(todo)}
                  style={{
                    backgroundColor: "#f59e0b",
                    color: "white",
                    border: "none",
                    padding: "6px 10px",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTodo(todo.id)}
                  style={{
                    backgroundColor: "#ef4444",
                    color: "white",
                    border: "none",
                    padding: "6px 10px",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                >
                  Delete
                </button>

              </div>

            </li>
          ))}

        </ul>

      </div>

    </div>
  );
}

export default TodoPage;