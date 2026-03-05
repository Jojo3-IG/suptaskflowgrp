import Modal from '../ui/Modal';

export default function CardModal({ card, labels, selectedLabels, onSelectLabel, onSubmit, onDelete, onClose }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      title:       e.target.title.value,
      description: e.target.description.value,
      dueDate:     e.target.dueDate.value || null,
      labels:      selectedLabels,
    });
  };

  const inputClass = 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900';

  return (
    <Modal title="Éditer la carte" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Titre</label>
          <input name="title" type="text" defaultValue={card.title} className={inputClass} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <textarea name="description" defaultValue={card.description || ''} className={inputClass} rows="4" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Date d'échéance</label>
          <input name="dueDate" type="date" defaultValue={card.dueDate || ''} className={inputClass} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Labels</label>
          <div className="flex flex-wrap gap-2">
            {labels.map(label => (
              <button
                key={label.id}
                type="button"
                onClick={() => onSelectLabel(label.id)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition ${selectedLabels.includes(label.id) ? 'ring-2 ring-offset-2 ring-blue-500' : ''}`}
                style={{ backgroundColor: label.color, color: '#fff' }}
              >
                {label.name}
              </button>
            ))}
          </div>
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={onDelete} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
            Supprimer
          </button>
          <div className="flex-1" />
          <button type="button" onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            Annuler
          </button>
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Sauvegarder
          </button>
        </div>
      </form>
    </Modal>
  );
}