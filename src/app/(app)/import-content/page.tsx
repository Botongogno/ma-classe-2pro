
'use client';

import React, { useState } from 'react';
import PageHeader from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Wand2, Clipboard } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { extractContentFromHtml } from '@/ai/flows/extract-content-flow';

export default function ImportContentPage() {
  const [htmlContent, setHtmlContent] = useState<string>('');
  const [extractedContent, setExtractedContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleExtract = async () => {
    if (!htmlContent.trim()) {
      toast({
        variant: 'destructive',
        title: 'Aucun contenu HTML',
        description: 'Veuillez coller le code HTML de votre document.',
      });
      return;
    }

    setIsLoading(true);
    setExtractedContent('');

    try {
      // Pour l'instant, nous codons en dur le niveau, mais cela pourra être rendu dynamique.
      const result = await extractContentFromHtml({
        htmlContent: htmlContent,
        level: "6ème" 
      });
      
      const formattedResult = JSON.stringify(result, null, 2);
      setExtractedContent(formattedResult);
      toast({
        title: 'Extraction réussie !',
        description: 'Le contenu a été extrait du code HTML.',
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Erreur d\'extraction',
        description: "Une erreur est survenue lors de l'analyse du code HTML. Veuillez vérifier le code ou réessayer.",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const copyToClipboard = () => {
    navigator.clipboard.writeText(extractedContent);
    toast({
      title: 'Copié !',
      description: 'Le contenu a été copié dans le presse-papiers.',
    });
  };

  return (
    <>
      <PageHeader
        title="Import de Contenu Pédagogique par IA"
        subtitle="Collez le code source HTML de vos fiches de progression pour en extraire le contenu."
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>1. Coller le code HTML</CardTitle>
            <CardDescription>
              Ouvrez votre fichier .docx ou .odt, faites "Enregistrer sous" au format HTML. Ouvrez ce fichier HTML avec un éditeur de texte (ou dans votre navigateur via Clic-droit > "Afficher le code source") et collez tout le contenu ici.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="html-input">Contenu HTML du document</Label>
               <Textarea
                id="html-input"
                placeholder="Collez tout le code HTML ici..."
                className="h-72 font-mono text-xs"
                value={htmlContent}
                onChange={(e) => setHtmlContent(e.target.value)}
                disabled={isLoading}
              />
            </div>
            <Button onClick={handleExtract} disabled={isLoading || !htmlContent.trim()} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyse par IA en cours...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2" />
                  Extraire le contenu
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>2. Contenu Extrait (JSON)</CardTitle>
            <CardDescription>
              L'IA analyse le HTML et structure les données ici. Copiez ce résultat pour me le fournir ensuite.
            </CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <Textarea
              readOnly
              value={extractedContent}
              placeholder="Le résultat de l'extraction s'affichera ici..."
              className="h-72 font-mono text-xs bg-muted/50"
            />
            {extractedContent && (
                <Button variant="outline" size="icon" className="absolute top-8 right-8" onClick={copyToClipboard}>
                    <Clipboard className="h-4 w-4"/>
                </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
