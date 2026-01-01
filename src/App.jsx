import TodoApp from "./components/TodoApp";

function App() {
  return (
    <div className="min-h-screen bg-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          TODO App
        </h1>
        <TodoApp />
      </div>
    </div>
  );
}

export default App;
