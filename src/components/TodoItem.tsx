import { useState } from "react";
import { useTodo } from "../hooks/useTodo";
import type { Todo } from "../types/todo";

export const TodoItem = ({ todo }: { todo: Todo }) => {
  const { updateTodo, deleteTodo, toggleComplete, loading } = useTodo();
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const handleUpdate = () => {
    updateTodo(todo.id, text);
    setIsEditing(false);
  };

  return (
    <div className="flex justify-center gap-4 items-center mb-2">
      <input
        type="checkbox"
        checked={todo.complete}
        onChange={() => toggleComplete(todo.id)}
      />
      {isEditing ? (
        <>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={loading}
            className="border rounded"
          />
          <button
            onClick={handleUpdate}
            disabled={loading}
            className="bg-blue-500 text-white px-2 py-1 rounded"
          >
            Save
          </button>
        </>
      ) : (
        <>
          <span className={todo.complete ? "line-through" : ""}>
            {todo.text}
          </span>
          <button
            onClick={() => setIsEditing(true)}
            disabled={loading}
            className="bg-green-500 text-white px-2 py-1 rounded"
          >
            Edit
          </button>
        </>
      )}
      <button
        onClick={() => deleteTodo(todo.id)}
        disabled={loading}
        className="bg-red-500 text-white px-2 py-1 rounded"
      >
        Delete
      </button>
    </div>
  );
};
