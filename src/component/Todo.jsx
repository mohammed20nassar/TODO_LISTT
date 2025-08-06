const Todo = (props) => {
  return (
    <div className=" d-flex justify-content-center ">
      <div className=" d-flex justify-content-around w-25">
        <div
          className="text-light"
          style={{
            textDecoration: props.Todo.complete ? "line-through" : "none",
          }}
          onClick={props.onToggleComplete}
        >
          {props.Todo.text}
        </div>
        <button
          type="button"
          className="btn btn-danger"
          onClick={props.onDelete}
        >
          x
        </button>
      </div>
    </div>
  );
};
export default Todo;
