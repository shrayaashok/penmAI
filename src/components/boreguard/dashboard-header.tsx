import { Button } from '@/components/ui/button';
import { BellRing } from 'lucide-react';

interface DashboardHeaderProps {
  onTestAlert: () => void;
}

export function DashboardHeader({ onTestAlert }: DashboardHeaderProps) {
  return (
    <div className="flex items-center justify-between space-y-2">
      <h2 className="text-3xl font-bold tracking-tight font-headline">Dashboard</h2>
      <div className="flex items-center space-x-2">
        <Button onClick={onTestAlert} variant="outline">
          <BellRing className="mr-2 h-4 w-4" />
          Trigger Test Alert
        </Button>
        <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
          Register New Borewell
        </Button>
      </div>
    </div>
  );
}
