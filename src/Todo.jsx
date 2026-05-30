
import { useState } from 'react';

export default  function Todo() {
  const [initialTodo, setInitialTodo] = useState('Sample Task');
  const [finalTodo, setfinalTodo] = useState([]);

  const addTask = () => {
    if (initialTodo.trim() !== '') {
      setfinalTodo([...finalTodo, initialTodo]);
      setInitialTodo('');
    }
  };
 const deleteTask = (index) => {
    console.log('Deleting task at index:', index);
    const updatedTasks = finalTodo.filter((_, i) => i !== index);
    setfinalTodo(updatedTasks);
  };

const updateTask = (index, newTask) => {
    const updatedTasks = finalTodo.map((task, i) => (i === index ? newTask : task));
    setfinalTodo(updatedTasks);
  };


  return (
    <div>
      <h1>Todo List</h1>

      <input type="text" placeholder="Enter a task" value={initialTodo} onChange={(e) => setInitialTodo(e.target.value)} />
      <button onClick={addTask}>Add Task</button>
      <br></br>
      <hr>
      </hr>
      <ul>
        {finalTodo.map((task, index) => (
          <li key={index}>{task} <button onClick={() => deleteTask(index)}>Delete</button> <button onClick={() => updateTask(index, prompt('Enter new task:', task))}>Update</button></li>
        ))}
        
      </ul>
    </div>
  );
}