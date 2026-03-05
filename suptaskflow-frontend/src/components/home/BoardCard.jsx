import { Trash2 } from 'lucide-react';

export default function BoardCard({ board, isDark, onClick, onDelete }) {
  return (
    <div
      className={isDark
        ? 'bg-slate-800 rounded-lg shadow-md hover:shadow-lg transition cursor-pointer group'
        : 'bg-white rounded-lg shadow-md hover:shadow-lg transition cursor-pointer group'}
    >
      <div className="p-6" onClick={onClick}>
        <h3 className={isDark
          ? 'text-xl font-semibold text-white mb-2'
          : 'text-xl font-semibold text-gray-800 mb-2'}>
          {board.title}
        </h3>
        {board.description && (
          <p className={isDark ? 'text-slate-300 text-sm line-clamp-2' : 'text-gray-600 text-sm line-clamp-2'}>
            {board.description}
          </p>
        )}
      </div>
      <div className={isDark
        ? 'border-t border-slate-700 px-6 py-3 flex justify-end'
        : 'border-t px-6 py-3 flex justify-end'}>
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          className="flex items-center gap-2 text-red-600 hover:bg-red-50 px-3 py-2 rounded transition opacity-0 group-hover:opacity-100"
        >
          <Trash2 size={16} />
          Supprimer
        </button>
      </div>
    </div>
  );
}