import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import useTheme from '../hooks/useTheme';
import useBoards from '../hooks/useBoards';
import AppHeader from '../components/layout/AppHeader';
import BoardCard from '../components/home/BoardCard';
import CreateBoardModal from '../components/home/CreateBoardModal';
import Loader from '../components/ui/Loader';
import { Plus, LogOut } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Home() {
  const navigate = useNavigate();
  const { user, logoutUser } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { boards, loading, handleCreateBoard, handleDeleteBoard } = useBoards();
  const [showModal, setShowModal] = useState(false);
  const [creating,  setCreating]  = useState(false);

  const handleLogout = () => {
    logoutUser();
    toast.success('Déconnexion réussie');
    navigate('/login');
  };

  const onSubmitBoard = async (title, description) => {
    try {
      setCreating(true);
      await handleCreateBoard(title, description);
      setShowModal(false);
    } catch {
      toast.error('Impossible de créer le tableau');
    } finally {
      setCreating(false);
    }
  };

  if (loading) return <Loader isDark={isDark} />;

  return (
    <div className={isDark ? 'min-h-screen bg-slate-900 text-slate-50' : 'min-h-screen bg-gray-50'}>
      <AppHeader
        isDark={isDark}
        onToggleTheme={toggleTheme}
        left={<h1 className={isDark ? 'text-2xl font-bold text-slate-50' : 'text-2xl font-bold text-gray-800'}>SupTaskFlow</h1>}
        right={
          <>
            <span className={isDark ? 'text-slate-200' : 'text-gray-600'}>Bonjour, {user?.username}</span>
            <button onClick={handleLogout}
              className={isDark
                ? 'flex items-center gap-2 px-4 py-2 text-red-400 hover:bg-slate-700 rounded-lg transition'
                : 'flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition'}>
              <LogOut size={20} /> Déconnexion
            </button>
          </>
        }
      />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className={isDark ? 'text-3xl font-bold text-slate-50' : 'text-3xl font-bold text-gray-800'}>
            Mes tableaux
          </h2>
          <button onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            <Plus size={20} /> Nouveau tableau
          </button>
        </div>

        {boards.length === 0 ? (
          <div className="text-center py-16">
            <p className={isDark ? 'text-slate-300 text-lg mb-4' : 'text-gray-500 text-lg mb-4'}>Aucun tableau pour le moment</p>
            <p className={isDark ? 'text-slate-500' : 'text-gray-400'}>Créez votre premier tableau pour commencer !</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {boards.map(board => (
              <BoardCard
                key={board.id}
                board={board}
                isDark={isDark}
                onClick={() => navigate(`/board/${board.documentId || board.id}`)}
                onDelete={() => handleDeleteBoard(board.documentId || board.id, board.title)}
              />
            ))}
          </div>
        )}
      </main>

      {showModal && (
        <CreateBoardModal
          isDark={isDark}
          creating={creating}
          onClose={() => setShowModal(false)}
          onSubmit={onSubmitBoard}
        />
      )}
    </div>
  );
}