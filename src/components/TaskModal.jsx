import { Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';


export default function TaskModal({ task, onSave, onClose, loading }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    status: 'PENDING'
  });

  const [errors, setErrors] = useState({});

  // If editing, fill form with existing task data
  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'PENDING'
      });
    }
  }, [task]);

  // Simple validation
  const validate = () => {
    const newErrors = {};

    if (!form.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (form.title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }

    return newErrors;
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    // Just send data to parent
    onSave(form);
    onClose(); // close modal after success
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      <div className="relative card w-full max-w-lg p-6 animate-slide-up">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-xl font-bold text-surface-900">
            {task?.id ? 'Edit Task' : 'New Task'}
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-100 text-surface-800/50 transition-colors"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-surface-800 mb-1.5">
              Title *
            </label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className={`input-field ${errors.title ? 'input-error' : ''}`}
              placeholder="What needs to be done?"
            />
            {errors.title && (
              <p className="mt-1.5 text-xs text-red-500">
                {errors.title}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-surface-800 mb-1.5">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              className="input-field resize-none h-24"
              placeholder="Add more details (optional)"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-surface-800 mb-1.5">
              Status
            </label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="input-field"
            >
              <option value="PENDING">Pending</option>
              <option value="COMPLETED">Completed</option>
            </select>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex-1"    >
              {loading ? (
                <>
                <Loader2 className="w-4 h-4 animate-spin"/>
                  Saving...
                </>
              ) : (
                task?.id ? 'Save Changes' : 'Create Task'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}