interface ToastProps {
  message: string;
  visible: boolean;
}

// Toast popup notification (corresponding to temp/index.html #toast + temp/js/toast.js)
export default function Toast({ message, visible }: ToastProps) {
  return (
    <div id="toast" className={`toast${visible ? ' show' : ''}`} role="status" aria-live="polite">
      {message}
    </div>
  );
}
