'use server';

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function createList(boardId: string, formData: FormData) {
    const title = formData.get('title') as string;

    if(!title || title.trim().length === 0) {
        return { error: 'Title is required' };
    }

    const lastList = await prisma.list.findFirst({
        where: { boardId },
        orderBy: { position: 'desc' },
    });

    const newPosition = lastList ? lastList.position + 1000 : 1000;

    await prisma.list.create({
        data: {
            title: title.trim(),
            boardId,
            position: newPosition,
        },
    });

    revalidatePath(`/boards/${boardId}`);
}

export async function deleteList(listId: string, boardId: string) {
    await prisma.list.delete({
        where: { id: listId },
    });

    revalidatePath(`/boards/${boardId}`);
}