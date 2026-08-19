import { memo } from 'react';
import { useTodoStore } from '@/store/useTodoStore';
import { useRenderCount } from '@/hooks/useRenderCount';
import { RenderBadge } from './RenderBadge';

const TodoItemComponent = ({ id }: { id: string }) => {
  const todo = useTodoStore((state) => state.entities[id]);
  const toggleTodo = useTodoStore((state) => state.toggleTodo);
  const removeTodo = useTodoStore((state) => state.removeTodo);
  const renderCount = useRenderCount();

  return (
    <li className="flex items-center gap-3 rounded-lg border border-neutral-200 px-4 py-3">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(id)}
        className="h-5 w-5"
      />
      <span className={todo.completed ? 'flex-1 text-lg text-neutral-500 line-through' : 'flex-1 text-lg'}>
        {todo.text}
      </span>
      <button
        onClick={() => removeTodo(id)}
        className="inline-flex items-center justify-center rounded p-3 text-red-400 hover:bg-neutral-200"
      >
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <line x1="5" y1="5" x2="19" y2="19" />
          <line x1="19" y1="5" x2="5" y2="19" />
        </svg>
      </button>
      <RenderBadge label="TodoItem" count={renderCount} />
    </li>
  );
};

export const TodoItem = memo(TodoItemComponent);
