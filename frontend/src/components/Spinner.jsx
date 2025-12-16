function Spinner() {
  return (
    <div className="flex h-screen items-center justify-center py-16">
      <svg className="h-12 w-12 animate-spin" viewBox="0 0 50 50">
        <circle
          className="opacity-25 text-blue-100"
          cx="25"
          cy="25"
          r="20"
          stroke="currentColor"
          strokeWidth="5"
          fill="none"
        />
        <circle
          className="opacity-75 text-blue-600"
          cx="25"
          cy="25"
          r="20"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="31.4 31.4"
          strokeDashoffset="0"
          fill="none"
        />
      </svg>
    </div>
  );
}

export default Spinner;
