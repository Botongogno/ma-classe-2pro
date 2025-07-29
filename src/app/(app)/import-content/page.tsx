
'use client';

import React, { useState, useMemo } from 'react';
import PageHeader from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Wand2, Clipboard, Image as ImageIcon, Upload, Info } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { extractContentFromHtml } from '@/ai/flows/extract-content-flow';
import { Input } from '@/components/ui/input';
import Image from 'next/image';
import { useAppContext } from '@/context/AppContext';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Link from 'next/link';

export default function ImportContentPage() {
  const { classes, activeSchoolId } = useAppContext();
  const schoolClasses = useMemo(() => classes.filter(c => c.schoolId === activeSchoolId), [classes, activeSchoolId]);
  
  const [selectedClassId, setSelectedClassId] = useState<string | undefined>(schoolClasses[0]?.id);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [extractedContent, setExtractedContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  React.useEffect(() => {
    if (schoolClasses.length > 0 && !schoolClasses.find(c => c.id === selectedClassId)) {
        setSelectedClassId(schoolClasses[0].id);
    } else if (schoolClasses.length > 0 && !selectedClassId) {
        setSelectedClassId(schoolClasses[0].id);
    } else if (schoolClasses.length === 0) {
        setSelectedClassId(undefined);
    }
  }, [activeSchoolId, schoolClasses, selectedClassId]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;
    
    setSelectedFiles(files);

    const previews = files.map(file => URL.createObjectURL(file));
    setImagePreviews(previews);
  };
  
  const fileToDataUri = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  const handleExtract = async () => {
    if (selectedFiles.length === 0) {
      toast({
        variant: 'destructive',
        title: 'Aucune image sélectionnée',
        description: 'Veuillez sélectionner au moins une image de votre document.',
      });
      return;
    }
    
    if (!selectedClassId) {
       toast({
        variant: 'destructive',
        title: 'Aucune classe sélectionnée',
        description: 'Veuillez sélectionner la classe correspondant aux images.',
      });
      return;
    }

    setIsLoading(true);
    setExtractedContent('');

    try {
      const dataUris = await Promise.all(selectedFiles.map(fileToDataUri));
      const selectedClass = classes.find(c => c.id === selectedClassId);
      const classLevel = selectedClass?.name.split(' ')[0] || '6ème';
      
      const result = await extractContentFromHtml({
        photoDataUris: dataUris,
        level: classLevel
      });
      
      const formattedResult = JSON.stringify(result, null, 2);
      setExtractedContent(formattedResult);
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
  
  if (!activeSchoolId) {
    return (
      <>
        <PageHeader title="Import de Contenu Pédagogique par IA" />
        <Card className="shadow-lg mt-8 text-center">
            <CardHeader>
                <CardTitle className="flex items-center justify-center gap-2"><Info className="w-6 h-6 text-primary"/> Aucun établissement actif</CardTitle>
            </CardHeader>
            <CardContent>
                <p>Veuillez vous rendre sur la page des établissements et en sélectionner un pour continuer.</p>
                <Button asChild className="mt-4">
                    <Link href="/schools">
                        Sélectionner un établissement
                    </Link>
                </Button>
            </CardContent>
        </Card>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Import de Contenu Pédagogique par IA"
        subtitle="Téléversez des images de vos fiches de progression pour en extraire le contenu."
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>1. Téléverser les images</CardTitle>
            <CardDescription>
              Prenez des captures d'écran ou des photos de vos fiches de progression. Vous pouvez sélectionner plusieurs images à la fois.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="class-select">Classe correspondante</Label>
                {schoolClasses.length > 0 ? (
                    <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                        <SelectTrigger id="class-select" className="w-full">
                            <SelectValue placeholder="Sélectionner une classe" />
                        </SelectTrigger>
                        <SelectContent>
                            {schoolClasses.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                        </SelectContent>
                    </Select>
                ) : (
                    <p className="text-sm text-muted-foreground">Aucune classe disponible pour cet établissement.</p>
                )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="image-input">Fichiers images</Label>
               <Input
                id="image-input"
                type="file"
                multiple
                accept="image/png, image/jpeg, image/webp"
                onChange={handleFileChange}
                disabled={isLoading}
              />
            </div>

            {imagePreviews.length > 0 && (
                <div className="space-y-2">
                    <Label>Aperçu des images</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {imagePreviews.map((src, index) => (
                            <div key={index} className="relative aspect-video rounded-md overflow-hidden border">
                                <Image src={src} alt={`Aperçu ${index + 1}`} layout="fill" objectFit="contain" />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <Button onClick={handleExtract} disabled={isLoading || selectedFiles.length === 0 || !selectedClassId} className="w-full">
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
              L'IA analyse les images et structure les données ici. Copiez ce résultat pour me le fournir ensuite.
            </CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <Textarea
              readOnly
              value={extractedContent}
              placeholder="Le résultat de l'extraction s'affichera ici..."
              className="h-96 font-mono text-xs bg-muted/50"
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
