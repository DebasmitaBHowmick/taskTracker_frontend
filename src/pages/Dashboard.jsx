import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getTasks } from "../services/api";
import { ListTodo, CheckCircle, Clock } from "lucide-react";

function StatCard({ label, value, icon: Icon, color }) {
  return (
    <div className="card p-5 flex items-center justify-between">
      <div>
        <p className="text-sm text-surface-800/60 mb-1">{label}</p>
        <p className={`font-display text-3xl font-bold ${color || "text-surface-900"}`}>
          {value}
        </p>
      </div>
      {Icon && <Icon className="w-6 h-6 text-surface-800/40" />}
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTasks() {
      try {
        const token = localStorage.getItem("token");
        const data = await getTasks(token);
        setTasks(data);
      } catch (err) {
        setError("Failed to load tasks.");
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
  }, []);

  const completed = tasks.filter(t => t.status === "COMPLETED").length;
  const pending = tasks.filter(t => t.status === "PENDING").length;

  const hour = new Date().getHours();
  let greeting = "evening";
  if (hour < 12) greeting = "morning";
  else if (hour < 17) greeting = "afternoon";

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-surface-900">
          Good {greeting}, {user?.email?.split("@")[0]} 👋
        </h1>
        <p className="text-surface-800/60 mt-1">
          Here's what's happening with your tasks.
        </p>
      </div>

      {error && (
        <div className="mb-6 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        <StatCard
          label="Total Tasks"
          value={tasks.length}
          icon={ListTodo}
        />
        <StatCard
          label="Completed"
          value={completed}
          icon={CheckCircle}
          color="text-emerald-600"
        />
        <StatCard
          label="Pending"
          value={pending}
          icon={Clock}
          color="text-amber-600"
        />
      </div>

      {/* Recent Tasks */}
      <div className="card p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-bold text-surface-900">
            Recent Tasks
          </h2>
          <Link
            to="/tasks"
            className="text-sm text-brand-500 hover:underline font-medium" >
            View all →
          </Link>
        </div>

        {tasks.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-4xl mb-3">📝</p>
            <p className="text-surface-800/60 text-sm">No tasks yet.</p>
            <Link
              to="/tasks"
              className="mt-3 inline-block text-sm text-brand-500 font-medium hover:underline"
            >
              Create your first task →
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-surface-100">
            {tasks.slice(0, 5).map(task => (
              <div key={task.id}
                className="py-3 flex items-center justify-between gap-3" >
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm font-medium truncate ${
                      task.status === "COMPLETED"
                        ? "line-through text-surface-800/40"
                        : "text-surface-900"
                    }`}
                  >
                    {task.title}
                  </p>
                </div>

                <span
                  className={task.status === "COMPLETED" ? "badge-completed": "badge-pending"} >
                  {task.status === "COMPLETED" ? "✓ Done" : "⏳ Pending"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}