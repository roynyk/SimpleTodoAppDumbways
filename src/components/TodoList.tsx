import { useTodo } from "../hooks/useTodo";
import { TodoItem } from "./TodoItem";

export default function TodoList() {
  const { todos, loading } = useTodo();

  return (
    <div className="mt-4">
      {loading && <p className="text-gray-500">Loading....</p>}

      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}
