import StatusBadge from './StatusBadge.jsx';

export default function ApplicationCard({ application, onEdit, onDelete }) {
  const formattedDate = application.appliedDate
    ? new Date(application.appliedDate).toLocaleDateString()
    : '';

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            {application.role}
          </h3>
          <p className="text-sm text-slate-600">{application.company}</p>
        </div>
        <StatusBadge status={application.status} />
      </div>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
        {application.location && <span>{application.location}</span>}
        {application.salary && <span>{application.salary}</span>}
        {formattedDate && <span>Applied {formattedDate}</span>}
      </div>

      {application.notes && (
        <p className="mt-3 line-clamp-2 text-sm text-slate-600">
          {application.notes}
        </p>
      )}

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        {application.jobUrl ? (
          <a
            href={application.jobUrl}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-medium text-emerald-700 hover:underline"
          >
            View posting
          </a>
        ) : (
          <span />
        )}

        <div className="flex items-center gap-2">
          {onEdit && (
            <button
              type="button"
              onClick={() => onEdit(application)}
              className="rounded-md px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              Edit
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={() => onDelete(application._id)}
              className="rounded-md px-2.5 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50"
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
