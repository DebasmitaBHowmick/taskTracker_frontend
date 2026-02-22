import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { getTasks, createTask, updateTask, deleteTask } from '../services/api'
import TaskCard from '../components/TaskCard'
import TaskModal from '../components/TaskModal'

export default function Tasks() {
  const { isAdmin } = useAuth()
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all') // all | pending | completed
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(null) // null | 'create' | task object

  const fetchTasks = async () => {
    try {
      setError('')
      const token = localStorage.getItem("token");
       if (!token) {
      setError("User not authenticated");
      return;
    }
      const data = await getTasks(token)
      setTasks(data);

    } catch (err) {
      setError('Failed to load tasks. Please try again.', err.message);
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchTasks() }, [])

  const handleSave = async (formData) => {
  setSaving(true)

  try {
    const token = localStorage.getItem("token")

    if (modal?.id) {
      const updated = await updateTask(modal.id, formData, token)
      setTasks(prev =>
        prev.map(t => t.id === updated.id ? updated : t)
      )
    } else {
      const created = await createTask(formData, token)
      setTasks(prev => [created, ...prev])
    }

    setModal(null)

  } catch (err) {
    setError(err.message || "Failed to save task")
  } finally {
    setSaving(false)
  }
}

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return
    try {
    const token = localStorage.getItem("token");
    await deleteTask(id, token);
    setTasks(prev => prev.filter(t => t.id !== id));
    } catch (err) {
      setError('Failed to delete task')
      console.log(err.message)
    }
  }

  const handleToggle = async (task) => {
    const newStatus = task.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED'
    try {
     const updatedTask = await updateTask(task.id,{ ...task, status: newStatus },
      localStorage.getItem("token"));

  setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
    } catch (err){
      setError('Failed to update task status');
      console.log(err.message)
    }
  }

  const filtered = tasks.filter(t => {
    const matchStatus = filter === 'all' || t.status === filter
    const matchSearch = !search || t.title.toLowerCase().includes(search.toLowerCase()) || t.description?.toLowerCase().includes(search.toLowerCase())
    return matchStatus && matchSearch
  })

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl font-bold text-surface-900">Tasks</h1>
          <p className="text-surface-800/60 mt-0.5 text-sm">{tasks.length} task{tasks.length !== 1 ? 's' : ''} total</p>
        </div>
        <button onClick={() => setModal({})} className="btn-primary">
          + New Task
        </button>
      </div>

      {error && (
        <div className="mb-5 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center justify-between">
          {error}
          <button onClick={() => setError('')} className="ml-3 hover:opacity-70">✕</button>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="input-field sm:w-64"
          placeholder="Search tasks..."
        />
        <div className="flex gap-2">
          {['all', 'pending', 'completed'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all ${
                filter === f
                  ? 'bg-brand-500 text-white shadow-sm'
                  : 'bg-white text-surface-800/70 border border-surface-200 hover:bg-surface-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Task List */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="card py-16 text-center">
          <p className="text-5xl mb-4">{search || filter !== 'all' ? '🔍' : '📋'}</p>
          <p className="font-medium text-surface-900">
            {search ? 'No tasks match your search' : filter !== 'all' ? `No ${filter} tasks` : 'No tasks yet'}
          </p>
          <p className="text-sm text-surface-800/50 mt-1">
            {!search && filter === 'all' ? 'Create your first task to get started.' : 'Try changing your filters.'}
          </p>
          {!search && filter === 'all' && (
            <button onClick={() => setModal({})} className="btn-primary mt-5 mx-auto">
              + Create Task
            </button>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map(task => (
            <TaskCard key={task.id}
              task={task}
              onEdit={setModal}
              onDelete={handleDelete}
              onToggle={handleToggle}
              isAdmin={isAdmin} />
          ))}
        </div>
      )}

      {/* Modal */}
      {modal !== null && (
        <TaskModal key={tasks.id}
          task={modal}
          onSave={handleSave}
          onClose={() => setModal(null)}
          loading={saving}
        />
      )}
    </div>
  )
}
