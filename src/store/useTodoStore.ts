import { create } from 'zustand';

export interface ITodoItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface ITodoStore {
  ids: string[];
  entities: Record<string, ITodoItem>;
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  removeTodo: (id: string) => void;
}

export const useTodoStore = create<ITodoStore>((set) => ({
  ids: [],
  entities: {},

  addTodo: (text: string) => {
    const id = crypto.randomUUID();
    const newTodo: ITodoItem = { id, text, completed: false };

    set((state) => ({
      ids: [...state.ids, id],
      entities: { ...state.entities, [id]: newTodo },
    }));
  },

  toggleTodo: (id: string) => {
    set((state) => {
      const existingTodoItems = state.entities[id];

      if (!existingTodoItems) return state;

      return {
        entities: {
          ...state.entities,
          [id]: { ...existingTodoItems, completed: !existingTodoItems.completed },
        },
      };
    });
  },

  removeTodo: (id: string) => {
    set((state) => {
      const { [id]: omitted, ...nextEntities } = state.entities;

      return {
        ids: state.ids.filter((todoId) => todoId !== id),
        entities: nextEntities,
      };
    });
  },
}));
