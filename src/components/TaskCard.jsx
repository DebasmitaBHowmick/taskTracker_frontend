import { Delete, Pencil } from "lucide-react";

export default function TaskCard({ task, onEdit, onDelete, onToggle, isAdmin }) {
  return (
    <div className="card p-5 hover:shadow-md transition-shadow duration-200 group">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <button
            onClick={() => onToggle(task)}
            className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 border-surface-200 hover:border-brand-500 transition-colors flex items-center justify-center"
            aria-label="Toggle status"     >
            {task.status === 'COMPLETED' && (
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 block" />
            )}
          </button>

          <div className="flex-1 min-w-0">
            <h3 className={`font-medium text-surface-900 truncate ${task.status === 'COMPLETED' ? 'line-through text-surface-800/40' : ''}`}>
              {task.title}
            </h3>
            {task.description && (
              <p className="text-sm text-surface-800/60 mt-1 line-clamp-2">{task.description}</p>
            )}
            {isAdmin && task.user && (
              <p className="text-xs text-surface-800/40 mt-2">
                👤 {task.user?.name || task.user?.email || 'Unknown user'}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <span className={task.status === 'COMPLETED' ? 'badge-COMPLETED' : 'badge-PENDING'}>
            {task.status === 'COMPLETED' ? '✓ Done' : '⏳ PENDING'}
          </span>

          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(task)}
              className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-800/50 hover:text-surface-900 transition-colors text-sm"
              aria-label="Edit" >
                <Pencil size="20"/>
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="p-1.5 rounded-lg hover:bg-red-50 text-surface-800/50 hover:text-red-500 transition-colors text-sm"
              aria-label="Delete">
              <Delete size="20"/>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
