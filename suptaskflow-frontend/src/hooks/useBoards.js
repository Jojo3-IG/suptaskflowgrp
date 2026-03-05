import { useState, useEffect } from 'react';
import { getBoards, createBoard, deleteBoard } from '../services/api';
import toast from 'react-hot-toast';

export default function useBoards() {
  const [boards,  setBoards]  = useState([]);
  const [loading, setLoading] = useState(true);

  const loadBoards = async () => {
    try {
      setLoading(true);
      setBoards(await getBoards());
    } catch (err) {
      const msg = err.response?.data?.error?.message || 'Impossible de charger les tableaux';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadBoards(); }, []);

  const handleCreateBoard = async (title, description) => {
    const newBoard = await createBoard(title, description);
    setBoards(prev => [...prev, newBoard]);
    toast.success('Tableau créé !');
    return newBoard;
  };

  const handleDeleteBoard = async (id, title) => {
    if (!window.confirm(`Supprimer le tableau "${title}" ?`)) return false;
    await deleteBoard(id);
    setBoards(prev => prev.filter(b => b.id !== id));
    toast.success('Tableau supprimé');
    return true;
  };

  return { boards, loading, handleCreateBoard, handleDeleteBoard };
}