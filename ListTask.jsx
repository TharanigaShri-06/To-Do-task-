// import
// export
// const handleDelete=(<id)=>{
//     const newTasks= tasks.filter{(t=> t.id!==id);
//         SVGAElement(newTasks);
//     };
//     const handleEdit=(id)=>{
//         const title=promp("Enter new title");
//         const description=promp("Enter new description");
//         if(!title)return;
//         coonst newTasks=tasks.map{(t)=>description,desc};
//             t.id==id,{...t,title
//             }
//             save{newTasks};
//     }
// }

// return(
//     <div style={{maxwidth:"300px", margin:"20px"}}>
//     <h2>TaskList</h2>
//     {tasks.length==0 && <p>No tasks available.</p>}
//     <ul>
//     {tasks.map((t)=>)}
//     <li key ={t.id} style={{marginBottom:"100px"}}></li>
//     <p>{t.id}</p>
//     <strong>{t.title}</strong>
//     <p></p>
// )


import React, { useState, useEffect } from "react";
import "./index.css";

function ListTask() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    let saved = JSON.parse(localStorage.getItem("tasks") || "[]");
    setTasks(saved);
  }, []);

  const saveTasks = (newTasks) => {
    setTasks(newTasks);
    localStorage.setItem("tasks", JSON.stringify(newTasks));
  };

  const handleDelete = (id) => {
    let newTasks = tasks.filter((t) => t.id !== id);
    saveTasks(newTasks);
  };

  const handleEdit = (id) => {
    let newTitle = prompt("Enter new task name:");
    let newDesc = prompt("Enter new description:");
    if (!newTitle) return;

    let newTasks = tasks.map((t) =>
      t.id === id ? { ...t, title: newTitle, description: newDesc } : t
    );

    saveTasks(newTasks);
  };

  return (
    <div className="container">
      <h2 className="heading">Task List</h2>
      {tasks.length === 0 && <p>No tasks available.</p>}
      <ul className="task-list">
        {tasks.map((t) => (
          <li key={t.id} className="task-item">
            <p><b>{t.title}</b></p>
            <p>{t.description}</p>
            <button onClick={() => handleEdit(t.id)} className="btn edit">Edit</button>
            <button onClick={() => handleDelete(t.id)} className="btn delete">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListTask;
