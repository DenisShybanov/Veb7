import React, { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

const TaskFilter = () => {
  const { setFilter } = useContext(TaskContext);

  return (
    <div>
      <button onClick={() => setFilter("all")}>Всі</button>
      <button onClick={() => setFilter("active")}>Активні</button>
      <button onClick={() => setFilter("completed")}>Виконані</button>
    </div>
  );
};

export default TaskFilter;