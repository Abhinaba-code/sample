import { AppLayout } from '@/components/app-layout';
import { TemplateCard } from '@/components/template-card';
import placeholderData from '@/lib/placeholder-images.json';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

export default function HomePage() {
  const templates = placeholderData.placeholderImages as ImagePlaceholder[];

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-4xl">
          <h1 className="text-3xl font-bold font-headline tracking-tight">Select a Template</h1>
          <p className="text-muted-foreground mt-2">
            Kickstart your project by choosing from our collection of professionally designed templates. Each one is a solid foundation for your next great idea.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
          {templates.map((template) => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
