import { useShallow } from 'zustand/shallow';
import { useTodoStore, type ITodoStore } from '@/store/useTodoStore';
import { useRenderCount } from '@/hooks/useRenderCount';
import { RenderBadge } from './RenderBadge';

const selectCounts = (state: ITodoStore) => {
  let completed = 0;

  for (const id of state.ids) {
    if (state.entities[id]?.completed) completed += 1;
  }

  return { completed, total: state.ids.length };
};

export const TodoFooter = () => {
  const { completed, total } = useTodoStore(useShallow(selectCounts));
  const renderCount = useRenderCount();

  return (
    <footer className="flex items-center justify-between border-t border-neutral-200 pt-4 text-base text-neutral-500">
      <span>
        Completed {completed}/{total}
      </span>
      <RenderBadge label="TodoFooter" count={renderCount} />
    </footer>
  );
};
