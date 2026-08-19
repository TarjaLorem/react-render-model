import { useRenderCount } from '@/hooks/useRenderCount';
import { RenderBadge } from './RenderBadge';
import { TodoInput } from './TodoInput';
import { TodoList } from './TodoList';
import { TodoFooter } from './TodoFooter';

const TodoApp = () => {
  const renderCount = useRenderCount();

  return (
    <div className="flex min-h-screen items-center justify-center bg-white p-8">
      <section className="flex w-full max-w-2xl flex-col gap-6 rounded-2xl border border-neutral-200 p-8 text-neutral-900 shadow-sm">
        <header className="flex items-center justify-between">
          <h2 className="text-3xl font-semibold">Todo Render Lab</h2>
          <RenderBadge label="TodoApp" count={renderCount} />
        </header>

        <TodoInput />
        <TodoList />
        <TodoFooter />
      </section>
    </div>
  );
};

export default TodoApp;
