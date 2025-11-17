import { AppLayout } from '@/components/app-layout';

export default function ThemePage() {
    return (
        <AppLayout>
            <div className="p-4 sm:p-6 lg:p-8">
                <div className="max-w-4xl">
                    <h1 className="text-3xl font-bold font-headline tracking-tight">Theme Customization</h1>
                    <p className="text-muted-foreground mt-2">
                        Fine-tune the look and feel of your application. Adjust colors, fonts, and more to match your brand identity.
                    </p>
                </div>

                <div className="mt-8 border-2 border-dashed border-border rounded-lg h-96 flex items-center justify-center bg-card">
                    <p className="text-muted-foreground text-center p-4">Theme customization options will be available here.</p>
                </div>
            </div>
        </AppLayout>
    );
}
