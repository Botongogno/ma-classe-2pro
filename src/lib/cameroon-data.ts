
export type Department = {
    name: string;
    arrondissements: string[];
};

export type Region = {
    name: string;
    departments: Department[];
};

export const regions: Region[] = [
    {
        name: 'Adamaoua',
        departments: [
            { name: 'Djérem', arrondissements: ['Ngaoundal', 'Tiban'] },
            { name: 'Faro-et-Déo', arrondissements: ['Kontcha', 'Mayo-Baléo', 'Tignère'] },
            { name: 'Mayo-Banyo', arrondissements: ['Bankim', 'Banyo', 'Mayo-Darlé'] },
            { name: 'Mbéré', arrondissements: ['Dir', 'Djohong', 'Garoua-Boulaï', 'Meiganga'] },
            { name: 'Vina', arrondissements: ['Belel', 'Mbé', 'Ngaoundéré I', 'Ngaoundéré II', 'Ngaoundéré III', 'Nyambaka'] }
        ]
    },
    {
        name: 'Centre',
        departments: [
            { name: 'Haute-Sanaga', arrondissements: ['Bibey', 'Lembe-Yezoum', 'Mbandjock', 'Minta', 'Nanga-Eboko', 'Nkoteng', 'Nsang'] },
            { name: 'Lekié', arrondissements: ['Batchenga', 'Ebebda', 'Elig-Mfomo', 'Evodoula', 'Lobo', 'Monatélé', 'Obala', 'Okola', 'Saa'] },
            { name: 'Mbam-et-Inoubou', arrondissements: ['Bafia', 'Bokito', 'Deuk', 'Kiiki', 'Kon-Yambetta', 'Makénéné', 'Ndikiniméki', 'Nitoukou', 'Ombessa'] },
            { name: 'Mbam-et-Kim', arrondissements: ['Mbangassina', 'Ngambè-Tikar', 'Ngoro', 'Ntui', 'Yoko'] },
            { name: 'Méfou-et-Afamba', arrondissements: ['Afanloum', 'Awaé', 'Edzendouan', 'Esse', 'Mfou', 'Nkolafamba', 'Olanguina', 'Soa'] },
            { name: 'Méfou-et-Akono', arrondissements: ['Akono', 'Bikok', 'Mbankomo', 'Ngoumou'] },
            { name: 'Mfoundi', arrondissements: ['Yaoundé I', 'Yaoundé II', 'Yaoundé III', 'Yaoundé IV', 'Yaoundé V', 'Yaoundé VI', 'Yaoundé VII'] },
            { name: 'Nyong-et-Kéllé', arrondissements: ['Biyouha', 'Bondjock', 'Bot-Makak', 'Dibang', 'Edéa', 'Eséka', 'Makak', 'Matomb', 'Messondo', 'Ngog-Mapubi', 'Ngui-Bassal'] },
            { name: 'Nyong-et-Mfoumou', arrondissements: ['Akonolinga', 'Ayos', 'Endom', 'Mengang'] },
            { name: 'Nyong-et-So\'o', arrondissements: ['Akoeman', 'Dzeng', 'Mbalmayo', 'Mengueme', 'Ngomedzap', 'Nkolmetet'] }
        ]
    },
    {
        name: 'Est',
        departments: [
            { name: 'Boumba-et-Ngoko', arrondissements: ['Gari-Gombo', 'Moloundou', 'Salapoumbé', 'Yokadouma'] },
            { name: 'Haut-Nyong', arrondissements: ['Abong-Mbang', 'Angossas', 'Atok', 'Dimako', 'Doumaintang', 'Doumé', 'Lomié', 'Mboma', 'Messamena', 'Messok', 'Mindourou', 'Ngoyla', 'Somalomo'] },
            { name: 'Kadey', arrondissements: ['Batouri', 'Kette', 'Mbang', 'Ndelele', 'Ouli'] },
            { name: 'Lom-et-Djérem', arrondissements: ['Bélabo', 'Bertoua I', 'Bertoua II', 'Bétaré-Oya', 'Diang', 'Garoua-Boulaï', 'Mandjou', 'Ngaoui'] }
        ]
    },
    {
        name: 'Extrême-Nord',
        departments: [
            { name: 'Diamaré', arrondissements: ['Bogo', 'Dargala', 'Maroua I', 'Maroua II', 'Maroua III', 'Meri', 'Ndoukoula', 'Petté'] },
            { name: 'Logone-et-Chari', arrondissements: ['Blangoua', 'Darak', 'Fotokol', 'Goulfey', 'Hile-Alifa', 'Kousséri', 'Logone-Birni', 'Makary', 'Waza', 'Zina'] },
            { name: 'Mayo-Danay', arrondissements: ['Datcheka', 'Gobo', 'Guémé', 'Guéré', 'Kai-Kai', 'Kalfou', 'Kar-Hay', 'Maga', 'Tchati-Bali', 'Vélé', 'Yagoua'] },
            { name: 'Mayo-Kani', arrondissements: ['Dziguilao', 'Guidiguis', 'Kaélé', 'Mindif', 'Moulvoudaye', 'Moutourwa', 'Touloum'] },
            { name: 'Mayo-Sava', arrondissements: ['Kolofata', 'Mora', 'Tokombéré'] },
            { name: 'Mayo-Tsanaga', arrondissements: ['Bourrha', 'Hina', 'Koza', 'Mogodé', 'Mokolo', 'Soulédé-Roua', 'Zamay'] }
        ]
    },
    {
        name: 'Littoral',
        departments: [
            { name: 'Moungo', arrondissements: ['Baré-Bakem', 'Bonaléa', 'Dibombari', 'Ebone', 'Loum', 'Manjo', 'Mbanga', 'Melong', 'Mombo', 'Nkongsamba I', 'Nkongsamba II', 'Nkongsamba III', 'Penja'] },
            { name: 'Nkam', arrondissements: ['Ndobian', 'Nkondjock', 'Yabassi', 'Yingui'] },
            { name: 'Sanaga-Maritime', arrondissements: ['Dizangué', 'Edéa I', 'Edéa II', 'Massock-Songloulou', 'Mouanko', 'Ndom', 'Ngambe', 'Nyanon', 'Pouma'] },
            { name: 'Wouri', arrondissements: ['Douala I', 'Douala II', 'Douala III', 'Douala IV', 'Douala V', 'Douala VI', 'Manoka'] }
        ]
    },
    {
        name: 'Nord',
        departments: [
            { name: 'Bénoué', arrondissements: ['Barndaké', 'Baschéo', 'Bibemi', 'Demsa', 'Garoua I', 'Garoua II', 'Garoua III', 'Lagdo', 'Mayo-Hourna', 'Ngong', 'Pitoa', 'Tcheboa', 'Touroua'] },
            { name: 'Faro', arrondissements: ['Beka', 'Poli'] },
            { name: 'Mayo-Louti', arrondissements: ['Figuil', 'Guider', 'Mayo-Oulo'] },
            { name: 'Mayo-Rey', arrondissements: ['Madingring', 'Rey-Bouba', 'Tcholliré', 'Touboro'] }
        ]
    },
    {
        name: 'Nord-Ouest',
        departments: [
            { name: 'Boyo', arrondissements: ['Belo', 'Fonfuka', 'Fundong', 'Njinikom'] },
            { name: 'Bui', arrondissements: ['Elak-Oku', 'Jakiri', 'Kumbo', 'Mbiame', 'Nkor', 'Noni'] },
            { name: 'Donga-Mantung', arrondissements: ['Ako', 'Misaje', 'Ndu', 'Nkambé', 'Nwa'] },
            { name: 'Menchum', arrondissements: ['Benakuma', 'Fungom', 'Wum', 'Zhoa'] },
            { name: 'Mezam', arrondissements: ['Bafut', 'Bali', 'Bamenda I', 'Bamenda II', 'Bamenda III', 'Santa', 'Tubah'] },
            { name: 'Momo', arrondissements: ['Andek', 'Batibo', 'Mbengwi', 'Ngie', 'Widikum-Boffe'] },
            { name: 'Ngo-Ketunjia', arrondissements: ['Babessi', 'Balikumbat', 'Ndop'] }
        ]
    },
    {
        name: 'Ouest',
        departments: [
            { name: 'Bamboutos', arrondissements: ['Babadjou', 'Batcham', 'Galim', 'Mbouda'] },
            { name: 'Haut-Nkam', arrondissements: ['Bafang', 'Bakou', 'Bana', 'Bandja', 'Bankā', 'Kékem'] },
            { name: 'Hauts-Plateaux', arrondissements: ['Baham', 'Bamendjou', 'Bangou', 'Batié'] },
            { name: 'Koung-Khi', arrondissements: ['Bayangam', 'Demding', 'Poumougne'] },
            { name: 'Menoua', arrondissements: ['Dschang', 'Fokoué', 'Fongo-Tongo', 'Nkong-Zem', 'Penka-Michel', 'Santchou'] },
            { name: 'Mifi', arrondissements: ['Bafoussam I', 'Bafoussam II', 'Bafoussam III', 'Lafé-Baleng'] },
            { name: 'Ndé', arrondissements: ['Bangangté', 'Bassamba', 'Bazou', 'Tonga'] },
            { name: 'Noun', arrondissements: ['Bangourain', 'Foumban', 'Foumbto', 'Kouoptamo', 'Koutaba', 'Magba', 'Malentouen', 'Massangam', 'Njimom'] }
        ]
    },
    {
        name: 'Sud',
        departments: [
            { name: 'Dja-et-Lobo', arrondissements: ['Bengbis', 'Djoum', 'Meyomessala', 'Meyomessi', 'Mintom', 'Oveng', 'Sangmélima', 'Zoétélé'] },
            { name: 'Mvila', arrondissements: ['Biwong-Bane', 'Biwong-Bulu', 'Ebolowa I', 'Ebolowa II', 'Efoulan', 'Mengong', 'Mvangan', 'Ngoulemakong'] },
            { name: 'Océan', arrondissements: ['Akom II', 'Bipindi', 'Campo', 'Kribi I', 'Kribi II', 'Lokoundjé', 'Lolodorf', 'Mvengue', 'Niete'] },
            { name: 'Vallée-du-Ntem', arrondissements: ['Ambam', 'Kye-Ossi', 'Ma\'an', 'Olamze'] }
        ]
    },
    {
        name: 'Sud-Ouest',
        departments: [
            { name: 'Fako', arrondissements: ['Buea', 'Limbe I', 'Limbe II', 'Limbe III', 'Muyuka', 'Tiko', 'West Coast'] },
            { name:Tchinda, Rina' },
    { id: 16, name: 'Umtiti, Samuel' },
    { id: 17, name: 'Viera, Patrick' },
    { id: 18, name: 'Wome, Pierre' },
    { id: 19, name: 'Yaya, Banana' },
    { id: 20, name: 'Zambo, Anguissa' },
  ],
};


type StudentWithNotes = {
  id: number;
  name: string;
  cc: number | null;
  ds: number | null;
};

type EvaluationMode = 'complete' | 'cc_only' | 'ds_only';

export default function NotesPage() {
  const [students, setStudents] = useState<StudentWithNotes[]>([])
  const [evaluationMode, setEvaluationMode] = useState<EvaluationMode>('complete')
  const [selectedClassId, setSelectedClassId] = useState(classes[0].id)
  const [selectedEpreuve, setSelectedEpreuve] = useState('')

  const selectedClass = useMemo(() => classes.find(c => c.id === selectedClassId), [selectedClassId])
  
  const availableEpreuves = useMemo(() => {
    if (!selectedClass) return []
    const key = `${selectedClass.order}-${selectedClass.cycle}`
    return epreuvesByOrderAndCycle[key as keyof typeof epreuvesByOrderAndCycle] || []
  }, [selectedClass])

  useEffect(() => {
    const classStudents = studentsByClass[selectedClassId] || [];
    setStudents(classStudents.map(s => ({ ...s, cc: null, ds: null })));
    setSelectedEpreuve('');
  }, [selectedClassId]);


  const handleNoteChange = (studentId: number, type: 'cc' | 'ds', value: string) => {
    const note = value === '' ? null : parseFloat(value);
    if (note !== null && (isNaN(note) || note < 0 || note > 20)) {
        return;
    }

    setStudents(prevStudents =>
      prevStudents.map(student =>
        student.id === studentId ? { ...student, [type]: note } : student
      )
    )
  }

  const calculateSequentialNote = (student: StudentWithNotes): number | null => {
    const { cc, ds } = student;
    const ccExists = cc !== null;
    const dsExists = ds !== null;

    switch (evaluationMode) {
      case 'cc_only':
        return cc;
      case 'ds_only':
        return ds;
      case 'complete':
        if (ccExists && dsExists) {
          return (cc * 0.30) + (ds * 0.70);
        }
        if (ccExists && !dsExists) {
          return cc;
        }
        if (!ccExists && dsExists) {
          return ds;
        }
        return null;
      default:
        return null;
    }
  };
  
  const getAppreciation = (average: number | null) => {
    if (average === null) return { text: '', color: '' };
    if (average >= 16) return { text: 'CTBA', color: 'bg-green-600' };
    if (average >= 14) return { text: 'CBA', color: 'bg-blue-500' };
    if (average >= 12) return { text: 'CA', color: 'bg-teal-500' };
    if (average >= 10) return { text: 'CAM', color: 'bg-yellow-500 text-black' };
    return { text: 'CNM', color: 'bg-red-600' };
  }
  
  const studentData = useMemo(() => {
    const studentsWithNotes = students.map(student => ({
      ...student,
      sequentialNote: calculateSequentialNote(student),
    }));

    const sortedStudents = [...studentsWithNotes]
      .sort((a, b) => (b.sequentialNote ?? -1) - (a.sequentialNote ?? -1));

    let rank = 1;
    let lastNote = -1;
    return sortedStudents.map((student, index) => {
       if (student.sequentialNote !== null) {
         if (index > 0 && student.sequentialNote < lastNote) {
            rank = index + 1;
         }
         lastNote = student.sequentialNote;
       } else {
         rank = sortedStudents.length - sortedStudents.filter(s => s.sequentialNote === null).length + 1;
       }

      const appreciation = getAppreciation(student.sequentialNote);
      return { ...student, rank: student.sequentialNote !== null ? rank : '-', appreciation };
    });
  }, [students, evaluationMode]);
  
  const pageTitle = `Saisie des notes ${selectedEpreuve ? `- ${selectedEpreuve}` : ''}`;

  return (
    <>
      <PageHeader title={pageTitle}>
        <Button size="lg">Enregistrer les notes</Button>
      </PageHeader>
      
      <div className="flex flex-col md:flex-row flex-wrap gap-4 mb-6">
        <Select value={selectedClassId} onValueChange={setSelectedClassId}>
          <SelectTrigger className="w-full md:w-[240px]">
            <SelectValue placeholder="Sélectionner une classe" />
          </SelectTrigger>
          <SelectContent>
            {classes.map(c => <SelectItem key={c.id} value={c.id}>{c.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={selectedEpreuve} onValueChange={setSelectedEpreuve} disabled={!selectedClass}>
            <SelectTrigger className="w-full md:w-[240px]">
                <SelectValue placeholder="Choisir une épreuve" />
            </SelectTrigger>
            <SelectContent>
                {availableEpreuves.map(e => <SelectItem key={e} value={e}>{e}</SelectItem>)}
            </SelectContent>
        </Select>
        <Select defaultValue="sequence-1">
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Séquence" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sequence-1">Séquence 1</SelectItem>
            <SelectItem value="sequence-2">Séquence 2</SelectItem>
            <SelectItem value="sequence-3">Séquence 3</SelectItem>
            <SelectItem value="sequence-4">Séquence 4</SelectItem>
            <SelectItem value="sequence-5">Séquence 5</SelectItem>
            <SelectItem value="sequence-6">Séquence 6</SelectItem>
          </SelectContent>
        </Select>
         <Select defaultValue="trimestre-1">
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Trimestre" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="trimestre-1">Trimestre 1</SelectItem>
            <SelectItem value="trimestre-2">Trimestre 2</SelectItem>
            <SelectItem value="trimestre-3">Trimestre 3</SelectItem>
          </SelectContent>
        </Select>
      </div>

       <Card className="p-4 mb-6 shadow-md">
        <Label className="font-semibold text-muted-foreground">Mode d'Évaluation</Label>
        <RadioGroup 
          defaultValue="complete"
          className="flex flex-col sm:flex-row gap-4 mt-2"
          value={evaluationMode}
          onValueChange={(value: EvaluationMode) => setEvaluationMode(value)}
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="complete" id="r1" />
            <Label htmlFor="r1">Calcul Complet (CC + DS)</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="cc_only" id="r2" />
            <Label htmlFor="r2">Contrôle Continu Uniquement</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="ds_only" id="r3" />
            <Label htmlFor="r3">Devoir Surveillé Uniquement</Label>
          </div>
        </RadioGroup>
      </Card>

      <Card className="shadow-lg">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="w-[250px] font-bold text-primary sticky left-0 bg-muted/50">Élève</TableHead>
                  <TableHead className="text-center">Contrôle Continu (CC)</TableHead>
                  <TableHead className="text-center">Devoir Surveillé (DS)</TableHead>
                  <TableHead className="w-[120px] text-center font-bold text-primary">Note Séquentielle</TableHead>
                  <TableHead className="w-[100px] text-center font-bold text-primary">Rang</TableHead>
                  <TableHead className="w-[150px] text-center font-bold text-primary">Appréciation</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {studentData.map((student) => {
                  return (
                    <TableRow key={student.id}>
                      <TableCell className="font-medium sticky left-0 bg-card">{student.name}</TableCell>
                      <TableCell>
                        <Input 
                          type="number" 
                          step="0.25"
                          min="0"
                          max="20"
                          className="min-w-[100px] text-center mx-auto" 
                          placeholder="/ 20"
                          value={student.cc ?? ''}
                          onChange={(e) => handleNoteChange(student.id, 'cc', e.target.value)}
                          disabled={evaluationMode === 'ds_only'}
                        />
                      </TableCell>
                      <TableCell>
                        <Input 
                          type="number" 
                          step="0.25"
                          min="0"
                          max="20"
                          className="min-w-[100px] text-center mx-auto" 
                          placeholder="/ 20"
                          value={student.ds ?? ''}
                          onChange={(e) => handleNoteChange(student.id, 'ds', e.target.value)}
                          disabled={evaluationMode === 'cc_only'}
                        />
                      </TableCell>
                      <TableCell className="text-center font-bold font-headline text-lg text-primary">
                        {student.sequentialNote !== null ? student.sequentialNote.toFixed(2) : '--.--'}
                      </TableCell>
                      <TableCell className="text-center font-bold text-lg">
                        {student.rank}
                      </TableCell>
                       <TableCell className="text-center">
                          {student.appreciation.text && (
                              <Badge className={`text-white ${student.appreciation.color}`}>{student.appreciation.text}</Badge>
                          )}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
