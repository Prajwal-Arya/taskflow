'use client';

import { useState } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Plus, Trash2 } from 'lucide-react';
import { SortableCard } from '@/components/sortable-card';
import { CreateCardForm} from '@/components/create-card-form';
import { deleteList} from '@/actions/list-actions';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

type CardType = {
    id: string;
    title: string;
    description: string | null;
    position: number;
};

type List = {
    id: string;
    title: string;
    position: number;
    cards: CardType[];
};

type Props = {
    list: List;
    boardId: string;
};

export function BoardList({ list, boardId, isOver }: Props) {
    const [isAddingCard, setIsAddingCard] = useState(false);

    const { setNodeRef} = useDroppable({
        id: list.id,
    });

    const handleDeleteList = async() => {
        if(confirm(`Delete list "${list.title}"? This will delete all cards in it`)) {
            await deleteList(list.id, boardId);
        }
    }

    return (
        <div className="w-72 flex-shrink-0">
          <Card className="flex flex-col h-full max-h-full">
            {/* List Header */}
            <div className="p-3 flex items-center justify-between border-b">
              <h3 className="font-semibold truncate">{list.title}</h3>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={handleDeleteList} className="text-destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete list
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
    
            {/* Cards */}
            <SortableContext
                items={list.cards.map((c) => c.id)}
                strategy={verticalListSortingStrategy}
            >
                <div
                    ref={setNodeRef}
                    className={cn(
                        "flex-1 overflow-y-auto p-3 space-y-2 min-h-[100px]",
                        isOver && list.cards.length === 0 && "bg-slate-200 border-2 border-dashed border-slate-400"
                    )}
                >
                    {list.cards.map((card) => (
                    <SortableCard key={card.id} card={card} boardId={boardId} />
                    ))}
                    {list.cards.length === 0 && (
                    <div className={cn(
                        "text-center py-8 text-sm text-muted-foreground",
                        isOver && "text-slate-600"
                    )}>
                        {isOver ? "Drop here" : "No cards yet"}
                    </div>
                    )}
                </div>
            </SortableContext>
    
            {/* Add Card */}
            <div className="p-3 border-t">
              {isAddingCard ? (
                <CreateCardForm
                  listId={list.id}
                  boardId={boardId}
                  onCancel={() => setIsAddingCard(false)}
                />
              ) : (
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                  onClick={() => setIsAddingCard(true)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add a card
                </Button>
              )}
            </div>
          </Card>
        </div>
      );
    
}