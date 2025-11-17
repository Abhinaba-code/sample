import { AppLayout } from '@/components/app-layout';
import { Button } from '@/components/ui/button';
import { DatabaseZap } from 'lucide-react';

export default function DataPage() {
    return (
        <AppLayout>
            <div className="p-4 sm:p-6 lg:p-8">
                <div className="max-w-4xl">
                    <h1 className="text-3xl font-bold font-headline tracking-tight">Data Mocking</h1>
                    <p className="text-muted-foreground mt-2">
                        Populate your application with realistic sample data. Our AI can suggest relevant mock data based on your chosen template and components.
                    </p>
                </div>
                
                <div className="mt-8">
                    <Button>
                        <DatabaseZap className="mr-2 h-4 w-4" />
                        Suggest Mock Data with AI
                    </Button>
                </div>

                <div className="mt-8 border-2 border-dashed border-border rounded-lg h-96 flex items-center justify-center bg-card">
                    <p className="text-muted-foreground text-center p-4">Generated mock data will be displayed and configured here.</p>
                </div>
            </div>
        </AppLayout>
    );
}
