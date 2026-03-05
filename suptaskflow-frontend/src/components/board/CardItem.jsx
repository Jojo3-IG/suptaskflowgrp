import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Calendar } from 'lucide-react';

export default function CardItem({ card, listId, onEdit, isDark }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const isOverdue = card.dueDate && new Date(card.dueDate) < new Date();

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={isDark
        ? 'bg-slate-900 rounded-lg p-3 shadow-sm hover:shadow-md transition cursor-grab active:cursor-grabbing'
        : 'bg-white rounded-lg p-3 shadow-sm hover:shadow-md transition cursor-grab active:cursor-grabbing'}
      onClick={() => onEdit(card, listId)}
    >
      <h4 className={isDark ? 'text-sm font-medium text-slate-50 mb-2' : 'text-sm font-medium text-gray-800 mb-2'}>
        {card.title}
      </h4>

      {card.labels?.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {card.labels.map(label => (
            <span key={label.id} className="text-xs px-2 py-0.5 rounded-full text-white"
              style={{ backgroundColor: label.color }}>
              {label.name}
            </span>
          ))}
        </div>
      )}

      {card.dueDate && (
        <div className={`flex items-center gap-1 text-xs ${isOverdue ? 'text-red-400' : isDark ? 'text-slate-300' : 'text-gray-500'}`}>
          <Calendar size={12} />
          <span>{new Date(card.dueDate).toLocaleDateString('fr-FR')}</span>
        </div>
      )}
    </div>
  );
}