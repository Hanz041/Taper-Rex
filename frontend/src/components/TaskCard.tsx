import React from 'react';

type TaskStatus = 'TODO' | 'DOING' | 'DONE';

interface Task {
    id: number;
    title: string;
    status: TaskStatus;
    deadline?: string | null;
    attachment?: string | null;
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
    showDeadline?: boolean;
    onUploadAttachment?: (taskId: number, file: File) => void;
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
    onRenameCancel,
    showDeadline,
    onUploadAttachment
}) => {
    // Helper: konversi UTC ke WIB dan format
    const formatDeadline = (iso: string) => {
        const date = new Date(iso);
        // WIB = UTC+7
        const wib = new Date(date.getTime() + 7 * 60 * 60 * 1000);
        return wib.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Jakarta' });
    };
    // Reminder logic
    let deadlineWarning = '';
    if (showDeadline && task.deadline) {
        const now = new Date();
        const deadline = new Date(task.deadline);
        const diffMs = deadline.getTime() - now.getTime();
        if (diffMs < 0) deadlineWarning = '⚠️ Lewat deadline!';
        else if (diffMs < 24 * 60 * 60 * 1000) deadlineWarning = '⏰ <24 jam!';
    }
    const getFileIcon = (fileName: string) => {
        if (!fileName) return "📄";
        const extension = fileName.split('.').pop()?.toLowerCase();
        switch (extension) {
            case 'pdf': return "📕";
            case 'jpg': case 'jpeg': case 'png': return "🖼️";
            case 'doc': case 'docx': return "📘";
            case 'xls': case 'xlsx': return "📊";
            case 'zip': case 'rar': return "📦";
            default: return "📄";
        }
    };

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
            {showDeadline && task.deadline && (
                <div className="text-xs text-gray-500 mb-2 flex items-center gap-2">
                    <span>🗓️ Deadline: {formatDeadline(task.deadline)}</span>
                    {deadlineWarning && <span className={deadlineWarning.includes('Lewat') ? 'text-red-500 font-bold' : 'text-yellow-600 font-bold'}>{deadlineWarning}</span>}
                </div>
            )}
            {/* Attachment upload & download */}
            <div className="mb-2">
                {task.attachment ? (
                    <a
                        href={`http://localhost:3000/uploads/${task.attachment}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline text-xs mr-2 flex items-center gap-1"
                    >
                        {getFileIcon(task.attachment)} <span>{task.attachment}</span>
                    </a>
                ) : (
                    onUploadAttachment && (
                        <label className="text-xs text-gray-500 cursor-pointer inline-block">
                            <input
                                type="file"
                                style={{ display: 'none' }}
                                onChange={e => {
                                    if (e.target.files && e.target.files[0]) {
                                        onUploadAttachment(task.id, e.target.files[0]);
                                        e.target.value = '';
                                    }
                                }}
                                accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.jpg,.jpeg,.png,.mp4,.zip,.rar"
                            />
                            <span className="underline hover:text-indigo-600">Upload Attachment</span>
                        </label>
                    )
                )}
            </div>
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
