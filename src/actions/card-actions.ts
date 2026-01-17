'use server';

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function createCard(listId: string, boardId: string, formData: FormData) {
    const title = formData.get('title') as string;
    
    if(!title || title.trim().length === 0) {
        return { error: 'Title is required' };
    }

    const lastCard = await prisma.card.findFirst({
        where: { listId },
        orderBy: { position: 'desc' },
    });
    
    const newPosition = lastCard ? lastCard.position + 1000 : 1000;
    
    await prisma.card.create({
        data: {
            title: title.trim(),
            listId,
            position: newPosition,
        },
    });

    revalidatePath(`/boards/${boardId}`);
}

export async function updateCard(cardId: string, boardId: string, formData: FormData) {
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;

    if(!title || title.trim().length === 0) {
        return { error: 'Title is required' };
    }

    await prisma.card.update({
        where: { id: cardId },
        data: { 
            title: title.trim(), 
            description: description?.trim() || null },
    });

    revalidatePath(`/boards/${boardId}`);
}

export async function deleteCard(cardId: string, boardId: string) {
    await prisma.card.delete({
        where: { id: cardId },
    });

    revalidatePath(`/boards/${boardId}`);
}

export async function moveCard(
    cardId: string,
    newListId:string,
    newPosition: number,
    boardId: string,
) {
    await prisma.card.update({
        where: { id: cardId },
        data: {
            listId: newListId,
            position: newPosition,
        },
    });

    revalidatePath(`/boards/${boardId}`);
}