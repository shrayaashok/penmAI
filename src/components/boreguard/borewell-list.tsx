'use client';

import { useEffect, useState } from 'react';
import type { Borewell } from '@/lib/data';
import { getBorewells } from '@/lib/services/borewell';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';
import { Skeleton } from '../ui/skeleton';

function BorewellStatusBadge({ status }: { status: Borewell['status'] }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        'flex items-center gap-2',
        status === 'safe' && 'text-green-600 border-green-600',
        status === 'at-risk' && 'text-yellow-600 border-yellow-600',
        status === 'breached' && 'text-red-600 border-red-600'
      )}
    >
      <span
        className={cn(
          'h-2 w-2 rounded-full',
          status === 'safe' && 'bg-green-600',
          status === 'at-risk' && 'bg-yellow-600',
          status === 'breached' && 'bg-red-600'
        )}
      ></span>
      <span className="capitalize">{status}</span>
    </Badge>
  );
}

export function BorewellList() {
  const [borewells, setBorewells] = useState<Borewell[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBorewells = async () => {
      setLoading(true);
      const data = await getBorewells();
      setBorewells(data);
      setLoading(false);
    };
    fetchBorewells();
  }, []);

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Registered Borewells</CardTitle>
            <CardDescription>Manage your registered locations.</CardDescription>
          </div>
          <Button variant="ghost" size="icon">
            <PlusCircle className="h-5 w-5" />
            <span className="sr-only">Add Borewell</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {loading ? (
            <>
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </>
          ) : borewells.length > 0 ? (
            borewells.map((borewell) => (
              <div
                key={borewell.id}
                className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50"
              >
                <div className="space-y-1">
                  <p className="font-medium">{borewell.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {borewell.location}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <BorewellStatusBadge status={borewell.status} />
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                    <span className="sr-only">Options for {borewell.name}</span>
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground text-center p-4">No borewells found.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
