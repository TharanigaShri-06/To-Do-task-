// const handleAdd=(e)=>{
//     e.preventDefault();
//     if(title.trim()) return;
//     const tasks=JSON.parse(localStorage.getItem("tasks")||"[]");
//     const newTask={id:Date.now(),title,description :desc};
//     tasks.push(newTask);
//     localStorage.setItem"tasks",JSON.stringify(tasks));
//     setTitle("");
//     setDesc("");
//     navigate("/List");
// };
//     return(
//         <div style={{maxwidth:"100px" , margin="200px"}}>
//             <h2>AddTask</h2>
//             <formOnSubmit></formOnSubmit>
//         </div>
//     )








import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";

function AddTask() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const navigate = useNavigate();

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title.trim()) {
       alert("Please enter task number");
      return;
    }

    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    let newTask = {
      id: Date.now(),
      title: title,
      description: desc,
    };

    tasks.push(newTask);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    setTitle("");
    setDesc("");
    navigate("/list");
  };

  return (
    <div className="container">
      <h1 className="heading">Task Manager</h1>
      <form onSubmit={handleAdd} className="form">
        <h2>AddTask:</h2>
        <input
          type="number"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <h2>Description:</h2>
        <textarea value={desc}
          onChange={(e) => setDesc(e.target.value)}
        ></textarea>
        <button type="submit" className="btn">Save Task</button>
      </form>
    </div>
  );
}

export default AddTask;

    

