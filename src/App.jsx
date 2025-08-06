import "bootstrap/dist/css/bootstrap.min.css";
import Form from "./component/Form";
import { useState } from "react";
import Todo from "./component/Todo";

function App() {
  let [todos, setTodos] = useState([]);
  const [todoToShow, settodoToShow] = useState("all");
  const [ALLComplete, setALLComplete] = useState(true);

  const AddTodo = (todo) => {
    setTodos([todo, ...todos]);
  };
  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };
  const updateTodoToShow = (s) => {
    settodoToShow(s);
  };
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, complete: !todo.complete } : todo
      )
    );
  };
  const removeAllCompleteTodo = () => {
    setTodos(todos.filter((todo) => !todo.complete));
  };
  if (todoToShow === "active") {
    todos = todos.filter((todo) => !todo.complete);
  } else if (todoToShow === "complete") {
    todos = todos.filter((todo) => todo.complete);
  }
  return (
    <>
      <Form onSubmit={AddTodo} />
      {todos.map((todo) => (
        <Todo
          key={todo.id}
          Todo={todo}
          onDelete={() => handleDelete(todo.id)}
          onToggleComplete={() => toggleComplete(todo.id)}
        />
      ))}
      <div className="text-center">
        <button
          type="button"
          className="btn btn-dark rounded-5 m-2"
          onClick={() => updateTodoToShow("all")}
        >
          All
        </button>
        <button
          type="button"
          className="btn btn-dark rounded-5 m-2"
          onClick={() => updateTodoToShow("active")}
        >
          Active
        </button>
        <button
          type="button"
          className="btn btn-dark rounded-5 m-2"
          onClick={() => updateTodoToShow("complete")}
        >
          Complete
        </button>
        <br />
        <button
          type="button"
          className="btn btn-dark rounded-5 mt-2"
          onClick={() => removeAllCompleteTodo()}
        >
          remove all Complete
        </button>
        <br />
        <button
          type="button"
          className="btn btn-dark rounded-5 mt-2"
          onClick={() =>{
            setTodos(
              todos.map((todo) => ({
                ...todo,
                complete: ALLComplete,
              }))
            );
             setALLComplete(!ALLComplete)
          }}
        >
          all Complete {`${ALLComplete}`}
        </button>
      </div>
    </>
  );
}

export default App;
