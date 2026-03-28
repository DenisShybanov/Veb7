import React, { useState, useContext, useCallback } from "react";
import { TaskContext } from "../context/TaskContext";

const TaskItem = ({ id, text, completed }) => {
  const { setTasks } = useContext(TaskContext);
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(text);

  const toggleTask = useCallback(() => {
    setTasks(prev =>
      prev.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  }, [id, setTasks]);

  const deleteTask = useCallback(() => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, [id, setTasks]);

  const saveEdit = useCallback(() => {
    setTasks(prev =>
      prev.map(t =>
        t.id === id ? { ...t, text: newText } : t
      )
    );
    setIsEditing(false);
  }, [id, newText, setTasks]);

  return (
    <li>
      {isEditing ? (
        <>
          <input
            value={newText}
            onChange={e => setNewText(e.target.value)}
          />
          <button onClick={saveEdit}>Зберегти</button>
        </>
      ) : (
        <>
          <span
            onClick={toggleTask}
            style={{
              textDecoration: completed ? "line-through" : "none",
              cursor: "pointer"
            }}
          >
            {text}
          </span>
          <button onClick={() => setIsEditing(true)}>Редагувати</button>
          <button onClick={deleteTask}>Х</button>
        </>
      )}
    </li>
  );
};

export default TaskItem;