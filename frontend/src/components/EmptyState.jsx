export default function EmptyState({
  title = "Nothing here yet",
  description = "There’s no data to display at the moment.",
  icon, // optional icon prop
  noPaddingTop = false, // optional prop to remove top padding
}) {
  return (
    <div className={`flex flex-col items-center justify-center ${noPaddingTop ? '' : 'pt-[20%]'} text-center`}>
      {/* Use custom icon if provided, otherwise default folder */}
      {icon ? (
        <img src={icon} alt="Empty icon" className="h-24 w-24 text-gray-400" />
      ) : (
        <svg
          className="h-24 w-24 text-gray-400"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 7a2 2 0 012-2h5l2 2h7a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"
          />
        </svg>
      )}

      <h3 className="mt-4 text font-medium text-gray-900">{title}</h3>
      <p className="mt-1 text-sm text-gray-500 max-w-xs">{description}</p>
    </div>
  );
}
