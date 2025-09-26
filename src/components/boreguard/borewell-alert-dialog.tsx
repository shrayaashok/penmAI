'use client';

import { useState, useTransition } from 'react';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from '@/components/ui/alert-dialog';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Bot, Lightbulb, Loader2, Minus, Plus } from 'lucide-react';
import { aiAnalysisData } from '@/lib/data';
import { refineAlertAction } from '@/app/actions';
import type { RefineAlertsOutput } from '@/ai/flows/refine-alerts-with-ai';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';

type BorewellAlertDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function BorewellAlertDialog({ open, onOpenChange }: BorewellAlertDialogProps) {
  const [view, setView] = useState<'alert' | 'ai-analysis'>('alert');
  const [isPending, startTransition] = useTransition();
  const [aiResult, setAiResult] = useState<RefineAlertsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyzeClick = () => {
    setView('ai-analysis');
  };

  const handleClose = () => {
    onOpenChange(false);
    // Reset state after a short delay to allow for closing animation
    setTimeout(() => {
      setView('alert');
      setAiResult(null);
      setError(null);
    }, 300);
  };

  const handleRunAnalysis = () => {
    startTransition(async () => {
      setError(null);
      const result = await refineAlertAction(aiAnalysisData);
      if ('error' in result) {
        setError(result.error);
      } else {
        setAiResult(result);
      }
    });
  };

  if (view === 'ai-analysis') {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-headline">
              <Bot className="w-6 h-6 text-primary" />
              AI-Powered Alert Refinement
            </DialogTitle>
            <DialogDescription>
              Analyze alert data to reduce false positives and prioritize real emergencies.
            </DialogDescription>
          </DialogHeader>
          
          {error && (
             <div className="bg-destructive/10 text-destructive p-3 rounded-md text-sm">
                <strong>Error:</strong> {error}
             </div>
          )}

          {aiResult ? (
            <div className="space-y-4 max-h-[60vh] overflow-y-auto p-1">
              <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                        <Lightbulb className="w-5 h-5 text-primary" />
                        AI Analysis Complete
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-lg font-semibold">
                        Should alert be triggered? <span className={aiResult.refinedAlert ? "text-destructive" : "text-green-600"}>{aiResult.refinedAlert ? 'Yes, High Priority' : 'No, Low Priority'}</span>
                    </p>
                    <Separator />
                    <h4 className="font-semibold">Explanation:</h4>
                    <p className="text-sm text-muted-foreground">{aiResult.explanation}</p>
                    <Separator />
                    <h4 className="font-semibold">Suggestions:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div className="space-y-1">
                            <p className="text-muted-foreground">New Geofence Radius</p>
                            <p className="font-mono text-lg">{aiResult.suggestedGeofenceRadius}m</p>
                        </div>
                        <div className="space-y-1">
                             <p className="text-muted-foreground">Alert Settings</p>
                             <pre className="text-xs bg-muted p-2 rounded-md whitespace-pre-wrap">{JSON.stringify(JSON.parse(aiResult.suggestedAlertSettings), null, 2)}</pre>
                        </div>
                    </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="space-y-4">
                <p className="text-sm text-muted-foreground">The following data will be sent for analysis:</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-h-[40vh] overflow-y-auto text-xs">
                    <Card>
                        <CardHeader className="p-2 pt-4"><CardTitle className="text-sm">Alert History</CardTitle></CardHeader>
                        <CardContent className="p-2"><pre className="bg-muted p-2 rounded-md whitespace-pre-wrap">{JSON.stringify(JSON.parse(aiAnalysisData.alertHistory), null, 2)}</pre></CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="p-2 pt-4"><CardTitle className="text-sm">Location Data</CardTitle></CardHeader>
                        <CardContent className="p-2"><pre className="bg-muted p-2 rounded-md whitespace-pre-wrap">{JSON.stringify(JSON.parse(aiAnalysisData.currentLocationData), null, 2)}</pre></CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="p-2 pt-4"><CardTitle className="text-sm">Historical Trends</CardTitle></CardHeader>
                        <CardContent className="p-2"><pre className="bg-muted p-2 rounded-md whitespace-pre-wrap">{JSON.stringify(JSON.parse(aiAnalysisData.historicalTrends), null, 2)}</pre></CardContent>
                    </Card>
                </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={handleClose}>Close</Button>
            {!aiResult && (
                <Button onClick={handleRunAnalysis} disabled={isPending} className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Run Analysis
                </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-3 font-headline">
            <AlertTriangle className="w-8 h-8 text-destructive" />
            Proximity Breach Detected!
          </AlertDialogTitle>
          <AlertDialogDescription>
            A device has crossed the geofence for 'Community Bore' at Sunrise Apartments. Please review the situation immediately.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={handleClose}>Dismiss</AlertDialogCancel>
          <Button onClick={handleAnalyzeClick} className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Bot className="mr-2 h-4 w-4" />
            Analyze with AI
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
