import { AppLayout } from '@/components/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wand2 } from 'lucide-react';

export default function ComponentsPage() {
    return (
        <AppLayout>
            <div className="p-4 sm:p-6 lg:p-8">
                <div className="max-w-4xl">
                  <h1 className="text-3xl font-bold font-headline tracking-tight">Component Library</h1>
                  <p className="text-muted-foreground mt-2">
                    Assemble your prototype by dragging and dropping components. Use AI to discover unique style variations for any component.
                  </p>
                </div>
                
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Button Component</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-start gap-4">
                            <Button>Default Button</Button>
                            <p className="text-sm text-muted-foreground">This is a standard button component. Drag it onto your canvas.</p>
                            <Button variant="outline">
                                <Wand2 className="mr-2 h-4 w-4" />
                                Generate Variations
                            </Button>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Form Input</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-start gap-4">
                             <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background" placeholder="Text input..."/>
                            <p className="text-sm text-muted-foreground">A versatile input field for your forms.</p>
                             <Button variant="outline" disabled>
                                <Wand2 className="mr-2 h-4 w-4" />
                                Generate Variations
                            </Button>
                        </CardContent>
                    </Card>
                    <div className="md:col-span-2 lg:col-span-1 border-2 border-dashed border-border rounded-lg min-h-64 flex items-center justify-center bg-card">
                      <p className="text-muted-foreground text-center p-4">More components will appear here.</p>
                    </div>
                </div>

                <div className="mt-8 border-2 border-dashed border-border rounded-lg h-96 flex items-center justify-center bg-card">
                    <p className="text-muted-foreground text-center p-4">Drop components on the application canvas here.</p>
                </div>
            </div>
        </AppLayout>
    );
}
