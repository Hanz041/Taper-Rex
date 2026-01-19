import React from 'react';

type TaskStatus = 'TODO' | 'DOING' | 'DONE';

interface Task {
    id: number;
    title: string;
    status: TaskStatus;
}

interface TaskCardProps {
    task: Task;
    onStatusChange: (taskId: number, newStatus: TaskStatus) => void;
    onDelete?: (taskId: number) => void;
    onRenameStart?: (taskId: number, title: string) => void;
    isEditing?: boolean;
    editingTitle?: string;
    setEditingTitle?: (title: string) => void;
    onRename?: (taskId: number) => void;
    onRenameCancel?: () => void;
}

const TaskCard: React.FC<TaskCardProps> = ({
    task,
    onStatusChange,
    onDelete,
    onRenameStart,
    isEditing,
    editingTitle,
    setEditingTitle,
    onRename,
    onRenameCancel
}) => {
    return (
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow relative">
            {isEditing ? (
                <div className="flex gap-2 mb-2">
                    <input
                        className="border rounded px-2 py-1 text-gray-800"
                        value={editingTitle}
                        onChange={e => setEditingTitle && setEditingTitle(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && onRename && onRename(task.id)}
                        autoFocus
                    />
                    <button onClick={() => onRename && onRename(task.id)} className="text-green-600 font-bold">✔</button>
                    <button onClick={onRenameCancel} className="text-gray-400 font-bold">✖</button>
                </div>
            ) : (
                <h3 className="font-medium text-gray-800 mb-3 flex items-center gap-2">
                    {task.title}
                    {onRenameStart && (
                        <button onClick={() => onRenameStart(task.id, task.title)} title="Rename" className="text-xs text-indigo-500 hover:text-indigo-700 ml-2">✏️</button>
                    )}
                </h3>
            )}
            <button
                onClick={() => onDelete && onDelete(task.id)}
                className="absolute top-2 right-2 text-red-400 hover:text-red-600 bg-white rounded-full p-1 shadow-sm"
                title="Delete Task"
            >🗑️</button>
            <div className="flex justify-between gap-2 mt-2">
                {task.status !== 'TODO' && (
                    <button
                        onClick={() => onStatusChange(task.id, task.status === 'DONE' ? 'DOING' : 'TODO')}
                        className="text-xs px-2 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded"
                    >
                        ← Move Back
                    </button>
                )}
                {task.status !== 'DONE' && (
                    <button
                        onClick={() => onStatusChange(task.id, task.status === 'TODO' ? 'DOING' : 'DONE')}
                        className="text-xs px-2 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded ml-auto"
                    >
                        Move Next →
                    </button>
                )}
            </div>
        </div>
    );
};

export default TaskCard;
