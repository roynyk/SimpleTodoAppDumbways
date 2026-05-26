import { useState, type ReactNode } from "react";
import type { Todo } from "../types/todo";
import { TodoContext } from "./TodoContext";

export const TodoProvider = ({ children }: { children: ReactNode }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [idCounter, setIdCounter] = useState(1);

  const createTodo = (text: string) => {
    setLoading(true);
    const newTodo: Todo = { id: idCounter, text, complete: false };
    setTodos((prev) => [newTodo, ...prev]);
    setIdCounter((prev) => prev + 1);
    setTimeout(() => {
      setLoading(false);
    }, 500);
  };

  const updateTodo = (id: number, text: string) => {
    setLoading(true);
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text } : todo)),
    );
    setTimeout(() => {
      setLoading(false);
    }, 500);
  };

  const deleteTodo = (id: number) => {
    setLoading(true);
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
    setTimeout(() => {
      setLoading(false);
    }, 500);
  };

  const toggleComplete = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, complete: !todo.complete } : todo,
      ),
    );
  };
  return (
    <TodoContext.Provider
      value={{
        todos,
        createTodo,
        updateTodo,
        deleteTodo,
        toggleComplete,
        loading,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};
