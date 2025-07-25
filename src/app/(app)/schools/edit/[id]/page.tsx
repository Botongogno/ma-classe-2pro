
'use client'

import PageHeader from '@/components/page-header'
import SchoolForm from '@/app/(app)/schools/school-form'
import { useAppContext } from '@/context/AppContext'
import { useParams } from 'next/navigation'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Info } from 'lucide-react'
import Link from 'next/link'

export default function EditSchoolPage() {
  const { id } = useParams()
  const { getSchoolById } = useAppContext()
  
  // Ensure id is a string, as useParams can return string | string[]
  const schoolId = Array.isArray(id) ? id[0] : id;
  const schoolToEdit = getSchoolById(schoolId);

  if (!schoolToEdit) {
    return (
       <Alert>
        <Info className="h-4 w-4" />
        <AlertTitle>Établissement non trouvé</AlertTitle>
        <AlertDescription>
          L'établissement que vous essayez de modifier n'existe pas. Cela peut se produire si vous rafraîchissez la page. Les données sont actuellement stockées en mémoire.
          <Link href="/schools" className="ml-2 underline">Retour à la liste des établissements</Link>
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <>
      <PageHeader title={`Modifier : ${schoolToEdit.name}`} />
      <SchoolForm initialData={schoolToEdit} />
    </>
  )
}
