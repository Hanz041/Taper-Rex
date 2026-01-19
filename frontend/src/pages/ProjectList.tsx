import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface Team {
    id: number;
    name: string;
    progress: number;
    tasks: any[];
}

function ProjectList() {
    const [teams, setTeams] = useState<Team[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [newProjectName, setNewProjectName] = useState('');
    const [editingId, setEditingId] = useState<number|null>(null);
    const [editingName, setEditingName] = useState('');
    // Hapus project
    const handleDeleteProject = async (id: number) => {
        if (!window.confirm('Are you sure you want to delete this project?')) return;
        try {
            const response = await fetch(`http://localhost:3000/teams/${id}`, { method: 'DELETE' });
            if (!response.ok) throw new Error('Failed to delete project');
            await fetchTeams();
        } catch (err) {
            alert('Failed to delete project.');
        }
    };

    // Mulai rename
    const startRename = (id: number, name: string) => {
        setEditingId(id);
        setEditingName(name);
    };

    // Simpan rename
    const handleRenameProject = async (id: number) => {
        if (!editingName.trim()) return;
        try {
            const response = await fetch(`http://localhost:3000/teams/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: editingName })
            });
            if (!response.ok) throw new Error('Failed to rename project');
            setEditingId(null);
            setEditingName('');
            await fetchTeams();
        } catch (err) {
            alert('Failed to rename project.');
        }
    };

    const fetchTeams = async () => {
        try {
            const response = await fetch('http://localhost:3000/teams');
            if (!response.ok) throw new Error('Failed to fetch teams');
            const data = await response.json();
            setTeams(data);
        } catch (err) {
            setError('Failed to load projects. Is the backend running?');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTeams();
    }, []);

    const handleCreateProject = async () => {
        if (!newProjectName.trim()) return;

        try {
            const response = await fetch('http://localhost:3000/teams', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name: newProjectName }),
            });

            if (!response.ok) throw new Error('Failed to create project');

            await fetchTeams(); // Refresh the list
            setIsCreateModalOpen(false);
            setNewProjectName('');
        } catch (err) {
            alert('Failed to create project. Please try again.');
            console.error(err);
        }
    };

    if (loading) return <div className="flex justify-center items-center h-screen">Loading projects...</div>;
    if (error) return <div className="text-red-500 text-center p-8">{error}</div>;

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <header className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl">🎓</span>
                        <h1 className="text-xl font-bold text-gray-800 tracking-tight">EduWork</h1>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Your Projects</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {teams.map((team) => (
                        <div key={team.id} className="relative group">
                            <Link to={`/project/${team.id}`} className="block">
                                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 transition-all hover:shadow-md hover:border-indigo-100">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="h-12 w-12 bg-indigo-50 rounded-lg flex items-center justify-center text-2xl group-hover:bg-indigo-100 transition-colors">
                                            🚀
                                        </div>
                                        <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">{team.progress}% Complete</span>
                                    </div>

                                    {editingId === team.id ? (
                                        <div className="flex gap-2 mb-2">
                                            <input
                                                className="border rounded px-2 py-1 text-gray-800"
                                                value={editingName}
                                                onChange={e => setEditingName(e.target.value)}
                                                onKeyDown={e => e.key === 'Enter' && handleRenameProject(team.id)}
                                                autoFocus
                                            />
                                            <button onClick={() => handleRenameProject(team.id)} className="text-green-600 font-bold">✔</button>
                                            <button onClick={() => setEditingId(null)} className="text-gray-400 font-bold">✖</button>
                                        </div>
                                    ) : (
                                        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors flex items-center gap-2">
                                            {team.name}
                                            <button onClick={e => { e.stopPropagation(); e.preventDefault(); startRename(team.id, team.name); }} title="Rename" className="text-xs text-indigo-500 hover:text-indigo-700 ml-2">✏️</button>
                                        </h3>
                                    )}
                                    <p className="text-gray-500 text-sm mb-4">{team.tasks.length} tasks assigned</p>

                                    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                                        <div
                                            className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                                            style={{ width: `${team.progress}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </Link>
                            {/* Tombol delete di pojok kanan atas */}
                            <button
                                onClick={() => handleDeleteProject(team.id)}
                                className="absolute top-2 right-2 text-red-400 hover:text-red-600 bg-white rounded-full p-1 shadow-sm"
                                title="Delete Project"
                            >🗑️</button>
                        </div>
                    ))}

                    {/* Create New Project Card */}
                    <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:border-indigo-400 hover:bg-indigo-50 transition-all cursor-pointer group"
                    >
                        <div className="h-12 w-12 bg-gray-100 rounded-lg flex items-center justify-center text-2xl mb-4 text-gray-400 group-hover:bg-white group-hover:text-indigo-500 transition-colors">
                            +
                        </div>
                        <h3 className="text-lg font-medium text-gray-500 group-hover:text-indigo-600">Create New Project</h3>
                        <p className="text-xs text-gray-400 mt-1">Start a new team collaboration</p>
                    </button>
                </div>
            </main>

            {/* Create Project Modal */}
            {isCreateModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 animate-fade-in">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Create New Project</h2>
                        <p className="text-gray-500 mb-6">Enter a name for your new team project.</p>

                        <div className="mb-6">
                            <label htmlFor="projectName" className="block text-sm font-medium text-gray-700 mb-2">
                                Project Name
                            </label>
                            <input
                                type="text"
                                id="projectName"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                placeholder="e.g. Website Redesign"
                                value={newProjectName}
                                onChange={(e) => setNewProjectName(e.target.value)}
                                autoFocus
                            />
                        </div>

                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setIsCreateModalOpen(false)}
                                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleCreateProject}
                                disabled={!newProjectName.trim()}
                                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                Create Project
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ProjectList;
