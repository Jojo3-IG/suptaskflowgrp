import Modal from '../ui/Modal';

export default function AddListForm({ onClose, onSubmit }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const title = e.target.title.value.trim();
    if (title) onSubmit(title);
  };

  return (
    <Modal title="Nouvelle colonne" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="title"
          type="text"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900"
          placeholder="Titre de la colonne"
          autoFocus
        />
        <div className="flex gap-3">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            Annuler
          </button>
          <button type="submit" className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Créer
          </button>
        </div>
      </form>
    </Modal>
  );
}