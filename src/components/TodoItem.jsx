function TodoItem({ todo, onDelete }) {
  return (
    <div
      className="flex items-center justify-between bg-gray-50 hover:bg-gray-100 rounded-lg p-4 transition-colors duration-200 shadow-sm"
      data-testid={`todo-item-${todo.id}`}
    >
      <span className="flex-1 text-gray-800" data-testid={`todo-text-${todo.id}`}>
        {todo.text}
      </span>
      <button
        onClick={() => onDelete(todo.id)}
        className="ml-4 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-full p-2 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
        aria-label={`Delete ${todo.text}`}
        data-testid={`delete-button-${todo.id}`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </div>
  )
}

export default TodoItem
