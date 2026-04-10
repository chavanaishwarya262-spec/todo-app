import { useState } from "react";

function App() {
  const [todo, setTodo] = useState("");
  const [date, setDate] = useState("");
  const [todos, setTodos] = useState([
    { text: "Buy Cloths", date: "4/10/2025" },
    { text: "Go to office", date: "13/12/2025" }
  ]);

  const addTodo = () => {
    if (!todo || !date) return;
    setTodos([...todos, { text: todo, date }]);
    setTodo("");
    setDate("");
  };

  const deleteTodo = (index) => {
    const newList = todos.filter((_, i) => i !== index);
    setTodos(newList);
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-5">TODO List</h1>

      <div className="row mb-4">
        <div className="col-md-5">
          <input
            type="text"
            className="form-control"
            placeholder="Add ToDo here"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <input
            type="date"
            className="form-control"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <button className="btn btn-success w-100" onClick={addTodo}>
            Add
          </button>
        </div>
      </div>

      {todos.map((item, index) => (
        <div className="row mb-3 align-items-center" key={index}>
          <div className="col-md-5">{item.text}</div>
          <div className="col-md-4">{item.date}</div>
          <div className="col-md-3">
            <button
              className="btn btn-danger w-100"
              onClick={() => deleteTodo(index)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;