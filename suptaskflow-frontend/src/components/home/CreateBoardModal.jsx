import Modal from '../ui/Modal';

export default function CreateBoardModal({ isDark, onClose, onSubmit, creating }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const title = e.target.title.value.trim();
    const description = e.target.description.value.trim();
    if (title) onSubmit(title, description);
  };

  const inputClass = isDark
    ? 'w-full px-4 py-2 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-slate-800 text-slate-50'
    : 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500';

  return (
    <Modal title="Nouveau tableau" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className={isDark ? 'block text-sm font-medium mb-2' : 'block text-sm font-medium text-gray-700 mb-2'}>
            Titre *
          </label>
          <input name="title" type="text" className={inputClass} placeholder="Mon super projet" autoFocus disabled={creating} />
        </div>
        <div>
          <label className={isDark ? 'block text-sm font-medium mb-2' : 'block text-sm font-medium text-gray-700 mb-2'}>
            Description
          </label>
          <textarea name="description" className={inputClass} placeholder="Description du tableau..." rows="3" disabled={creating} />
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={onClose} disabled={creating}
            className={isDark
              ? 'flex-1 px-4 py-2 border border-slate-600 rounded-lg hover:bg-slate-800 transition'
              : 'flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition'}>
            Annuler
          </button>
          <button type="submit" disabled={creating}
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50">
            {creating ? 'Création...' : 'Créer'}
          </button>
        </div>
      </form>
    </Modal>
  );
}