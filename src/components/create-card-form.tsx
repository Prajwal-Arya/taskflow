// src/components/create-card-form.tsx
'use client';

import { createCard } from '@/actions/card-actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { X } from 'lucide-react';

type Props = {
  listId: string;
  boardId: string;
  onCancel: () => void;
};

export function CreateCardForm({ listId, boardId, onCancel }: Props) {
  const handleSubmit = async (formData: FormData) => {
    await createCard(listId, boardId, formData);
    onCancel();
  };

  return (
    <form action={handleSubmit} className="space-y-2">
      <Textarea
        name="title"
        placeholder="Enter a title for this card..."
        autoFocus
        required
        rows={3}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            onCancel();
          }
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            e.currentTarget.form?.requestSubmit();
          }
        }}
      />
      <div className="flex gap-2">
        <Button type="submit" size="sm">
          Add card
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={onCancel}>
          <X className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}