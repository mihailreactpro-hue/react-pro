import { useCallback, useEffect, useMemo, useState } from 'react';
import { useGetTasksQuery } from 'entities/task';
import type { Task } from 'entities/task';

export type Filter = 'all' | 'completed' | 'incomplete';

export function useTasks() {
    const { data: remoteTasks, isLoading, isError } = useGetTasksQuery();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [filter, setFilter] = useState<Filter>('all');

    // Копируем задачи с сервера, только пока локальный список пуст,
    // чтобы не перетирать удалённые задачи при повторных рендерах.
    useEffect(() => {
        if (tasks.length === 0 && remoteTasks && remoteTasks.length > 0) {
            setTasks(remoteTasks);
        }
    }, [remoteTasks, tasks.length]);

    const filteredTasks = useMemo(() => {
        switch (filter) {
            case 'completed':
                return tasks.filter(task => task.completed);
            case 'incomplete':
                return tasks.filter(task => !task.completed);
            default:
                return tasks;
        }
    }, [tasks, filter]);

    const removeTask = useCallback((id: number) => {
        setTasks(prev => prev.filter(task => task.id !== id));
    }, []);

    return {
        tasks: filteredTasks,
        filter,
        setFilter,
        removeTask,
        isLoading,
        isError,
    };
}
