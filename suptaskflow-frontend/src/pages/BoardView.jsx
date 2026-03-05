import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus } from 'lucide-react';
import { updateCard } from '../services/api';
import useTheme from '../hooks/useTheme';
import useBoard from '../hooks/useBoard';
import useDragAndDrop from '../hooks/useDragAndDrop';
import AppHeader from '../components/layout/AppHeader';
import BoardColumn from '../components/board/BoardColumn';
import AddListForm from '../components/board/AddListForm';
import CardModal from '../components/board/CardModal';
import Loader from '../components/ui/Loader';
import toast from 'react-hot-toast';
import {
  DndContext, DragOverlay, closestCorners,
  PointerSensor, useSensor, useSensors,
} from '@dnd-kit/core';
import { SortableContext, horizontalListSortingStrategy } from '@dnd-kit/sortable';

export default function BoardView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const { board, lists, labels, loading, setLists, loadBoard, handleCreateList, handleDeleteList, handleRenameList } = useBoard(id, navigate);

  // List editing state
  const [editingListId,    setEditingListId]    = useState(null);
  const [editingListTitle, setEditingListTitle] = useState('');

  // List modal
  const [showListModal, setShowListModal] = useState(false);

  // Card creation state
  const [showCardModal, setShowCardModal] = useState(false);
  const [selectedList,  setSelectedList]  = useState(null);

  // Card edit state
  const [showEditModal,   setShowEditModal]   = useState(false);
  const [editingCard,     setEditingCard]     = useState(null);
  const [selectedLabels,  setSelectedLabels]  = useState([]);

  // Drag & drop
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));
  const { activeId, findCard, handleDragStart, handleDragEnd } = useDragAndDrop(lists, setLists, loadBoard);

  // ── List editing ───────────────────────────────────────────────────────────
  const startEditList  = (list) => { setEditingListId(list.id); setEditingListTitle(list.title || ''); };
  const cancelEditList = ()     => { setEditingListId(null);    setEditingListTitle(''); };

  const submitEditList = async (e) => {
    e.preventDefault();
    try {
      await handleRenameList(editingListId, editingListTitle);
    } finally {
      cancelEditList();
    }
  };

  // ── Card creation ──────────────────────────────────────────────────────────
  const handleCreateCard = async (title) => {
    const list = lists.find(l => l.id === selectedList);
    if (!list) return;
    const { createCard } = await import('../services/api');
    try {
      const newCard = await createCard(title, list.documentId || list.id, list.cards?.length ?? 0);
      setLists(lists.map(l => l.id === selectedList ? { ...l, cards: [...(l.cards || []), newCard] } : l));
      toast.success('Carte créée !');
      setShowCardModal(false);
      setSelectedList(null);
    } catch {
      toast.error('Impossible de créer la carte');
    }
  };

  // ── Card editing ───────────────────────────────────────────────────────────
  const handleEditCard = (card, listId) => {
    setEditingCard({ ...card, listId, updateId: card.documentId || card.id });
    setSelectedLabels(card.labels?.map(l => l.id) || []);
    setShowEditModal(true);
  };

  const handleUpdateCard = async (formData) => {
    try {
      await updateCard(editingCard.updateId, { ...formData, labels: selectedLabels });
      setLists(lists.map(list => {
        if (list.id !== editingCard.listId) return list;
        return {
          ...list,
          cards: list.cards.map(card =>
            card.id !== editingCard.id ? card : {
              ...card,
              ...formData,
              labels: labels.filter(l => selectedLabels.includes(l.id)),
            }
          ),
        };
      }));
      toast.success('Carte mise à jour !');
      setShowEditModal(false);
      setEditingCard(null);
    } catch {
      toast.error('Impossible de mettre à jour la carte');
    }
  };

  const handleDeleteCard = async () => {
    if (!window.confirm('Supprimer cette carte ?')) return;
    const { deleteCard } = await import('../services/api');
    try {
      await deleteCard(editingCard.updateId);
      setLists(lists.map(list => {
        if (list.id !== editingCard.listId) return list;
        return { ...list, cards: list.cards.filter(c => c.id !== editingCard.id) };
      }));
      toast.success('Carte supprimée');
      setShowEditModal(false);
      setEditingCard(null);
    } catch {
      toast.error('Impossible de supprimer la carte');
    }
  };

  if (loading) return <Loader isDark={isDark} />;

  return (
    <div className={isDark ? 'min-h-screen bg-slate-900 text-slate-50' : 'min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100'}>
      <AppHeader
        isDark={isDark}
        onToggleTheme={toggleTheme}
        left={
          <>
            <button onClick={() => navigate('/')}
              className={isDark ? 'flex items-center gap-2 text-slate-200 hover:text-white' : 'flex items-center gap-2 text-gray-600 hover:text-gray-800'}>
              <ArrowLeft size={20} /> Retour
            </button>
            <h1 className={isDark ? 'text-2xl font-bold text-slate-50' : 'text-2xl font-bold text-gray-800'}>
              {board?.title}
            </h1>
          </>
        }
      />

      <div className="p-6 overflow-x-auto">
        <DndContext sensors={sensors} collisionDetection={closestCorners} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
          <div className="flex gap-6 pb-6">
            <SortableContext items={lists.map(l => l.id)} strategy={horizontalListSortingStrategy}>
              {lists.map(list => (
                <BoardColumn
                  key={list.id}
                  list={list}
                  isDark={isDark}
                  isEditing={editingListId === list.id}
                  editingTitle={editingListTitle}
                  onStartEdit={startEditList}
                  onChangeEditTitle={setEditingListTitle}
                  onSubmitEdit={submitEditList}
                  onCancelEdit={cancelEditList}
                  onAddCard={(listId) => { setSelectedList(listId); setShowCardModal(true); }}
                  onDeleteList={handleDeleteList}
                  onEditCard={handleEditCard}
                />
              ))}
            </SortableContext>

            <button onClick={() => setShowListModal(true)}
              className={isDark
                ? 'flex-shrink-0 w-72 h-fit bg-slate-800 hover:bg-slate-700 rounded-lg p-4 flex items-center justify-center gap-2 text-slate-100 font-medium transition'
                : 'flex-shrink-0 w-72 h-fit bg-white bg-opacity-50 hover:bg-opacity-75 rounded-lg p-4 flex items-center justify-center gap-2 text-gray-700 font-medium transition'}>
              <Plus size={20} /> Ajouter une colonne
            </button>
          </div>

          <DragOverlay>
            {activeId ? (
              <div className={isDark ? 'bg-slate-800 rounded-lg shadow-lg p-4 w-72 opacity-90' : 'bg-white rounded-lg shadow-lg p-4 w-72 opacity-90'}>
                {findCard(activeId)?.card.title}
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>

      {showListModal && (
        <AddListForm
          onClose={() => setShowListModal(false)}
          onSubmit={async (title) => { await handleCreateList(title); setShowListModal(false); }}
        />
      )}

      {showCardModal && (
        <AddListForm
          onClose={() => { setShowCardModal(false); setSelectedList(null); }}
          onSubmit={handleCreateCard}
        />
      )}

      {showEditModal && editingCard && (
        <CardModal
          card={editingCard}
          labels={labels}
          selectedLabels={selectedLabels}
          onSelectLabel={(labelId) => setSelectedLabels(prev =>
            prev.includes(labelId) ? prev.filter(id => id !== labelId) : [...prev, labelId]
          )}
          onSubmit={handleUpdateCard}
          onDelete={handleDeleteCard}
          onClose={() => { setShowEditModal(false); setEditingCard(null); }}
        />
      )}
    </div>
  );
}