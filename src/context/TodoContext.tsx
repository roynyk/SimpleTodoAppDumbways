import { createContext } from "react";
import type { Todo } from "../types/todo";

export type TodoContextType = {
  todos: Todo[];
  loading: boolean;
  createTodo: (text: string) => void;
  updateTodo: (id: number, text: string) => void;
  deleteTodo: (id: number) => void;
  toggleComplete: (id: number) => void;
};

export const TodoContext = createContext<TodoContextType | undefined>(
  undefined,
);
