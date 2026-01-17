import Link from 'next/link'
import { prisma } from '@/lib/prisma';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CreateBoardDialog } from '@/components/create-board-dialog';

export default async function HomePage() {
  const boards = await prisma.board.findMany({
    orderBy: { updatedAt: 'desc' },
    include: {
      lists: {
        include: {
          _count: {
            select: { cards: true }
          }
        }
      }
    }
  });

  return (
    <div className="container mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold">TaskFlow</h1>
          <p className='text-muted-foreground mt-2'>
            Organize your work and life
          </p>
        </div>
        <CreateBoardDialog />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {boards.map((board) => {
          const totalCards = board.lists.reduce(
            (sum, list) => sum + list._count.cards, 0
          )
          return (
            <Link key={board.id} href={`/boards/${board.id}`}>
              <Card className='hover:shadow-lg transition-shadow cursor-pointer'>
                <CardHeader>
                  <CardTitle>{board.title}</CardTitle>
                  {board.description && (
                    <CardDescription>{board.description}</CardDescription>
                  )}
                  <div className='text-sm text-muted-foreground mt-2'>
                    {board.lists.length} lists · {totalCards} cards
                  </div>
                </CardHeader>
              </Card>
            </Link>
          );
        })};

        {boards.length === 0 && (
          <Card className='col-span-full'>
            <CardHeader className='text-center py-12'>
              <CardTitle>No boards yet</CardTitle>
              <CardDescription>
                Create your first board to get started.
              </CardDescription>
            </CardHeader>
          </Card>
        )}
      </div>
    </div>
  )
}