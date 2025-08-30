import { createContext, useContext } from "react";

// Define the initial context shape
export const TodoContext = createContext({
 
  Todos: [],
  setTodos: () => {},
  addTodo: () => {},
  updateTodo: () => {},
  deleteTodo: () => {},
  toggleComplete: () => {}
});

  


// Custom hook to use the Todo context
export const useTodo = () => {
  return useContext(TodoContext);
};

// Export the provider
export const TodoProvider = TodoContext.Provider;
