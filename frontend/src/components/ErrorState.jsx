function ErrorState({
  title = "Something went wrong",
  description = "We couldn’t load the data. Please try again later.",
}) {
  return (
    <div className="flex flex-col items-center justify-center pt-[20%] text-center">
      <svg
        className="h-24 w-24 text-red-500"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v4m0 4h.01M10.29 3.86l-7.4 12.8A2 2 0 004.6 19h14.8a2 2 0 001.71-2.34l-7.4-12.8a2 2 0 00-3.42 0z"
        />
      </svg>

      <h3 className="mt-4 font-medium text-gray-900">{title}</h3>
      <p className="mt-1 text-sm text-gray-500 max-w-xs">{description}</p>
    </div>
  );
}

export default ErrorState;
