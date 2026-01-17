'use server';

import { revalidatePath } from "next/cache";
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';

export async function createBoard(formData: FormData) {
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;

    if (!title || title.trim().length === 0) {
        return { error: 'Title is required' };
    }

    const board = await prisma.board.create({
        data: {
            title: title.trim(),
            description: description?.trim() || null,
        },
    });

    revalidatePath('/');

    redirect(`/boards/${board.id}`);
}

export async function deleteBoard(boardId: string) {
    await prisma.board.delete({
        where: { id: boardId },
    });

    revalidatePath('/');
    redirect('/');
}