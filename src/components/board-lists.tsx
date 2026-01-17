'use client';

import { BoardList } from '@/components/board-list';
import { CreateListForm } from '@/components/create-list-form';
import { useState } from 'react';
import {
    DndContext,
    DragEndEvent,
    DragOverlay,
    DragStartEvent,
    PointerSensor,
    useSensor,
    useSensors,
    closestCorners,
    DragOverEvent,
} from '@dnd-kit/core';
import { BoardCard } from '@/components/board-card';
import { moveCard } from '@/actions/card-actions';

type Card = {
    id: string;
    title: string;
    description: string | null;
    position: number;
    listId: string;
};

type List = {
    id: string;
    title: string;
    position: number;
    cards: Card[];
};
type Board = {
    id: string;
    lists: List[];
};

type Props = {
    board: Board;
};

export function BoardLists({ board } : Props) {
    const [activeCard, setActiveCard] = useState<Card | null>(null);
    const [overId, setOverId] = useState<string | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        }),
    );

    const handleDragStart = (event: DragStartEvent) => {
        const { active } = event;
        const card = findCard(active.id as string);
        if(card) {
            setActiveCard(card);
        } else {
            setActiveCard(null);
        }
    };

    const handleDragOver = (event: DragOverEvent) => {
        const { over } = event;
        setOverId(over?.id as string | null);
    };

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event;
        setOverId(null);

        if(!over) {
            setActiveCard(null);
            return;
        }

        const activeCardId = active.id as string;
        const overId = over.id as string;

        if(activeCardId === overId) {
            setActiveCard(null);
            return;
        }

        const activeCard = findCard(activeCardId);
        
        if(!activeCard) {
            setActiveCard(null);
            return;
        }

        const overList = board.lists.find((list) => list.id === overId);

        if (overList) {
            const newPosition = overList.cards.length > 0
            ? overList.cards[overList.cards.length -1].position + 1000
            : 1000;

            await moveCard(activeCardId, overList.id, newPosition, board.id);
            setActiveCard(null);
            return;
        }

        const overCard = findCard(overId);
        if(!overCard) {
            setActiveCard(null);
            return;
        }

        const activeListId = activeCard.listId;
        const overListId = overCard.listId;

        const targetList = board.lists.find((list) => list.id === overListId);

        if(!targetList) {
            setActiveCard(null);
            return;
        }
        
        const overCardIndex = targetList.cards.findIndex((card)  => card.id === overId);
        const newPosition = calculateNewPosition(
            targetList.cards,
            overCardIndex,
            activeCardId
        );

        await moveCard(activeCardId, targetList.id, newPosition, board.id);
        
        setActiveCard(null);
    };

    const handleDragCancel = () => {
        setActiveCard(null);
        setOverId(null);
    };

    const findCard = (cardId: string): Card | undefined => {
        for (const list of board.lists) {
            const card = list.cards.find((card) => card.id === cardId);
            if(card) return card;
        }
    };

    const findListByCardId = (cardId: string): List | undefined => {
        return board.lists.find((list) => 
            list.cards.some((card) => card.id === cardId)
        );
    };


    return (
        <DndContext 
            sensors={sensors}
            collisionDetection={closestCorners}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDragEnd={handleDragEnd}
            onDragCancel={handleDragCancel}
        >
            <div className='flex-1 overflow-x-auto bg-slate-100 p-4'>
            <div className='flex gap-4 h-full'>
                {board.lists.map((list) => (
                    <BoardList 
                        key={list.id} 
                        list={list} 
                        boardId={board.id}
                        isOver={overId === list.id}
                    />
                ))}
                <CreateListForm boardId={board.id} />
            </div>
        </div>

        <DragOverlay>
            {activeCard ? (
                <div className='w-72 rotate-3 opacity-80'>
                    <BoardCard card={activeCard} boardId={board.id} />
                </div>
            ) : null}
        </DragOverlay>
        </DndContext>
    );
}

function calculateNewPosition(
    cards: Card[],
    targetIndex: number,
    movingCardId: string,
): number {
    
    const filteredCards = cards.filter((card) => card.id !== movingCardId);

    if(targetIndex === 0) {
        return filteredCards.length > 0 ? filteredCards[0].position /2 : 1000;
    }

    if(targetIndex >= filteredCards.length) {
        const lastCard = filteredCards[filteredCards.length -1];
        return lastCard ? lastCard.position + 1000 : 1000;
    }

    const beforeCard = filteredCards[targetIndex -1];
    const afterCard = filteredCards[targetIndex];

    return (beforeCard.position + afterCard.position) / 2;
}