import { useState } from 'react';
import { arrayMove } from '@dnd-kit/sortable';
import { updateCard } from '../services/api';
import toast from 'react-hot-toast';

export default function useDragAndDrop(lists, setLists, loadBoard) {
  const [activeId, setActiveId] = useState(null);

  const findCard = (cardId) => {
    for (const list of lists) {
      const card = (list.cards || []).find(c => c.id === cardId);
      if (card) return { card, list };
    }
    return null;
  };

  const findList = (listId) => lists.find(l => l.id === listId);

  const handleDragStart = ({ active }) => setActiveId(active.id);

  const handleDragEnd = async ({ active, over }) => {
    setActiveId(null);
    if (!over || active.id === over.id) return;

    const activeCardData = findCard(active.id);
    if (!activeCardData) return;

    const { card: activeCard, list: activeList } = activeCardData;
    const overCardData  = findCard(over.id);
    const overListData  = findList(over.id);

    let targetList  = activeList;
    let targetCards = [...(activeList.cards || [])];

    if (overCardData) {
      targetList  = overCardData.list;
      targetCards = [...(targetList.cards || [])];
      const activeIdx = (activeList.cards || []).findIndex(c => c.id === activeCard.id);
      const overIdx   = targetCards.findIndex(c => c.id === over.id);
      if (activeList.id === targetList.id) {
        targetCards = arrayMove(targetCards, activeIdx, overIdx);
      } else {
        targetCards.splice(overIdx, 0, activeCard);
      }
    } else if (overListData) {
      targetList  = overListData;
      targetCards = [...(targetList.cards || [])];
      if (activeList.id !== targetList.id) targetCards.push(activeCard);
    }

    const withoutMoved = (activeList.cards || []).filter(c => c.id !== activeCard.id);

    setLists(lists.map(l => {
      if (l.id === activeList.id)  return { ...l, cards: withoutMoved };
      if (l.id === targetList.id)  return { ...l, cards: targetCards };
      return l;
    }));

    try {
      const listRef = targetList.id ?? targetList.documentId;
      await updateCard(activeCard.documentId || activeCard.id, {
        list: listRef,
        order: targetCards.findIndex(c => c.id === activeCard.id),
      });
      for (let i = 0; i < targetCards.length; i++) {
        if (targetCards[i].id !== activeCard.id) {
          await updateCard(targetCards[i].documentId || targetCards[i].id, { order: i, list: listRef });
        }
      }
    } catch {
      toast.error('Erreur lors du déplacement');
      loadBoard();
    }
  };

  return { activeId, findCard, handleDragStart, handleDragEnd };
}
