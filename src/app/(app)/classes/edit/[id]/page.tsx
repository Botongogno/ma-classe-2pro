
'use client'

import PageHeader from '@/components/page-header'
import ClassForm from '@/app/(app)/classes/new/class-form'
import { useAppContext } from '@/context/AppContext'
import { useParams } from 'next/navigation'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Info } from 'lucide-react'
import Link from 'next/link'

export default function EditClassPage() {
  const { id } = useParams()
  const { getClassById } = useAppContext()
  
  const classId = Array.isArray(id) ? id[0] : id;
  const classToEdit = getClassById(classId);

  if (!classToEdit) {
    return (
       <Alert>
        <Info className="h-4 w-4" />
        <AlertTitle>Classe non trouvée</AlertTitle>
        <AlertDescription>
          La classe que vous essayez de modifier n'existe pas. Les données sont actuellement stockées en mémoire et peuvent être perdues lors du rafraîchissement.
          <Link href="/classes" className="ml-2 underline">Retour à la liste des classes</Link>
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <>
      <PageHeader title={`Modifier la classe : ${classToEdit.name}`} />
      <ClassForm initialData={classToEdit} />
    </>
  )
}
