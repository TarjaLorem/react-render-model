interface IRenderBadgeProps {
  label: string;
  count: number;
}

export const RenderBadge = ({ label, count }: IRenderBadgeProps) => (
  <span className="ml-2 inline-block rounded bg-neutral-200 px-2.5 py-1 font-mono text-sm text-black">
    {label}: renders {count}
  </span>
);
