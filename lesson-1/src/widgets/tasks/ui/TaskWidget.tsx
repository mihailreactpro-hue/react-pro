import { TaskList, useTasks } from 'features/taskList';

export function TaskWidget() {
  const { tasks, filter, setFilter, removeTask } = useTasks();

  return (
    <div>
      <TaskList tasks={tasks} filter={filter} setFilter={setFilter} removeTask={removeTask} />
    </div>
  );
}
