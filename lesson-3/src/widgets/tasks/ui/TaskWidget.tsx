import { TaskList, useTasks } from 'features/taskList';

export function TaskWidget() {
  const { tasks, filter, setFilter, removeTask, isLoading, isError } = useTasks();

  if (isLoading) {
    return <p>Загрузка задач...</p>;
  }

  if (isError) {
    return <p>Не удалось загрузить задачи</p>;
  }

  return (
    <div>
      <TaskList tasks={tasks} filter={filter} setFilter={setFilter} removeTask={removeTask} />
    </div>
  );
}
