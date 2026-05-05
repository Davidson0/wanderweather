import React, { useState, useEffect } from 'react';
import { Check, Plus, Trash2, ListTodo } from 'lucide-react';
import './TravelPlanner.css';

interface Task {
  id: string;
  text: string;
  completed: boolean;
  locationId: string;
}

interface TravelPlannerProps {
  locationId: string;
  locationName: string;
}

const TravelPlanner: React.FC<TravelPlannerProps> = ({ locationId, locationName }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    const savedTasks = localStorage.getItem(`wanderweather_tasks_${locationId}`);
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    } else {
      setTasks([]);
    }
  }, [locationId]);

  useEffect(() => {
    localStorage.setItem(`wanderweather_tasks_${locationId}`, JSON.stringify(tasks));
  }, [tasks, locationId]);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      text: inputValue.trim(),
      completed: false,
      locationId
    };

    setTasks([newTask, ...tasks]);
    setInputValue('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="glass-panel planner-container">
      <h3 className="planner-header">
        <ListTodo size={20} /> Planner for {locationName}
      </h3>
      
      <form onSubmit={handleAddTask} className="add-task-form">
        <input
          type="text"
          className="task-input"
          placeholder="Add a place to visit or thing to do..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit" className="add-btn" aria-label="Add task">
          <Plus size={20} />
        </button>
      </form>

      <div className="tasks-list">
        {tasks.length === 0 ? (
          <div className="empty-state">
            No plans added yet for {locationName}. Start planning your trip!
          </div>
        ) : (
          tasks.map(task => (
            <div key={task.id} className="task-item">
              <div className="task-content" onClick={() => toggleTask(task.id)}>
                <div className={`checkbox ${task.completed ? 'checked' : ''}`}>
                  {task.completed && <Check size={14} color="white" />}
                </div>
                <span className={`task-text ${task.completed ? 'completed' : ''}`}>
                  {task.text}
                </span>
              </div>
              <button 
                className="delete-btn" 
                onClick={() => deleteTask(task.id)}
                aria-label="Delete task"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TravelPlanner;
