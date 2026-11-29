interface SpinnerProps {
  message?: string;
  fullPage?: boolean;
}

const Spinner = ({ message = 'Loading...', fullPage = false }: SpinnerProps) => (
  <div
    role="status"
    className={`flex items-center justify-center gap-3 text-gray-300 ${fullPage ? 'min-h-[60vh]' : 'py-8'}`}
  >
    <span className="h-5 w-5 rounded-full border-2 border-gray-600 border-t-[#FF3A2F] animate-spin" />
    <span>{message}</span>
  </div>
);

export default Spinner;
