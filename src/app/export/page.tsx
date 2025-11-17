import { AppLayout } from '@/components/app-layout';
import { Button } from '@/components/ui/button';
import { DownloadCloud } from 'lucide-react';

export default function ExportPage() {
    return (
        <AppLayout>
            <div className="p-4 sm:p-6 lg:p-8">
                <div className="max-w-4xl">
                    <h1 className="text-3xl font-bold font-headline tracking-tight">Export Project</h1>
                    <p className="text-muted-foreground mt-2">
                        Your application is ready! Export the complete project as a downloadable Next.js application.
                    </p>
                </div>

                 <div className="mt-8">
                    <Button size="lg">
                        <DownloadCloud className="mr-2 h-5 w-5" />
                        Export as Next.js Project
                    </Button>
                </div>

                <div className="mt-8 border-2 border-dashed border-border rounded-lg h-96 flex items-center justify-center bg-card">
                    <p className="text-muted-foreground text-center p-4">Export options and code preview will be available here.</p>
                </div>
            </div>
        </AppLayout>
    );
}
