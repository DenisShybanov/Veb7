import React, { useState, useContext, useRef, useCallback } from "react";
import { TaskContext } from "../context/TaskContext";

const TaskInput = () => {
  const [text, setText] = useState("");
  const { setTasks } = useContext(TaskContext);
  const inputRef = useRef();

  const addTask = useCallback(() => {
    if (!text.trim()) return;

    setTasks(prev => [
      ...prev,
      { id: Date.now(), text, completed: false }
    ]);

    setText("");
    inputRef.current.focus();
  }, [text, setTasks]);

  return (
    <div>
      <input
        ref={inputRef}
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Нове завдання"
      />
      <button onClick={addTask}>Додати</button>
    </div>
  );
};

export default TaskInput;