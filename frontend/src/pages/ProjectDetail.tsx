import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import TaskCard from '../components/TaskCard';

// Types
interface Task {
  id: number;
  title: string;
  status: 'TODO' | 'DOING' | 'DONE';
  deadline?: string | null;
  attachment?: string | null;
}

interface TeamData {
  id: number;
  name: string;
  tasks: Task[];
  progress: number;
}

function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const [teamData, setTeamData] = useState<TeamData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [newTaskDeadline, setNewTaskDeadline] = useState('');
  const [isEditingName, setIsEditingName] = useState(false);
  const [newTeamName, setNewTeamName] = useState('');
  const [editingTaskId, setEditingTaskId] = useState<number|null>(null);
  const [editingTaskTitle, setEditingTaskTitle] = useState('');
  // Upload attachment
  const handleUploadAttachment = async (taskId: number, file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    try {
      const response = await fetch(`${API_URL}/tasks/${taskId}/attachment`, {
        method: 'PATCH',
        body: formData,
      });
      if (!response.ok) throw new Error('Failed to upload attachment');
      fetchTeamData();
    } catch (err) {
      alert('Failed to upload attachment.');
    }
  };

  // Hapus task
  const handleDeleteTask = async (taskId: number) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      const response = await fetch(`${API_URL}/tasks/${taskId}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete task');
      fetchTeamData();
    } catch (err) {
      alert('Failed to delete task.');
    }
  };

  // Mulai rename task
  const startRenameTask = (taskId: number, title: string) => {
    setEditingTaskId(taskId);
    setEditingTaskTitle(title);
  };

  // Simpan rename task
  const handleRenameTask = async (taskId: number) => {
    if (!editingTaskTitle.trim()) return;
    try {
      const response = await fetch(`${API_URL}/tasks/${taskId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: editingTaskTitle })
      });
      if (!response.ok) throw new Error('Failed to rename task');
      setEditingTaskId(null);
      setEditingTaskTitle('');
      fetchTeamData();
    } catch (err) {
      alert('Failed to rename task.');
    }
  };

  // Hardcoded team ID as per requirements
  const TEAM_ID = id ? parseInt(id) : 1;
  const API_URL = 'http://localhost:3000';

  const fetchTeamData = async () => {
    try {
      const response = await fetch(`${API_URL}/teams/${TEAM_ID}`);
      if (!response.ok) throw new Error('Failed to fetch team data');
      const data = await response.json();
      setTeamData(data);
      setNewTeamName(data.name); // Initialize edit input
      setError(null);
    } catch (err) {
      setError('Could not load team data. Is the backend running?');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeamData();
  }, []);

  const handleUpdateTeamName = async () => {
    if (!newTeamName.trim() || newTeamName === teamData?.name) {
      setIsEditingName(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/teams/${TEAM_ID}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newTeamName }),
      });

      if (!response.ok) throw new Error('Failed to update team name');

      // Update local state and exit edit mode
      if (teamData) setTeamData({ ...teamData, name: newTeamName });
      setIsEditingName(false);
    } catch (err) {
      alert('Failed to update team name');
      console.error(err);
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    setIsCreating(true);
    try {
      const response = await fetch(`${API_URL}/teams/${TEAM_ID}/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: newTaskTitle, deadline: newTaskDeadline ? new Date(newTaskDeadline).toISOString() : undefined }),
      });

      if (!response.ok) throw new Error('Failed to create task');

      setNewTaskTitle('');
      setNewTaskDeadline('');
      fetchTeamData();
    } catch (err) {
      alert('Error creating task');
      console.error(err);
    } finally {
      setIsCreating(false);
    }
  };

  const handleStatusChange = async (taskId: number, newStatus: 'TODO' | 'DOING' | 'DONE') => {
    // Optimistic update
    const previousData = teamData;
    if (teamData) {
      const updatedTasks = teamData.tasks.map(t =>
        t.id === taskId ? { ...t, status: newStatus } : t
      );

      // We can also recalculate progress locally for instant feedback if we wanted,
      // but simpler to re-fetch to let backend OOP logic handle it.
      // For now, let's just update the list UI optimistically
      setTeamData({ ...teamData, tasks: updatedTasks });
    }

    try {
      const response = await fetch(`${API_URL}/tasks/${taskId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) throw new Error('Failed to update status');

      // Re-fetch to get the authoritative progress calculation from backend
      fetchTeamData();
    } catch (err) {
      console.error(err);
      // Revert on error
      if (previousData) setTeamData(previousData);
      alert('Failed to update task status');
    }
  };

  if (loading) return <div className="flex justify-center items-center h-screen">Loading Dashboard...</div>;
  if (error) return <div className="flex justify-center items-center h-screen text-red-500">{error}</div>;
  if (!teamData) return <div className="flex justify-center items-center h-screen">No team found.</div>;

  const todoTasks = teamData.tasks.filter(t => t.status === 'TODO');
  const doingTasks = teamData.tasks.filter(t => t.status === 'DOING');
  const doneTasks = teamData.tasks.filter(t => t.status === 'DONE');

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Top Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <h1 className="text-xl font-bold text-gray-800">EduWork Student Dashboard</h1>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-6">
          <Link to="/" className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-2">
            ← Back to Projects
          </Link>
        </div>

        {/* Hero Section */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="w-full md:w-1/3">
            <span className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Team Name</span>

            {isEditingName ? (
              <div className="flex items-center gap-2 mt-1">
                <input
                  type="text"
                  value={newTeamName}
                  onChange={(e) => setNewTeamName(e.target.value)}
                  className="border border-indigo-300 rounded px-2 py-1 text-2xl font-bold text-indigo-600 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  autoFocus
                  onBlur={handleUpdateTeamName}
                  onKeyDown={(e) => e.key === 'Enter' && handleUpdateTeamName()}
                />
              </div>
            ) : (
              <h2
                className="text-3xl font-extrabold text-indigo-600 mt-1 cursor-pointer hover:underline decoration-dashed decoration-indigo-300 underline-offset-4"
                title="Click to rename"
                onClick={() => setIsEditingName(true)}
              >
                {teamData.name} ✏️
              </h2>
            )}
          </div>

          <div className="w-full md:w-2/3">
            <div className="flex justify-between items-end mb-2">
              <span className="text-sm font-medium text-gray-700">Project Progress</span>
              <span className="text-2xl font-bold text-gray-900">{teamData.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <div
                className="bg-indigo-600 h-4 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${teamData.progress}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Add Task & Kanban Board */}

        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-800">Project Tasks</h3>

          <form onSubmit={handleCreateTask} className="flex gap-2 items-center flex-wrap">
            <input
              type="text"
              placeholder="New Task Title..."
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64"
              disabled={isCreating}
            />
            <input
              type="datetime-local"
              value={newTaskDeadline}
              onChange={e => setNewTaskDeadline(e.target.value)}
              className="border border-gray-300 rounded-lg px-2 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              disabled={isCreating}
              title="Deadline (WIB)"
              step="60"
            />
            <span className="text-xs text-gray-400">WIB</span>
            <button
              type="submit"
              disabled={isCreating || !newTaskTitle.trim()}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg disabled:opacity-50 transition-colors"
            >
              {isCreating ? 'Adding...' : '+ Add Task'}
            </button>
          </form>
        </div>

        {/* Kanban Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Column 1: TODO */}
          <div className="bg-gray-100/50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-gray-700 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-gray-400"></span>
                To Do
              </h4>
              <span className="bg-gray-200 text-gray-700 text-xs font-bold px-2 py-1 rounded-full">{todoTasks.length}</span>
            </div>
            <div className="space-y-3">
              {todoTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDeleteTask}
                  onRenameStart={startRenameTask}
                  isEditing={editingTaskId === task.id}
                  editingTitle={editingTaskTitle}
                  setEditingTitle={setEditingTaskTitle}
                  onRename={handleRenameTask}
                  onRenameCancel={() => { setEditingTaskId(null); setEditingTaskTitle(''); }}
                  showDeadline
                  onUploadAttachment={handleUploadAttachment}
                />
              ))}
              {todoTasks.length === 0 && <p className="text-center text-gray-400 text-sm py-4">No tasks to do.</p>}
            </div>
          </div>

          {/* Column 2: DOING */}
          <div className="bg-blue-50/50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-gray-700 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                In Progress
              </h4>
              <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded-full">{doingTasks.length}</span>
            </div>
            <div className="space-y-3">
              {doingTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDeleteTask}
                  onRenameStart={startRenameTask}
                  isEditing={editingTaskId === task.id}
                  editingTitle={editingTaskTitle}
                  setEditingTitle={setEditingTaskTitle}
                  onRename={handleRenameTask}
                  onRenameCancel={() => { setEditingTaskId(null); setEditingTaskTitle(''); }}
                  showDeadline
                />
              ))}
              {doingTasks.length === 0 && <p className="text-center text-gray-400 text-sm py-4">No active tasks.</p>}
            </div>
          </div>

          {/* Column 3: DONE */}
          <div className="bg-green-50/50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-gray-700 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                Done
              </h4>
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">{doneTasks.length}</span>
            </div>
            <div className="space-y-3">
              {doneTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDeleteTask}
                  onRenameStart={startRenameTask}
                  isEditing={editingTaskId === task.id}
                  editingTitle={editingTaskTitle}
                  setEditingTitle={setEditingTaskTitle}
                  onRename={handleRenameTask}
                  onRenameCancel={() => { setEditingTaskId(null); setEditingTaskTitle(''); }}
                  showDeadline
                />
              ))}
              {doneTasks.length === 0 && <p className="text-center text-gray-400 text-sm py-4">No completed tasks.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetail;
