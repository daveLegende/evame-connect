import { getCommercialById } from "./commerciauxMock";
// Fonction pour enrichir un client avec son commercial
const enrichirClient = (data) => {
    const commercial = data.commercialId ? getCommercialById(data.commercialId) : undefined;
    const { commercialId, ...rest } = data;
    return {
        ...rest,
        commercial,
    };
};
export const MOCK_CLIENTS = [
    // ===== Clients de Kofi MENSAH (id: '1') =====
    // enrichirClient({ 
    //   id: 'c1',  nom: 'KOFFI',    prenom: 'Mensah',    telephone: '90112233', 
    //   email: 'mensah.koffi@gmail.com', ville: 'Lomé', adresse: 'Adidogomé, Rue des Baobabs', 
    //   dateCreation: '2025-09-12', typeClient: 'particulier', statut: 'actif',
    //   commercialId: '1' 
    // }),
    enrichirClient({
        id: 'c2', nom: 'AGBA', prenom: 'Kossi', telephone: '91223344',
        email: 'kossi.agba@yahoo.fr', ville: 'Lomé', adresse: 'Bè Klikamé, Q. Résidentiel',
        dateCreation: '2025-10-03', typeClient: 'particulier', statut: 'actif',
        commercialId: '1'
    }),
    enrichirClient({
        id: 'c5', nom: 'AMEGBO', prenom: 'Kafui', telephone: '94556677',
        email: 'kafui.amegbo@gmail.com', ville: 'Lomé', adresse: 'Tokoin Forever, Rue 14',
        dateCreation: '2026-01-07', typeClient: 'particulier', statut: 'actif',
        commercialId: '1'
    }),
    enrichirClient({
        id: 'c6', nom: 'TOGBE', prenom: 'Elikplim', telephone: '95667788',
        email: 'elikplim.togbe@gmail.com', ville: 'Kpalimé', adresse: 'Q. Amédzofe, derrière l\'école',
        dateCreation: '2026-01-15', typeClient: 'particulier', statut: 'actif',
        commercialId: '1'
    }),
    enrichirClient({
        id: 'c11', nom: 'AMETOWU', prenom: 'Fafa', telephone: '92345678',
        email: 'fafa.ametowu@gmail.com', ville: 'Sokodé', adresse: 'Avenue principale, face poste',
        dateCreation: '2026-02-14', typeClient: 'particulier', statut: 'actif',
        commercialId: '1'
    }),
    enrichirClient({
        id: 'c17', nom: 'GAKPO', prenom: 'Kofi', telephone: '90234561',
        email: 'kofi.gakpo@hotmail.fr', ville: 'Lomé', adresse: 'Adidogomé Séto, Rue 22',
        dateCreation: '2026-03-15', typeClient: 'particulier', statut: 'actif',
        commercialId: '1'
    }),
    enrichirClient({
        id: 'c20', nom: 'DONKOR', prenom: 'Tété', telephone: '93567894',
        email: 'tete.donkor@gmail.com', ville: 'Kara', adresse: 'Près de la préfecture, Av. 3',
        dateCreation: '2026-03-25', typeClient: 'particulier', statut: 'actif',
        commercialId: '1'
    }),
    enrichirClient({
        id: 'c24', nom: 'ABOTSI', prenom: 'Kodzo', telephone: '97901238',
        email: 'kodzo.abotsi@gmail.com', ville: 'Lomé', adresse: 'Agoè Nyivé, Rue 5',
        dateCreation: '2026-04-08', typeClient: 'particulier', statut: 'actif',
        commercialId: '1'
    }),
    enrichirClient({
        id: 'c28', nom: 'AZADEME', prenom: 'Makafui', telephone: '93678945',
        email: 'makafui.az@yahoo.fr', ville: 'Lomé', adresse: 'Wonyomé, Rue des Palmiers',
        dateCreation: '2026-04-21', typeClient: 'particulier', statut: 'actif',
        commercialId: '1'
    }),
    enrichirClient({
        id: 'c32', nom: 'LEKELE', prenom: 'Honam', telephone: '97012389',
        email: 'honam.lekele@hotmail.fr', ville: 'Kpalimé', adresse: 'Route de Badou, Q. Agou',
        dateCreation: '2026-05-03', typeClient: 'particulier', statut: 'actif',
        commercialId: '1'
    }),
    enrichirClient({
        id: 'c36', nom: 'ABLA', prenom: 'Sètondji', telephone: '93789045',
        email: 'setondji.abla@gmail.com', ville: 'Lomé', adresse: 'Kégué, Rue du Stade',
        dateCreation: '2026-05-15', typeClient: 'particulier', statut: 'actif',
        commercialId: '1'
    }),
    enrichirClient({
        id: 'c40', nom: 'APEDO', prenom: 'Toma', telephone: '97123489',
        email: 'toma.apedo@gmail.com', ville: 'Sokodé', adresse: 'Q. Tchaoudjo, Route centrale',
        dateCreation: '2026-05-23', typeClient: 'particulier', statut: 'actif',
        commercialId: '1'
    }),
    enrichirClient({
        id: 'c45', nom: 'KOMIVI', prenom: 'Akossiwa', telephone: '94901256',
        email: 'akossiwa.k@gmail.com', ville: 'Lomé', adresse: 'Adidogomé, Carrefour Sanguéra',
        dateCreation: '2026-06-02', typeClient: 'particulier', statut: 'actif',
        commercialId: '1'
    }),
    enrichirClient({
        id: 'c49', nom: 'SEDOR', prenom: 'Mawuli', telephone: '90678912',
        email: 'mawuli.sedor@gmail.com', ville: 'Lomé', adresse: 'Tokoin Lycée, Rue 18',
        dateCreation: '2026-06-10', typeClient: 'particulier', statut: 'actif',
        commercialId: '1'
    }),
    enrichirClient({
        id: 'c53', nom: 'FIAGBE', prenom: 'Koffi', telephone: '94012356',
        email: 'koffi.fiagbe@gmail.com', ville: 'Lomé', adresse: 'Kodjoviakopé, Bd du Mono',
        dateCreation: '2026-06-15', typeClient: 'particulier', statut: 'actif',
        commercialId: '1'
    }),
    enrichirClient({
        id: 'c57', nom: 'ABREBO', prenom: 'Sena', telephone: '90789012',
        email: 'sena.abrebo@gmail.com', ville: 'Lomé', adresse: 'Bè Kpota, Cite des Enseignants',
        dateCreation: '2026-06-16', typeClient: 'particulier', statut: 'actif',
        commercialId: '1'
    }),
    // ===== Clients de Séna ADJOVI (id: '2') =====
    enrichirClient({
        id: 'c3', nom: 'LAWSON', prenom: 'Adjoa', telephone: '92334455',
        email: 'adjoa.lawson@hotmail.com', ville: 'Lomé', adresse: 'Agoè, Carrefour Zongo',
        dateCreation: '2025-11-18', typeClient: 'particulier', statut: 'actif',
        commercialId: '2'
    }),
    enrichirClient({
        id: 'c4', nom: 'DOSSOU', prenom: 'Mawuli', telephone: '93445566',
        email: 'mawuli.dossou@gmail.com', ville: 'Tsévié', adresse: 'Centre-ville, près du marché',
        dateCreation: '2025-12-01', typeClient: 'particulier', statut: 'actif',
        commercialId: '2'
    }),
    enrichirClient({
        id: 'c9', nom: 'AGBEKO', prenom: 'Yawa', telephone: '90123456',
        email: 'yawa.agbeko@gmail.com', ville: 'Lomé', adresse: 'Agbalépédogan, Cité OUA',
        dateCreation: '2026-02-05', typeClient: 'particulier', statut: 'actif',
        commercialId: '2'
    }),
    enrichirClient({
        id: 'c10', nom: 'SOSSOU', prenom: 'Dodzi', telephone: '91234567',
        email: 'dodzi.sossou@yahoo.fr', ville: 'Lomé', adresse: 'Hédzranawoé, Rue 8',
        dateCreation: '2026-02-10', typeClient: 'particulier', statut: 'actif',
        commercialId: '2'
    }),
    enrichirClient({
        id: 'c14', nom: 'FIADJOE', prenom: 'Elom', telephone: '95678901',
        email: 'elom.fiadjoe@yahoo.fr', ville: 'Notsé', adresse: 'Centre commercial, Rue Centrale',
        dateCreation: '2026-03-02', typeClient: 'particulier', statut: 'actif',
        commercialId: '2'
    }),
    enrichirClient({
        id: 'c18', nom: 'AMEWODE', prenom: 'Esinam', telephone: '91345672',
        email: 'esinam.amewode@gmail.com', ville: 'Tabligbo', adresse: 'Quartier marché, face mairie',
        dateCreation: '2026-03-18', typeClient: 'particulier', statut: 'actif',
        commercialId: '2'
    }),
    enrichirClient({
        id: 'c22', nom: 'KETOGLO', prenom: 'Amévi', telephone: '95789016',
        email: 'amevi.ketoglo@yahoo.fr', ville: 'Lomé', adresse: 'Légba, Cité TOGO 2000',
        dateCreation: '2026-04-02', typeClient: 'particulier', statut: 'actif',
        commercialId: '2'
    }),
    enrichirClient({
        id: 'c25', nom: 'MENSAH', prenom: 'Akua', telephone: '90345612',
        email: 'akua.mensah@gmail.com', ville: 'Lomé', adresse: 'Tokoin Tampui, près du CHU',
        dateCreation: '2026-04-12', typeClient: 'particulier', statut: 'actif',
        commercialId: '2'
    }),
    enrichirClient({
        id: 'c30', nom: 'AKAKPO', prenom: 'Viviane', telephone: '95890167',
        email: 'viviane.akakpo@gmail.com', ville: 'Lomé', adresse: 'Agbalépédogan, Rue de l\'Église',
        dateCreation: '2026-04-27', typeClient: 'particulier', statut: 'actif',
        commercialId: '2'
    }),
    enrichirClient({
        id: 'c34', nom: 'AMEDOME', prenom: 'Gbéno', telephone: '91567823',
        email: 'gbeno.am@gmail.com', ville: 'Lomé', adresse: 'Bè Aprakuma, Villa 8',
        dateCreation: '2026-05-09', typeClient: 'particulier', statut: 'actif',
        commercialId: '2'
    }),
    enrichirClient({
        id: 'c38', nom: 'KUENYEFU', prenom: 'Dela', telephone: '95901267',
        email: 'dela.kuenyefu@gmail.com', ville: 'Atakpamé', adresse: 'Av. Akaba, face dispensaire',
        dateCreation: '2026-05-19', typeClient: 'particulier', statut: 'actif',
        commercialId: '2'
    }),
    enrichirClient({
        id: 'c42', nom: 'YIGBE', prenom: 'Kofi', telephone: '91678923',
        email: 'kofi.yigbe@gmail.com', ville: 'Lomé', adresse: 'Agoè Cacavéli, Cité Universitaire',
        dateCreation: '2026-05-27', typeClient: 'particulier', statut: 'actif',
        commercialId: '2'
    }),
    enrichirClient({
        id: 'c46', nom: 'TOSSOU', prenom: 'Homevor', telephone: '95012367',
        email: 'homevor.tossou@yahoo.fr', ville: 'Vogan', adresse: 'Rue de la Préfecture, Q. Nord',
        dateCreation: '2026-06-04', typeClient: 'particulier', statut: 'actif',
        commercialId: '2'
    }),
    enrichirClient({
        id: 'c50', nom: 'AMOU', prenom: 'Sitsofe', telephone: '91789023',
        email: 'sitsofe.amou@gmail.com', ville: 'Lomé', adresse: 'Hédzranawoé, Impasse 3',
        dateCreation: '2026-06-12', typeClient: 'particulier', statut: 'actif',
        commercialId: '2'
    }),
    enrichirClient({
        id: 'c54', nom: 'AZIAKOU', prenom: 'Abla', telephone: '95123467',
        email: 'abla.aziakou@gmail.com', ville: 'Tsévié', adresse: 'Marché central, Rue Kpogan',
        dateCreation: '2026-06-15', typeClient: 'particulier', statut: 'actif',
        commercialId: '2'
    }),
    enrichirClient({
        id: 'c58', nom: 'ABALO', prenom: 'Kokou', telephone: '91890123',
        email: 'kokou.abalo@gmail.com', ville: 'Lomé', adresse: 'Tokoin Trésor, Rue 9',
        dateCreation: '2026-06-16', typeClient: 'particulier', statut: 'actif',
        commercialId: '2'
    }),
    // ===== Clients de Kodjo KPEGLI (id: '3') =====
    enrichirClient({
        id: 'c7', nom: 'AFAVI', prenom: 'Séna', telephone: '96778899',
        email: 'sena.afavi@gmail.com', ville: 'Lomé', adresse: 'Nyékonakpoè, Rue des Fleurs',
        dateCreation: '2026-01-22', typeClient: 'particulier', statut: 'actif',
        commercialId: '3'
    }),
    enrichirClient({
        id: 'c12', nom: 'DEGBOE', prenom: 'Komi', telephone: '93456789',
        email: 'komi.degboe@gmail.com', ville: 'Lomé', adresse: 'Baguida, Q. Résidentiel Est',
        dateCreation: '2026-02-18', typeClient: 'particulier', statut: 'actif',
        commercialId: '3'
    }),
    enrichirClient({
        id: 'c15', nom: 'KUEVI', prenom: 'Mawuena', telephone: '96789012',
        email: 'mawuena.kuevi@gmail.com', ville: 'Lomé', adresse: 'Sagbado, Rue de la Paix',
        dateCreation: '2026-03-06', typeClient: 'particulier', statut: 'actif',
        commercialId: '3'
    }),
    enrichirClient({
        id: 'c19', nom: 'AVOSEH', prenom: 'Gameli', telephone: '92456783',
        email: 'gameli.avoseh@gmail.com', ville: 'Lomé', adresse: 'Hanoukopé, Rue des Manguiers',
        dateCreation: '2026-03-21', typeClient: 'particulier', statut: 'actif',
        commercialId: '3'
    }),
    enrichirClient({
        id: 'c23', nom: 'SEGBEFIA', prenom: 'Nana', telephone: '96890127',
        email: 'nana.segbefia@gmail.com', ville: 'Vogan', adresse: 'Rue centrale, Q. Administratif',
        dateCreation: '2026-04-05', typeClient: 'particulier', statut: 'actif',
        commercialId: '3'
    }),
    enrichirClient({
        id: 'c27', nom: 'WOROU', prenom: 'Essobozou', telephone: '92567834',
        email: 'esso.worou@gmail.com', ville: 'Lomé', adresse: 'Bè Gakpoto, face CEG Gbossimé',
        dateCreation: '2026-04-18', typeClient: 'particulier', statut: 'actif',
        commercialId: '3'
    }),
    enrichirClient({
        id: 'c31', nom: 'KOBLA', prenom: 'Dzidzor', telephone: '96901278',
        email: 'dzidzor.kobla@gmail.com', ville: 'Lomé', adresse: 'Adidogomé Gbétsigan, Lot 44',
        dateCreation: '2026-04-30', typeClient: 'particulier', statut: 'actif',
        commercialId: '3'
    }),
    enrichirClient({
        id: 'c35', nom: 'AGBODZA', prenom: 'Koakou', telephone: '92678934',
        email: 'koakou.agb@yahoo.fr', ville: 'Tsévié', adresse: 'Quartier sud, derrière l\'hôpital',
        dateCreation: '2026-05-12', typeClient: 'particulier', statut: 'actif',
        commercialId: '3'
    }),
    enrichirClient({
        id: 'c39', nom: 'DOGBATSE', prenom: 'Ekoue', telephone: '96012378',
        email: 'ekoue.dogbatse@yahoo.fr', ville: 'Lomé', adresse: 'Djidjolé Résidentiel, Rue 6',
        dateCreation: '2026-05-21', typeClient: 'particulier', statut: 'actif',
        commercialId: '3'
    }),
    enrichirClient({
        id: 'c43', nom: 'AMEWUNOU', prenom: 'Délali', telephone: '92789034',
        email: 'delali.am@hotmail.fr', ville: 'Notsé', adresse: 'Quartier est, derrière la gare',
        dateCreation: '2026-05-29', typeClient: 'particulier', statut: 'actif',
        commercialId: '3'
    }),
    enrichirClient({
        id: 'c47', nom: 'FOLI', prenom: 'Yawo', telephone: '96123478',
        email: 'yawo.foli@gmail.com', ville: 'Lomé', adresse: 'Bè Agbonou, Derrière pharmacie',
        dateCreation: '2026-06-06', typeClient: 'particulier', statut: 'actif',
        commercialId: '3'
    }),
    enrichirClient({
        id: 'c51', nom: 'KPADENOU', prenom: 'Modeste', telephone: '92890134',
        email: 'modeste.kpad@yahoo.fr', ville: 'Aného', adresse: 'Quartier plage, Rue des Cocotiers',
        dateCreation: '2026-06-13', typeClient: 'particulier', statut: 'actif',
        commercialId: '3'
    }),
    enrichirClient({
        id: 'c55', nom: 'FIANKU', prenom: 'Edem', telephone: '96234578',
        email: 'edem.fianku@gmail.com', ville: 'Lomé', adresse: 'Adidogomé Chateau, Lot 77',
        dateCreation: '2026-06-16', typeClient: 'particulier', statut: 'actif',
        commercialId: '3'
    }),
    enrichirClient({
        id: 'c59', nom: 'FIANU', prenom: 'Mawuli', telephone: '92901234',
        email: 'mawuli.fianu@yahoo.fr', ville: 'Lomé', adresse: 'Nyékonakpoè, Q. Administratif',
        dateCreation: '2026-06-17', typeClient: 'particulier', statut: 'actif',
        commercialId: '3'
    }),
    // ===== Clients de Ethel AGBOKOU (id: '4') =====
    enrichirClient({
        id: 'c8', nom: 'NOUATIN', prenom: 'Kokou', telephone: '97889900',
        email: 'kokou.nouatin@gmail.com', ville: 'Atakpamé', adresse: 'Quartier nord, Route nationale',
        dateCreation: '2026-01-28', typeClient: 'particulier', statut: 'actif',
        commercialId: '4'
    }),
    enrichirClient({
        id: 'c13', nom: 'HOUNTON', prenom: 'Akossiwa', telephone: '94567890',
        email: 'akossiwa.h@gmail.com', ville: 'Lomé', adresse: 'Djidjolé, derrière la pharmacie',
        dateCreation: '2026-02-22', typeClient: 'particulier', statut: 'actif',
        commercialId: '4'
    }),
    enrichirClient({
        id: 'c16', nom: 'AKAPO', prenom: 'Selorm', telephone: '97890123',
        email: 'selorm.akapo@gmail.com', ville: 'Lomé', adresse: 'Bè Kpota, Derrière CEG',
        dateCreation: '2026-03-10', typeClient: 'particulier', statut: 'actif',
        commercialId: '4'
    }),
    enrichirClient({
        id: 'c21', nom: 'HLOMADOR', prenom: 'Kwame', telephone: '94678905',
        email: 'kwame.hlomador@gmail.com', ville: 'Lomé', adresse: 'Kodjoviakopé, Rue de la Plage',
        dateCreation: '2026-03-28', typeClient: 'particulier', statut: 'actif',
        commercialId: '4'
    }),
    enrichirClient({
        id: 'c26', nom: 'DJEDJE', prenom: 'Sénam', telephone: '91456723',
        email: 'senam.djedje@gmail.com', ville: 'Aného', adresse: 'Quartier lagune, Rue 7',
        dateCreation: '2026-04-15', typeClient: 'particulier', statut: 'actif',
        commercialId: '4'
    }),
    enrichirClient({
        id: 'c29', nom: 'TSOLENYAR', prenom: 'Edem', telephone: '94789056',
        email: 'edem.ts@gmail.com', ville: 'Dapaong', adresse: 'Centre-ville, Av. de la Savane',
        dateCreation: '2026-04-24', typeClient: 'particulier', statut: 'actif',
        commercialId: '4'
    }),
    enrichirClient({
        id: 'c33', nom: 'TSIGBEY', prenom: 'Kafui', telephone: '90456712',
        email: 'kafui.tsigbey@gmail.com', ville: 'Lomé', adresse: 'Nukafu, Rue 12',
        dateCreation: '2026-05-06', typeClient: 'particulier', statut: 'actif',
        commercialId: '4'
    }),
    enrichirClient({
        id: 'c37', nom: 'GBLONDZE', prenom: 'Mawulom', telephone: '94890156',
        email: 'mawulom.g@gmail.com', ville: 'Lomé', adresse: 'Agbalépédogan Ext., Lot 102',
        dateCreation: '2026-05-17', typeClient: 'particulier', statut: 'actif',
        commercialId: '4'
    }),
    enrichirClient({
        id: 'c41', nom: 'HOTOR', prenom: 'Abra', telephone: '90567812',
        email: 'abra.hotor@gmail.com', ville: 'Lomé', adresse: 'Tokoin Wuiti, Rue 33',
        dateCreation: '2026-05-25', typeClient: 'particulier', statut: 'actif',
        commercialId: '4'
    }),
    enrichirClient({
        id: 'c44', nom: 'GBATI', prenom: 'Senyo', telephone: '93890145',
        email: 'senyo.gbati@gmail.com', ville: 'Lomé', adresse: 'Agoè Nyivé 2, Rue des Acacia',
        dateCreation: '2026-05-31', typeClient: 'particulier', statut: 'actif',
        commercialId: '4'
    }),
    enrichirClient({
        id: 'c48', nom: 'AGANA', prenom: 'Kossivi', telephone: '97234589',
        email: 'kossivi.agana@gmail.com', ville: 'Kara', adresse: 'Quartier Lama, Av. des Savanes',
        dateCreation: '2026-06-08', typeClient: 'particulier', statut: 'actif',
        commercialId: '4'
    }),
    enrichirClient({
        id: 'c52', nom: 'MAWULIKPE', prenom: 'Innocent', telephone: '93901245',
        email: 'innocent.m@gmail.com', ville: 'Lomé', adresse: 'Sagbado Ext., Rue Principale',
        dateCreation: '2026-06-14', typeClient: 'particulier', statut: 'actif',
        commercialId: '4'
    }),
    enrichirClient({
        id: 'c56', nom: 'TETA', prenom: 'Yéyé', telephone: '97345689',
        email: 'yeye.teta@yahoo.fr', ville: 'Lomé', adresse: 'Agbalépédogan, Rue de la Mosquée',
        dateCreation: '2026-06-16', typeClient: 'particulier', statut: 'actif',
        commercialId: '4'
    }),
    enrichirClient({
        id: 'c60', nom: 'TSEVI', prenom: 'Akpédjé', telephone: '93012345',
        email: 'akpedje.tsevi@gmail.com', ville: 'Lomé', adresse: 'Djidjolé, face Lycée Technique',
        dateCreation: '2026-06-17', typeClient: 'particulier', statut: 'actif',
        commercialId: '4'
    }),
];
// Fonctions utilitaires
export const getClientById = (id) => {
    return MOCK_CLIENTS.find(c => c.id === id);
};
export const getClientsByCommercialId = (commercialId) => {
    return MOCK_CLIENTS.filter(c => c.commercial?.id === commercialId);
};
export const getClientsActifs = () => {
    return MOCK_CLIENTS.filter(c => c.statut === 'actif');
};
export const getClientsByVille = (ville) => {
    return MOCK_CLIENTS.filter(c => c.ville === ville);
};
export const searchClients = (query) => {
    const q = query.toLowerCase();
    return MOCK_CLIENTS.filter(c => c.nom.toLowerCase().includes(q) ||
        c.prenom.toLowerCase().includes(q) ||
        c.telephone.includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.ville.toLowerCase().includes(q));
};
