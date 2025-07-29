
'use client'

import React, { useMemo } from 'react';
import { useAppContext } from '@/context/AppContext';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { getLessonsForSequence } from '@/lib/pedagogical-content';
import { BookOpen } from 'lucide-react';
import { Button } from './ui/button';
import Link from 'next/link';

const CoverageTracker = () => {
  const { classes, pedagogicalData, activeSchoolId } = useAppContext();
  const schoolClasses = useMemo(() => classes.filter(c => c.schoolId === activeSchoolId), [classes, activeSchoolId]);
  const [selectedClassId, setSelectedClassId] = React.useState<string | undefined>(schoolClasses[0]?.id);

  React.useEffect(() => {
    if (schoolClasses.length > 0 && !schoolClasses.find(c => c.id === selectedClassId)) {
        setSelectedClassId(schoolClasses[0].id);
    } else if (schoolClasses.length > 0 && !selectedClassId) {
        setSelectedClassId(schoolClasses[0].id);
    } else if (schoolClasses.length === 0) {
        setSelectedClassId(undefined);
    }
  }, [activeSchoolId, schoolClasses, selectedClassId]);

  const coverageData = useMemo(() => {
    if (!selectedClassId) return null;

    const selectedClass = classes.find(c => c.id === selectedClassId);
    if (!selectedClass) return null;

    const classLevel = selectedClass.name.split(' ')[0];
    let totalLessons = 0;
    let completedLessons = 0;
    
    // Calculate total planned lessons from default content
    for (let i = 1; i <= 6; i++) {
        const sequenceLessons = getLessonsForSequence(classLevel, i);
        Object.values(sequenceLessons).forEach(lessons => {
            if(Array.isArray(lessons)) {
                totalLessons += lessons.filter(l => l && l.trim() !== '').length;
            }
        });
    }

    // Calculate completed lessons from user's pedagogical data
    const classPedagogicalData = pedagogicalData[selectedClassId];
    if (classPedagogicalData) {
        Object.values(classPedagogicalData).forEach(sequenceData => {
            if (sequenceData && sequenceData.cellData) {
                Object.values(sequenceData.cellData).forEach(cell => {
                    if (cell.content && cell.content.trim() !== '' && cell.done) {
                        completedLessons++;
                    }
                });
            }
        });
    }


    const coveragePercentage = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;
    return {
        className: selectedClass.name,
        totalLessons,
        completedLessons,
        coveragePercentage,
    };
  }, [selectedClassId, classes, pedagogicalData, getLessonsForSequence]);


  if (schoolClasses.length === 0) {
    return (
        <div className="text-center text-muted-foreground p-4 border-2 border-dashed rounded-lg">
            <BookOpen className="mx-auto h-8 w-8 mb-2" />
            <p className="font-semibold">Aucune classe à suivre</p>
            <p className="text-sm">Veuillez d'abord créer une classe pour cet établissement.</p>
            <Button asChild className="mt-4" variant="secondary">
                <Link href="/classes/new">
                    Créer une classe
                </Link>
            </Button>
        </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="max-w-xs">
          <Select value={selectedClassId} onValueChange={setSelectedClassId}>
            <SelectTrigger id="class-select-tracker" className="w-full">
              <SelectValue placeholder="Sélectionner une classe" />
            </SelectTrigger>
            <SelectContent>
              {schoolClasses.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
            </SelectContent>
          </Select>
      </div>

      {coverageData ? (
        <div className="space-y-2">
            <div className="flex justify-between items-baseline">
                <p className="text-sm font-medium text-muted-foreground">
                    Progression pour <span className="font-bold text-primary">{coverageData.className}</span>
                </p>
                 <p className="text-sm font-semibold">
                    {coverageData.completedLessons} / {coverageData.totalLessons} leçons
                </p>
            </div>
            <Progress value={coverageData.coveragePercentage} className="h-3" />
            <p className="text-right text-lg font-bold font-headline text-primary">
                {coverageData.coveragePercentage.toFixed(1)}%
            </p>
        </div>
      ) : (
         <div className="text-center text-muted-foreground pt-4">
            <p>Sélectionnez une classe pour voir son taux de couverture.</p>
         </div>
      )}
    </div>
  );
};

export default CoverageTracker;
