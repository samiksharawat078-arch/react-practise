import { useEffect, useState } from "react";

function TaskManager() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("reactTasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [taskText, setTaskText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  function addTask(event) {
    event.preventDefault();

    if (taskText.trim() === "") {
      return;
    }

    const newTask = {
      id: Date.now(),
      title: taskText,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTaskText("");
  }

  function deleteTask(taskId) {
    const remainingTasks = tasks.filter((task) => {
      return task.id !== taskId;
    });

    setTasks(remainingTasks);
  }

  function toggleTask(taskId) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return {
          ...task,
          completed: !task.completed,
        };
      }

      return task;
    });

    setTasks(updatedTasks);
  }

  function startEditing(task) {
    setEditingId(task.id);
    setEditingText(task.title);
  }

  function saveEdit(taskId) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return {
          ...task,
          title: editingText,
        };
      }

      return task;
    });

    setTasks(updatedTasks);
    setEditingId(null);
    setEditingText("");
  }

  useEffect(() => {
    localStorage.setItem("reactTasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <>
      <form onSubmit={addTask}>
        <input
          value={taskText}
          onChange={(event) => setTaskText(event.target.value)}
          placeholder="Enter a task"
        />

        <button type="submit">Add Task</button>
      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />

            {editingId === task.id ? (
              <>
                <input
                  value={editingText}
                  onChange={(event) => setEditingText(event.target.value)}
                />

                <button type="button" onClick={() => saveEdit(task.id)}>
                  Save
                </button>
              </>
            ) : (
              <>
                <span
                  style={{
                    textDecoration: task.completed
                      ? "line-through"
                      : "none",
                  }}
                >
                  {task.title}
                </span>

                <button type="button" onClick={() => startEditing(task)}>
                  Edit
                </button>
              </>
            )}

            <button type="button" onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default TaskManager;