import { useState, type FormEvent } from 'react';
import { useTodoStore } from '@/store/useTodoStore';
import { useRenderCount } from '@/hooks/useRenderCount';
import { RenderBadge } from './RenderBadge';

export const TodoInput = () => {
  const [text, setText] = useState('');
  const addTodo = useTodoStore((state) => state.addTodo);
  const renderCount = useRenderCount();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const trimmed = text.trim();

    if (!trimmed) return;

    addTodo(trimmed);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3">
      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="New todo..."
        className="flex-1 rounded-lg border border-neutral-300 bg-transparent px-4 py-3 text-lg text-neutral-900"
      />
      <button
        type="submit"
        className="rounded-lg bg-neutral-900 px-5 py-3 text-lg font-medium text-white hover:bg-neutral-700"
      >
        Add
      </button>
      <RenderBadge label="TodoInput" count={renderCount} />
    </form>
  );
};
