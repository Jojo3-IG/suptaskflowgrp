import { useState, useEffect } from 'react';
import { getBoard, createList, deleteList, updateList, getLabels } from '../services/api';
import toast from 'react-hot-toast';

export default function useBoard(boardId, navigate) {
  const [board,   setBoard]   = useState(null);
  const [lists,   setLists]   = useState([]);
  const [labels,  setLabels]  = useState([]);
  const [loading, setLoading] = useState(true);

  const loadBoard = async () => {
    try {
      setLoading(true);
      const data = await getBoard(boardId);
      setBoard(data);
      setLists(data.lists || []);
    } catch {
      toast.error('Impossible de charger le tableau');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const loadLabels = async () => {
    try { setLabels(await getLabels()); } catch { /* silent */ }
  };

  useEffect(() => {
    if (boardId) { loadBoard(); loadLabels(); }
  }, [boardId]);

  const handleCreateList = async (title) => {
    if (!title.trim()) { toast.error('Le titre est requis'); return; }
    const newList = await createList(title, boardId, lists.length);
    setLists(prev => [...prev, { ...newList, cards: [] }]);
    toast.success('Colonne créée !');
  };

  const handleDeleteList = async (listId, title) => {
    if (!window.confirm(`Supprimer "${title}" et toutes ses cartes ?`)) return;
    const list = lists.find(l => l.id === listId);
    await deleteList(list.documentId || list.id);
    setLists(prev => prev.filter(l => l.id !== listId));
    toast.success('Colonne supprimée');
  };

  const handleRenameList = async (listId, newTitle) => {
    if (!newTitle.trim()) { toast.error('Le titre est requis'); return; }
    const list = lists.find(l => l.id === listId);
    const updated = await updateList(list.documentId || list.id, { title: newTitle.trim() });
    setLists(prev => prev.map(l => l.id === listId ? { ...l, title: updated.title ?? newTitle } : l));
    toast.success('Colonne renommée');
  };

  return { board, lists, labels, loading, setLists, loadBoard, handleCreateList, handleDeleteList, handleRenameList };
}