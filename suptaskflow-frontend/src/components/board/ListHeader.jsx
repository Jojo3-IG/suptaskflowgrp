import { Trash2 } from 'lucide-react';

export default function ListHeader({
  list, isDark,
  isEditing, editingTitle,
  onStartEdit, onChangeTitle, onSubmitEdit, onCancelEdit,
  onDelete,
}) {
  if (isEditing) {
    return (
      <form onSubmit={onSubmitEdit} className="flex-1 flex items-center gap-2 mb-4">
        <input
          type="text"
          value={editingTitle}
          onChange={(e) => onChangeTitle(e.target.value)}
          className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm text-gray-900"
          autoFocus
        />
        <button type="button" onClick={onCancelEdit} className="text-xs text-gray-500">Annuler</button>
        <button type="submit" className="text-xs text-blue-600 font-medium">OK</button>
      </form>
    );
  }

  return (
    <div className="flex items-center justify-between mb-4">
      <button
        type="button"
        onClick={() => onStartEdit(list)}
        className={isDark ? 'font-semibold text-left flex-1 hover:underline text-slate-50' : 'font-semibold text-left flex-1 hover:underline text-gray-800'}
      >
        {list.title}
      </button>
      <button onClick={() => onDelete(list.id, list.title)} className={isDark ? 'text-slate-400 hover:text-red-400' : 'text-gray-400 hover:text-red-500'}>
        <Trash2 size={16} />
      </button>
    </div>
  );
}