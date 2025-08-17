// Card.jsx
export function Card({ children, className = "", ...props }) {
  return (
    <div
      className={`rounded-lg overflow-hidden border shadow-md hover:shadow-lg 
        border-gray-300 dark:border-gray-700 
        bg-white dark:bg-[#111] 
        transition-colors duration-300 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardContent({ children, className = "", ...props }) {
  return (
    <div
      className={`p-6 text-gray-800 dark:text-gray-300 transition-colors duration-300 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
