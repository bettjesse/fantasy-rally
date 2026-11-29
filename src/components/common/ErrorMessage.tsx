interface ErrorMessageProps {
  message: string;
  variant?: 'error' | 'success' | 'info';
  onRetry?: () => void;
}

const variantClasses = {
  error: 'bg-red-500/10 border-red-500/40 text-red-300',
  success: 'bg-green-500/10 border-green-500/40 text-green-300',
  info: 'bg-blue-500/10 border-blue-500/40 text-blue-200',
};

/** Inline status message; defaults to an error style. */
const ErrorMessage = ({ message, variant = 'error', onRetry }: ErrorMessageProps) => (
  <div
    role={variant === 'error' ? 'alert' : 'status'}
    className={`border rounded-md px-4 py-3 text-sm flex items-center justify-between gap-4 ${variantClasses[variant]}`}
  >
    <span>{message}</span>
    {onRetry && (
      <button type="button" onClick={onRetry} className="underline hover:text-white">
        Retry
      </button>
    )}
  </div>
);

export default ErrorMessage;
