import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

type Board = {
    id: string;
    title: string;
    description: string | null;
};

type Props = {
    board: Board;
};

export function BoardHeader({ board }: Props){
    return (
        <header className='border-b bg-white p-4'>
            <div className='container mx-auto flex items-center gap-4'>
                <Link href='/'>
                    <Button variant='ghost' size='icon'>
                        <ArrowLeft className='h-4 w-4' />
                    </Button>
                </Link>
                <div>
                    <h1 className='text-2xl font-bold'>{board.title}</h1>
                    {board.description && (
                        <p className='text-sm text-muted-foreground'>{board.description}</p>
                    )}
                </div>
            </div>
        </header>
    );
}