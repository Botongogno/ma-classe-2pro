
'use client';

import React, { useState, useCallback } from 'react';
import PageHeader from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Upload, Clipboard } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { extractContent } from '@/ai/flows/extract-content-flow';
import Image from 'next/image';

export default function ImportContentPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [extractedContent, setExtractedContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const selectedFiles = Array.from(event.target.files);
      setFiles(selectedFiles);

      const previews = selectedFiles.map(file => URL.createObjectURL(file));
      setImagePreviews(previews);
    }
  };

  const toDataURL = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleExtract = async () => {
    if (files.length === 0) {
      toast({
        variant: 'destructive',
        title: 'Aucun fichier sélectionné',
        description: 'Veuillez sélectionner au moins une image.',
      });
      return;
    }

    setIsLoading(true);
    setExtractedContent('');

    try {
      const dataUris = await Promise.all(files.map(toDataURL));
      
      const result = await extractContent({
        imageUrls: dataUris,
        level: "6ème" // This can be made dynamic later
      });
      
      setExtractedContent(JSON.stringify(result, null, 2));
      toast({
        title: 'Extraction réussie !',
        description: 'Le contenu a été extrait des images.',
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Erreur d\'extraction',
        description: "Une erreur est survenue lors de l'analyse des images. Veuillez réessayer.",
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
        subtitle="Téléversez des images de vos fiches de progression pour en extraire le contenu."
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>1. Téléversement des images</CardTitle>
            <CardDescription>
              Sélectionnez une ou plusieurs images (JPG, PNG) contenant vos tableaux de progression.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="image-upload">Fichiers images</Label>
              <Input
                id="image-upload"
                type="file"
                multiple
                accept="image/png, image/jpeg"
                onChange={handleFileChange}
                disabled={isLoading}
              />
            </div>
            {imagePreviews.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {imagePreviews.map((src, index) => (
                  <Image
                    key={index}
                    src={src}
                    alt={`Preview ${index + 1}`}
                    width={150}
                    height={150}
                    className="rounded-md object-cover aspect-square"
                  />
                ))}
              </div>
            )}
            <Button onClick={handleExtract} disabled={isLoading || files.length === 0} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyse en cours...
                </>
              ) : (
                <>
                  <Upload className="mr-2" />
                  Extraire le contenu
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>2. Contenu Extrait</CardTitle>
            <CardDescription>
              Le contenu analysé par l'IA apparaîtra ici au format JSON. Copiez-le pour me le fournir.
            </CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <Textarea
              readOnly
              value={extractedContent}
              placeholder="Le résultat de l'extraction s'affichera ici..."
              className="h-72 font-mono text-xs"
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
