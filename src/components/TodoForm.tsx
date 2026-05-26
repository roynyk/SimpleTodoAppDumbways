import { useState } from "react";
import { useTodo } from "../hooks/useTodo";

export default function TodoForm() {
  const [text, setText] = useState("");
  const { createTodo, loading } = useTodo();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    createTodo(text);
    setText("");
  };

  return (
    <div className="">
      <form onSubmit={handleSubmit}>
        <input
          className="border rounded"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
          disabled={loading}
          placeholder="Add a new todo"
        ></input>
        <button type="submit" disabled={loading}>
          Add Todo
        </button>
      </form>
    </div>
  );
}
