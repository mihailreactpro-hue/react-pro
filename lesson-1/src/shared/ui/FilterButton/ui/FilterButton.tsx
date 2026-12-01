import styles from './FilterButton.module.css';

type Props = {
  label: string;
  active: boolean;
  onClick: () => void;
};

export function FilterButton({ label, active, onClick }: Props) {
  return (
    <button type="button" className={`${styles.button} ${active ? styles.active : ''}`} onClick={onClick}>
      {label}
    </button>
  );
}
