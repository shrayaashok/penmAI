'use client';

import { BorewellList } from '@/components/boreguard/borewell-list';
import { Button } from '@/components/ui/button';

export default function BorewellsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          My Borewells
        </h2>
        <div className="flex items-center space-x-2">
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
            Register New Borewell
          </Button>
        </div>
      </div>
      <BorewellList />
    </div>
  );
}
