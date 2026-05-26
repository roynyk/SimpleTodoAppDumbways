import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { TodoProvider } from "./context/TodoProvider";

function App() {
  return (
    <TodoProvider>
      <div className="flex flex-col items-center h-screen justify-center">
        <h1 className="font-bold mb-90">My Todo App</h1>
        <TodoForm></TodoForm>
        <TodoList></TodoList>
      </div>
    </TodoProvider>
  );
}

export default App;
