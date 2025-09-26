'use client';

import { useState } from 'react';
import { DashboardHeader } from '@/components/boreguard/dashboard-header';
import { BorewellMap } from '@/components/boreguard/borewell-map';
import { BorewellList } from '@/components/boreguard/borewell-list';
import { BorewellAlertDialog } from '@/components/boreguard/borewell-alert-dialog';

export default function DashboardPage() {
  const [isAlertOpen, setIsAlertOpen] = useState(false);

  return (
    <>
      <BorewellAlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen} />
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <DashboardHeader onTestAlert={() => setIsAlertOpen(true)} />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <div className="col-span-4">
            <BorewellMap />
          </div>
          <div className="col-span-4 lg:col-span-3">
            <BorewellList />
          </div>
        </div>
      </div>
    </>
  );
}
