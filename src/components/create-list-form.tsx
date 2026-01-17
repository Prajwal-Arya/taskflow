// src/components/create-list-form.tsx
'use client';

import { useState } from 'react';
import { createList } from '@/actions/list-actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Plus, X } from 'lucide-react';

type Props = {
  boardId: string;
};

export function CreateListForm({ boardId }: Props) {
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    await createList(boardId, formData);
    setIsAdding(false);
  };

  if (!isAdding) {
    return (
      <div className="w-72 flex-shrink-0">
        <Button
          variant="secondary"
          className="w-full justify-start"
          onClick={() => setIsAdding(true)}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add a list
        </Button>
      </div>
    );
  }

  return (
    <div className="w-72 flex-shrink-0">
      <Card className="p-3">
        <form action={handleSubmit} className="space-y-2">
          <Input
            name="title"
            placeholder="Enter list title..."
            autoFocus
            required
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setIsAdding(false);
              }
            }}
          />
          <div className="flex gap-2">
            <Button type="submit" size="sm">
              Add list
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => setIsAdding(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}