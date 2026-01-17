export type Card = {
    id: string;
    title: string;
    description: string | null;
    position: number;
    listId: string;
    createdAt: Date;
    updatedAt: Date;
}

export type List = {
    id: string;
    title: string;
    position: number;
    boardId: string;
    cards: Card[];
    createdAt: Date;
    updatedAt: Date;
}

export type Board = {
    id: string;
    title: string;
    description: string | null;
    lists: List[];
    createdAt: Date;
    updatedAt: Date;
}