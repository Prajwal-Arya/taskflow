import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { BoardHeader } from '@/components/board-header';
import { BoardLists } from '@/components/board-lists';

type Props = {
    params: Promise<{ boardId: string }>;
};

export default async function BoardPage({ params }: Props) {
    const { boardId } = await params;

    const board = await prisma.board.findUnique({
        where: { id: boardId },
        include: {
            lists: {
                orderBy: { position: 'asc'},
                include: {
                    cards: {
                        orderBy: { position: 'asc'}
                    },
                },
            },
        },
    });

    if (!board) {
        notFound();
    }

    return (
        <div className='h-screen flex flex-col'>
            <BoardHeader board={board} />
            <BoardLists board={board} />
        </div>
    );
}