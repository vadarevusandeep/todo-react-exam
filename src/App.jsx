import { useState } from "react";

export default function App() {
  
  const [task, setTask] = useState(""); 
  const [tasks, setTasks] = useState([]); 
  const [search, setSearch] = useState("");

  
  const handleAddTask = () => { 
    if (!task.trim()) return; 
    
    const newTask = { 
      id: Date.now(), 
      title: task 
    }; 
    
    setTasks([...tasks, newTask]);
    setTask(""); 
  };


  const handleDelete = (id) => { 
    const updatedTasks = tasks.filter( 
      (item) => item.id !== id 
    );
    setTasks(updatedTasks); 
  };

  const filteredTasks = tasks.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>My Todo List</h1>
      
    
      <input  
        type="text"  
        placeholder="Enter a new Task"  
        value={task}  
        onChange={(e) => setTask(e.target.value)} 
      /> 
      
    
      <button onClick={handleAddTask}>Add Task</button>
      <br/>
      <input  
        type="text"  
        placeholder="Search Task"  
        value={search}  
        onChange={(e) => setSearch(e.target.value)} 
      /> 

  
      {tasks.length === 0 && ( 
        <p>No Tasks Available</p> 
      )}

    
      {filteredTasks.map((item) => ( 
        <p key={item.id}>
          {item.title} 
          
      
          <button onClick={() => handleDelete(item.id)}>Delete</button> 
        </p> 
      ))}
    </div>
  );
}