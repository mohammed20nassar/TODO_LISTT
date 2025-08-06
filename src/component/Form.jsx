import React, { useState } from "react";
import shortid from "shortid";

const Form = (props) => {
  const [text, setText] = useState("");

  const handleChange = (e) => {
    setText(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    props.onSubmit({
      id: shortid.generate(),
      text: text,
      complete: false
    });
    setText("");
  };

  return (
    <div className="d-flex justify-content-center align-items-center mt-5" >
      <form className="text-center m-3" onSubmit={handleSubmit}>
        <input
          type="text"
          name="Todo"
          id="Todo"
          onChange={handleChange}
          value={text}
          placeholder="Add your task"
          className="form-control"
        />
        <button className="btn btn-dark rounded-5 m-2">ADD TODO</button>
      </form>
    </div>
  );
};

export default Form;

