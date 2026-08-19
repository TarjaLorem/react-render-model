import { useTodoStore } from '@/store/useTodoStore';
import { useRenderCount } from '@/hooks/useRenderCount';
import { RenderBadge } from './RenderBadge';
import { TodoItem } from './TodoItem';

export const TodoList = () => {
  const ids = useTodoStore((state) => state.ids);
  const renderCount = useRenderCount();

  if (!ids.length) {
    return (
      <div className="py-8 text-center text-lg text-neutral-500">
        No todos yet — add one above.
        <RenderBadge label="TodoList" count={renderCount} />
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {ids.map((id) => (
        <TodoItem key={id} id={id} />
      ))}
      <RenderBadge label="TodoList" count={renderCount} />
    </ul>
  );
};
