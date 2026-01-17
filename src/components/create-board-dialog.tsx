'use client';

import { useState } from 'react';
import { createBoard } from '@/actions/board-actions';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Plus } from 'lucide-react';

export function CreateBoardDialog() {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <Plus className='mr-2 h-4 w-4' />
                    Create Board
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create New Board</DialogTitle>
                    <DialogDescription>
                        Add a new board to organize your tasks
                    </DialogDescription>
                </DialogHeader>

                <form action={createBoard} className='space-y-4'>
                    <div>
                        <Label htmlFor="title">Title</Label>
                        <Input 
                            id='title'
                            name='title'
                            placeholder='My Project'
                            required
                            autoFocus
                        />
                    </div>

                    <div>
                        <Label htmlFor="description">Description (optional)</Label>
                        <Textarea
                        id="description"
                        name="description"
                        placeholder="What's this board about?"
                        rows={3}
                        />
                    </div>

                    <div className='flex justify-end gap-2'>
                        <Button
                            type='button'
                            variant='outline'
                            onClick={() => setOpen(false)}
                        >
                            Cancel
                        </Button>
                        <Button type='submit'>Create Board</Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}