import { Icon } from "./Icon";

interface ToastProps {
  message: string;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      <span>
        <Icon name="check" size={16} />
      </span>
      {message}
    </div>
  );
}
