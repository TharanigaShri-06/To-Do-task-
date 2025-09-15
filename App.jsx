import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import AddTask from './Components/AddTask';
import ListTask from './Components/ListTask';
import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <div className="navbar">
        <Link to={"/addtask"}>AddTask ||</Link>
        <Link to={"/listtask"}>ListTask</Link>
        {/* <Link to={"/" className="nav-link">Add Task</Link>
        <Link to="/list" className="nav-link">Task List</Link> */}
       </div> 
      <Routes>
        <Route path='/addtask' element={<AddTask />} />
        <Route path='/listtask' element={<ListTask />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
