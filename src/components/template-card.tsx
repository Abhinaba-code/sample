import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

interface TemplateCardProps {
  template: ImagePlaceholder;
}

export function TemplateCard({ template }: TemplateCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="relative aspect-[16/10] w-full">
        <Image
          src={template.imageUrl}
          alt={template.description}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          data-ai-hint={template.imageHint}
        />
      </div>
      <CardHeader>
        <CardTitle className="font-headline text-lg">{template.description}</CardTitle>
        <CardDescription className="text-sm">A starting point for {template.description.toLowerCase()} applications.</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto">
        <Button className="w-full">
          Select Template
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
