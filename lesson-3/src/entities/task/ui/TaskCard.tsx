import { memo } from "react";
import type { Task } from "../model/types";
import styles from "./TaskCard.module.css";

type Props = {
  task: Task,
  onDelete: (id: number) => void,
};

export const TaskCard = memo(function TaskCard({ task, onDelete }: Props) {
  return (
    <div className={styles.card}>
      <p>{task.title}</p>
      <p>{task.completed ? "Выполнено" : "В процессе"}</p>
      <button type="button" className={styles.delete} onClick={() => onDelete(task.id)}>
        Удалить
      </button>
    </div>
  );
});
