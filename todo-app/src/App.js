import React, { useContext, useMemo } from "react";
import { TaskProvider, TaskContext } from "./context/TaskContext";
import TaskList from "./components/TaskList";
import TaskInput from "./components/TaskInput";
import TaskFilter from "./components/TaskFilter";

const AppContent = () => {
  const { tasks, filter } = useContext(TaskContext);

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case "active":
        return tasks.filter(t => !t.completed);
      case "completed":
        return tasks.filter(t => t.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const remaining = useMemo(() => {
    return tasks.filter(t => !t.completed).length;
  }, [tasks]);

  return (
    <div>
      <h1>ToDo App</h1>
      <TaskInput />
      <TaskFilter />
      <TaskList tasks={filteredTasks} />
      <p>Залишилось: {remaining}</p>
    </div>
  );
};

export default function App() {
  return (
    <TaskProvider>
      <AppContent />
    </TaskProvider>
  );
}