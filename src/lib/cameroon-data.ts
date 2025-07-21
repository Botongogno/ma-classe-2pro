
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
            { name: 'Koupé-Manengouba', arrondissements: ['Bangem', 'Nguti', 'Tombel'] },
            { name: 'Lebialem', arrondissements: ['Alou', 'Fontem', 'Wabane'] },
            { name: 'Manyu', arrondissements: ['Akwaya', 'Eyumodjock', 'Mamfe', 'Upper Bayang'] },
            { name: 'Meme', arrondissements: ['Konye', 'Kumba I', 'Kumba II', 'Kumba III', 'Mbonge'] },
            { name: 'Ndian', arrondissements: ['Bamusso', 'Dikome-Balue', 'Ekondo-Titi', 'Idabato', 'Isanguele', 'Kombo-Abedimo', 'Kombo-Itindi', 'Mundemba', 'Toko'] }
        ]
    }
];
