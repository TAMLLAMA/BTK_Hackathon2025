import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface ConceptMapViewProps {
  conceptMap: string;
}

export function ConceptMapView({ conceptMap }: ConceptMapViewProps) {
  // Extracting mermaid code from markdown code block
  const mermaidCode = conceptMap.replace(/```mermaid\n|```/g, '').trim();

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">AI-Generated Concept Map</CardTitle>
        <CardDescription>
          Here is a concept map of your notes in Mermaid syntax. You can use an online Mermaid editor to visualize it.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
          <code className="font-code text-sm text-muted-foreground">{mermaidCode}</code>
        </pre>
      </CardContent>
    </Card>
  );
}
