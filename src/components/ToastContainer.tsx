import { ToastMessage } from '../types/weather';

interface ToastContainerProps {
  toasts: ToastMessage[];
}

export function ToastContainer({ toasts }: ToastContainerProps) {
  return (
    <div
      id="toast-container"
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-sm max-w-sm pointer-events-none"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto rounded-md px-lg py-md shadow-lg border backdrop-blur-md flex items-center gap-sm font-body text-body-md transition-opacity duration-state-change ${
            toast.isError
              ? 'bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container border-light-error/30'
              : 'bg-light-primary dark:bg-dark-surface-container-highest text-light-on-primary dark:text-dark-on-surface border-light-surface-bright/20'
          }`}
        >
          <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
            {toast.isError ? 'error' : 'notifications_active'}
          </span>
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
