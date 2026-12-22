interface ToConfirmBadgeProps {
  label?: string;
}

export function ToConfirmBadge({ label = "TO CONFIRM" }: ToConfirmBadgeProps) {
  return (
    <span className="inline-flex items-center rounded-md border border-amber-300 bg-amber-50 px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wide text-amber-800">
      [{label}]
    </span>
  );
}
