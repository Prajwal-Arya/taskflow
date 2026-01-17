// src/components/board-card.tsx
'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { EditCardDialog } from '@/components/edit-card-dialog';

type CardType = {
  id: string;
  title: string;
  description: string | null;
};

type Props = {
  card: CardType;
  boardId: string;
};

export function BoardCard({ card, boardId }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Card
        className="p-3 cursor-pointer hover:bg-accent transition-colors"
        onClick={() => setIsOpen(true)}
      >
        <p className="text-sm">{card.title}</p>
        {card.description && (
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
            {card.description}
          </p>
        )}
      </Card>

      <EditCardDialog
        card={card}
        boardId={boardId}
        open={isOpen}
        onOpenChange={setIsOpen}
      />
    </>
  );
}