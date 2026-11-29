import TaskItem from "./TaskItem";

//adding the edit feature
function TaskList({ tasks, completeTask, deleteTask, editTask }) {
  return (
    <div>

      {/* If no tasks, show message */}
      {tasks.length === 0 ? (
        <p>No tasks yet</p>
      ) : (
        // Loop through tasks and display each one
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            completeTask={completeTask}
            deleteTask={deleteTask}
            editTask={editTask}
          />
        ))
      )}

    </div>
  );
}

export default TaskList;