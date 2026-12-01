import styles from './TaskList.module.css';
import type { Task } from 'entities/task';
import { TaskCard } from 'entities/task';
import { FilterButton } from 'shared/ui/FilterButton';
import type { Filter } from '../model/useTasks';

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'completed', label: 'Выполненные' },
  { value: 'incomplete', label: 'Невыполненные' }
];

type Props = {
  tasks: Task[];
  filter: Filter;
  setFilter: (f: Filter) => void;
  removeTask: (id: string) => void;
};

export function TaskList({ tasks, filter, setFilter, removeTask }: Props) {
  return (
    <div className={styles.tasks}>
      <div className={styles.filters}>
        {filters.map(item => (
          <FilterButton key={item.value} label={item.label} active={filter === item.value} onClick={() => setFilter(item.value)} />
        ))}
      </div>
      {tasks.length === 0 ? (
        <p className={styles.empty}>Задач нет</p>
      ) : (
        tasks.map(task => <TaskCard key={task.id} task={task} onDelete={removeTask} />)
      )}
    </div>
  );
}
