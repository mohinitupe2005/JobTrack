const STATUS_STYLES = {
  Applied: 'bg-slate-100 text-slate-700 border-slate-200',
  Assessment: 'bg-amber-50 text-amber-700 border-amber-200',
  Interview: 'bg-blue-50 text-blue-700 border-blue-200',
  Selected: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Rejected: 'bg-rose-50 text-rose-700 border-rose-200',
};

export default function StatusBadge({ status }) {
  const styles = STATUS_STYLES[status] || STATUS_STYLES.Applied;
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles}`}
    >
      {status}
    </span>
  );
}
