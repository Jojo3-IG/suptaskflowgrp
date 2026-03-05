import { Plus } from 'lucide-react';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import CardItem from './CardItem';
import ListHeader from './ListHeader';

export default function BoardColumn({
  list, isDark,
  isEditing, editingTitle,
  onStartEdit, onChangeEditTitle, onSubmitEdit, onCancelEdit,
  onAddCard, onDeleteList, onEditCard,
}) {
  const { setNodeRef } = useSortable({ id: list.id });

  return (
    <div
      ref={setNodeRef}
      className={isDark
        ? 'flex-shrink-0 w-72 bg-slate-800 rounded-lg p-4'
        : 'flex-shrink-0 w-72 bg-gray-100 rounded-lg p-4'}
    >
      <ListHeader
        list={list}
        isDark={isDark}
        isEditing={isEditing}
        editingTitle={editingTitle}
        onStartEdit={onStartEdit}
        onChangeTitle={onChangeEditTitle}
        onSubmitEdit={onSubmitEdit}
        onCancelEdit={onCancelEdit}
        onDelete={onDeleteList}
      />

      <SortableContext items={(list.cards || []).map(c => c.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-2 mb-3 min-h-[20px]">
          {(list.cards || []).map(card => (
            <CardItem
              key={card.id}
              card={card}
              listId={list.id}
              onEdit={onEditCard}
              isDark={isDark}
            />
          ))}
        </div>
      </SortableContext>

      <button
        onClick={() => onAddCard(list.id)}
        className={isDark
          ? 'w-full flex items-center justify-center gap-2 py-2 rounded-lg text-slate-300 hover:bg-slate-700 transition'
          : 'w-full flex items-center justify-center gap-2 py-2 rounded-lg text-gray-600 hover:bg-gray-200 transition'}
      >
        <Plus size={16} />
        Ajouter une carte
      </button>
    </div>
  );
}